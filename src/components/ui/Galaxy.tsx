import { useRef, useEffect } from "react";

interface GalaxyProps {
  starSpeed?: number;
  density?: number;
  hueShift?: number;
  speed?: number;
  glowIntensity?: number;
  saturation?: number;
  mouseRepulsion?: boolean;
  repulsionStrength?: number;
  twinkleIntensity?: number;
  rotationSpeed?: number;
  transparent?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

interface Star {
  angle: number;
  radius: number;
  size: number;
  brightness: number;
  twinkleOffset: number;
  speedMult: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
}

export function Galaxy({
  starSpeed = 0.5,
  density = 1,
  hueShift = 140,
  speed = 1,
  glowIntensity = 0.3,
  saturation = 0,
  mouseRepulsion = false,
  repulsionStrength = 2,
  twinkleIntensity = 0.3,
  rotationSpeed = 0.1,
  transparent = false,
  className = "",
  style,
}: GalaxyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const rawCtx = el.getContext("2d");
    if (!rawCtx) return;

    // Alias to non-null typed locals so async closures (rAF, ResizeObserver)
    // satisfy strict TypeScript without repeated null checks.
    const c: HTMLCanvasElement = el;
    const ctx: CanvasRenderingContext2D = rawCtx;

    let rafId = 0;
    let lastTime = 0;
    let stars: Star[] = [];
    const mouse = { x: -9999, y: -9999 };
    const REPULSION_RADIUS = 120;

    function setup() {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = c.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      c.width = width * dpr;
      c.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.hypot(cx, cy) * 1.2;
      const count = Math.max(50, Math.floor(width * height * density * 0.0003));

      stars = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.pow(Math.random(), 0.5) * maxR;
        return {
          angle,
          radius,
          size: Math.random() * 1.4 + 0.2,
          brightness: 0.4 + Math.random() * 0.6,
          twinkleOffset: Math.random() * Math.PI * 2,
          speedMult: 0.5 + Math.random() * 0.8,
          vx: 0,
          vy: 0,
          x: cx + Math.cos(angle) * radius,
          y: cy + Math.sin(angle) * radius,
        };
      });
    }

    function draw(timestamp: number) {
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;

      const w = c.clientWidth;
      const h = c.clientHeight;
      if (w === 0 || h === 0) { rafId = requestAnimationFrame(draw); return; }

      const cx = w / 2;
      const cy = h / 2;

      if (transparent) {
        ctx.clearRect(0, 0, w, h);
      } else {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, w, h);
      }

      const dAngle = rotationSpeed * speed * dt;

      for (const star of stars) {
        star.angle += dAngle * star.speedMult * starSpeed;

        const bx = cx + Math.cos(star.angle) * star.radius;
        const by = cy + Math.sin(star.angle) * star.radius;

        if (mouseRepulsion) {
          const dx = bx - mouse.x;
          const dy = by - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < REPULSION_RADIUS && dist > 0) {
            const force = (1 - dist / REPULSION_RADIUS) * repulsionStrength * 60;
            star.vx += (dx / dist) * force * dt;
            star.vy += (dy / dist) * force * dt;
          }
          star.vx *= 0.88;
          star.vy *= 0.88;
          star.x = bx + star.vx;
          star.y = by + star.vy;
        } else {
          star.x = bx;
          star.y = by;
        }

        const twinkle = Math.sin(timestamp * 0.0008 * speed + star.twinkleOffset) * twinkleIntensity;
        const opacity = Math.max(0.05, Math.min(1, star.brightness + twinkle));

        const sat = Math.round(saturation * 100);
        const colorStr = saturation === 0
          ? `rgba(255,255,255,${opacity.toFixed(3)})`
          : `hsla(${hueShift},${sat}%,85%,${opacity.toFixed(3)})`;
        const glowStr = saturation === 0 ? "white" : `hsl(${hueShift},${sat}%,85%)`;

        ctx.save();
        if (glowIntensity > 0) {
          ctx.shadowBlur = star.size * 10 * glowIntensity;
          ctx.shadowColor = glowStr;
        }
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = colorStr;
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    }

    setup();
    rafId = requestAnimationFrame(draw);

    const ro = new ResizeObserver(setup);
    ro.observe(c);

    const onMove = (e: MouseEvent) => {
      const rect = c.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    if (mouseRepulsion) {
      c.addEventListener("mousemove", onMove, { passive: true });
      c.addEventListener("mouseleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (mouseRepulsion) {
        c.removeEventListener("mousemove", onMove);
        c.removeEventListener("mouseleave", onLeave);
      }
    };
  }, [density, starSpeed, speed, glowIntensity, saturation, mouseRepulsion, repulsionStrength, twinkleIntensity, rotationSpeed, transparent, hueShift]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: "100%", height: "100%", ...style }}
    />
  );
}
