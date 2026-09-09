"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function CounterUseState() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div className="container">
      <Button onClick={handleIncrement} className="button">
        Increment Value
      </Button>
      <div className="display">Current State = {count}</div>
    </div>
  );
}
