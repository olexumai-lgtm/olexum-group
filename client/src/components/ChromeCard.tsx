import { cn } from "@/lib/utils";

interface ChromeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: boolean;
  hoverEffect?: boolean;
}

export default function ChromeCard({
  children,
  className,
  glow = false,
  hoverEffect = true,
  ...props
}: ChromeCardProps) {
  return (
    <div
      className={cn(
        "relative bg-card border border-border p-6 overflow-hidden group rounded-lg",
        glow && "shadow-[0_2px_20px_-6px_rgba(196,162,101,0.15)]",
        hoverEffect && "hover:border-primary/40 transition-all duration-500 hover:shadow-[0_4px_24px_-8px_rgba(196,162,101,0.18)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
