/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  HardwareId,
  LightboxPlate,
  STUDIO_METRICS,
} from './data/bitoSpec';
import { TurnaroundViewer } from './components/TurnaroundViewer';
import { ExpressionSheet } from './components/ExpressionSheet';
import { HardwareCallouts } from './components/HardwareCallouts';
import { ActionPoseSection } from './components/ActionPoseSection';
import { PaletteSpecs } from './components/PaletteSpecs';
import { ExportSpecModal, LightboxModal } from './components/StudioModals';

export default function App() {
  const [selectedHardware, setSelectedHardware] = useState<HardwareId>('pins');
  const [lightboxPlate, setLightboxPlate] = useState<LightboxPlate | null>(null);
  const [exportOpen, setExportOpen] = useState(false);

  const handleJumpToHardware = (id: HardwareId) => {
    setSelectedHardware(id);
    const el = document.getElementById('hardware');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLocateInTurnaround = (id: HardwareId) => {
    setSelectedHardware(id);
    const el = document.getElementById('turnaround');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1E293B]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-sm"
          >
            Bito Studio
          </a>

          {/* Zone 2: 5 single-line text navigation links */}
          <nav
            aria-label="Design sheet sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#turnaround"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              Turnaround
            </a>
            <a
              href="#expressions"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              Expressions
            </a>
            <a
              href="#hardware"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              Hardware
            </a>
            <a
              href="#action-pose"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              Action Pose
            </a>
            <a
              href="#palette"
              className="hover:text-[#1E293B] hover:underline underline-offset-4 decoration-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              Palette
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#1E293B] text-white text-xs font-semibold hover:bg-[#06B6D4] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
            >
              Export Spec Sheet
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-6">
        {/* Studio Masthead & Full-Width Spec Strip */}
        <section className="pt-12 pb-14 md:pt-16 md:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-slate-500 mb-3">
              BitCraft Kids Tech &amp; Science · 3D Character Design Sheet &amp; Production Bible
            </p>
            <h1
              className="font-display font-extrabold tracking-tight text-[#1E293B] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
            >
              Bito — Interactive Microchip Guide
            </h1>
            <p className="text-base md:text-lg text-slate-600 mt-4 leading-relaxed max-w-2xl">
              Stylized Pixar-soft 3D mascot engineered around a rounded square anodized cyan shell,
              brushed titanium microchip pins, etched cyan circuit traces, and an expressive curved
              glass OLED face.
            </p>
          </div>

          {/* 4-Column Studio Spec Strip */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-200">
            {STUDIO_METRICS.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-slate-500">{metric.label}</dt>
                <dd className="font-display font-semibold text-sm md:text-base text-[#1E293B] mt-1 font-mono">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 01. Primary Orthographic Turnaround Sheet */}
        <TurnaroundViewer
          selectedHardware={selectedHardware}
          onSelectHardware={setSelectedHardware}
          onInspectPlate={setLightboxPlate}
          onJumpToHardware={handleJumpToHardware}
        />

        {/* 02. Digital Display & 4-Expression Sheet */}
        <ExpressionSheet onInspectPlate={setLightboxPlate} />

        {/* 03. Hardware & Tech Callouts */}
        <HardwareCallouts
          selectedHardware={selectedHardware}
          onSelectHardware={setSelectedHardware}
          onLocateInTurnaround={handleLocateInTurnaround}
        />

        {/* 04. Dynamic Action Pose */}
        <ActionPoseSection onInspectPlate={setLightboxPlate} />

        {/* 05. Surface & Color Palette Specifications */}
        <PaletteSpecs />
      </main>

      {/* Quiet Studio Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] mt-8">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold text-[#1E293B]">Bito Character Studio</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 BitCraft Kids Tech</span>
            <span aria-hidden="true">·</span>
            <span>Powered by NexBit</span>
          </div>
          <div className="no-print flex items-center gap-5">
            <a href="#turnaround" className="hover:text-[#1E293B] transition-colors">
              Turnaround
            </a>
            <a href="#expressions" className="hover:text-[#1E293B] transition-colors">
              Expressions
            </a>
            <a href="#hardware" className="hover:text-[#1E293B] transition-colors">
              Hardware
            </a>
            <a href="#palette" className="hover:text-[#1E293B] transition-colors">
              Palette
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LightboxModal plate={lightboxPlate} onClose={() => setLightboxPlate(null)} />
      <ExportSpecModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}
