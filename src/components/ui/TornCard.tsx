import { cn } from "@/lib/utils";

/** Tarjeta de papel rasgado roja con grano (featured / testimonios). */
export default function TornCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("torn-card grain", className)}>
      {children}
    </div>
  );
}
