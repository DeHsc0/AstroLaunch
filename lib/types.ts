import z from "zod"
import { TokenCreationSchema } from "./zod"

export type TokenCreationData = z.infer<typeof TokenCreationSchema>

export interface Tokens {

    tokenName : string,
    symbol : string,
    description : string
    mintAddress : string,
    supply : number
    tokenImage : string | undefined
}

export interface MetadataUri {
    name : string,
    symbol : string,
    image ?: string,
    description : string,
    attributes : []
}