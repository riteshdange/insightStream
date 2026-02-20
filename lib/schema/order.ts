import {z} from 'zod';

export const QuerySchema = z.object({
    metricKey:z.string(),
    dimensionKey:z.string()

})

