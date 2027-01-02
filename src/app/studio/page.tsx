"use client";
import { useState } from "react";
import SessionGate from "../dashboard/session-gate";
import "../dashboard/dashboard.css";
import { Activity, ArrowUp, AudioLines, Bot, Braces, ChevronDown, CircleHelp, Command, Image, Layers3, MessageSquare, Plus, Settings2, Sparkles, Video, WandSparkles } from "lucide-react";
import "./studio.css";

const models = [
  { id:"openrouter/auto", name:"Auto · Best available", provider:"ROUTER", note:"Routes to a suitable model" },
  { id:"openai/gpt-4o-mini", name:"GPT-4o mini", provider:"OPENAI", note:"Fast everyday assistant" },
  { id:"anthropic/claude-3.5-sonnet", name:"Claude 3.5 Sonnet", provider:"ANTHROPIC", note:"Writing and reasoning" },
  { id:"google/gemini-2.0-flash-001", name:"Gemini 2.0 Flash", provider:"GOOGLE", note:"Fast multimodal model" },
  { id:"deepseek/deepseek-chat", name:"DeepSeek Chat", provider:"DEEPSEEK", note:"General-purpose reasoning" }
];
const tools = [
  { name:"AI Chat", desc:"Talk to leading language models", icon:MessageSquare, href:"#chat", status:"Available interface" },
  { name:"Image Studio", desc:"Create and edit visual assets", icon:Image, href:"#image", status:"Provider setup needed" },
  { name:"Video Studio", desc:"Generate motion from prompts", icon:Video, href:"#video", status:"Provider setup needed" },
  { name:"Audio Studio", desc:"Voice, sound and transcription", icon:AudioLines, href:"#audio", status:"Provider setup needed" },
  { name:"AI Coding", desc:"Build, explain and debug code", icon:Braces, href:"#coding", status:"Coming next" },
  { name:"Agent Builder", desc:"Design reusable AI workflows", icon:Bot, href:"#agents", status:"Coming next" }
];
type Message={role:"user"|"assistant";content:string};
export default function StudioPage(){
 const [model,setModel]=useState("openrouter/auto"),[prompt,setPrompt]=useState(""),[messages,setMessages]=useState<Message[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState("");
 async function send(){
  const content=prompt.trim(); if(!content||busy)return;
  setPrompt("");setError("");setMessages(v=>[...v,{role:"user",content}]);setBusy(true);
  try{
   const response=await fetch("/api/ai/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model,message:content})});
   const data=await response.json();
   if(!response.ok)throw new Error(data.error||"The request could not be completed.");
   setMessages(v=>[...v,{role:"assistant",content:data.reply}]);
  }catch(e){setError(e instanceof Error?e.message:"Something went wrong.");}
  finally{setBusy(false);}
 }
 return <SessionGate><main className="nexus-shell">
  <aside className="nexus-sidebar">
   <a className="nexus-brand" href="/"><span className="nexus-mark"><Layers3 size={18}/></span><span>NEXUS <b>AI STUDIO</b><small>CREATOR OS MODULE</small></span></a>
   <div className="nexus-label">WORKSPACE</div>
   <a className="nexus-nav selected" href="#chat"><MessageSquare size={16}/> AI Chat</a>
   <a className="nexus-nav" href="#image"><Image size={16}/> Image Studio</a>
   <a className="nexus-nav" href="#video"><Video size={16}/> Video Studio</a>
   <a className="nexus-nav" href="#audio"><AudioLines size={16}/> Audio Studio</a>
   <a className="nexus-nav" href="#coding"><Braces size={16}/> AI Coding</a>
   <a className="nexus-nav" href="#agents"><Bot size={16}/> Agent Builder</a>
   <div className="nexus-label nexus-label-spaced">MANAGE</div>
   <a className="nexus-nav" href="#usage"><Activity size={16}/> Usage & credits</a>
   <a className="nexus-nav" href="#settings"><Settings2 size={16}/> Settings</a>
   <div className="nexus-side-bottom"><span className="nexus-status-dot"/> AI WORKSPACE <span>PREVIEW</span></div>
  </aside>
  <section className="nexus-main">
   <header className="nexus-top"><div><span>CREATOR OS</span><b>/</b> NEXUS AI STUDIO</div><a href="/dashboard">Back to workspace</a></header>
   <div className="nexus-content">
    <div className="nexus-hero"><div><div className="nexus-eyebrow"><Sparkles size={13}/> YOUR MULTI-MODEL WORKSPACE</div><h1>One studio.<br/><em>Every possibility.</em></h1><p>Explore language models and creative AI tools from one unified workspace.</p></div><div className="nexus-orb"><div/><Sparkles size={37}/></div></div>
    <div className="nexus-section-title"><div><span>YOUR AI TOOLKIT</span><h2>Choose a studio</h2></div><small>6 WORKSPACES</small></div>
    <div className="nexus-tools">{tools.map(t=><a className="nexus-tool" href={t.href} key={t.name}><span className="nexus-tool-icon"><t.icon size={19}/></span><span className="nexus-tool-copy"><b>{t.name}</b><small>{t.desc}</small><i>{t.status}</i></span><span className="nexus-tool-plus"><Plus size={16}/></span></a>)}</div>
    <section className="nexus-chat" id="chat">
     <div className="nexus-chat-head"><div><span className="nexus-section-kicker">MODEL PLAYGROUND</span><h2>AI Chat</h2><p>Choose a model, write a prompt, and start a conversation.</p></div><div className="nexus-model-select"><label htmlFor="nexus-model">MODEL</label><select id="nexus-model" value={model} onChange={e=>setModel(e.target.value)}>{models.map(m=><option value={m.id} key={m.id}>{m.name}</option>)}</select><ChevronDown size={14}/></div></div>
     <div className="nexus-conversation">{messages.length===0?<div className="nexus-empty"><div><WandSparkles size={24}/></div><b>What would you like to create?</b><p>Ask a question, explore an idea, or work through a challenge.</p><div className="nexus-suggestions"><button onClick={()=>setPrompt("Help me turn a product idea into a launch plan.")}>Create a launch plan</button><button onClick={()=>setPrompt("Explain how AI agents work and give me a practical architecture.")}>Explore AI agents</button><button onClick={()=>setPrompt("Review this code and suggest improvements: ") }>Review code</button></div></div>:messages.map((m,i)=><article className={`nexus-message ${m.role}`} key={i}><span>{m.role==="user"?"YOU":"NEXUS"}</span><p>{m.content}</p></article>)}{busy&&<div className="nexus-thinking"><i/><i/><i/> NEXUS IS THINKING</div>}{error&&<div className="nexus-error">{error}</div>}</div>
     <form className="nexus-composer" onSubmit={e=>{e.preventDefault();send();}}><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Message NEXUS AI..." rows={2}/><div><span><Command size={13}/> Model requests use your workspace credits</span><button type="submit" disabled={!prompt.trim()||busy} aria-label="Send message"><ArrowUp size={18}/></button></div></form>
    </section>
    <div className="nexus-footnote"><CircleHelp size={14}/> Models and generation tools become active when provider credentials and usage controls are configured by the platform administrator.</div>
    <footer className="nexus-footer"><span>NEXUS AI STUDIO · CREATOR OS</span><span>DEEP NAVY / ELECTRIC BLUE</span></footer>
   </div>
  </section>
 </main></SessionGate>;
}
