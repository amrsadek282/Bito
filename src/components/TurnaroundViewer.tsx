import { useState } from 'react';
import { Ruler, MapPin, Eye, ArrowUpRight } from 'lucide-react';
import {
  BITO_ASSETS,
  HARDWARE_CALLOUTS,
  HardwareId,
  LightboxPlate,
} from '../data/bitoSpec';
import { StudioImage } from './StudioImage';

interface TurnaroundViewerProps {
  selectedHardware: HardwareId;
  onSelectHardware: (id: HardwareId) => void;
  onInspectPlate: (plate: LightboxPlate) => void;
  onJumpToHardware: (id: HardwareId) => void;
}

export function TurnaroundViewer({
  selectedHardware,
  onSelectHardware,
  onInspectPlate,
  onJumpToHardware,
}: TurnaroundViewerProps) {
  const [showProportions, setShowProportions] = useState(true);
  const [showCallouts, setShowCallouts] = useState(true);

  const isCleanPlate = !showProportions && !showCallouts;
  const activeCallout =
    HARDWARE_CALLOUTS.find((item) => item.id === selectedHardware) ?? HARDWARE_CALLOUTS[0];

  const handleCleanPlate = () => {
    setShowProportions(false);
    setShowCallouts(false);
  };

  return (
    <section id="turnaround" className="py-16 md:py-20 border-t border-slate-200 scroll-mt-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-mono text-[#06B6D4] tracking-wide mb-2">
            BitCraft Character Reference · 16:9 Orthographic Sheet
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#1E293B]">
            01. Primary Orthographic Turnaround
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Front and right side profile views calibrated to a compact 1:1 rounded microchip chassis,
            showing symmetric gull-wing pins, curved OLED visor depth, and detached floating hand clearances.
          </p>
        </div>

        {/* Functional Layer Toggles: Clean Plate, Proportion Guides, Callout Pins */}
        <div
          className="no-print flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8FAFC] border border-slate-200 rounded-xl shrink-0"
          role="group"
          aria-label="Turnaround overlay controls"
        >
          <button
            type="button"
            onClick={handleCleanPlate}
            aria-pressed={isCleanPlate}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
              isCleanPlate
                ? 'bg-[#1E293B] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#1E293B] hover:bg-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Clean Plate</span>
          </button>

          <button
            type="button"
            onClick={() => setShowProportions((prev) => !prev)}
            aria-pressed={showProportions}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
              showProportions
                ? 'bg-white text-[#06B6D4] border border-[#06B6D4]/40 shadow-sm'
                : 'text-slate-600 hover:text-[#1E293B] hover:bg-white border border-transparent'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>Proportion Guides</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCallouts((prev) => !prev)}
            aria-pressed={showCallouts}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
              showCallouts
                ? 'bg-white text-[#F97316] border border-[#F97316]/40 shadow-sm'
                : 'text-slate-600 hover:text-[#1E293B] hover:bg-white border border-transparent'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Callout Pins</span>
          </button>
        </div>
      </div>

      {/* Main 16:9 Studio Canvas */}
      <div className="relative rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="relative aspect-video w-full bg-white">
          <StudioImage
            src={BITO_ASSETS.turnaround}
            alt="Orthographic turnaround sheet of Bito showing Front View and Right Side Profile View on pure white background"
            title="Bito 16:9 Orthographic Turnaround"
            className="w-full h-full"
            imgClassName="w-full h-full object-contain"
            onExpand={() =>
              onInspectPlate({
                title: '01. Primary Orthographic Turnaround (Front & Side)',
                caption:
                  '16:9 Pixar-soft studio reference · Anodized Cyan (#06B6D4) · Brushed Titanium IC Pins (#94A3B8) · Curved OLED Visor (#1E293B)',
                image: BITO_ASSETS.turnaround,
                aspect: '16:9',
              })
            }
          />

          {/* Proportion Guides SVG Overlay */}
          {showProportions && (
            <svg
              viewBox="0 0 1600 900"
              className="pointer-events-none absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              {/* Subtle architectural datum lines */}
              <g stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="6 6" opacity="0.75">
                {/* Horizontal Top Pin Line */}
                <line x1="120" y1="142" x2="1480" y2="142" />
                {/* Horizontal Shell Top */}
                <line x1="120" y1="214" x2="1480" y2="214" />
                {/* Horizontal Center Axis */}
                <line x1="120" y1="422" x2="1480" y2="422" />
                {/* Horizontal Shell Bottom */}
                <line x1="120" y1="632" x2="1480" y2="632" />
                {/* Horizontal Pin / Thruster Floor */}
                <line x1="120" y1="712" x2="1480" y2="712" />
              </g>

              {/* Front View Bounding & Centerline */}
              <g stroke="#06B6D4" strokeWidth="1.5" opacity="0.85">
                {/* Vertical centerline Front */}
                <line x1="444" y1="90" x2="444" y2="760" strokeDasharray="8 5" />
                {/* Vertical centerline Side */}
                <line x1="1200" y1="90" x2="1200" y2="760" strokeDasharray="8 5" />

                {/* Front Chassis Width Dimension */}
                <line x1="238" y1="104" x2="650" y2="104" />
                <line x1="238" y1="94" x2="238" y2="114" />
                <line x1="650" y1="94" x2="650" y2="114" />

                {/* Side Profile Depth Dimension */}
                <line x1="998" y1="104" x2="1402" y2="104" />
                <line x1="998" y1="94" x2="998" y2="114" />
                <line x1="1402" y1="94" x2="1402" y2="114" />

                {/* Total Height incl. Pins Dimension (Left) */}
                <line x1="144" y1="142" x2="144" y2="712" />
                <line x1="134" y1="142" x2="154" y2="142" />
                <line x1="134" y1="712" x2="154" y2="712" />

                {/* Shell Core Height Dimension */}
                <line x1="196" y1="214" x2="196" y2="632" />
                <line x1="186" y1="214" x2="206" y2="214" />
                <line x1="186" y1="632" x2="206" y2="632" />

                {/* Screen Inset Frame */}
                <rect
                  x="284"
                  y="264"
                  width="320"
                  height="316"
                  rx="64"
                  fill="none"
                  stroke="#06B6D4"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />
              </g>

              {/* Clean Monospace Dimension Tags */}
              <g fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="600">
                <rect x="380" y="76" width="128" height="22" rx="4" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="1" />
                <text x="444" y="92" textAnchor="middle" fill="#06B6D4">
                  CHASSIS 1.00 U
                </text>

                <rect x="1136" y="76" width="128" height="22" rx="4" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="1" />
                <text x="1200" y="92" textAnchor="middle" fill="#06B6D4">
                  DEPTH 0.72 U
                </text>

                <rect x="52" y="408" width="84" height="22" rx="4" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="1" />
                <text x="94" y="424" textAnchor="middle" fill="#06B6D4">
                  H 1.28 U
                </text>

                <rect x="382" y="238" width="124" height="20" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
                <text x="444" y="252" textAnchor="middle" fill="#1E293B" fontSize="12">
                  OLED 0.64 U
                </text>

                <rect x="688" y="698" width="144" height="20" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
                <text x="760" y="712" textAnchor="middle" fill="#1E293B" fontSize="12">
                  THRUSTER +0.22 U
                </text>
              </g>
            </svg>
          )}

          {/* Interactive Callout Pins Overlay */}
          {showCallouts && (
            <div className="no-print absolute inset-0 pointer-events-none">
              {HARDWARE_CALLOUTS.map((item) => {
                const isActive = item.id === selectedHardware;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectHardware(item.id)}
                      style={{
                        left: `${item.pinCoords.front.x}%`,
                        top: `${item.pinCoords.front.y}%`,
                      }}
                      aria-label={`Select callout ${item.index}: ${item.name}`}
                      className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono text-xs font-semibold flex items-center justify-center transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#06B6D4] ${
                        isActive
                          ? 'bg-[#F97316] text-white scale-110 shadow-md ring-4 ring-[#F97316]/25'
                          : 'bg-[#1E293B] text-white hover:bg-[#06B6D4] hover:scale-105 shadow-sm ring-2 ring-white'
                      }`}
                    >
                      {item.index}
                    </button>

                    {item.pinCoords.side && (
                      <button
                        type="button"
                        onClick={() => onSelectHardware(item.id)}
                        style={{
                          left: `${item.pinCoords.side.x}%`,
                          top: `${item.pinCoords.side.y}%`,
                        }}
                        aria-label={`Select side callout ${item.index}: ${item.name}`}
                        className={`pointer-events-auto hidden sm:flex absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full font-mono text-[11px] font-semibold items-center justify-center transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#06B6D4] ${
                          isActive
                            ? 'bg-[#F97316] text-white scale-110 shadow-md ring-4 ring-[#F97316]/25'
                            : 'bg-white text-[#1E293B] border border-slate-300 hover:border-[#06B6D4] hover:text-[#06B6D4] shadow-sm'
                        }`}
                      >
                        {item.index}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Active Callout / Turnaround Spec Bar */}
        <div className="border-t border-slate-200 bg-[#F8FAFC] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
            <span className="font-mono text-xs font-semibold text-[#F97316] shrink-0">
              PIN {activeCallout.index}
            </span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">
              /
            </span>
            <span className="font-display font-semibold text-sm text-[#1E293B] shrink-0">
              {activeCallout.name}
            </span>
            <span className="hidden md:inline text-slate-300" aria-hidden="true">
              ·
            </span>
            <p className="text-xs sm:text-sm text-slate-600 truncate">
              {activeCallout.summary}
            </p>
          </div>

          <div className="no-print flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs text-slate-500 whitespace-nowrap">
              {activeCallout.material}
            </span>
            <button
              type="button"
              onClick={() => onJumpToHardware(activeCallout.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-[#1E293B] hover:border-[#06B6D4] hover:text-[#06B6D4] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
            >
              <span>Hardware Spec</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
