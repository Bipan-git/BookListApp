import React, { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimerString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div
      style={{
        paddding: 10,
        border: "1px solid #ddd",
        borderRadius: 8,
        width: 200,
        textAlign: "center",
      }}
    >
      <h3>live Clock</h3>
      <p>{time}</p>
    </div>
  );
}
