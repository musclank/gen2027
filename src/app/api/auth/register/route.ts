import { NextRequest, NextResponse } from "next/server";
import { createSession, getDb, hashPassword, randomId, SESSION_COOKIE } from "@/lib/auth";
export const runtime = "edge";
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as { email?: string; password?: string; name?: string };
    const email = (body.email || "").trim().toLowerCase(), name = (body.name || "").trim(), password = body.password || "";
    if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Masukkan alamat email yang valid." }, { status: 400 });
    if (name.length < 2 || name.length > 48) return NextResponse.json({ error: "Nama harus terdiri dari 2–48 karakter." }, { status: 400 });
    if (password.length < 10 || password.length > 128) return NextResponse.json({ error: "Password minimal 10 karakter." }, { status: 400 });
    const db = getDb();
    if (await db.prepare("SELECT id FROM users WHERE email=?").bind(email).first()) return NextResponse.json({ error: "Email sudah terdaftar. Silakan login." }, { status: 409 });
    const id = randomId(), salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join(""), now = Math.floor(Date.now() / 1000);
    await db.prepare("INSERT INTO users (id,email,display_name,password_hash,password_salt,created_at,updated_at) VALUES (?,?,?,?,?,?,?)").bind(id,email,name,await hashPassword(password,salt),salt,now,now).run();
    const session = await createSession(id);
    const response = NextResponse.json({ ok: true, user: { id,email,display_name:name,created_at:now } });
    response.cookies.set(SESSION_COOKIE,session.token,{httpOnly:true,secure:true,sameSite:"lax",path:"/",expires:new Date(session.expires*1000)});
    return response;
  } catch (error) {
    console.error("Register failed",error);
    return NextResponse.json({ error: "Autentikasi belum siap. Periksa binding D1 bernama DB dan jalankan migration." }, { status: 503 });
  }
}