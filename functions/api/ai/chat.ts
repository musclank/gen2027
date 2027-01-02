import { cookie, Env, json, serverError, sessionUser } from "../../../functions/_lib/auth";

type ChatEnv = Env & { OPENROUTER_API_KEY?: string };
const allowedModels = new Set(["openrouter/auto","openai/gpt-4o-mini","anthropic/claude-3.5-sonnet","google/gemini-2.0-flash-001","deepseek/deepseek-chat"]);
export async function onRequestPost({ request, env }: { request: Request; env: ChatEnv }) {
  try {
    const user = await sessionUser(env, cookie(request));
    if (!user) return json({ error: "Please sign in to use NEXUS AI STUDIO." }, 401);
    if (!env.OPENROUTER_API_KEY) return json({ error: "AI chat is not connected yet. The administrator must add the OPENROUTER_API_KEY secret in Cloudflare Pages before requests can run." }, 503);
    const body = await request.json() as { model?: string; message?: string };
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const model = typeof body.model === "string" ? body.model : "openrouter/auto";
    if (!message || message.length > 12000) return json({ error: "Enter a message of up to 12,000 characters." }, 400);
    if (!allowedModels.has(model)) return json({ error: "That model is not enabled in this workspace." }, 400);
    const account = await env.DB.prepare("SELECT plan FROM users WHERE id=?").bind(user.id).first<{ plan: string }>();
    const plan = account?.plan || "free";
    const dailyLimit = plan === "team" ? 2000 : plan === "pro" ? 500 : 20;
    const since = Math.floor(Date.now() / 1000) - 86400;
    const usage = await env.DB.prepare("SELECT COUNT(*) AS total FROM ai_usage WHERE user_id=? AND created_at>=?").bind(user.id, since).first<{ total: number }>();
    if ((usage?.total || 0) >= dailyLimit) return json({ error: "Your 24-hour AI request allowance has been reached. Upgrade your plan or try again later." }, 429);
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${env.OPENROUTER_API_KEY}`, "Content-Type": "application/json", "HTTP-Referer": "https://gen2027-dyj.pages.dev", "X-Title": "NEXUS AI STUDIO" },
      body: JSON.stringify({ model, messages: [{ role: "user", content: message }], max_tokens: 1200 })
    });
    const data = await response.json() as { choices?: Array<{ message?: { content?: string } }>; error?: { message?: string } };
    if (!response.ok) return json({ error: data.error?.message || "The AI provider could not complete the request." }, response.status === 429 ? 429 : 502);
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== "string") return json({ error: "The provider returned an empty response." }, 502);
    await env.DB.prepare("INSERT INTO ai_usage (id,user_id,model,request_kind,input_chars,created_at) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(), user.id, model, "chat", message.length, Math.floor(Date.now() / 1000)).run();
    return json({ reply, model, usage: { dailyLimit, used: (usage?.total || 0) + 1, plan } });
  } catch (error) {
    if (error instanceof SyntaxError) return json({ error: "Invalid request body." }, 400);
    return serverError(error);
  }
}
