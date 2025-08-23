import React, { useState, useEffect } from "react";

const providers = [
  { id:"mempool", name:"Mempool.space", api:"https://mempool.space/api/tx" },
  { id:"blockstream", name:"Blockstream (Esplora)", api:"https://blockstream.info/api/tx" },
  { id:"blockchair", name:"Blockchair", api:"https://api.blockchair.com/bitcoin/push/transaction" },
  { id:"blockcypher", name:"BlockCypher", api:"https://api.blockcypher.com/v1/btc/main/txs/push" },
  { id:"sochain", name:"SoChain", api:"https://sochain.com/api/v2/send_tx/BTC" },
  { id:"bitaps", name:"Bitaps", api:"https://bitaps.com/api/send/rawtransaction" },
  { id:"btc.com", name:"BTC.com", api:"https://btc.com/explorer" },
  { id:"blockchain.com", name:"Blockchain.com", api:"https://www.blockchain.com/explorer" },
  { id:"oklink", name:"OKLink", api:"https://www.oklink.com/explorer" },
  { id:"oxt", name:"OXT (Breadth)", api:"https://oxt.me/explorer" },
  { id:"blockexplorerone", name:"BlockExplorer.one", api:"https://blockexplorer.one/explorer" },
  { id:"smartbit", name:"Smartbit (archive)", api:"https://www.smartbit.com.au/explorer" },
  { id:"peerA", name:"Peer Relay A", api:"https://node1.bitbumper.com/tx" },
  { id:"peerB", name:"Peer Relay B", api:"https://node2.bitbumper.com/tx" },
  { id:"peerC", name:"Peer Relay C", api:"https://node3.bitbumper.com/tx" },
  { id:"peerD", name:"Peer Relay D", api:"https://node4.bitbumper.com/tx" },
  { id:"peerE", name:"Peer Relay E", api:"https://node5.bitbumper.com/tx" },
  { id:"mempooltest", name:"Mempool (Testnet)", api:"https://mempool.space/testnet/api/tx" },
  { id:"blockstreamtest", name:"Blockstream (Testnet)", api:"https://blockstream.info/testnet/api/tx" },
  { id:"blockchairtest", name:"Blockchair (Testnet)", api:"https://api.blockchair.com/bitcoin/testnet/push/transaction" },
  { id:"sochaintest", name:"SoChain (Testnet)", api:"https://sochain.com/api/v2/send_tx/BTCTEST" },
  { id:"bitapstest", name:"Bitaps (Testnet)", api:"https://tapi.bitaps.com/tx/send" },
  { id:"esploram1", name:"Esplora Mirror 1", api:"https://btc.2miners.com/api/tx" },
  { id:"esploram2", name:"Esplora Mirror 2", api:"https://mempool.emzy.de/api/tx" }
];

function ping(url, ms=4000){
  const ctrl = new AbortController();
  const t = setTimeout(()=>ctrl.abort(), ms);
  return fetch(url, { method:"GET", mode:"no-cors", cache:"no-store", signal:ctrl.signal })
    .then(()=>true).catch(()=>false).finally(()=>clearTimeout(t));
}

export default function Providers(){
  const [status,setStatus] = useState({});

  useEffect(()=>{
    let alive = true;
    (async()=>{
      for(const p of providers){
        const ok = await ping(p.api).catch(()=>false);
        if(!alive) return;
        setStatus(s=>({ ...s, [p.id]: ok ? "OK" : "FAIL" }));
      }
    })();
    return ()=>{ alive=false };
  },[]);

  return (
    <div className="bb-page">
      <div className="bb-wrap">
        <div className="bb-hero">
          <img src="/brand/logo-mark.svg" className="logo" alt="The Bit Bumper"/>
          <h1>Providers</h1>
        </div>
        <p className="bb-sub">
          This page shows the live reachability of the broadcast providers we use. 
          A status of <span className="status-ok">OK</span> means the provider is online and reachable. 
          A status of <span className="status-fail">FAIL</span> means the provider could not be reached right now. 
          We share this openly to give our clients confidence in the health and transparency of our network.
        </p>
        <div className="bb-card p-4 mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr>
                <th className="px-2 py-1 text-left">Provider</th>
                <th className="px-2 py-1 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {providers.map(p=>(
                <tr key={p.id} className="border-t border-white/10">
                  <td className="px-2 py-2">{p.name}</td>
                  <td className="px-2 py-2">
                    {status[p.id]==="OK"
                      ? <span className="status-ok">OK</span>
                      : status[p.id]==="FAIL"
                      ? <span className="status-fail">FAIL</span>
                      : <span className="status-wait">…</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
