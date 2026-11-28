import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COLOR_PALETTE } from '../data/bitoSpec';

export function PaletteSpecs() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1600);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    }
  };

  return (
    <section id="palette" className="py-16 md:py-20 border-t border-slate-200 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-mono text-[#06B6D4] tracking-wide mb-2">
            Material &amp; Color Bible · 6 Calibrated Swatches
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#1E293B]">
            05. Surface &amp; Color Palette Specifications
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Calibrated sRGB hex values and physically based shader parameters for BitCraft’s
            3D pipeline and UI integration. Click any swatch to copy its hex token.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {COLOR_PALETTE.map((swatch) => {
          const isCopied = copiedHex === swatch.hex;
          return (
            <div
              key={swatch.hex}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col"
            >
              {/* Color Field Header */}
              <button
                type="button"
                onClick={() => handleCopy(swatch.hex)}
                aria-label={`Copy ${swatch.name} hex code ${swatch.hex}`}
                style={{ backgroundColor: swatch.hex }}
                className={`h-32 w-full p-5 flex flex-col justify-between text-left transition-opacity duration-150 hover:opacity-95 cursor-pointer border-b border-slate-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E293B] ${
                  swatch.lightText ? 'text-white' : 'text-[#1E293B]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-sm font-semibold tracking-tight">
                    {swatch.hex}
                  </span>
                  <span className="no-print inline-flex items-center gap-1 text-xs font-medium opacity-90">
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </div>
                <span className="font-display font-bold text-lg tracking-tight">
                  {swatch.name}
                </span>
              </button>

              {/* Spec Body */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#1E293B]">{swatch.role}</p>
                  <p className="text-xs text-slate-500 mt-1">{swatch.surfaceClass}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-1 font-mono text-xs text-slate-500">
                  <div className="flex items-center justify-between">
                    <span>RGB</span>
                    <span className="text-[#1E293B]">{swatch.rgb}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 pt-1">{swatch.shaderSpec}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
