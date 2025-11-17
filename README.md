# 🚀 Token Launchpad

A minimal, fast, and developer-friendly **Token Launchpad** built with **Next.js**.  
This tool allows users to create **SPL tokens with metadata** on Solana in just a few clicks.

---

## ✨ Features

- 🪙 **Create SPL Tokens** with customizable metadata  
- 🖼️ **Image Support** — upload a token image  
- 📦 **Pinata Integration** for storing token images & metadata JSON  
- ⚡ **Next.js App Router** for a smooth UI/UX  
- 💳 **Wallet Adapter** to connect Solana wallets  
- 🔐 Secure token minting flow using `@solana/spl-token`

---

## 🧱 Tech Stack

- **Next.js**
- **Pinata** (metadata & image storage)
- **Solana Web3.js / SPL Token 2022**
- **TailwindCSS**
- **Solana Wallet Adapter**

---

## 📁 How It Works

1. User connects their Solana wallet  
2. User fills out token details  
3. Optional image is uploaded to **Pinata**  
4. Metadata JSON is generated and stored on Pinata  
5. A new token mint is created on Solana using the metadata URI  
6. All created tokens appear in the **Tokens Grid** UI
