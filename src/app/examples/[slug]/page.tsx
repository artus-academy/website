import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { examples } from "../data";
import styles from "./page.module.css";
import { cn } from "@/lib/utils";
import { JetBrains_Mono } from "next/font/google";
import { ExampleCodeWrapper } from "../example-code-wrapper";
import type { Metadata } from "next";

type Props = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    mode?: string;
  }>;
};

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return examples.map((example) => ({
    slug: example.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const example = examples.find((e) => e.slug === slug);

  if (!example) {
    return {
      title: "Example Not Found",
    };
  }

  const title = `${example.title} • ArtUs Academy`;
  const description =
    example.description ??
    `Interactive ${example.title} React example with live demo and source code.`;
  const canonical = `https://artusacademy.com/examples/${example.slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical,
    },
  };
}

export default async function ExamplePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { mode } = await searchParams;

  const isMinimal = mode === "minimal";
  const currentIndex = examples.findIndex((example) => example.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const example = examples[currentIndex];
  const Icon = example.Icon;
  const prevExample = currentIndex > 0 ? examples[currentIndex - 1] : null;
  const nextExample =
    currentIndex < examples.length - 1 ? examples[currentIndex + 1] : null;

  let code = "";
  try {
    const codeFilePath = path.join(
      process.cwd(),
      "src",
      "examples",
      example.path,
      "example.tsx",
    );
    code = fs.readFileSync(codeFilePath, "utf8");
  } catch (err) {
    console.error(`Could not read example code file for ${example.slug}:`, err);
  }

  const ExampleComponent = await import(
    `../../../examples/${example.path}/container`
  ).then((module) => module.default);

  return (
    <div
      className={cn(
        styles.bgcontainer,
        jetBrainsMono.className,
        "w-full relative flex flex-1 flex-col items-center justify-center overflow-hidden p-4 md:p-12",
        isMinimal ? "h-svh pt-0" : "h-[calc(100svh-4rem)] pt-16",
      )}
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-87.5 w-87.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[100px]" />

      <ExampleCodeWrapper
        title={example.title}
        code={code}
        path={example.path}
        blogUrl={example.blogUrl}
        youtubeUrl={example.youtubeUrl}
        isMinimal={isMinimal}
      >
        <div className="flex flex-col justify-between items-center h-full w-full px-4">
          {!isMinimal ? (
            <h1 className="text-xl md:text-3xl font-bold text-muted-foreground/50 pt-4 flex items-center justify-center gap-3">
              {Icon && <Icon className="size-7 text-muted-foreground/50" />}
              <span>{example.title}</span>
            </h1>
          ) : (
            <div />
          )}

          <ExampleComponent />

          {!isMinimal ? (
            /* Bottom Pagination Links */
            <div className="w-full flex items-center justify-between pb-2 z-10">
              {prevExample ? (
                <Link
                  href={`/examples/${prevExample.slug}`}
                  className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  <span className="hidden sm:inline">{prevExample.title}</span>
                  <span className="sm:hidden">Prev</span>
                </Link>
              ) : (
                <div />
              )}

              {nextExample ? (
                <Link
                  href={`/examples/${nextExample.slug}`}
                  className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span className="hidden sm:inline">{nextExample.title}</span>
                  <span className="sm:hidden">Next</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          ) : (
            <div />
          )}
        </div>
      </ExampleCodeWrapper>
    </div>
  );
}
