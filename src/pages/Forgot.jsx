import React, { useState } from 'react';
const API = ''

export default function Forgot() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setMsg('');
    if (!email || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      setMsg('Enter a valid email.');
      return;
    }
    setBusy(true);
    try {
      const r = await fetch(`${API}/api/auth/forgot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() })
      });
      await r.json(); // always returns ok to avoid enumeration
      setMsg('If an account exists, a reset link has been sent.');
    } catch {
      setMsg('Network error.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{display:'grid', gap:12, maxWidth:520}}>
      <h1 className="text-2xl font-semibold">Forgot password</h1>
      <form onSubmit={onSubmit} style={{display:'grid', gap:8}}>
        <input value={email} onChange={e=>setEmail(e.target.value)}
               placeholder="Your account email" style={{border:'1px solid #ddd', padding:8}} />
        <button type="submit" disabled={busy} style={{border:'1px solid #ddd', padding:'8px 12px'}}>
          {busy ? 'Sending…' : 'Send reset link'}
        </button>
      </form>
      {msg && <div style={{fontSize:14}}>{msg}</div>}
    </div>
  );
}
