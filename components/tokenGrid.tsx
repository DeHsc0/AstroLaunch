"use client"
import { Tokens } from "@/lib/types";
import { getTokenMetadata, TOKEN_2022_PROGRAM_ID } from "@solana/spl-token";
import { useWallet } from "@solana/wallet-adapter-react";
import { Connection, PublicKey} from "@solana/web3.js";
import { useEffect, useState } from "react";
import { TokenIcon } from '@web3icons/react'
import { Copy } from "lucide-react";
import { toast } from "sonner"

function TokenGrid ( props : { connection : Connection , network : "mainnet-beta" | "devnet" }) {

    const wallet = useWallet()

    const [ tokens , setTokens] = useState<Tokens[] | undefined>()

    const handleCopyMint =async (text : string) => {

        try{
            await navigator.clipboard.writeText(text)
            toast("Mint address copied to clipboard!")
        }
        catch(err){
            toast("Failed to Copy")            
        }

    }

    const fetchAcc = async () => {

        if(wallet.publicKey === null)return

        const acc = await props.connection.getParsedTokenAccountsByOwner( wallet.publicKey , { programId : TOKEN_2022_PROGRAM_ID })

        acc.value.map( async (e) => {

        const data = e.account.data.parsed

        const mintPub = new PublicKey(data.info.mint)

        const tokenMetadata = await getTokenMetadata(props.connection , mintPub , undefined , TOKEN_2022_PROGRAM_ID)

        const supply = (await props.connection.getTokenSupply(mintPub)).value.uiAmount

        if(tokenMetadata === null || supply === null )return

        const response = await fetch(tokenMetadata.uri , { method : "GET"})

        const metadataUri = await response.json()

        const imageUrl = metadataUri.image

        setTokens( prev => [ ...(prev ?? []), { tokenName : tokenMetadata.name , mintAddress : tokenMetadata.mint.toBase58() , description : "" , supply : supply , symbol : tokenMetadata.symbol , tokenImage : imageUrl } ])
       
    })

        return 

    }

    useEffect( () => {
        
        setTokens(() => undefined)

        fetchAcc()
    
    } , [wallet.publicKey , props.network])

    
    return (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 my-5">
            { tokens && tokens.map((el , index) => <div key={index} className="border border-white rounded-2xl  px-4 py-6 flex">
                <div className="flex gap-6 font-bold w-full">
                    <div className="flex flex-col gap-2">
                        {el.tokenImage && el.tokenImage !== "" ? <img className="w-32 rounded-2xl" src={el.tokenImage} /> : <TokenIcon symbol="sol" variant="branded" size="64" />}
                        <div>
                            <h1 className="text-xl text-muted-foreground text-center font-bold font-mono ">
                                ${el.symbol}
                            </h1>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                        <div>
                            <h1 className="text-3xl">
                                {el.tokenName}
                            </h1>
                            <p className="text-sm text-muted-foreground">{el.description}</p>
                        </div>
                        <div className="flex w-full justify-between">
                            <h1>
                                Total Supply
                            </h1>
                            <h1>
                                {el.supply}
                            </h1>
                        </div>
                        <div className="flex justify-between items-center">
                            <h1>
                                Mint Address 
                            </h1>
                            <a className="block max-w-[180px] truncate font-mono text-sm hover:underline underline-offset-2 hover:text-muted-foreground" href={`https://explorer.solana.com/address/${el.mintAddress}`}>{el.mintAddress}</a>
                            <Copy className="hover:text-muted-foreground hover:cursor-pointer" onClick={() => handleCopyMint(el.mintAddress)}/>
                        </div>
                    </div>
                </div>                

            </div>)}
        </div>
    )

}


export default TokenGrid