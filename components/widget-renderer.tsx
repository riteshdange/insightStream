"use client";

import { useEffect, useState } from "react";
import { WidgetSpec } from "@/lib/types/dashboard";
import BarChart from "./charts/bar-chart";
import LineChart from "./charts/line-chart";
import KpiChart from "./charts/kpi-chart";
type AggregationResult = {
  [key: string]: any;
}[];


export default function WidgetRenderer({ widget }: { widget: WidgetSpec }) {
  const [response, setResponse] = useState<AggregationResult|null>(null);
  const [loading, setLoading] = useState(true);
    const { metricKey, dimensionKey ,timeRangeKey} = widget;


  useEffect(() => {
    const data = {
       metricKey,
      dimensionKey,
      timeRangeKey
    };
    fetch("/api/analytics/query", {
      method: "POST", // Specify the method
      headers: {
        "Content-Type": "application/json", // Inform the server the body format
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('DATA',data)
        setResponse(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err)
     setLoading(false);
    });
   
     

    console.log("Dashboard page loaded");
  }, [metricKey,dimensionKey]);
  if(loading) {
    return <div>Loading...</div>;
  }

  if(!response) {
    return <div>Error loading data</div>;
  }

     switch (widget.chartType) {
            case 'bar':
                
                return <BarChart data={response} />
          case 'line':
                
               return <LineChart data={response}  /> 
                
                case 'kpi':
                
                return <KpiChart data={response} />
            default:
                return <h1> Result Not found</h1>
        }
}
