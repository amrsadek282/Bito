import { useEffect, useState } from 'react';
import { X, Copy, Check, Printer, Download } from 'lucide-react';
import {
  COLOR_PALETTE,
  EXPRESSIONS,
  HARDWARE_CALLOUTS,
  LightboxPlate,
  STUDIO_METRICS,
} from '../data/bitoSpec';

interface LightboxModalProps {
  plate: LightboxPlate | null;
  onClose: () => void;
}

export function LightboxModal({ plate, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!plate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plate, onClose]);

  if (!plate) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={plate.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-[#F8FAFC]">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-base text-[#1E293B] truncate">
              {plate.title}
            </h3>
            <p className="text-xs text-slate-500 truncate mt-0.5">{plate.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close plate viewer"
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-[#1E293B] hover:border-[#06B6D4] hover:text-[#06B6D4] flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white p-4 md:p-8 flex items-center justify-center max-h-[78vh]">
          <img
            src={plate.image}
            alt={plate.title}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto object-contain mx-auto"
          />
        </div>
      </div>
    </div>
  );
}

interface ExportSpecModalProps {
  open: boolean;
  onClose: () => void;
}

export function ExportSpecModal({ open, onClose }: ExportSpecModalProps) {
  const [copiedMode, setCopiedMode] = useState<'json' | 'css' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const productionSpecJson = JSON.stringify(
    {
      character: 'Bito',
      brand: 'BitCraft',
      role: 'Kids Tech & Science AI Guide Mascot',
      metrics: STUDIO_METRICS,
      expressions: EXPRESSIONS.map(({ id, code, title, eyeGeometry, rigNotes }) => ({
        id,
        code,
        title,
        eyeGeometry,
        rigNotes,
      })),
      hardwareSubsystems: HARDWARE_CALLOUTS.map(({ index, name, material, shaderParams }) => ({
        index,
        name,
        material,
        shaderParams,
      })),
      palette: COLOR_PALETTE.map(({ name, hex, rgb, role, shaderSpec }) => ({
        name,
        hex,
        rgb,
        role,
        shaderSpec,
      })),
    },
    null,
    2
  );

  const cssTokens = `:root {
  --bito-hologram-cyan: #06B6D4;
  --bito-signal-tangerine: #F97316;
  --bito-midnight-navy: #1E293B;
  --bito-brushed-titanium: #94A3B8;
  --bito-electric-glow: #67E8F9;
  --bito-studio-cloud: #F8FAFC;
}`;

  const copyText = async (text: string, mode: 'json' | 'css') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    setCopiedMode(mode);
    window.setTimeout(() => setCopiedMode(null), 1800);
  };

  const downloadJson = () => {
    const blob = new Blob([productionSpecJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bito-character-production-spec.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-[#0F172A]/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Export Bito Production Spec Sheet"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#F8FAFC]">
          <div>
            <h3 className="font-display font-bold text-base text-[#1E293B]">
              Export Production Spec Sheet
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Download JSON bible, copy CSS surface tokens, or print studio reference
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-[#1E293B] hover:border-[#06B6D4] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs font-semibold text-[#1E293B]">
                CSS Color Tokens
              </span>
              <button
                type="button"
                onClick={() => copyText(cssTokens, 'css')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#06B6D4] hover:text-[#0891B2] cursor-pointer"
              >
                {copiedMode === 'css' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedMode === 'css' ? 'Copied CSS' : 'Copy CSS'}</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-[#1E293B] text-[#67E8F9] font-mono text-xs overflow-x-auto leading-relaxed">
              {cssTokens}
            </pre>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => copyText(productionSpecJson, 'json')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-[#1E293B] hover:border-[#06B6D4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedMode === 'json' ? <Check className="w-3.5 h-3.5 text-[#06B6D4]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedMode === 'json' ? 'Copied Spec JSON' : 'Copy Full JSON'}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-[#1E293B] hover:border-[#06B6D4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Bible</span>
              </button>
              <button
                type="button"
                onClick={downloadJson}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#06B6D4] text-white text-xs font-semibold hover:bg-[#0891B2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download JSON</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
