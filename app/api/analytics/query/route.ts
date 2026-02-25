import prisma from '@/lib/prisma'
import {type MetricKey,metric } from '@/lib/semantic/metrics';
import {type DimentionKey,dimensions} from '@/lib/semantic/dimensions';
import { NextResponse,NextRequest } from "next/server";
import { QuerySchema } from '@/lib/schema/order';
import { timeRanges } from '@/lib/semantic/timeRange';
import { TimeRangeKey } from '@/lib/types/dashboard';

export async function POST(_req: NextRequest){
    const body = await _req.json();

    const response = QuerySchema.safeParse(body);

    if(!response.success){
        return NextResponse.json({ error: "Invalid types of Payload" }, { status: 400 });
    }


    
    const startDate = timeRanges[body.timeRangeKey as TimeRangeKey]();

    const dimensionDef = dimensions[body.dimensionKey as DimentionKey];
    const metricDef = metric[body.metricKey as MetricKey];

    if(!metricDef || !dimensionDef){
        return NextResponse.json({ error: "Unauthorized metric/dimension" }, { status: 400 });
}

if (metricDef.model !== dimensionDef.model) {
  return NextResponse.json({ error: "Model mismatch" }, { status: 400 });
}
    

 const result = await prisma.order.groupBy({
        by:[dimensionDef.field],
        where:{
            createdAt:{
                gte:startDate
            }
        },
        _sum:{
            [metricDef.field]:true 
        }
    })

    return NextResponse.json(result)
}