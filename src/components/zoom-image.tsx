"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { pexelsSrc, SmartImage } from "./smart-image";

/** Imagen principal del producto: zoom que sigue al cursor + vista a pantalla completa. */
export function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const hi = pexelsSrc(src, 1600, 1.25);

  return (
    <>
      <div
        ref={boxRef}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={(e) => {
          const r = boxRef.current!.getBoundingClientRect();
          setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onClick={() => setOpen(true)}
        className="group relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-[2rem] shadow-2xl shadow-rose-900/15 ring-1 ring-rose-100"
      >
        <SmartImage src={src} alt={alt} priority ratio={1.25} sizes="(max-width: 768px) 100vw, 50vw" className="h-full w-full" />
        {/* capa de zoom */}
        <div
          className="pointer-events-none absolute inset-0 hidden bg-no-repeat transition-opacity duration-300 md:block"
          style={{
            backgroundImage: `url(${hi})`,
            backgroundSize: "220%",
            backgroundPosition: `${pos.x}% ${pos.y}%`,
            opacity: zoom ? 1 : 0,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-rose-900 shadow backdrop-blur transition group-hover:scale-105">
          🔍 Toca para ampliar
        </span>
      </div>

      {open &&
        createPortal(
        <div
          onClick={() => setOpen(false)}
          className="animate-fade-in fixed inset-0 z-[100] grid place-items-center bg-rose-950/90 p-4 backdrop-blur-sm"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hi}
            alt={alt}
            className="animate-zoom-in max-h-[92vh] w-auto max-w-full rounded-3xl object-contain shadow-2xl"
          />
          <button
            onClick={() => setOpen(false)}
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-xl text-white transition hover:rotate-90 hover:bg-white/25"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>,
          document.body,
        )}
    </>
  );
}
