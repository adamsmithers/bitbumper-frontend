import React, { useState } from 'react';

export default function Submit() {
  const [mode, setMode] = useState('txid');
  const [txid, setTxid] = useState('');
  const [raw, setRaw] = useState('');
  const [loading, setLoading] = useState(false);
  const [resp, setResp] = useState(null);
  const [err, setErr] = useState('');

  function isHex64(s) {
    return /^[0-9a-fA-F]{64}$/.test(s || '');
  }
  function isRawHex(s) {
    const v = (s || '').trim();
    return /^[0-9a-fA-F]+$/.test(v) && v.length >= 100;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr('');
    setResp(null);
    try {
      setLoading(true);
      let r;
      if (mode === 'txid') {
        if (!isHex64(txid)) { setErr('Enter a valid 64-char hex TXID'); setLoading(false); return; }
        r = await fetch('/api/tx/rebroadcast-by-txid', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ txid: txid.trim() })
        });
      } else {
        if (!isRawHex(raw)) { setErr('Enter valid raw transaction hex (>=100 chars)'); setLoading(false); return; }
        r = await fetch('/api/tx/rebroadcast', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ raw: raw.trim() })
        });
      }
      const j = await r.json().catch(() => ({}));
      setResp(j);
    } catch (e2) {
      setErr('Request failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">Rebroadcast</h1>

      <div className="inline-flex rounded-lg overflow-hidden border border-neutral-700 mb-4">
        <button
          className={`px-4 py-2 text-sm ${mode==='txid'?'bg-neutral-800':'bg-neutral-900'} hover:bg-neutral-800`}
          onClick={() => setMode('txid')}
          type="button"
        >
          TXID
        </button>
        <button
          className={`px-4 py-2 text-sm ${mode==='raw'?'bg-neutral-800':'bg-neutral-900'} hover:bg-neutral-800`}
          onClick={() => setMode('raw')}
          type="button"
        >
          RAW Hex
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'txid' ? (
          <div>
            <label className="block text-sm mb-1">Transaction ID (TXID)</label>
            <input
              value={txid}
              onChange={e => setTxid(e.target.value)}
              placeholder="64-char hex txid"
              className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2 outline-none"
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm mb-1">Raw Transaction Hex</label>
            <textarea
              value={raw}
              onChange={e => setRaw(e.target.value)}
              rows={6}
              placeholder="Unsigned or signed raw tx hex"
              className="w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2 outline-none"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50"
        >
          {loading ? 'Submitting…' : 'Queue Rebroadcast'}
        </button>
      </form>

      {err && <div className="mt-4 text-red-400 text-sm">{err}</div>}

      {resp && (
        <div className="mt-6 border border-neutral-800 rounded p-4 text-sm">
          <div className="font-medium mb-2">Response</div>
          <pre className="whitespace-pre-wrap break-all">{JSON.stringify(resp, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
