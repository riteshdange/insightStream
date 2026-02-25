export type ChartType = 'bar' | 'line' | 'kpi';

export type TimeRangeKey = 'today'|'last_7_days'|'last_30_days' | 'this_month'  ;

export type WidgetSpec = {
    id?:string;
    title?:string;
    metricKey:string;
    dimensionKey:string;
    chartType:ChartType;
    timeRangeKey:TimeRangeKey
}

export type DashboardSpec = {
    title:string;
    widgets:WidgetSpec[];
}