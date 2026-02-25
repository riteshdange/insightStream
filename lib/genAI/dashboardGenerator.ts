
import { metric } from '../semantic/metrics';
import { dimensions } from '../semantic/dimensions';
import {generateFromAI} from './aiProvider';
import { ChartType,TimeRangeKey } from '../types/dashboard';
import { DashboardSchema } from '../validation/dashboardSchema';

const allowedMetrics = Object.keys(metric).join("\n- ");
const allowedDimensions = Object.keys(dimensions).join("\n- ");

export async function generatedashboard(userPrompt:string){

    const systemPrompt= `You are an analytics assistant.
Return ONLY valid JSON in this format:

{
  "title": string,
  "widgets": [
    {
      "metricKey": "total_revenue",
      "dimensionKey": "region",
      "chartType": "bar",
      "timeRangeKey": "last_30_days"
    }
  ]
}

Allowed metricKey: ${allowedMetrics}
Allowed dimensionKey: ${allowedDimensions}
Allowed chartType: bar | line | kpi
Allowed timeRangeKey: today | last_7_days | last_30_days | this_month
Do not explain anything.
`;

    const rawText = await generateFromAI( systemPrompt, userPrompt );
    const parsed = JSON.parse(rawText);
    console.log('PARSED',parsed)
    const validated = DashboardSchema.safeParse(parsed);
    if(!validated.success){
        throw new Error('Invalid AI Response')
    }

    return parsed;

}