import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileSkeleton() {
  return (
    <div className="relative min-h-screen py-10 md:py-16 px-4 sm:px-6 bg-linear-to-b from-background via-muted/30 to-background flex flex-col items-center overflow-x-hidden">
      {/* Background ambient glow skeleton */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-primary/5 blur-3xl rounded-full pointer-events-none -z-10" />

      <main className="w-full max-w-4xl space-y-10">
        {/* ---------------- PROFILE HEADER SKELETON ---------------- */}
        <div className="rounded-3xl border bg-card/80 backdrop-blur p-6 md:p-8 shadow-xs flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <Skeleton className="size-24 rounded-full shrink-0" />

          <div className="space-y-3 flex-1 w-full flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2">
              <Skeleton className="h-7 w-44 rounded-lg" />
              <Skeleton className="h-5 w-28 rounded-full" />
            </div>

            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-32 rounded-md" />
              <Skeleton className="h-4 w-24 rounded-md" />
            </div>

            <Skeleton className="h-4 w-full max-w-md rounded-md" />
            <Skeleton className="h-4 w-3/4 max-w-sm rounded-md" />
          </div>

          <Skeleton className="h-9 w-32 rounded-full shrink-0" />
        </div>

        {/* ---------------- SECTION 1: EXAMPLES GRID SKELETON ---------------- */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Skeleton className="size-7 rounded-lg" />
              <Skeleton className="h-6 w-48 rounded-md" />
            </div>
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="rounded-2xl border bg-card/90 backdrop-blur p-5 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-9 rounded-xl shrink-0" />
                    <div className="space-y-1.5 flex-1">
                      <Skeleton className="h-3 w-20 rounded-xs" />
                      <Skeleton className="h-5 w-36 rounded-md" />
                    </div>
                  </div>
                  <Skeleton className="h-3.5 w-full rounded-md" />
                  <Skeleton className="h-3.5 w-4/5 rounded-md" />
                </div>

                <div className="pt-2 grid grid-cols-2 gap-2 border-t border-border/50">
                  <Skeleton className="h-8 w-full rounded-xl" />
                  <Skeleton className="h-8 w-full rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- SECTION 2: COURSES GRID SKELETON ---------------- */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Skeleton className="size-7 rounded-lg" />
              <Skeleton className="h-6 w-44 rounded-md" />
            </div>
            <Skeleton className="h-4 w-20 rounded-md" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border bg-card/90 backdrop-blur p-5 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="size-9 rounded-xl" />
                    <Skeleton className="h-4 w-16 rounded-full" />
                  </div>
                  <div className="space-y-1.5">
                    <Skeleton className="h-5 w-32 rounded-md" />
                    <Skeleton className="h-3 w-20 rounded-xs" />
                  </div>
                  <Skeleton className="h-3.5 w-full rounded-md" />
                </div>

                <Skeleton className="h-8 w-full rounded-xl" />
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- SECTION 3: SOCIAL MEDIA GRID SKELETON ---------------- */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Skeleton className="size-7 rounded-lg" />
              <Skeleton className="h-6 w-40 rounded-md" />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="rounded-2xl border bg-card/80 backdrop-blur p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Skeleton className="size-9 rounded-xl" />
                  <Skeleton className="size-3.5 rounded-xs" />
                </div>
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-24 rounded-md" />
                  <Skeleton className="h-3 w-20 rounded-xs" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- FOOTER SKELETON ---------------- */}
        <div className="text-center pt-8 pb-4 border-t flex justify-center">
          <Skeleton className="h-4 w-64 rounded-md" />
        </div>
      </main>
    </div>
  );
}
