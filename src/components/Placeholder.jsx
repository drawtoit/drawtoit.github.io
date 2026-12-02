import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const PALETTE = ["#0b1424", "#101c33", "#16294a", "#1f3d69", "#2a5c93", "#38e1ff"];
const N = 10;

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Media({ img, className = "" }) {
  return img.src ? (
    <img src={img.src} alt={img.alt} loading="lazy" className={`pixelated h-full w-full object-cover ${className}`} />
  ) : (
    <Placeholder seed={img.seed} className={className} />
  );
}

export function Video({ item }) {
  const [muted, setMuted] = useState(true);
  if (item.controls) {
    return (
      <video
        src={item.video}
        autoPlay
        controls
        playsInline
        aria-label={item.alt}
        className="h-full w-full object-cover"
      />
    );
  }
  return (
    <>
      <video
        src={item.video}
        autoPlay
        muted={muted}
        loop
        playsInline
        aria-label={item.alt}
        className="h-full w-full object-cover"
      />
      {item.sound && (
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Activar sonido" : "Silenciar"}
          className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-void/60 p-2 text-ink backdrop-blur-sm transition-colors hover:border-neon/50 hover:text-neon"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      )}
    </>
  );
}

export default function Placeholder({ seed = 1, className = "" }) {
  const rand = mulberry32(seed);
  const cells = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const r = rand();
      const idx = r > 0.93 ? 5 : Math.floor(r * 5);
      cells.push(
        <rect key={`${x}-${y}`} x={x} y={y} width="1.05" height="1.05" fill={PALETTE[idx]} />
      );
    }
  }
  return (
    <svg
      viewBox={`0 0 ${N} ${N}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={`h-full w-full ${className}`}
      aria-hidden="true"
    >
      {cells}
    </svg>
  );
}
