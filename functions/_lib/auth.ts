export interface D1Database {
  prepare(query: string): {
    bind(...values: unknown[]): {
      first<T = Record<string, unknown>>(): Promise<T | null>;
      run(): Promise<unknown>;
    };
  };
}
export interface Env { DB: D1Database }
export type AuthUser = { id: string; email: string; display_name: string; created_at: number };
export const COOKIE = "creator_os_session";
export const json = (data: unknown, status = 200, headers: HeadersInit = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...Object.fromEntries(new Headers(headers)) } });
export function cookie(request: Request, name = COOKIE) {
  return (request.headers.get("Cookie") || "").split(";").map(v => v.trim()).find(v => v.startsWith(name + "="))?.slice(name.length + 1) || "";
}
export function cookieHeader(token: string, maxAge: number) {
  return `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}
export function randomId() { return crypto.randomUUID(); }
export async function hashText(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}
export async function hashPassword(password: string, salt: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 210000, hash: "SHA-256" }, key, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}
export async function createSession(env: Env, userId: string) {
  const token = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, "0")).join("");
  const now = Math.floor(Date.now() / 1000), expires = now + 60 * 60 * 24 * 30;
  await env.DB.prepare("INSERT INTO sessions (id,user_id,token_hash,expires_at,created_at) VALUES (?,?,?,?,?)").bind(randomId(), userId, await hashText(token), expires, now).run();
  return { token, expires };
}
export async function sessionUser(env: Env, token: string): Promise<AuthUser | null> {
  if (!token) return null;
  return env.DB.prepare("SELECT u.id,u.email,u.display_name,u.created_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? LIMIT 1").bind(await hashText(token), Math.floor(Date.now()/1000)).first<AuthUser>();
}
export function serverError(error: unknown) {
  console.error("CREATOR OS auth error", error);
  return json({ error: "Autentikasi belum siap. Pastikan binding D1 bernama DB sudah terpasang dan migration sudah dijalankan." }, 503);
}
