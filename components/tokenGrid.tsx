"use client"
import { MetadataUri, Tokens } from "@/lib/types";
import { ExtensionType, getExtensionData, getExtensionTypes, getMetadataPointerState, getMint, getTokenMetadata, MetadataPointerLayout, TOKEN_2022_PROGRAM_ID } from "@solana/spl-token";
import { useWallet } from "@solana/wallet-adapter-react";
import { Connection, PublicKey} from "@solana/web3.js";
import { useEffect, useState } from "react";


function TokenGrid ( props : { connection : Connection }) {

    const wallet = useWallet()

    const [ tokens , setTokens] = useState<Tokens[] | undefined>()

    const fetchAcc = async () => {

        if(wallet.publicKey === null)return

        const acc = await props.connection.getParsedTokenAccountsByOwner( wallet.publicKey , { programId : TOKEN_2022_PROGRAM_ID })

       acc.value.map( async (e) => {

        const data = e.account.data.parsed

        const mintPub = new PublicKey(data.info.mint)

        // const mintAccounts = await getMint(props.connection , mintPub , undefined , TOKEN_2022_PROGRAM_ID)

        const tokenMetadata = await getTokenMetadata(props.connection , mintPub , undefined , TOKEN_2022_PROGRAM_ID)

        const supply = await (await props.connection.getTokenSupply(mintPub)).value.uiAmount

        if(tokenMetadata === null || supply === null)return

        const tokenUri = tokenMetadata.uri.split(",")

        const encryptedMetadata = tokenUri[tokenUri.length - 1]

        const stringifiedData  = atob(encryptedMetadata)

        const parsedData : MetadataUri = await JSON.parse(stringifiedData)

        setTokens( prev => [ ...(prev ?? []), { tokenName : tokenMetadata?.name , mintAddress : data.info.mint , supply : supply , symbol : tokenMetadata.symbol , tokenImage : parsedData.image || undefined } ])

       })

        return acc

    }

    useEffect( () => {
        fetchAcc()
    } , [wallet.publicKey])

    
    return (
        <div className=" grid grid-cols-3 gap-3">
            { tokens && tokens.map((e) => <div>
                

            </div>)}
        </div>
    )

}


export default TokenGrid