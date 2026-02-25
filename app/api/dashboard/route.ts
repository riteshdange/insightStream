import { generatedashboard } from "@/lib/genAI/dashboardGenerator";
import { DashboardSchema } from "@/lib/validation/dashboardSchema";
import { NextResponse,NextRequest } from "next/server";

export async function GET(_req:NextRequest){
      const searchParams = _req.nextUrl.searchParams;
  const userPrompt = searchParams.get('userPrompt');
  if(!userPrompt){
    return NextResponse.json('Invalid Input')
  }
  const dashboardSpec = await generatedashboard(userPrompt)
    return NextResponse.json({data:dashboardSpec})
}