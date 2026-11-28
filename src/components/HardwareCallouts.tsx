import { ArrowUpLeft } from 'lucide-react';
import { HARDWARE_CALLOUTS, HardwareId } from '../data/bitoSpec';

interface HardwareCalloutsProps {
  selectedHardware: HardwareId;
  onSelectHardware: (id: HardwareId) => void;
  onLocateInTurnaround: (id: HardwareId) => void;
}

export function HardwareCallouts({
  selectedHardware,
  onSelectHardware,
  onLocateInTurnaround,
}: HardwareCalloutsProps) {
  const active = HARDWARE_CALLOUTS.find((h) => h.id === selectedHardware) ?? HARDWARE_CALLOUTS[0];

  return (
    <section id="hardware" className="py-16 md:py-20 border-t border-slate-200 scroll-mt-20">
      <div className="mb-10">
        <p className="text-xs font-mono text-[#06B6D4] tracking-wide mb-2">
          Mechanical &amp; Shader Breakdown · 5 Subsystems
        </p>
        <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#1E293B]">
          03. Hardware &amp; Tech Callouts
        </h2>
        <p className="text-sm md:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
          Every exterior detail balances real integrated-circuit engineering cues with soft,
          kid-safe bevels and tactile Pixar-style surface contrast.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left List: Clean 5-Row Interactive Hardware Selector */}
        <div className="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200">
          {HARDWARE_CALLOUTS.map((item) => {
            const isSelected = item.id === selectedHardware;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectHardware(item.id)}
                className={`w-full text-left py-4 px-3 transition-colors duration-150 flex items-start gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#06B6D4] ${
                  isSelected ? 'bg-[#F8FAFC]' : 'bg-white hover:bg-[#F8FAFC]/60'
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold pt-0.5 shrink-0 ${
                    isSelected ? 'text-[#F97316]' : 'text-[#94A3B8]'
                  }`}
                >
                  {item.index}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display font-semibold text-base ${
                        isSelected ? 'text-[#1E293B]' : 'text-slate-700'
                      }`}
                    >
                      {item.name}
                    </h3>
                    <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap shrink-0">
                      {item.shaderParams.baseHex}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.summary}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail: Interactive Engineering Cutaway + Shader Parameters */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Precision Vector Schematic Highlighting Active Subsystem */}
            <div className="md:col-span-6 bg-[#F8FAFC] p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-200">
              <svg
                viewBox="0 0 320 320"
                className="w-full max-w-[260px] h-auto"
                role="img"
                aria-label={`Technical schematic highlighting ${active.name}`}
              >
                {/* Subtle Engineering Grid */}
                <defs>
                  <pattern id="tech-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="0.75"
                    />
                  </pattern>
                </defs>
                <rect width="320" height="320" fill="url(#tech-grid)" rx="12" />

                {/* Hover Thruster Cone */}
                <g opacity={active.id === 'thruster' ? 1 : 0.25}>
                  <ellipse cx="160" cy="244" rx="26" ry="7" fill="#94A3B8" />
                  <path
                    d="M138 248 L124 294 Q160 306 196 294 L182 248 Z"
                    fill="#06B6D4"
                    opacity="0.35"
                  />
                  <path
                    d="M146 248 L138 282 Q160 290 182 282 L174 248 Z"
                    fill="#67E8F9"
                    opacity="0.7"
                  />
                  {active.id === 'thruster' && (
                    <circle
                      cx="160"
                      cy="264"
                      r="34"
                      fill="none"
                      stroke="#F97316"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  )}
                </g>

                {/* Microchip Pins (Top, Bottom, Left, Right) */}
                <g
                  fill="#94A3B8"
                  stroke={active.id === 'pins' ? '#F97316' : '#64748B'}
                  strokeWidth={active.id === 'pins' ? '1.8' : '1'}
                  opacity={active.id === 'pins' ? 1 : 0.45}
                >
                  {/* Top Pins */}
                  {[110, 140, 170, 200].map((x) => (
                    <rect key={`t-${x}`} x={x} y="48" width="10" height="26" rx="3" />
                  ))}
                  {/* Bottom Pins */}
                  {[110, 140, 170, 200].map((x) => (
                    <rect key={`b-${x}`} x={x} y="222" width="10" height="24" rx="3" />
                  ))}
                  {/* Left Pins */}
                  {[100, 130, 160, 190].map((y) => (
                    <rect key={`l-${y}`} x="54" y={y} width="24" height="10" rx="3" />
                  ))}
                  {/* Right Pins */}
                  {[100, 130, 160, 190].map((y) => (
                    <rect key={`r-${y}`} x="242" y={y} width="24" height="10" rx="3" />
                  ))}
                </g>

                {/* Main Rounded Square Cyan Shell */}
                <rect
                  x="76"
                  y="72"
                  width="168"
                  height="152"
                  rx="32"
                  fill="#06B6D4"
                  stroke="#0891B2"
                  strokeWidth="2"
                  opacity={active.id === 'hands' || active.id === 'thruster' ? 0.5 : 0.95}
                />

                {/* Etched Emissive Circuit Traces */}
                <g
                  fill="none"
                  stroke={active.id === 'traces' ? '#67E8F9' : '#A5F3FC'}
                  strokeWidth={active.id === 'traces' ? '3' : '1.75'}
                  strokeLinecap="round"
                  opacity={active.id === 'traces' ? 1 : 0.5}
                >
                  <path d="M115 74 L115 88 L128 100" />
                  <path d="M205 74 L205 88 L192 100" />
                  <path d="M78 135 L96 135 L106 145" />
                  <path d="M242 135 L224 135 L214 145" />
                  <path d="M115 222 L115 208 L128 196" />
                  <path d="M205 222 L205 208 L192 196" />
                  {active.id === 'traces' && (
                    <>
                      <circle cx="128" cy="100" r="3.5" fill="#F97316" stroke="none" />
                      <circle cx="192" cy="100" r="3.5" fill="#F97316" stroke="none" />
                      <circle cx="96" cy="135" r="3.5" fill="#F97316" stroke="none" />
                      <circle cx="224" cy="135" r="3.5" fill="#F97316" stroke="none" />
                    </>
                  )}
                </g>

                {/* Curved OLED Face Screen */}
                <g opacity={active.id === 'screen' ? 1 : 0.65}>
                  <rect
                    x="104"
                    y="98"
                    width="112"
                    height="100"
                    rx="24"
                    fill="#1E293B"
                    stroke={active.id === 'screen' ? '#F97316' : '#0F172A'}
                    strokeWidth={active.id === 'screen' ? '2.5' : '1.5'}
                  />
                  {/* Screen Digital Eyes */}
                  <ellipse cx="140" cy="142" rx="10" ry="13" fill="#67E8F9" />
                  <ellipse cx="180" cy="142" rx="10" ry="13" fill="#67E8F9" />
                  <path
                    d="M148 164 Q160 174 172 164"
                    fill="none"
                    stroke="#67E8F9"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </g>

                {/* Floating Detachable Hands */}
                <g opacity={active.id === 'hands' ? 1 : 0.45}>
                  <g>
                    <rect
                      x="20"
                      y="186"
                      width="26"
                      height="32"
                      rx="11"
                      fill="#06B6D4"
                      stroke={active.id === 'hands' ? '#F97316' : '#0891B2'}
                      strokeWidth={active.id === 'hands' ? '2.5' : '1.5'}
                    />
                    <circle cx="33" cy="182" r="5" fill="#94A3B8" />
                  </g>
                  <g>
                    <rect
                      x="274"
                      y="186"
                      width="26"
                      height="32"
                      rx="11"
                      fill="#06B6D4"
                      stroke={active.id === 'hands' ? '#F97316' : '#0891B2'}
                      strokeWidth={active.id === 'hands' ? '2.5' : '1.5'}
                    />
                    <circle cx="287" cy="182" r="5" fill="#94A3B8" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Technical Breakdown & PBR Shader Readout */}
            <div className="md:col-span-6 p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <span className="font-mono text-[#F97316] font-semibold">
                    SUBSYSTEM {active.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{active.finish}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#1E293B]">
                  {active.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {active.technicalDetails}
                </p>
              </div>

              {/* Clean Tabular Shader Matrix */}
              <div className="border-t border-slate-200 pt-4">
                <p className="text-xs font-mono text-slate-500 mb-3">PBR Shader Properties</p>
                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#F8FAFC] p-2.5 rounded-lg border border-slate-100">
                    <dt className="text-slate-500">Base Albedo</dt>
                    <dd className="font-mono font-semibold text-[#1E293B] mt-0.5 flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-xs border border-slate-300 shrink-0"
                        style={{ backgroundColor: active.shaderParams.baseHex }}
                      />
                      <span>{active.shaderParams.baseHex}</span>
                    </dd>
                  </div>
                  <div className="bg-[#F8FAFC] p-2.5 rounded-lg border border-slate-100">
                    <dt className="text-slate-500">Roughness</dt>
                    <dd className="font-mono font-semibold text-[#1E293B] mt-0.5">
                      {active.shaderParams.roughness}
                    </dd>
                  </div>
                  <div className="bg-[#F8FAFC] p-2.5 rounded-lg border border-slate-100">
                    <dt className="text-slate-500">Metallic</dt>
                    <dd className="font-mono font-semibold text-[#1E293B] mt-0.5">
                      {active.shaderParams.metallic}
                    </dd>
                  </div>
                  <div className="bg-[#F8FAFC] p-2.5 rounded-lg border border-slate-100">
                    <dt className="text-slate-500">Optical / Emissive</dt>
                    <dd className="font-mono font-semibold text-[#1E293B] mt-0.5">
                      {active.shaderParams.iorOrEmissive}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="no-print pt-2">
                <button
                  type="button"
                  onClick={() => onLocateInTurnaround(active.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E293B] text-white text-xs font-medium hover:bg-[#0F172A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                >
                  <ArrowUpLeft className="w-3.5 h-3.5" />
                  <span>Locate Pin {active.index} on Turnaround</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
