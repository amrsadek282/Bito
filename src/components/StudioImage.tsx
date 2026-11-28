import { useState } from 'react';
import { Maximize2, Cpu } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  onExpand?: () => void;
}

export function StudioImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = 'w-full h-full object-contain',
  onExpand,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative bg-white overflow-hidden ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center bg-[#F8FAFC] text-[#1E293B] p-6 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/30 flex items-center justify-center mb-3 text-[#06B6D4]">
            <Cpu className="w-6 h-6" />
          </div>
          <p className="font-display font-semibold text-sm text-[#1E293B]">
            {title || 'Bito Studio Render'}
          </p>
          <p className="text-xs text-[#94A3B8] mt-1 max-w-xs">{alt}</p>
        </div>
      )}

      {onExpand && !hasError && (
        <button
          type="button"
          onClick={onExpand}
          aria-label={`Inspect ${title || 'plate'} in fullscreen`}
          className="no-print absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 border border-slate-200 text-xs font-medium text-[#1E293B] shadow-sm hover:border-[#06B6D4] hover:text-[#06B6D4] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Inspect Plate</span>
        </button>
      )}
    </div>
  );
}
