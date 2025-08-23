import React, { useEffect, useState } from 'react';

export default function Verified() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const qp = new URLSearchParams(window.location.search);
    const v = qp.get('verified');
    const reason = qp.get('reason');

    if (v === '1') setStatus({ type: 'success', text: '✅ Verification successful! You can now log in.' });
    else setStatus({ type: 'error', text: `❌ Verification failed. Reason: ${reason || 'unknown'}` });

    const t = setTimeout(() => setStatus(null), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Verification</h1>
      {status && (
        <div className={status.type === 'success' ? 'text-green-400 font-medium' : 'text-red-400 font-medium'}>
          {status.text}
        </div>
      )}
      <p className="text-sm opacity-80">You can proceed to log in from the Home page.</p>
    </div>
  );
}
