import { NextRequest, NextResponse } from "next/server";
import { getDb, hashText, SESSION_COOKIE } from "@/lib/auth";
export const runtime = "edge";
export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    if (token) await getDb().prepare("DELETE FROM sessions WHERE token_hash=?").bind(await hashText(token)).run();
    const response = NextResponse.json({ok:true});
    response.cookies.set(SESSION_COOKIE,"",{httpOnly:true,secure:true,sameSite:"lax",path:"/",maxAge:0});
    return response;
  } catch { return NextResponse.json({error:"Tidak dapat mengakhiri sesi."},{status:503}); }
}