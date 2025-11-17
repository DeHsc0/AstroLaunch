
import { MetadataUri } from "@/lib/types";
import { pinata } from "@/utils/config";
import { NextRequest, NextResponse } from "next/server";

async function POST (req : NextRequest) : Promise<NextResponse> {

    if (!req.headers.get("content-type")?.includes("form-data"))return NextResponse.json({
        message : "Invalid content type. Expected multipart/form-data." 
    } , { status : 415})

    const data = await req.formData();
    
    const file = data.get("tokenImage") as File
        
    const rawData : string = data.get("metadata") as string

    if(!rawData)return NextResponse.json({
        message : "Missing metadata feild"
    } , { status : 400})

    const parsedMetadata : MetadataUri = JSON.parse(rawData)

    let imageUrl : string | undefined

    if(file !== null){

        const { cid } = await pinata.upload.public.file(file)
        
        imageUrl = await pinata.gateways.public.convert(cid);      
   
    }

    parsedMetadata.image = imageUrl || ""
    
    const { cid } = await pinata.upload.public.json({...parsedMetadata})

    const metadataUri = await pinata.gateways.public.convert(cid)

    
    return NextResponse.json({ metadataUri}, { status: 200 }); 

}

export { POST }