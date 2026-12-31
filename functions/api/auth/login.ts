import { createSession, cookieHeader, Env, hashPassword, json, serverError } from "../../_lib/auth";
export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  try {
    const body = await request.json() as { email?: string; password?: string };
    const email = (body.email || "").trim().toLowerCase(), password = body.password || "";
    if (!email || !password || password.length > 128) return json({ error: "Email dan password wajib diisi." }, 400);
    const user = await env.DB.prepare("SELECT id,email,display_name,password_hash,password_salt,created_at FROM users WHERE email=?").bind(email).first<any>();
    if (!user || await hashPassword(password,user.password_salt) !== user.password_hash) return json({ error: "Email atau password tidak sesuai." }, 401);
    const session = await createSession(env,user.id);
    return json({ ok:true,user:{id:user.id,email:user.email,display_name:user.display_name,created_at:user.created_at} },200,{ "Set-Cookie": cookieHeader(session.token,session.expires-Math.floor(Date.now()/1000)) });
  } catch (error) { return serverError(error); }
}
