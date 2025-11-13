
import { pinata } from "@/utils/config";
import { NextRequest, NextResponse } from "next/server";

async function POST (req : NextRequest) {

    const data = await req.formData();
    
    const file: File | null = data.get("tokenImage") as unknown as File;
    
    const { cid } = await pinata.upload.public.file(file)
    
    const url = await pinata.gateways.public.convert(cid);
    
    return NextResponse.json(url, { status: 200 });

}

export { POST }