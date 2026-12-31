import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, SESSION_COOKIE } from "@/lib/auth";
export const runtime = "edge";
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    if (!token) return NextResponse.json({user:null});
    return NextResponse.json({user:await getSessionUser(token)});
  } catch { return NextResponse.json({error:"Tidak dapat memeriksa sesi. Periksa binding D1."},{status:503}); }
}