"use client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState, useEffect } from "react";

export default function DependencyUseEffect() {
  const [numA, setNumA] = useState(1);
  const [numB, setNumB] = useState(1);

  useEffect(() => {
    toast.dismiss();
    toast.info(`Sum ${numA} + ${numB} = ${numA + numB}`);
  }, [numA, numB]);

  return (
    <div className="two-container">
      <div className="two-buttons-wrapper">
        <div className="two-item-wrapper">
          <span className="two-label">A</span>
          <span className="two-value">{numA}</span>
          <Button variant="secondary" onClick={() => setNumA((a) => a + 1)}>
            Increment A
          </Button>
        </div>
        <div className="two-item-wrapper">
          <span className="two-label">B</span>
          <span className="two-value-tabular">{numB}</span>
          <Button variant="secondary" onClick={() => setNumB((b) => b + 1)}>
            Increment B
          </Button>
        </div>
      </div>
    </div>
  );
}
