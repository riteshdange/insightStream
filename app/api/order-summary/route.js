import  prisma  from "@/lib/prisma"; // Import the singleton, don't "new" it here
import { NextResponse } from "next/server";

export async function GET(){
    const result = await prisma.order.groupBy({
        by:['region'],
        _sum:{
            amount:true 
        }
    })

    return NextResponse.json(result)
}