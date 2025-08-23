import React, { useEffect, useState } from 'react';
const API = ''

export default function Reset() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const qp = new URLSearchParams(window.location.search);
    const e = qp.get('email') || '';
    const t = qp.get('token') || '';
    setEmail(e);
    setToken(t);
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setMsg('');
    if (!password || password.length < 8) {
      setMsg('Password must be at least 8 characters.');
      return;
    }
    setBusy(true);
    try {
      const r = await fetch(`${API}/api/auth/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token, password })
      });
      const data = await r.json();
      if (data.ok && data.status === 'password_reset') {
        setMsg('Password updated. You can now log in.');
      } else {
        setMsg(data.error || 'Reset failed.');
      }
    } catch {
      setMsg('Network error.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{display:'grid', gap:12, maxWidth:520}}>
      <h1 className="text-2xl font-semibold">Set a new password</h1>
      <form onSubmit={onSubmit} style={{display:'grid', gap:8}}>
        <input value={email} readOnly style={{border:'1px solid #ddd', padding:8, background:'#f7f7f7'}} />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)}
               placeholder="New password (min 8 chars)" style={{border:'1px solid #ddd', padding:8}} />
        <button type="submit" disabled={busy} style={{border:'1px solid #ddd', padding:'8px 12px'}}>
          {busy ? 'Updating…' : 'Update password'}
        </button>
      </form>
      {msg && <div style={{fontSize:14}}>{msg}</div>}
    </div>
  );
}
