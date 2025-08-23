import React, { useState } from "react";
export default function Login(){
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [msg,setMsg]=useState(""); const [err,setErr]=useState(""); const [busy,setBusy]=useState(false);
  async function onSubmit(e){e.preventDefault(); setMsg(""); setErr(""); setBusy(true);
    try{
      const r=await fetch("/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
      const d=await r.json(); if(!r.ok) throw new Error(d?.error||("Login failed "+r.status)); setMsg(d?.message||"Logged in");
    }catch(e){setErr(e.message||"Error");}finally{setBusy(false);}
  }
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Log in</h2>
      <form onSubmit={onSubmit} className="space-y-3">
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100"/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100"/>
        <button type="submit" disabled={busy} className="px-4 py-2 rounded-lg bg-gray-900 text-white dark:bg-white dark:text-gray-900">{busy?"…":"Log in"}</button>
        {err&&<p className="text-sm text-red-600">{err}</p>}
        {msg&&<p className="text-sm text-green-700">{msg}</p>}
      </form>
    </div>
  );
}
