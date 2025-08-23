import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Home(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [msg,setMsg]=useState("");
  const [err,setErr]=useState("");

  async function submit(e){
    e.preventDefault(); setMsg(""); setErr("");
    setBusy(true);
    try{
      await new Promise(r=>setTimeout(r,400));
      setMsg("Logged in (demo).");
    }catch(e){ setErr("Login failed."); }
    finally{ setBusy(false); }
  }

  return (
    <div className="bb-page">
      <div className="bb-wrap">
        <div className="bb-hero">
          <img src="/brand/logo-mark.svg" className="logo" alt="The Bit Bumper"/>
          <h1>Welcome to The Bit Bumper</h1>
        </div>
        <p className="bb-sub">Sign in to manage acceleration credits and history.</p>

        <div className="bb-card" style={{maxWidth:520, margin:"0 auto"}}>
          <form onSubmit={submit} className="bb-form">
            <input className="bb-input" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
            <input className="bb-input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
            <button className="bb-btn" type="submit" disabled={busy || !email || !password}>{busy?"Signing in…":"Login"}</button>
            {err && <div className="bb-msg err">{err}</div>}
            {msg && <div className="bb-msg ok">{msg}</div>}
          </form>

          <div style={{marginTop:10, textAlign:"center", fontSize:13, color:"#aab3c2"}}>
            Don’t have an account? <Link to="/register" style={{color:"#f5f7fb", textDecoration:"underline"}}>Create one</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
