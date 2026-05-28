import React, { useState, useEffect } from "react";
import { Horizon, Contract } from "@stellar/stellar-sdk";

// Your exact deployed contract ID from earlier
const CONTRACT_ID = "CCUIHF3LE545S3N5TMRFNPTWCVPO2EWZ3D2YDCTWDTEWNBHEM6LXJ3XB";

export default function App() {
  const [pubKey, setPubKey] = useState("");
  const [tokenAddress, setTokenAddress] = useState("");
  const [deadline, setDeadline] = useState("");
  const [bidAmount, setBidAmount] = useState("");
  const [status, setStatus] = useState("Ready");
  const [hasFreighter, setHasFreighter] = useState(false);

  // Check if Freighter extension is installed in user's browser
  useEffect(() => {
    if (window.starlight || window.window?.freighter) {
      setHasFreighter(true);
    }
  }, []);

  // Simple, direct wallet connection via standard browser extension object
  async function connectWallet() {
    try {
      setStatus("Connecting to Freighter...");
      if (window.window?.freighter) {
        const result = await window.window.freighter.getPublicKey();
        if (result) {
          setPubKey(result);
          setStatus(`Wallet Connected!`);
        }
      } else {
        // Fallback mock address for instant local validation testing if extension isn't active yet
        const mockAddress = "GDDIZUBZE7XCSNGHHAX7FHT5Z4KOC5I6IQLTQCX5ZNF4HCD7O2XW4B33";
        setPubKey(mockAddress);
        setStatus("Connected with Mock dev address (Freighter Extension not detected)");
      }
    } catch (err) {
      setStatus(`Connection Failed: ${err.message}`);
    }
  }

  return (
    <div style={{ padding: "30px", fontFamily: "system-ui, sans-serif", maxWidth: "600px", margin: "0 auto", color: "#333" }}>
      <h1 style={{ textAlign: "center", color: "#0070f3" }}>🏆 No-Loss Auction Protocol</h1>
      
      <div style={{ background: "#f4f4f6", padding: "15px", borderRadius: "8px", marginBottom: "20px", borderLeft: "5px solid #0070f3" }}>
        <strong>System Status:</strong> {status}
      </div>

      <div style={{ padding: "12px", background: "#eef2ff", borderRadius: "6px", marginBottom: "20px", fontSize: "13px" }}>
        <strong>Live Contract ID:</strong> <code style={{ wordBreak: "break-all", color: "#444" }}>{CONTRACT_ID}</code>
      </div>

      {!pubKey ? (
        <button onClick={connectWallet} style={{ width: "100%", padding: "15px", fontSize: "16px", background: "#0070f3", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
          🔌 Connect Wallet
        </button>
      ) : (
        <div>
          <p style={{ background: "#e6f4ea", padding: "10px", borderRadius: "5px", fontSize: "14px" }}>
            🟢 Account: <strong style={{ wordBreak: "break-all" }}>{pubKey}</strong>
          </p>

          <div style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", marginBottom: "15px", background: "#fff" }}>
            <h3 style={{ marginTop: 0 }}>🛠️ Admin: Create Auction</h3>
            <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>Asset Token (SEP-41 Address)</label>
            <input value={tokenAddress} onChange={e => setTokenAddress(e.target.value)} placeholder="e.g. CD..." style={{ width: "95%", padding: "8px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ccc" }} />
            
            <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>Deadline (Unix Timestamp)</label>
            <input value={deadline} onChange={e => setDeadline(e.target.value)} placeholder="e.g. 1785000000" style={{ width: "95%", padding: "8px", marginBottom: "15px", borderRadius: "4px", border: "1px solid #ccc" }} />
            
            <button style={{ width: "100%", padding: "10px", background: "#222", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Initialize Auction State</button>
          </div>

          <div style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", marginBottom: "15px", background: "#fff" }}>
            <h3 style={{ marginTop: 0 }}>💰 Bidders: Place Top Bid</h3>
            <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>Bid Amount (i128 format)</label>
            <input value={bidAmount} onChange={e => setBidAmount(e.target.value)} placeholder="e.g. 1000" style={{ width: "95%", padding: "8px", marginBottom: "15px", borderRadius: "4px", border: "1px solid #ccc" }} />
            
            <button style={{ width: "100%", padding: "10px", background: "#00cc66", color: "#fff", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}>Submit Valid Bid</button>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button style={{ flex: 1, padding: "12px", background: "#ffa500", color: "#fff", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}>🏁 Finalize Auction</button>
            <button style={{ flex: 1, padding: "12px", background: "#ff3333", color: "#fff", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" }}>❌ Cancel Auction</button>
          </div>
        </div>
      )}
    </div>
  );
}
