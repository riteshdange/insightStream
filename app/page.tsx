import Image from "next/image";
import WidgetRenderer from "@/components/widget-renderer";
import {type DashboardSpec} from "@/lib/types/dashboard"
import { DashboardSchema } from "@/lib/validation/dashboardSchema";

export default function Home() {

  const dashboardSpec:DashboardSpec = {
  title: "Revenue Overview",
  widgets: [
    {
      metricKey: "total_revenue",
      dimensionKey: "region",
      chartType:'kpi',
      timeRangeKey:'last_30_days'
    },
  ],
};

const parsed = DashboardSchema.safeParse(dashboardSpec)

if(!parsed.success){
  return <>Invalid Dashboard spec</>
}
const spec = parsed.data;
  return (
    <div>
      <h1>Welcome to Dashboard</h1>
      {spec.widgets.map((widgets,index)=>{
        return (
          <WidgetRenderer key={index} widget={widgets}/>
        )
      })}
    </div>
  );
}
