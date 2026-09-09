import Link from "next/link";
import { examples } from "./data";
import { Card, CardContent } from "@/components/ui/card";
import { Code, ChevronRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { JetBrains_Mono } from "next/font/google";
import type { Metadata } from "next";
import styles from "./[slug]/page.module.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Interactive React Examples & Code Snippets",
  description:
    "Go through interactive implementations of common React hooks like useState and useEffect with live demos and the source code.",
  openGraph: {
    title: "Interactive React Examples & Code Snippets",
    description:
      "Explore interactive implementations of common React hooks like useState and useEffect with live demos and the source code.",
    url: "https://artusacademy.com/examples",
  },
  twitter: {
    card: "summary_large_image",
    title: "Interactive React Examples • ArtUs Academy",
    description:
      "Explore interactive implementations of common React hooks like useState and useEffect.",
  },
  alternates: {
    canonical: "https://artusacademy.com/examples",
  },
};

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export default function ExamplesPage() {
  return (
    <div
      className={cn(
        styles.bgcontainer,
        jetBrainsMono.className,
        "w-full min-h-[calc(100svh-4rem)] pt-16 pb-12 relative flex flex-col items-center justify-center overflow-hidden p-4 md:p-12",
      )}
    >
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center gap-6">
        <Card className="relative z-10 w-full border border-purple-500/25 bg-background/70 shadow-2xl shadow-purple-500/10 backdrop-blur-xl transition-all duration-300 rounded-2xl overflow-hidden">
          <CardContent className="flex flex-col items-center justify-center gap-6 px-6 py-8">
            {/* Header Badge & Logo */}
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shadow-inner">
                <Image
                  src="/logo.png"
                  alt="ArtUs Academy logo"
                  width={100}
                  height={100}
                  className="p-1 dark:invert-100 dark:saturate-0 dark:brightness-200"
                />
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-[10px] font-bold text-white shadow-md">
                  <Code className="size-3" />
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="inline-flex items-center gap-1.5 self-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-0.5 text-xs font-semibold text-purple-400">
                  <Sparkles className="size-3" />
                  <span>Interactive Playground</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  React Examples
                </h1>
                <p className="text-xs text-muted-foreground">
                  Hands-on hook implementations by{" "}
                  <a
                    href="https://artusacademy.com"
                    className="font-semibold text-primary underline underline-offset-2 hover:text-purple-400 transition-colors"
                  >
                    ArtUs Academy
                  </a>
                </p>
              </div>
            </div>

            {/* List of Examples */}
            <div className="flex flex-col gap-3.5 w-full mt-2">
              {examples.map((example) => {
                const Icon = example.Icon;
                return (
                  <Link
                    key={example.slug}
                    href={`/examples/${example.slug}`}
                    className="group relative flex items-center justify-between gap-4 p-4 rounded-xl border border-border/50 bg-secondary/20 hover:bg-purple-500/10 hover:border-purple-500/40 transition-all duration-200 text-left shadow-xs"
                  >
                    <div className="flex items-start gap-3.5">
                      {Icon && (
                        <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 shrink-0 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-200">
                          <Icon className="size-4" />
                        </div>
                      )}

                      <div className="flex flex-col gap-0.5">
                        <h2 className="text-sm font-bold text-foreground group-hover:text-purple-400 transition-colors">
                          {example.title}
                        </h2>
                        {example.description && (
                          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                            {example.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <ChevronRight className="size-4 text-muted-foreground shrink-0 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-200" />
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
