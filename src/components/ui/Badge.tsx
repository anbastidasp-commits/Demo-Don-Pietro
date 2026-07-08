import { cn } from "@/lib/utils";

/** Sello circular con texto giratorio (elemento decorativo Pizzaro). */
export default function Badge({
  text = "Don Pietro · Pizzería · Huancayo · ",
  id = "dp-badge",
  className,
  center,
}: {
  text?: string;
  id?: string;
  className?: string;
  center?: React.ReactNode;
}) {
  return (
    <div className={cn("relative grid place-items-center", className)}>
      <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow">
        <defs>
          <path
            id={id}
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
            fill="none"
          />
        </defs>
        <text className="fill-current font-sans text-[13px] font-semibold uppercase tracking-[0.16em]">
          <textPath href={`#${id}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      {center ? (
        <div className="absolute grid place-items-center">{center}</div>
      ) : null}
    </div>
  );
}
