import type { CSSProperties } from "react";

export default function SplitHeading({
  text,
  as = "h2",
  className = "",
  highlight,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlight?: string;
}) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag className={`split ${className}`}>
      {words.map((w, i) => {
        const clean = w.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
        const isHi = highlight
          ? highlight
              .toLowerCase()
              .split(" ")
              .includes(clean)
          : false;
        return (
          <span
            key={`${w}-${i}`}
            style={{ "--i": i } as CSSProperties}
            className={isHi ? "text-gradient" : undefined}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </Tag>
  );
}
