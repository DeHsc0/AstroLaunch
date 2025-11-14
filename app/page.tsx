"use client"

import {
  ConnectionProvider,
  WalletProvider
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { WalletModalProvider} from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl, Connection} from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";
import { useMemo } from "react";
import dynamic from "next/dynamic";
import TokenDialog from "@/components/tokenDialog";
import TokenGrid from "@/components/tokenGrid";

export default function Home() {

  const WalletMultiButtonDynamic = dynamic(
    async () => (await import('@solana/wallet-adapter-react-ui')).WalletMultiButton,
    { ssr: false }
)

   const network = WalletAdapterNetwork.Devnet;

  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  const connection = useMemo( () => new Connection(endpoint , "confirmed") , [] )

  return (
    <>
     <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
           <nav className="flex justify-between items-center px-12 py-6 border-b"> 
            <h1 className="text-3xl font-semibold">
              AstroLaunch
            </h1>
            <WalletMultiButtonDynamic 
            style={{
              borderWidth: "2px",
              borderStyle: "solid",
              borderColor: "white",
              backgroundColor: "#151515",
              color: "white",
              fontFamily: "monospace",
              borderRadius: "8px",
              padding: "8px 16px",
              fontWeight: "500",
              transition: "all 0.2s ease-in-out",
            }}/>
          </nav>
          <main className="my-3 px-12">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl">
                    Your Tokens
                  </h1>
                  <p className="text-sm text-muted-foreground">Manage and trade tokens created by you</p>
                </div>
                <TokenDialog connection={connection}/>
              </div>
              <TokenGrid connection={connection}></TokenGrid>
          </main>
        </WalletModalProvider>
      </WalletProvider>
     </ConnectionProvider>
    </>
  );
}
