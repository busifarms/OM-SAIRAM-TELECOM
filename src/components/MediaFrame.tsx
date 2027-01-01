import { useState } from 'react';
import { Layers, Smartphone, Cpu, Cable, ShieldCheck, BatteryCharging } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  stageClassName?: string;
  artworkVariant?: 'accessories' | 'gadgets';
  priority?: boolean;
}

function AccessoriesGraphic() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(37,99,235,0.22),transparent_60%),linear-gradient(155deg,#0d1528_0%,#060a13_100%)]"
      aria-hidden="true"
    >
      <div className="relative grid grid-cols-3 gap-3 p-6 transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-slate-400/20 bg-slate-900/70">
          <ShieldCheck className="h-6 w-6 text-cyan-300/90" strokeWidth={1.6} />
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-cyan-400/25 bg-slate-900/80 translate-y-2">
          <Smartphone className="h-6 w-6 text-slate-100" strokeWidth={1.6} />
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-slate-400/20 bg-slate-900/70">
          <Cable className="h-6 w-6 text-blue-400" strokeWidth={1.6} />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1120] to-transparent" />
    </div>
  );
}

function GadgetsGraphic() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_70%_25%,rgba(6,182,212,0.22),transparent_58%),linear-gradient(160deg,#0c1426_0%,#060a13_100%)]"
      aria-hidden="true"
    >
      <div className="relative flex items-center gap-4 p-6 transition-transform duration-300 group-hover:scale-[1.03]">
        <div className="flex h-20 w-16 flex-col items-center justify-center rounded-2xl border border-slate-400/20 bg-slate-900/75">
          <BatteryCharging className="h-6 w-6 text-cyan-300/90" strokeWidth={1.6} />
          <span className="mt-2 h-0.5 w-6 rounded-full bg-cyan-400/60" />
        </div>
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan-400/25 bg-slate-900/85">
          <Cpu className="h-8 w-8 text-slate-100" strokeWidth={1.5} />
        </div>
        <div className="flex h-20 w-16 flex-col items-center justify-center rounded-2xl border border-slate-400/20 bg-slate-900/75">
          <Layers className="h-6 w-6 text-blue-400" strokeWidth={1.6} />
          <span className="mt-2 h-0.5 w-6 rounded-full bg-blue-400/60" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1120] to-transparent" />
    </div>
  );
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'object-center',
  fit = 'cover',
  stageClassName = 'bg-[#0B1120]',
  artworkVariant,
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (artworkVariant === 'accessories') {
    return (
      <div className={`relative overflow-hidden bg-[#0B1120] ${className}`} role="img" aria-label={alt}>
        <AccessoriesGraphic />
      </div>
    );
  }

  if (artworkVariant === 'gadgets') {
    return (
      <div className={`relative overflow-hidden bg-[#0B1120] ${className}`} role="img" aria-label={alt}>
        <GadgetsGraphic />
      </div>
    );
  }

  if (!src || failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[linear-gradient(155deg,#0f1729_0%,#060a13_100%)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Smartphone className="h-10 w-10 text-slate-600" strokeWidth={1.4} aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${stageClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`card-media h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
      />
    </div>
  );
}
