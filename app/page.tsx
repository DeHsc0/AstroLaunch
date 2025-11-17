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
import Dashboard from "@/components/dashboard";

export default function Home() {


  const network = WalletAdapterNetwork.Devnet;

  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  const connection = useMemo( () => new Connection(endpoint , "confirmed") , [] )

  return (
    <>
     <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <Dashboard connection={connection}/>
        </WalletModalProvider>
      </WalletProvider>
     </ConnectionProvider>
    </>
  );
}
