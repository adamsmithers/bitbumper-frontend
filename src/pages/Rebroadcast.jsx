import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Rebroadcast(){
  const [mode,setMode] = useState("txid");
  const [value,setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitting ${mode.toUpperCase()}: ${value}`);
  };

  return (
    <div className="bb-page">
      <div className="bb-wrap">
        <div className="bb-hero">
          <img src="/brand/logo-mark.svg" className="logo" alt="The Bit Bumper"/>
          <h1>Rebroadcast a Bitcoin Transaction</h1>
        </div>

        <div className="bb-card bb-shadow p-4 text-sm leading-relaxed mb-6">
          <p className="mb-3">
            <strong>What this does:</strong> We announce your transaction to multiple peers and public explorers to
            improve network propagation. Delivery uses multiple providers and automatic retries. Live provider reachability
            is shown on the{" "}
            <Link to="/providers" className="underline text-blue-300 hover:text-blue-200">Providers</Link> page.
          </p>

          <p className="mb-3">
            <strong>Choose an input type:</strong>{" "}
            <em>TXID</em> is best when your transaction has already been seen and you want to re-announce it.{" "}
            <em>RAW HEX</em> is the full signed transaction string from your wallet when you need a first-time broadcast
            or a stronger rebroadcast. RAW HEX must be the exact serialized hex.
          </p>

          <ol className="list-decimal pl-5 space-y-2 mb-3">
            <li>Select <em>TXID</em> or <em>RAW HEX</em> using the toggle.</li>
            <li>Paste your 64-character TXID or the full raw hex into the box.</li>
            <li>Click <em>Accelerate</em>. We’ll push it across all available providers.</li>
          </ol>

          <p className="mb-3">
            <strong>Confirmation & tracking:</strong> If you are logged in, we’ll email a confirmation that your request
            was received, plus a link to view its status in your account history. You can check overall network
            reachability at any time on{" "}
            <Link to="/providers" className="underline text-blue-300 hover:text-blue-200">Providers</Link>. For on-chain
            confirmations, monitor the TX on your preferred block explorer.
          </p>

          <p className="text-gray-300">
            <strong>Privacy:</strong> We do not retain submitted TX data beyond short-lived logs used for abuse prevention.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bb-card bb-shadow p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">
              {mode === "txid" ? "Bitcoin TXID" : "Raw Transaction (hex)"}
            </label>
            <div className="bb-toggle">
              <button
                type="button"
                className={mode==="txid"?"on":"off"}
                onClick={()=>setMode("txid")}
              >
                TXID
              </button>
              <button
                type="button"
                className={mode==="hex"?"on":"off"}
                onClick={()=>setMode("hex")}
              >
                RAW HEX
              </button>
            </div>
          </div>

          <textarea
            className="bb-field"
            placeholder={mode==="txid"?"64-char TXID":"Raw transaction hex"}
            value={value}
            onChange={e=>setValue(e.target.value)}
          />

          <button
            type="submit"
            className="w-full py-2 rounded-md bg-blue-700 hover:bg-blue-600 text-white font-semibold"
          >
            {mode==="txid"?"Accelerate TXID":"Accelerate Raw TX"}
          </button>
        </form>
      </div>
    </div>
  );
}
