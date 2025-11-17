"use client"
import { Connection } from '@solana/web3.js'
import TokenDialog from './tokenDialog'
import TokenGrid from './tokenGrid'
import dynamic from 'next/dynamic'

const Dashboard = ( props : { connection : Connection}) => {    

    const WalletMultiButtonDynamic = dynamic(
        async () => (await import('@solana/wallet-adapter-react-ui')).WalletMultiButton,
        { ssr: false }
    )
    
    return (
      <>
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
                    <TokenDialog connection={props.connection}/>
                </div>
                <TokenGrid connection={props.connection} ></TokenGrid>
            </main>
        </>
    )

}

export default Dashboard