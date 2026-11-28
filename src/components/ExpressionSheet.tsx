import { useState } from 'react';
import { Sparkles, Grid, Sun } from 'lucide-react';
import { EXPRESSIONS, ExpressionId, LightboxPlate } from '../data/bitoSpec';
import { StudioImage } from './StudioImage';

interface ExpressionSheetProps {
  onInspectPlate: (plate: LightboxPlate) => void;
}

export function ExpressionSheet({ onInspectPlate }: ExpressionSheetProps) {
  const [activeId, setActiveId] = useState<ExpressionId>('curious');
  const [showPixelMatrix, setShowPixelMatrix] = useState(true);
  const [showGlassGlare, setShowGlassGlare] = useState(true);
  const [manualBlink, setManualBlink] = useState(false);

  const activeExpr = EXPRESSIONS.find((e) => e.id === activeId) ?? EXPRESSIONS[0];

  const triggerBlink = () => {
    setManualBlink(true);
    window.setTimeout(() => setManualBlink(false), 260);
  };

  return (
    <section id="expressions" className="py-16 md:py-20 border-t border-slate-200 scroll-mt-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-mono text-[#06B6D4] tracking-wide mb-2">
            Curved OLED Facial Rig · 4 Core States
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#1E293B]">
            02. Digital Display &amp; 4-Expression Sheet
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Bito communicates exclusively through glowing cyan digital eyes and minimal mouth arcs
            rendered behind curved Midnight Navy (#1E293B) glass. Select any sheet tile to test
            its rig behavior on the live OLED display simulator.
          </p>
        </div>
      </div>

      {/* 4-Expression Studio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {EXPRESSIONS.map((expr) => {
          const isSelected = expr.id === activeId;
          return (
            <div
              key={expr.id}
              className={`group rounded-2xl border transition-colors duration-150 bg-white overflow-hidden flex flex-col ${
                isSelected
                  ? 'border-[#06B6D4] ring-1 ring-[#06B6D4]/30'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="relative aspect-square bg-white border-b border-slate-100">
                <StudioImage
                  src={expr.image}
                  alt={expr.alt}
                  title={expr.title}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-contain p-3 transition-transform duration-200 group-hover:scale-[1.02]"
                  onExpand={() =>
                    onInspectPlate({
                      title: `${expr.code} · ${expr.title}`,
                      caption: `${expr.subtitle} — ${expr.eyeGeometry}`,
                      image: expr.image,
                      aspect: '1:1',
                    })
                  }
                />
              </div>

              <button
                type="button"
                onClick={() => setActiveId(expr.id)}
                className="text-left p-5 flex-1 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#06B6D4]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="font-mono">{expr.code}</span>
                    <span
                      className={`font-medium ${
                        isSelected ? 'text-[#06B6D4]' : 'text-slate-400'
                      }`}
                    >
                      {isSelected ? 'Active State' : 'Select State'}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-base text-[#1E293B]">
                    {expr.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{expr.subtitle}</p>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Interactive Live Curved OLED Rig Tester */}
      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Live OLED Screen Simulator */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[320px] aspect-square rounded-[44px] bg-[#06B6D4] p-5 shadow-sm border border-[#0891B2]/30 flex items-center justify-center">
            {/* Etched Circuit Trace Corners */}
            <svg
              viewBox="0 0 320 320"
              className="pointer-events-none absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <path
                d="M90 6 L112 28 L112 44 M230 6 L208 28 L208 44 M6 110 L28 130 L44 130 M314 110 L292 130 L276 130 M90 314 L112 292 L112 276 M230 314 L208 292 L208 276"
                fill="none"
                stroke="#67E8F9"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.75"
              />
            </svg>

            {/* Curved Midnight Navy Glass Visor */}
            <div className="relative w-full h-full rounded-[34px] bg-[#1E293B] border-2 border-[#0F172A] shadow-inner overflow-hidden flex items-center justify-center">
              {/* Optional OLED Sub-pixel Matrix Overlay */}
              {showPixelMatrix && (
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'radial-gradient(#67E8F9 0.75px, transparent 0.75px)',
                    backgroundSize: '6px 6px',
                  }}
                />
              )}

              {/* Live SVG Facial Rig */}
              <div
                className={`w-48 h-48 flex items-center justify-center transition-transform duration-150 ${
                  manualBlink ? 'scale-y-[0.08]' : 'animate-bito-blink'
                }`}
              >
                <svg viewBox="0 0 200 200" className="w-full h-full" aria-label={`Live OLED preview: ${activeExpr.title}`}>
                  <defs>
                    <filter id="cyan-glow" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {activeId === 'curious' && (
                    <g filter="url(#cyan-glow)">
                      {/* Left Squinted Inquisitive Eye + Brow */}
                      <path
                        d="M42 68 Q62 76 80 65"
                        fill="none"
                        stroke="#67E8F9"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <rect x="44" y="80" width="34" height="30" rx="14" fill="#67E8F9" />
                      <circle cx="65" cy="95" r="7" fill="#1E293B" />

                      {/* Right Wide Curious Eye + Raised Brow */}
                      <path
                        d="M114 55 Q138 42 160 58"
                        fill="none"
                        stroke="#67E8F9"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <ellipse cx="137" cy="92" rx="21" ry="25" fill="#67E8F9" />
                      <circle cx="131" cy="92" r="8" fill="#1E293B" />

                      {/* Curious 'o' mouth */}
                      <circle cx="100" cy="142" r="9" fill="none" stroke="#67E8F9" strokeWidth="6" />
                    </g>
                  )}

                  {activeId === 'excited' && (
                    <g filter="url(#cyan-glow)">
                      {/* Left 4-Point Star Eye */}
                      <path
                        d="M62 60 Q64 88 90 90 Q64 92 62 120 Q60 92 34 90 Q60 88 62 60 Z"
                        fill="#67E8F9"
                      />
                      {/* Right 4-Point Star Eye */}
                      <path
                        d="M138 60 Q140 88 166 90 Q140 92 138 120 Q136 92 110 90 Q136 88 138 60 Z"
                        fill="#67E8F9"
                      />
                      {/* Signal Tangerine Accent Sparkles */}
                      <path
                        d="M36 52 Q37 60 44 61 Q37 62 36 70 Q35 62 28 61 Q35 60 36 52 Z"
                        fill="#F97316"
                      />
                      <path
                        d="M164 52 Q165 60 172 61 Q165 62 164 70 Q163 62 156 61 Q163 60 164 52 Z"
                        fill="#F97316"
                      />
                      {/* Delighted Wide Smile */}
                      <path
                        d="M74 134 Q100 134 126 134 Q122 162 100 162 Q78 162 74 134 Z"
                        fill="#67E8F9"
                      />
                    </g>
                  )}

                  {activeId === 'thinking' && (
                    <g filter="url(#cyan-glow)">
                      {/* Upward Gazing Crescent Eyes */}
                      <path
                        d="M42 96 A20 20 0 0 1 82 96 Q62 84 42 96 Z"
                        fill="#67E8F9"
                      />
                      <circle cx="62" cy="83" r="5" fill="#1E293B" />

                      <path
                        d="M118 96 A20 20 0 0 1 158 96 Q138 84 118 96 Z"
                        fill="#67E8F9"
                      />
                      <circle cx="138" cy="83" r="5" fill="#1E293B" />

                      {/* Three-Dot Loading Mouth */}
                      <circle cx="76" cy="138" r="8" fill="#67E8F9" className="animate-bito-dot-1" />
                      <circle cx="100" cy="138" r="8" fill="#67E8F9" className="animate-bito-dot-2" />
                      <circle cx="124" cy="138" r="8" fill="#67E8F9" className="animate-bito-dot-3" />
                    </g>
                  )}

                  {activeId === 'friendly' && (
                    <g filter="url(#cyan-glow)">
                      {/* Happy Crescent Eyes */}
                      <path
                        d="M42 96 Q62 66 82 96"
                        fill="none"
                        stroke="#67E8F9"
                        strokeWidth="12"
                        strokeLinecap="round"
                      />
                      <path
                        d="M118 96 Q138 66 158 96"
                        fill="none"
                        stroke="#67E8F9"
                        strokeWidth="12"
                        strokeLinecap="round"
                      />
                      {/* Warm Smile */}
                      <path
                        d="M78 132 Q100 152 122 132"
                        fill="none"
                        stroke="#67E8F9"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                </svg>
              </div>

              {/* Curved Polycarbonate Studio Reflection Overlay */}
              {showGlassGlare && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(155deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 34%, transparent 55%)',
                  }}
                />
              )}
            </div>
          </div>

          {/* Simulator Controls */}
          <div className="no-print flex flex-wrap items-center justify-center gap-2 mt-4">
            <button
              type="button"
              onClick={triggerBlink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-[#1E293B] hover:border-[#06B6D4] hover:text-[#06B6D4] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Trigger Blink</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPixelMatrix((v) => !v)}
              aria-pressed={showPixelMatrix}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                showPixelMatrix
                  ? 'bg-[#1E293B] text-white border-[#1E293B]'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-[#1E293B]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>OLED Matrix</span>
            </button>

            <button
              type="button"
              onClick={() => setShowGlassGlare((v) => !v)}
              aria-pressed={showGlassGlare}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                showGlassGlare
                  ? 'bg-[#1E293B] text-white border-[#1E293B]'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-[#1E293B]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Glass Glare</span>
            </button>
          </div>
        </div>

        {/* Active Expression Technical Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span className="font-mono text-[#06B6D4] font-semibold">{activeExpr.code}</span>
              <span aria-hidden="true">·</span>
              <span>{activeExpr.subtitle}</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#1E293B]">
              {activeExpr.title}
            </h3>
            <p className="text-sm md:text-base text-slate-600 mt-2 leading-relaxed">
              {activeExpr.triggerContext}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
            <div>
              <h4 className="text-xs font-mono text-slate-500 mb-1.5">
                Eye &amp; Mouth Vector Spec
              </h4>
              <p className="text-sm text-[#1E293B] leading-relaxed">{activeExpr.eyeGeometry}</p>
            </div>
            <div>
              <h4 className="text-xs font-mono text-slate-500 mb-1.5">
                Secondary Chassis &amp; Hand Rig
              </h4>
              <p className="text-sm text-[#1E293B] leading-relaxed">{activeExpr.rigNotes}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              Display Substrate: <span className="font-mono text-[#1E293B]">#1E293B</span>
              <span className="mx-2" aria-hidden="true">·</span>
              Emissive Luminance: <span className="font-mono text-[#06B6D4]">#67E8F9</span>
            </div>

            <button
              type="button"
              onClick={() =>
                onInspectPlate({
                  title: `${activeExpr.code} · ${activeExpr.title}`,
                  caption: `${activeExpr.subtitle} — ${activeExpr.eyeGeometry}`,
                  image: activeExpr.image,
                  aspect: '1:1',
                })
              }
              className="no-print px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs font-medium text-[#1E293B] hover:border-[#06B6D4] hover:text-[#06B6D4] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
            >
              Open 1:1 Studio Render
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
