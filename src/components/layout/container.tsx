import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("mx-auto w-full max-w-10/12 px-4 sm:px-6 lg:px-0", className)}
    >
      {children}
    </div>
  );
}
