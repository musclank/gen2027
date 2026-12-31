import { cookie, Env, hashText, json, serverError, COOKIE } from "../../_lib/auth";
export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  try {
    const token = cookie(request);
    if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await hashText(token)).run();
    return json({ ok:true },200,{ "Set-Cookie": `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` });
  } catch (error) { return serverError(error); }
}
