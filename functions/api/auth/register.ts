import { createSession, cookieHeader, Env, hashPassword, json, randomId, serverError } from "../../_lib/auth";
export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  try {
    const body = await request.json() as { email?: string; password?: string; name?: string };
    const email = (body.email || "").trim().toLowerCase(), name = (body.name || "").trim(), password = body.password || "";
    if (!/^\S+@\S+\.\S+$/.test(email)) return json({ error: "Masukkan alamat email yang valid." }, 400);
    if (name.length < 2 || name.length > 48) return json({ error: "Nama harus terdiri dari 2–48 karakter." }, 400);
    if (password.length < 10 || password.length > 128) return json({ error: "Password minimal 10 karakter." }, 400);
    if (await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first()) return json({ error: "Email sudah terdaftar. Silakan login." }, 409);
    const id = randomId(), salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,"0")).join(""), now = Math.floor(Date.now()/1000);
    await env.DB.prepare("INSERT INTO users (id,email,display_name,password_hash,password_salt,created_at,updated_at) VALUES (?,?,?,?,?,?,?)").bind(id,email,name,await hashPassword(password,salt),salt,now,now).run();
    const session = await createSession(env,id);
    return json({ ok:true,user:{id,email,display_name:name,created_at:now} },200,{ "Set-Cookie": cookieHeader(session.token, session.expires-now) });
  } catch (error) { return serverError(error); }
}
