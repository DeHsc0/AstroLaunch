
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label" 
import { TokenCreationSchema } from "@/lib/zod";
import { zodResolver } from "@hookform/resolvers/zod"
import { useRef, useState } from "react";

import { useForm } from "react-hook-form"
import z from "zod";
import { Textarea } from "./ui/textarea";
import { Connection, Keypair, SystemProgram, Transaction } from "@solana/web3.js";
import { useWallet } from "@solana/wallet-adapter-react";
import { ExtensionType, LENGTH_SIZE, TOKEN_2022_PROGRAM_ID , TYPE_SIZE, createInitializeMetadataPointerInstruction,  createInitializeMintInstruction, getMintLen} from "@solana/spl-token"
import { createInitializeInstruction, pack, TokenMetadata } from "@solana/spl-token-metadata";

function TokenDialog ( props : {
    connection : Connection
}) {

    type TokenCreationData = z.infer<typeof TokenCreationSchema>

    const { register , handleSubmit , reset , formState : {errors}} = useForm<TokenCreationData>({resolver : zodResolver(TokenCreationSchema)})

    const fileInputRef = useRef<null | HTMLInputElement>(null)

    const wallet = useWallet()

    const [ tokenImage , setTokenImage] = useState< {
        url : string,
        file : File 
    } | undefined>()

    const onSubmit = async (data : TokenCreationData  ) => {

        try{

            if(!wallet.publicKey) return console.log("alert : Please connect your wallet")

            const mint = Keypair.generate();
            
            const metadataObj = {
                name : data.tokenName,
                symbol : data.symbol,
                desciption : data.description,
                image : tokenImage?.url || "", 
                attributes : []
            }

            const metadataStr = JSON.stringify(metadataObj)

            const base64Metadata = btoa(metadataStr)
            
            const metadata: TokenMetadata = {
                mint: mint.publicKey,
                name: data.tokenName,
                symbol: data.symbol,
                uri: `data:application/json;base64,${base64Metadata}`,
                additionalMetadata: [["description", data.description || ""]]
            };

            const metadataLen = pack(metadata).length;

            const metadataExtension = TYPE_SIZE + LENGTH_SIZE;

            const spaceWithoutMetadataExtension = getMintLen([
            ExtensionType.MetadataPointer
            ]);

            const lamportsForMint = await props.connection.getMinimumBalanceForRentExemption(
            spaceWithoutMetadataExtension + metadataLen + metadataExtension
            );

            const createMintAccountIx = SystemProgram.createAccount({
            fromPubkey: wallet.publicKey,
            newAccountPubkey: mint.publicKey,
            space: spaceWithoutMetadataExtension,
            lamports: lamportsForMint,
            programId: TOKEN_2022_PROGRAM_ID
            });

            const initializeMetadataPointerIx = createInitializeMetadataPointerInstruction(
                mint.publicKey,
                wallet.publicKey, 
                mint.publicKey, 
                TOKEN_2022_PROGRAM_ID
            );

            const initializeMintIx = createInitializeMintInstruction(
                mint.publicKey, 
                data.decimals, 
                wallet.publicKey, 
                wallet.publicKey, 
                TOKEN_2022_PROGRAM_ID
            );

            const initializeMetadataIx = createInitializeInstruction({
                programId: TOKEN_2022_PROGRAM_ID,
                mint: mint.publicKey,
                metadata: mint.publicKey,
                mintAuthority: wallet.publicKey,
                name: data.tokenName,
                symbol: data.symbol,
                uri: metadata.uri,
                updateAuthority: wallet.publicKey,
            });

            

            const tx = new Transaction({ 
                feePayer : wallet.publicKey,
                recentBlockhash : (await props.connection.getRecentBlockhash()).blockhash
            }).add(
                createMintAccountIx,
                initializeMetadataPointerIx,
                initializeMintIx,
                initializeMetadataIx
            );

            tx.partialSign(mint)

            if(!wallet.wallet)return 

            await wallet.sendTransaction( tx , props.connection)

            console.log("Mint Address:", mint.publicKey.toBase58());

            }
            catch(e){
                console.error(e) // alert
            }

    }



    const handleFileChange = (e : React.ChangeEvent<HTMLInputElement>) => {

        const file = e.target.files

        if(!file)return

        const imageUrl = URL.createObjectURL(file[0])     
        
        setTokenImage({ url : imageUrl , file : file[0]})
        
    } 

    const handleDialogClose = () => {
        setTokenImage(() => undefined)
        reset()
    }
    
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button size={"lg"} className="font-semibold">
                    Create a Token
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        Create a Token
                    </DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create your token 
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit , (e) => console.error(e))} className="flex flex-col gap-3">
                    <div className="flex flex-col gap-2">
                        <Label>Token Image (Optional)</Label>
                        <div className="flex gap-5">
                            <div className={`w-24 h-24 border-2 ${ tokenImage && tokenImage.url ? "" : "border-white"} rounded-2xl `}>
                                { tokenImage ? <img src={tokenImage.url} className="rounded-2xl" /> : undefined}
                            </div>
                            <div onClick={
                                () => {
                                    if(!fileInputRef.current)return
                                    fileInputRef.current.click()
                                }
                                } className="border-2 border-dashed hover:border-white hover:duration-300 cursor-pointer flex justify-center items-center text-center h-full flex-2 rounded-md">
                                <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleFileChange}/>                                
                                <p className="text-sm px-4 text-muted-foreground select-none ">
                                    Click to upload image PNG, JPG up to 5MB
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-8">
                        <div className="flex flex-col space-y-3">
                            <Label>Token Name*</Label>
                            <Input {...register("tokenName")} placeholder="eg.Solana" />
                        </div>
                        <div className="flex flex-col space-y-3">
                            <Label>Symbol*</Label>
                            <Input {...register("symbol")} placeholder="eg.SOL" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-3">
                        <Label>
                            Description (Optional)
                        </Label>
                        <Textarea {...register("description")}/>
                    </div>

                    <div className="flex gap-8">
                        <div className="flex flex-col space-y-3">
                            <Label>Token Supply*</Label>
                            <Input {...register("initialSupply")} type="number" placeholder="eg., 1000000" />
                        </div>
                        <div className="flex flex-col space-y-3">
                            <Label>Decimals*</Label>
                            <Input {...register("decimals")} type="number" placeholder="0-9" />
                        </div>
                    </div>

                    <div className="flex justify-between gap-8">
                        <Button type="submit" size={"lg"} className="flex-2">
                            Create Token
                        </Button>
                        <DialogClose asChild>
                            <Button onClick={handleDialogClose} variant={"destructive"} size={"lg"} className="flex-2">
                                Cancel
                            </Button>
                        </DialogClose> 
                    </div>

                </form>
            </DialogContent>
        </Dialog>
    )
}

export default TokenDialog