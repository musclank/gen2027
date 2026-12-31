import { getCloudflareContext } from "@opennextjs/cloudflare";
export type AuthUser = { id: string; email: string; display_name: string; created_at: number };
type D1Database = { prepare(query: string): { bind(...values: unknown[]): any; first<T = any>(): Promise<T | null>; run(): Promise<any> }; };
export function getDb(): D1Database {
  const context = getCloudflareContext();
  const db = (context.env as { DB?: D1Database }).DB;
  if (!db) throw new Error("D1 binding DB is missing.");
  return db;
}
export function randomId() { return crypto.randomUUID(); }
export async function hashText(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}
export async function hashPassword(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 210000, hash: "SHA-256" }, key, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}
export async function createSession(userId: string) {
  const token = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, "0")).join("");
  const now = Math.floor(Date.now() / 1000), expires = now + 60 * 60 * 24 * 30;
  await getDb().prepare("INSERT INTO sessions (id,user_id,token_hash,expires_at,created_at) VALUES (?,?,?,?,?)").bind(randomId(), userId, await hashText(token), expires, now).run();
  return { token, expires };
}
export async function getSessionUser(token: string): Promise<AuthUser | null> {
  const now = Math.floor(Date.now() / 1000);
  return getDb().prepare("SELECT u.id,u.email,u.display_name,u.created_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? LIMIT 1").bind(await hashText(token), now).first<AuthUser>();
}
export const SESSION_COOKIE = "creator_os_session";