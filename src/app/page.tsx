"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "50px",
        fontFamily: "Arial",
        background: "#000",
        color: "#0f0",
      }}
    >
      <div>
        <h1>Digital Clock ⏰</h1>
        <p>{time}</p>
      </div>
    </div>
  );
}