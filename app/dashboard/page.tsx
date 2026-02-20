"use client";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [response, setResponse] = useState< { message: string } | null >(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/order-summary")
      .then((res) => res.json())
      .then((data) => {
        setResponse(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching data:", err));
    setLoading(false);

    console.log("Dashboard page loaded");
  }, []);

  if(loading) {
    return <div>Loading...</div>;
  }

  if(!response) {
    return <div>Error loading data</div>;
  }

  return (
    <div>
      <h1>Welcome to Dashboard page - {response?.message}</h1>
    </div>
  );
}
