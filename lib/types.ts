
export interface Tokens {

    tokenName : string,
    symbol : string,
    mintAddress : string,
    supply : number
    tokenImage : string | undefined
}

export interface MetadataUri {
    name : string,
    symbol : string,
    image : string | undefined,
    description : string,
    attributes : []
}