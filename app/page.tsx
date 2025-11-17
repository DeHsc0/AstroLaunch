"use client"

import {
  ConnectionProvider,
  WalletProvider
} from "@solana/wallet-adapter-react";
import { WalletModalProvider} from "@solana/wallet-adapter-react-ui";
import { Connection} from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";
import { useEffect, useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import dynamic from "next/dynamic";
import TokenDialog from "@/components/tokenDialog";
import TokenGrid from "@/components/tokenGrid";
import { toast } from "sonner";

export default function Home() {

  const rpcEndpoints = new Map<"mainnet-beta" | "devnet" , string>([
    ["devnet" , `https://solana-devnet.g.alchemy.com/v2/${process.env.NEXT_PUBLIC_ALCHEMY_API_KEY}` ],
    ["mainnet-beta" ,`https://solana-mainnet.g.alchemy.com/v2/${process.env.NEXT_PUBLIC_ALCHEMY_API_KEY}`]])

  const [network, setNetwork] = useState<"mainnet-beta" | "devnet" >("devnet");
  
  const endpoint = rpcEndpoints.get(network)

  if(!endpoint)return

  const connection = useMemo( () => new Connection(endpoint , "confirmed") , [endpoint] )

  useEffect( () => {toast(`Successfully connected to ${network}`)} , [endpoint])

  const WalletMultiButtonDynamic = dynamic(
        async () => (await import('@solana/wallet-adapter-react-ui')).WalletMultiButton,
        { ssr: false }
    )

  return (
    <>
     <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <nav className="flex justify-between items-center px-12 py-6 border-b"> 
                <h1 className="text-3xl font-semibold">
                AstroLaunch
                </h1>
                <div className="flex items-center gap-4">
                  <Select value={network} onValueChange={( val : "mainnet-beta" | "devnet") => setNetwork(val)}>
                  <SelectTrigger className="px-4 py-6">
                    <SelectValue placeholder="Select Network"/>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>
                        Networks
                      </SelectLabel>
                      <SelectItem value={"mainnet-beta"}>Mainnet</SelectItem>
                      <SelectItem value={"devnet"}>Devnet</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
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
                </div>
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
                <TokenGrid connection={connection} network={network} />
            </main>
        </WalletModalProvider>
      </WalletProvider>
     </ConnectionProvider>
    </>
  );
}
