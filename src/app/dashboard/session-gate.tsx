"use client";
import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
type User = { id:string; email:string; display_name:string };
export default function SessionGate({children}:{children:ReactNode}) {
  const router=useRouter();
  const [user,setUser]=useState<User|null>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{let active=true;fetch("/api/auth/me",{cache:"no-store"}).then(r=>r.json()).then(data=>{if(!active)return;if(!data.user){router.replace("/login");return;}setUser(data.user);setReady(true);}).catch(()=>{router.replace("/login");});return()=>{active=false;};},[router]);
  async function logout(){await fetch("/api/auth/logout",{method:"POST"});router.replace("/login");router.refresh();}
  if(!ready)return <div className="session-loading"><span className="session-spinner"/>Checking your secure session…</div>;
  return <><div className="session-strip"><span>Signed in as <strong>{user?.display_name}</strong> <small>{user?.email}</small></span><button onClick={logout}>Sign out</button></div>{children}</>;
}