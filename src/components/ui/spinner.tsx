import { cn } from "@/lib/utils";

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <div className="absolute h-full w-full rounded-full border-2 border-primary/20" />
      <div className="h-full w-full rounded-full border-2 border-t-primary animate-spin" />
    </div>
  );
}

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-500">
      <div className="relative mb-4 h-12 w-12 sm:h-16 sm:w-16">
        <Spinner className="h-full w-full" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-2 w-2 sm:h-3 sm:w-3 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
      <div className="text-xs sm:text-sm font-black tracking-widest text-primary animate-pulse uppercase">
        Precision
      </div>
    </div>
  );
}

export function CenteredSpinner({ message }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 w-full min-h-[200px] animate-in fade-in duration-300">
      <div className="relative h-10 w-10 sm:h-12 sm:w-12">
        <Spinner className="h-full w-full" />
      </div>
      {message && (
        <div className="mt-4 text-sm sm:text-base font-medium text-muted-foreground animate-pulse text-center px-4">
          {message}
        </div>
      )}
    </div>
  );
}
