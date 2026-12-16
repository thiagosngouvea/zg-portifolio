"use client";

import { useState } from "react";

interface SmartImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  palette?: string[];
  className?: string;
  loading?: "eager" | "lazy";
}

export function SmartImage({
  src,
  alt,
  fallbackTitle,
  palette,
  className,
  loading = "lazy",
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const c1 = palette?.[0] || "#141419";
    const c2 = palette?.[1] || "#F2385A";
    return (
      <div
        className={`img-fallback ${className || ""}`}
        style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
      >
        {fallbackTitle}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
