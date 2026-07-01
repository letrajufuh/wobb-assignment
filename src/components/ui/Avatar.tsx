import { useState } from "react";

const SIZE = {
  sm: "w-10 h-10 text-sm",
  md: "w-12 h-12 text-base",
  lg: "w-20 h-20 text-2xl",
  xl: "w-24 h-24 text-3xl",
} as const;

interface AvatarProps {
  src: string;
  alt: string;
  name: string;
  size?: keyof typeof SIZE;
}

export function Avatar({ src, alt, name, size = "md" }: AvatarProps) {
  const [errored, setErrored] = useState(false);
  const initial = name.charAt(0).toUpperCase();

  if (errored) {
    return (
      <div
        className={`${SIZE[size]} rounded-full bg-[var(--border)] text-[var(--text-h)] font-medium flex items-center justify-center shrink-0`}
        aria-label={alt}
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setErrored(true)}
      className={`${SIZE[size]} rounded-full object-cover shrink-0`}
    />
  );
}
