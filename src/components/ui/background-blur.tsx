import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  children: ReactNode
};

export function BackgroundBlur({ className, children }: Props) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute top-0 left-0 -z-10 h-full w-full bg-[url('/public/apps/background-blur-mobile.png')] bg-cover bg-center bg-no-repeat md:bg-[url('/public/apps/background-blur-desktop.png')]",
        className,
      )}
    >
      { children }
    </div>
  );
}
