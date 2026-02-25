export default function BarChart( {data}:any ) {
    console.log(data)
  return (
    <div>
      {data.map((item:any) => (
        <div key={item.region}>
          <strong>{item.region}</strong>
          <div
            style={{
              height: "10px",
              width: `${item._sum.amount}px`,
              background: "black",
              margin: "4px 0",
            }}
          />
          <span>{item._sum.amount}</span>
        </div>
      ))}
    </div>
  );
}