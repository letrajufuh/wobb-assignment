import type { CSSProperties } from "react";
import "./ShinyText.css";

interface ShinyTextProps {
  text: string;
  color?: string;
  shineColor?: string;
  speed?: number;
  delay?: number;
  spread?: number;
  yoyo?: boolean;
  pauseOnHover?: boolean;
  direction?: "left" | "right";
  disabled?: boolean;
  className?: string;
}

// ponytail: CSS background-position keyframe sweep instead of the motion/react original.
// animation-delay only fires once at mount, not between every loop (the original holds
// at the end of each cycle for `delay` seconds). Fine for the default delay=0 hero usage;
// swap to motion/react if a repeating inter-loop pause is actually needed.
export function ShinyText({
  text,
  color = "#b5b5b5",
  shineColor = "#ffffff",
  speed = 2,
  delay = 0,
  spread = 120,
  yoyo = false,
  pauseOnHover = false,
  direction = "left",
  disabled = false,
  className = "",
}: ShinyTextProps) {
  const style: CSSProperties = {
    backgroundImage: `linear-gradient(${spread}deg, ${color} 0%, ${color} 35%, ${shineColor} 50%, ${color} 65%, ${color} 100%)`,
    backgroundSize: "200% auto",
    animationName: disabled ? "none" : direction === "left" ? "shiny-sweep-ltr" : "shiny-sweep-rtl",
    animationDuration: `${speed}s`,
    animationDelay: `${delay}s`,
    animationDirection: yoyo ? "alternate" : "normal",
    animationIterationCount: "infinite",
    animationTimingFunction: "linear",
  };

  return (
    <span
      className={`shiny-text ${pauseOnHover ? "shiny-text--pause-on-hover" : ""} ${className}`}
      style={style}
    >
      {text}
    </span>
  );
}
