import React, { useEffect, useState } from 'react';

const API = ''

export default function Queue() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const r = await fetch(`${API}/api/tx/queue`);
      const data = await r.json();
      if (data?.ok) setItems(data.items || []);
    } catch {}
    setLoading(false);
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 30000); // 30s
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{display:'grid', gap:16}}>
      <h1 className="text-2xl font-semibold">Acceleration Queue</h1>
      {loading && <div>Loading…</div>}
      {!loading && items.length === 0 && <div>No recent submissions.</div>}
      {items.length > 0 && (
        <table style={{borderCollapse:'collapse', width:'100%', maxWidth:900}}>
          <thead>
            <tr>
              <th style={{textAlign:'left', borderBottom:'1px solid #eee', padding:'6px 4px'}}>TXID</th>
              <th style={{textAlign:'left', borderBottom:'1px solid #eee', padding:'6px 4px'}}>Status</th>
              <th style={{textAlign:'left', borderBottom:'1px solid #eee', padding:'6px 4px'}}>Confs</th>
              <th style={{textAlign:'left', borderBottom:'1px solid #eee', padding:'6px 4px'}}>Updated</th>
              <th style={{textAlign:'left', borderBottom:'1px solid #eee', padding:'6px 4px'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr key={i.txid}>
                <td style={{padding:'6px 4px', fontFamily:'monospace'}}>{i.txid.slice(0,10)}…</td>
                <td style={{padding:'6px 4px', color: i.status === 'confirmed' ? '#16a34a' : (i.status === 'pending' ? '#ca8a04' : '#111')}}>{i.status}</td>
                <td style={{padding:'6px 4px'}}>{typeof i.confirmations === 'number' ? i.confirmations : '-'}</td>
                <td style={{padding:'6px 4px'}}>{i.updatedAt ? new Date(i.updatedAt).toLocaleString() : '-'}</td>
                <td style={{padding:'6px 4px', display:'flex', gap:8}}>
                  <a href={`/status?txid=${encodeURIComponent(i.txid)}`}>Status</a>
                  <a href={`https://mempool.space/tx/${i.txid}`} target="_blank" rel="noreferrer">Explorer</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
