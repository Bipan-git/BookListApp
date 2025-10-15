import React, { useState, useEffect } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div
      style={{
        border: "2px solid #333",
        borderRadius: 10,
        padding: 20,
        margin: 20,
        textAlign: "center",
        fontSize: "24px",
        fontWeight: "bold",
      }}
    >
      <h2>Timer</h2>
      <p>Seconds: {seconds}</p>
    </div>
  );
}
