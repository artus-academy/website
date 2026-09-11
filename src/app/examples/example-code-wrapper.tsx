"use client";

import React, { useState, useEffect } from "react";
import { Code, Github, ScrollText, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { codeToHtml } from "shiki";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/blog/CopyButton";
import Link from "next/link";

interface ExampleCodeWrapperProps {
  title: string;
  code: string;
  path: string;
  blogUrl?: string;
  youtubeUrl?: string;
  isMinimal?: boolean;
  children: React.ReactNode;
}

export function ExampleCodeWrapper({
  title,
  code,
  blogUrl,
  youtubeUrl,
  path,
  isMinimal,
  children,
}: ExampleCodeWrapperProps) {
  const [highlightedHtml, setHighlightedHtml] = useState<string>("");
  const [isLargeScreen, setIsLargeScreen] = useState(true);

  useEffect(() => {
    const checkScreen = () => {
      setIsLargeScreen(window.innerWidth >= 900);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    let active = true;
    async function highlight() {
      try {
        const html = await codeToHtml(code, {
          lang: "tsx",
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
          defaultColor: false,
        });
        if (active) {
          setHighlightedHtml(html);
        }
      } catch (err) {
        console.error("Failed to highlight code with shiki:", err);
      }
    }
    if (code) {
      highlight();
    }
    return () => {
      active = false;
    };
  }, [code]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      {children}

      {!isMinimal && (
        /* Floating button-group */
        <div className="absolute bottom-9 z-20 flex w-full justify-center px-0 md:px-4 pointer-events-none">
          <Sheet>
            <div className="pointer-events-auto flex items-center overflow-hidden rounded-full border border-border/60 bg-background/80 p-0.5 shadow-lg backdrop-blur-md transition-all">
              {blogUrl && (
                <Button
                  size="sm"
                  variant="ghost"
                  asChild
                  className="cursor-pointer gap-1 md:gap-2 rounded-full px-1 md:px-4 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Link href={blogUrl}>
                    <ScrollText className="h-3.5 w-3.5" />
                    <span>Read blog</span>
                  </Link>
                </Button>
              )}
              {youtubeUrl && (
                <Button
                  size="sm"
                  variant="ghost"
                  asChild
                  className="cursor-pointer gap-1 md:gap-2 rounded-full px-1 md:px-4 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Link
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube className="h-4 w-4 text-red-500" />
                    <span>Watch video</span>
                  </Link>
                </Button>
              )}
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="cursor-pointer gap-1 md:gap-2 rounded-full px-1 md:px-4 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Code className="h-3.5 w-3.5 text-cyan-500" />
                  <span>View code</span>
                </Button>
              </SheetTrigger>
            </div>

            <SheetContent
              side={isLargeScreen ? "right" : "bottom"}
              className={cn(
                "flex w-full flex-col bg-background/95 p-6 gap-0 backdrop-blur-md transition-all duration-300 z-50",
                isLargeScreen
                  ? "h-full w-full max-w-2xl border-l border-border/40 sm:max-w-2xl"
                  : "h-[80dvh] max-h-[90vh] rounded-t-2xl border-t border-border/40",
              )}
            >
              <SheetHeader className="p-0">
                <SheetDescription className="sr-only">
                  Source code for the {title} component
                </SheetDescription>
                <SheetTitle className="text-foreground text-lg font-bold flex items-center justify-between">
                  <span>
                    {title}{" "}
                    <span className="text-sm font-normal text-muted-foreground">
                      (source code)
                    </span>
                  </span>
                </SheetTitle>
              </SheetHeader>
              <Link
                href={`https://github.com/artus-academy/website/blob/master/src/examples/${path}/example.tsx`}
                rel="noreferrer noopener"
                target="_blank"
                className="flex gap-1 text-muted-foreground text-sm py-3 underline transition-colors hover:text-primary"
              >
                View on code on <Github className="size-4" /> Github
              </Link>
              <div className="code-block-wrapper group relative my-0 pt-0 flex-1 overflow-hidden border border-border/60">
                <div className="absolute right-3 top-3 flex items-center gap-2 z-20">
                  <CopyButton code={code} />
                  <span className="text-[10px] font-mono text-muted-foreground uppercase bg-muted/50 px-2 py-1 rounded">
                    tsx
                  </span>
                </div>
                {highlightedHtml ? (
                  <div
                    className="h-full min-h-full overflow-auto text-xs leading-relaxed [&_pre]:min-h-full [&_.shiki]:min-h-full"
                    dangerouslySetInnerHTML={{ __html: highlightedHtml }}
                  />
                ) : (
                  <pre className="h-full min-h-full overflow-auto p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-muted-foreground select-text">
                    <code>{code}</code>
                  </pre>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      )}
    </div>
  );
}
