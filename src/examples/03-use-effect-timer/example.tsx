"use client";
import { useState, useEffect } from "react";

export default function TimerUseEffect() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(intervalId);
  });

  return (
    <div className="container">
      <div className="footer-text">
        Uses <code className="code">useEffect</code> to spin up and clean up an
        interval timer.
      </div>

      <div className="iwrapper">
        <span className="value">{seconds}s</span>
      </div>
    </div>
  );
}
