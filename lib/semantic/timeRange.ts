export const timeRanges={
    today:()=>{
        const date = new Date();
        return new Date(date.getFullYear(),date.getMonth(),date.getDate());
    },
    last_7_days:()=>{
        const date = new Date();
        date.setDate(date.getDate() - 7);
        return date;
    },
    last_30_days:()=>{
        const date = new Date();
        date.setDate(date.getDate()-30);
        return date;
    },
    this_month:()=>{
        const now = new Date();
        return new Date(now.getFullYear(),now.getMonth(),1);
    },
}