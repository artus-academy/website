"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { RefreshCcw } from "lucide-react";

export function ExamplesFrame({ url, id }: { url: string; id?: string }) {
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="">
      <span className="font-bold">Live example:</span>

      <div className="relative w-full h-100 rounded-xl overflow-hidden shadow-sm border border-slate-200 mx-auto">
        <Button
          size={"icon"}
          onClick={() => setRefresh((r) => r + 1)}
          className="absolute top-3 right-3 z-10"
        >
          <RefreshCcw />
        </Button>
        <iframe
          id={`example-frame-${id}`}
          width="100%"
          height="100%"
          src={`${url}?mode=minimal&state=${refresh}`}
          title="Live example"
          frameBorder="0"
        ></iframe>
      </div>
      <div className="w-full text-center ">
        <Link
          className="text-sm font-light text-muted-foreground"
          rel="noreferrer noopener"
          target="_blank"
          href={url}
        >
          {url}
        </Link>
      </div>
    </div>
  );
}
