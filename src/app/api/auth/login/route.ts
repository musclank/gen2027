import { NextRequest, NextResponse } from "next/server";
import { createSession, getDb, hashPassword, SESSION_COOKIE } from "@/lib/auth";
export const runtime = "edge";
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as { email?: string; password?: string };
    const email = (body.email || "").trim().toLowerCase(), password = body.password || "";
    if (!email || !password || password.length > 128) return NextResponse.json({ error: "Email dan password wajib diisi." }, { status: 400 });
    const user = await getDb().prepare("SELECT id,email,display_name,password_hash,password_salt,created_at FROM users WHERE email=?").bind(email).first<any>();
    if (!user || await hashPassword(password,user.password_salt) !== user.password_hash) return NextResponse.json({ error: "Email atau password tidak sesuai." }, { status: 401 });
    const session = await createSession(user.id);
    const response = NextResponse.json({ ok:true,user:{id:user.id,email:user.email,display_name:user.display_name,created_at:user.created_at} });
    response.cookies.set(SESSION_COOKIE,session.token,{httpOnly:true,secure:true,sameSite:"lax",path:"/",expires:new Date(session.expires*1000)});
    return response;
  } catch (error) {
    console.error("Login failed",error);
    return NextResponse.json({ error:"Autentikasi belum siap. Periksa binding D1 bernama DB." },{status:503});
  }
}