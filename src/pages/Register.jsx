import React, { useState } from "react";

export default function Register(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [msg,setMsg]=useState("");
  const [err,setErr]=useState("");

  async function submit(e){
    e.preventDefault(); setMsg(""); setErr("");
    setBusy(true);
    try{
      await new Promise(r=>setTimeout(r,500));
      setMsg("Verification email sent (demo).");
    }catch(e){ setErr("Registration failed."); }
    finally{ setBusy(false); }
  }

  return (
    <div className="bb-page">
      <div className="bb-wrap">
        <div className="bb-hero">
          <img src="/brand/logo-mark.svg" className="logo" alt="The Bit Bumper"/>
          <h1>Create account</h1>
        </div>
        <p className="bb-sub">Enter your email and a password to get started.</p>

        <div className="bb-card" style={{maxWidth:520, margin:"0 auto"}}>
          <form onSubmit={submit} className="bb-form">
            <input className="bb-input" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
            <input className="bb-input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
            <button className="bb-btn" type="submit" disabled={busy || !email || !password}>{busy?"Submitting…":"Register"}</button>
            {err && <div className="bb-msg err">{err}</div>}
            {msg && <div className="bb-msg ok">{msg}</div>}
          </form>
        </div>
      </div>
    </div>
  );
}
