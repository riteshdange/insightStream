export type MetricKey = 'total_revenue';

export const metric = {
    total_revenue:{
        label:"Total Revenue",
        model:"order",
        aggregation:"sum",
        field:"amount"
    }
}