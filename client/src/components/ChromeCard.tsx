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
        "relative bg-card/50 backdrop-blur-sm border border-white/10 p-6 overflow-hidden group",
        glow && "shadow-[0_0_30px_-10px_rgba(59,130,246,0.2)]",
        hoverEffect && "hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.15)]",
        className
      )}
      {...props}
    >
      {/* Corner Markers */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/50" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/50" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/50" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/50" />
      
      {/* Scanline Effect on Hover */}
      {hoverEffect && (
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none" />
      )}
      
      {children}
    </div>
  );
}
