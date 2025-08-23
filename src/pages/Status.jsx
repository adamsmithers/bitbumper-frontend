import React, { useEffect, useState } from 'react';

const API = ''

function isValidTxid(v) { return /^[0-9a-fA-F]{64}$/.test(v || ''); }

async function queryBackend(txid) {
  try { const r = await fetch(`${API}/api/mempool/${txid}`); if (r.ok) return await r.json(); } catch {}
  return null;
}
async function queryPublic(txid) {
  try {
    const sRes = await fetch(`https://mempool.space/api/tx/${txid}/status`);
    if (!sRes.ok) return { ok: false, status: 'not_found' };
    const s = await sRes.json();
    let confirmations = 0;
    if (s.confirmed) {
      const tRes = await fetch(`https://mempool.space/api/tx/${txid}`);
      confirmations = tRes.ok ? ((await tRes.json())?.status?.confirmations ?? 1) : 1;
    }
    return { ok: true, source: 'mempool.space', status: s.confirmed ? 'confirmed' : 'pending', confirmations,
      explorerUrl: `https://mempool.space/tx/${txid}` };
  } catch { return { ok: false, status: 'error' }; }
}

export default function Status() {
  const [txid, setTxid] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function runCheck(tx) {
    setLoading(true);
    const b = await queryBackend(tx);
    if (b?.ok) { setResult(b); setLoading(false); return; }
    const p = await queryPublic(tx);
    setResult(p);
    setLoading(false);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError(''); setResult(null);
    if (!isValidTxid(txid)) { setError('Invalid TXID. Must be 64 hex characters.'); return; }
    await runCheck(txid);
  }

  useEffect(() => {
    const qp = new URLSearchParams(window.location.search);
    const t = qp.get('txid');
    if (t && isValidTxid(t)) { setTxid(t); runCheck(t); }
  }, []);

  return (
    <div style={{display:'grid', gap:16}}>
      <h1 className="text-2xl font-semibold">Transaction Status</h1>
      <form onSubmit={onSubmit} style={{display:'grid', gap:8, maxWidth:640}}>
        <input value={txid} onChange={e=>setTxid(e.target.value.trim())} placeholder="Paste 64-char TXID"
               style={{border:'1px solid #ddd', padding:8}} />
        <button type="submit" style={{border:'1px solid #ddd', padding:'8px 12px'}}>
          {loading ? 'Checking…' : 'Check Status'}
        </button>
      </form>
      {error && <div style={{color:'#b91c1c'}}>{error}</div>}
      {result && (
        <div style={{border:'1px solid #eee', padding:12, maxWidth:640}}>
          {result.ok ? (
            <div style={{display:'grid', gap:6}}>
              <div><strong>Status:</strong>{' '}
                <span style={{color: result.status === 'confirmed' ? '#16a34a' : '#ca8a04'}}>{result.status}</span>
              </div>
              {'confirmations' in result && <div><strong>Confirmations:</strong> {result.confirmations}</div>}
              {result.source && <div><strong>Source:</strong> {result.source}</div>}
              {result.explorerUrl && <div><a href={result.explorerUrl} target="_blank" rel="noreferrer">View on mempool.space</a></div>}
            </div>
          ) : (
            <div>{result.status === 'not_found' ? 'Transaction not found yet.' : 'Could not fetch status. Try again.'}</div>
          )}
        </div>
      )}
    </div>
  );
}
