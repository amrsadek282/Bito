import { useState } from 'react';
import { Compass } from 'lucide-react';
import { BITO_ASSETS, LightboxPlate } from '../data/bitoSpec';
import { StudioImage } from './StudioImage';

interface ActionPoseSectionProps {
  onInspectPlate: (plate: LightboxPlate) => void;
}

export function ActionPoseSection({ onInspectPlate }: ActionPoseSectionProps) {
  const [showVectors, setShowVectors] = useState(false);

  return (
    <section id="action-pose" className="py-16 md:py-20 border-t border-slate-200 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Visual Frame */}
        <div className="lg:col-span-7 relative rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col">
          <div className="relative aspect-[4/3] w-full bg-white flex-1">
            <StudioImage
              src={BITO_ASSETS.actionPose}
              alt="Bito floating mid-air in a dynamic three-quarter pose pointing toward a glowing cyan and tangerine holographic data cube"
              title="Bito Dynamic Action Pose"
              className="w-full h-full"
              imgClassName="w-full h-full object-contain"
              onExpand={() =>
                onInspectPlate({
                  title: '04. Dynamic Action Pose — Holographic Data Cube',
                  caption:
                    'Floating three-quarter action pose with Signal Tangerine (#F97316) and Hologram Cyan (#06B6D4) interactive data projection',
                  image: BITO_ASSETS.actionPose,
                  aspect: '4:3',
                })
              }
            />

            {showVectors && (
              <svg
                viewBox="0 0 800 600"
                className="pointer-events-none absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                {/* Chassis Tilt Axis */}
                <line
                  x1="395"
                  y1="80"
                  x2="330"
                  y2="530"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                  strokeDasharray="6 5"
                />
                {/* Pointing Gesture Sightline */}
                <line
                  x1="560"
                  y1="275"
                  x2="635"
                  y2="185"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="635"
                  cy="185"
                  r="68"
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <g fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
                  <rect x="288" y="64" width="118" height="20" rx="4" fill="#FFFFFF" stroke="#06B6D4" />
                  <text x="347" y="78" textAnchor="middle" fill="#06B6D4">
                    PITCH +12 DEG
                  </text>

                  <rect x="562" y="90" width="146" height="20" rx="4" fill="#FFFFFF" stroke="#F97316" />
                  <text x="635" y="104" textAnchor="middle" fill="#F97316">
                    DATA CUBE NODE
                  </text>
                </g>
              </svg>
            )}
          </div>

          <div className="no-print border-t border-slate-200 bg-[#F8FAFC] px-5 py-3.5 flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-slate-500">
              Pose Ref · Interactive Discovery Gesture
            </span>
            <button
              type="button"
              onClick={() => setShowVectors((v) => !v)}
              aria-pressed={showVectors}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                showVectors
                  ? 'bg-[#1E293B] text-white border-[#1E293B]'
                  : 'bg-white text-[#1E293B] border-slate-200 hover:border-[#06B6D4]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{showVectors ? 'Hide Rig Vectors' : 'Show Rig Vectors'}</span>
            </button>
          </div>
        </div>

        {/* Right Editorial & Production Rigging Column */}
        <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-8">
          <div>
            <p className="text-xs font-mono text-[#F97316] tracking-wide mb-2">
              Motion &amp; Staging · Weightless Guide Pose
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#1E293B]">
              04. Dynamic Action Pose
            </h2>
            <p className="text-sm md:text-base text-slate-600 mt-3 leading-relaxed">
              In motion, Bito leans forward along a gentle 12-degree pitch axis while extending
              its detached right hand toward a floating holographic data cube. Signal Tangerine
              (#F97316) energy nodes inside the cube create immediate focal contrast against
              Bito’s cool Hologram Cyan (#06B6D4) anodized chassis.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <span className="text-xs text-slate-500">Levitation Pitch Envelope</span>
              <span className="font-mono text-sm font-semibold text-[#1E293B]">
                +12 deg / +/- 15 deg max
              </span>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <span className="text-xs text-slate-500">Hand Magnetic Orbit</span>
              <span className="font-mono text-sm font-semibold text-[#1E293B]">
                0.24 U – 0.42 U
              </span>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <span className="text-xs text-slate-500">Hologram Accent Energy</span>
              <span className="font-mono text-sm font-semibold text-[#F97316]">
                #F97316 + #06B6D4
              </span>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <span className="text-xs text-slate-500">Key-Light Direction</span>
              <span className="font-mono text-sm font-semibold text-[#1E293B]">
                45 deg Top-Left Softbox
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Staging Rule: Always leave at least 0.35U breathing room between Bito’s pointing
            fingertip and interactive UI props so the silhouette reads cleanly on white and light
            educational surfaces.
          </p>
        </div>
      </div>
    </section>
  );
}
