"use client";

import { useEffect, useRef, useState } from "react";

const WIDTHS = [360, 540, 720, 960, 1280, 1600];

/** Genera URLs optimizadas y nítidas (srcset) para fotos de Pexels con la proporción deseada. */
export function pexelsSrc(src: string, width: number, ratio: number) {
  const m = src.match(/images\.pexels\.com\/photos\/(\d+)\//);
  if (!m) return src;
  const id = m[1];
  const h = Math.round(width * ratio);
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${width}&h=${h}`;
}

export function buildSrcSet(src: string, ratio: number) {
  if (!/images\.pexels\.com/.test(src)) return undefined;
  return WIDTHS.map((w) => `${pexelsSrc(src, w, ratio)} ${w}w`).join(", ");
}

type Props = {
  src: string;
  alt: string;
  /** alto / ancho, ej. 1.25 para 4:5 */
  ratio?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

export function SmartImage({
  src,
  alt,
  ratio = 1.25,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw",
  priority,
  className = "",
  imgClassName = "",
}: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className={`relative overflow-hidden ${loaded ? "" : "img-skeleton"} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={pexelsSrc(src, 960, ratio)}
        srcSet={buildSrcSet(src, ratio)}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`smart-img h-full w-full object-cover ${loaded ? "loaded" : ""} ${imgClassName}`}
      />
    </div>
  );
}
