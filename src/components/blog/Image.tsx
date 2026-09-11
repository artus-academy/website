"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function ImageMdx(props: {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}) {
  const imageElement = (
    <img
      className={cn(
        "cursor-zoom-in hover:opacity-95 transition-opacity duration-200",
        props.className,
      )}
      src={props.src}
      alt={props.alt}
    />
  );

  return (
    <Dialog>
      <DialogTrigger asChild>
        {props.title !== undefined ? (
          <figure className="cursor-pointer group">
            {imageElement}
            <figcaption className="text-center mt-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              {props.title}
            </figcaption>
          </figure>
        ) : (
          imageElement
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-[95vw] w-[95vw] max-h-[95vh] p-3 sm:p-5 bg-background/95 backdrop-blur-md border border-border shadow-2xl flex flex-col items-center justify-center rounded-2xl overflow-hidden">
        <DialogTitle>
          {props.title || props.alt || "Enlarged Image"}
        </DialogTitle>
        <DialogDescription className="sr-only">
          Enlaged image of {props.title || props.alt || "blog image"}
        </DialogDescription>
        <div className="relative w-full max-h-[88vh] flex flex-col items-center justify-center overflow-hidden pt-4">
          <img
            src={props.src}
            alt={props.alt}
            className="w-full max-h-[80vh] object-contain rounded-lg shadow-md bg-stone-900"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
