# No-Loss Auction Protocol (Stellar/Soroban)

A decentralized, no-loss auction system built on the Stellar Testnet using Soroban smart contracts and integrated with a React frontend.

## 🚀 Submission Information
- **Contract ID:** `CCUIHF3LE545S3N5TMRFNPTWCVPO2EWZ3D2YDCTWDTEWNBHEM6LXJ3XB`
- **WASM Hash:** `55d6889bae2034fd5cab02fb600c04b83e35aaedf722964c9acaf7474a08bf0d`
- **Network:** Stellar Testnet

## 🛠️ Project Structure
- `/contract`: Contains the Soroban smart contract written in Rust.
- `/frontend`: Contains the web application integrated via `@stellar/stellar-sdk` and Freighter wallet.

## 💻 Setup Instructions

### Smart Contract
To compile the smart contract yourself:
```bash
cd contract
stellar contract build
```

### Frontend
To run the user interface application locally:
```bash
cd frontend
npm install
npm run dev
```
