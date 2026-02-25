import {z} from 'zod';
import {metric} from "@/lib/semantic/metrics";
import {dimensions} from "@/lib/semantic/dimensions";

export const WidgetSchema = z.object(
{
      metricKey: z.enum(Object.keys(metric) as [string, ...string[]]),
      dimensionKey: z.enum(Object.keys(dimensions) as [string, ...string[]]),
      chartType: z.enum(["bar", "line", "kpi"]),
      timeRangeKey:z.enum([ "today","last_7_days",
  "last_30_days",
  "this_month"])
    }
)
export const DashboardSchema = z.object({
    title:z.string(),
    widgets:z.array(WidgetSchema)

})