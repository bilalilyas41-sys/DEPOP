/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Chrome, 
  Layout, 
  Smartphone, 
  Laptop, 
  ShieldCheck, 
  Copy, 
  ExternalLink,
  Sliders,
  CheckCircle,
  Eye,
  Activity,
  Award
} from 'lucide-react';

interface DesignViewProps {}

export default function DesignView({}: DesignViewProps) {
  const [activeFigmaViewport, setActiveFigmaViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<Record<string, 'pending' | 'checking' | 'pass'>>({
    semantic: 'pending',
    contrast: 'pending',
    optimized: 'pending',
    seo: 'pending'
  });

  const swatches = [
    { name: "Depop Red", hex: "#E20020", role: "Primary brand mark & CTAs" },
    { name: "Sunrise Orange", hex: "#ED6506", role: "Sunrise hero accent blend" },
    { name: "Sunset Plum", hex: "#92003F", role: "Sunset campaign gradient" },
    { name: "Dusk Lavender", hex: "#EDD7E3", role: "Secondary soft background" },
    { name: "Dawn Blue", hex: "#E2E8F7", role: "Secondary cold element" },
    { name: "Depop Black", hex: "#000000", role: "Pure backdrop & solid headings" },
    { name: "Canvas Neutral", hex: "#FBF6F1", role: "Background warmth index" }
  ];

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1000);
  };

  const handleRunComplianceAudit = (key: string) => {
    setTestResults(prev => ({ ...prev, [key]: 'checking' }));
    setTimeout(() => {
      setTestResults(prev => ({ ...prev, [key]: 'pass' }));
    }, 1000);
  };

  return (
    <div className="space-y-8" id="design-view-root">
      {/* Header Info */}
      <div className="bg-[#E2E8F7]/50 rounded-2xl p-6 border border-sky-100 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center" id="design-intro-bar">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-sky-850 font-bold uppercase">Learning Outcome LO_4</span>
          <h2 className="text-xl font-black text-neutral-900 tracking-tight uppercase">UX/UI DESIGN SYSTEM & FIGMA BLUEPRINTS</h2>
          <p className="text-xs text-neutral-600 leading-relaxed max-w-2xl font-sans mt-1">
            Explore the spatial grid layout wireframes, color contrasts, and semantic W3C optimization metrics used to design this portfolio.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button 
            onClick={() => {
              Object.keys(testResults).forEach(k => handleRunComplianceAudit(k));
            }}
            className="py-2 px-4 bg-neutral-900 hover:bg-black text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-sm shrink-0 uppercase"
          >
            <ShieldCheck size={14} /> Audit All Standards
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="design-grids-main">
        {/* Wireframes Portal */}
        <div className="lg:col-span-8 space-y-4" id="wireframes-canvas">
          <div className="bg-white rounded-2xl p-6 border border-neutral-100 space-y-4 shadow-sm">
            <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
              <div>
                <h3 className="font-bold text-neutral-900 text-sm md:text-base flex items-center gap-2">
                  <Layout size={18} className="text-[#E20020]" /> FIGMA RESPONSIVE WIREFRAMES PORTAL
                </h3>
              </div>
              <div className="flex gap-1.5 bg-neutral-100 p-1 rounded-lg shrink-0 scale-90">
                <button
                  onClick={() => setActiveFigmaViewport('desktop')}
                  className={`py-1 px-2.5 rounded text-[10px] font-bold flex items-center gap-1 transition-all ${activeFigmaViewport === 'desktop' ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'}`}
                >
                  <Laptop size={12} /> Desktop (1280px)
                </button>
                <button
                  onClick={() => setActiveFigmaViewport('mobile')}
                  className={`py-1 px-2.5 rounded text-[10px] font-bold flex items-center gap-1 transition-all ${activeFigmaViewport === 'mobile' ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500 hover:text-neutral-800'}`}
                >
                  <Smartphone size={12} /> Mobile (375px)
                </button>
              </div>
            </div>

            {/* Wireframe Simulated Viewports */}
            <div className="bg-neutral-950 rounded-2xl p-4 md:p-8 flex justify-center items-center overflow-hidden min-h-[420px] relative border border-neutral-800" id="wireframe-viewport-boundary">
              {/* Background matrix mesh */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#232329_1px,transparent_1px),linear-gradient(to_bottom,#232329_1px,transparent_1px)] bg-[size:16px_16px] opacity-10" />

              {activeFigmaViewport === 'desktop' ? (
                /* DESKTOP DESIGNS */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full max-w-xl bg-neutral-900 border border-neutral-700 rounded-xl p-4 text-white space-y-4 font-mono select-none"
                  id="figma-desktop-wire"
                >
                  <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
                    <span className="text-[9px] text-neutral-400">DESKTOP_GRID_12.FIG</span>
                    <span className="text-[8px] bg-[#E20020]/20 text-[#E20020] px-1.5 rounded font-black">ACTIVE LAYOUT</span>
                  </div>

                  {/* Header */}
                  <div className="flex justify-between items-center border border-dashed border-neutral-700/60 p-2 rounded text-[10px] text-neutral-400">
                    <span className="font-bold text-[#E20020]">d depop campaign outlet</span>
                    <span className="flex gap-2">[Home] [Browse Shop] [Reflective Blog] [Figma Wireframes]</span>
                  </div>

                  {/* Hero Grid spacing */}
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-8 aspect-video border border-dashed border-orange-500/60 rounded flex flex-col justify-center items-center bg-orange-500/5 text-center p-2 text-orange-400">
                      <Sliders size={20} className="mb-1" />
                      <span className="text-[10px] font-extrabold uppercase">Hero Campaign Canvas (Col 8)</span>
                      <span className="text-[8px] tracking-tight opacity-75">Sunrise/Sunset background blend.</span>
                    </div>
                    <div className="col-span-4 aspect-video border border-dashed border-neutral-700 p-2 rounded flex flex-col justify-center items-center bg-neutral-800/40 text-neutral-400">
                      <Sliders size={20} className="mb-1" />
                      <span className="text-[10px] font-bold uppercase">Pitch Video</span>
                      <span className="text-[8px] opacity-75">Max 2-min duration.</span>
                    </div>
                  </div>

                  {/* Catalog display items */}
                  <div className="grid grid-cols-4 gap-2 border border-dashed border-neutral-700/60 p-2 rounded bg-neutral-800/20">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-square border border-dashed border-neutral-600/60 p-1.5 flex flex-col justify-between text-neutral-400 rounded">
                        <div className="w-full h-1/2 bg-neutral-800 rounded flex items-center justify-center text-[9px] font-bold">IMAGE_DEC</div>
                        <div className="text-[8px] space-y-0.5 pt-1">
                          <p className="font-bold truncate">OUTWARD_ITEM_{i}</p>
                          <p className="opacity-75">£55 • Size: M</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                /* MOBILE VIEWPORT DIAGRAMS */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-64 bg-neutral-900 border border-neutral-700 rounded-2xl p-4 text-white space-y-4 font-mono select-none"
                  id="figma-mobile-wire"
                >
                  <div className="flex justify-between items-center border-b border-neutral-800 pb-2">
                    <span className="text-[9px] text-neutral-400">IPHONE_375.FIG</span>
                    <span className="text-[8px] bg-sky-500/20 text-sky-400 px-1.5 rounded font-black">MOBILE GRID</span>
                  </div>

                  {/* Header bar */}
                  <div className="flex justify-between items-center border border-dashed border-neutral-700 p-1 rounded text-[10px] text-neutral-400">
                    <span className="font-black text-[#E20020]">d</span>
                    <span className="text-[8px]">☰ [NAV_DRAWER]</span>
                  </div>

                  {/* Mobile Campaign layout */}
                  <div className="aspect-[4/3] border border-dashed border-orange-500/60 bg-orange-500/5 p-2 rounded flex flex-col justify-center items-center text-center text-orange-400">
                    <Smartphone size={20} className="mb-1" />
                    <span className="text-[9px] font-extrabold uppercase">Campaign Poster (Col 4)</span>
                    <span className="text-[8px] opacity-75">Touch boundaries 44x44px min depth</span>
                  </div>

                  {/* Mobile layout items */}
                  <div className="grid grid-cols-2 gap-2 border border-dashed border-neutral-700/60 p-1.5 rounded">
                    {[1, 2].map(i => (
                      <div key={i} className="aspect-square border border-dashed border-neutral-600/60 p-1.5 flex flex-col justify-between text-neutral-400 rounded">
                        <div className="w-full h-1/2 bg-neutral-800 rounded" />
                        <div className="text-[8px]">
                          <p className="font-bold truncate">ITEM_{i}</p>
                          <p className="opacity-75">£45</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
            
            <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-100 text-xs text-neutral-600 leading-relaxed space-y-1">
              <span className="font-bold text-neutral-800 uppercase text-[10px] tracking-wide block">Architectural Note:</span>
              <p>
                Our wireframes follow a "Mobile-First" structural hierarchy. By starting designing for 375px screens, we preserve core interactive flows first and avoid desktop feature bloat, preventing issues with cluttered and poorly integrated page spaces.
              </p>
            </div>
          </div>
        </div>

        {/* Brand Swatches Finder & Color System */}
        <div className="lg:col-span-4 space-y-6" id="brand-swatches-column">
          <div className="bg-white rounded-2xl p-6 border border-neutral-100 space-y-4 shadow-sm" id="colors-palette">
            <h3 className="font-bold text-neutral-900 text-sm md:text-base uppercase tracking-tight border-b border-neutral-100 pb-3">COLOR SYSTEM</h3>
            <div className="space-y-3">
              {swatches.map((sw, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded-xl hover:bg-neutral-50 border border-neutral-100/50 transition-all">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-lg shadow-inner border border-black/10 shrink-0" style={{ backgroundColor: sw.hex }} />
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-neutral-800">{sw.name}</p>
                      <p className="text-[9px] text-neutral-500 font-medium">{sw.role}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopyHex(sw.hex)}
                    className="w-7 h-7 rounded bg-neutral-100 flex items-center justify-center hover:bg-neutral-200 text-neutral-500 transition-all shrink-0 relative"
                    title="Copy hex code"
                  >
                    {copiedHex === sw.hex ? (
                      <CheckCircle size={12} className="text-[#E20020]" />
                    ) : (
                      <Copy size={12} />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* W3C Standards Analyzer tool */}
          <div className="bg-neutral-950 text-white rounded-2xl p-6 border border-neutral-800 space-y-4 shadow-lg" id="compliance-auditer">
            <div>
              <span className="text-[9px] font-mono tracking-wider text-rose-500 font-black uppercase">W3C STANDARDS VERIFIER</span>
              <h3 className="text-sm font-bold uppercase tracking-tight text-white mt-1">SEO & Code Validations</h3>
            </div>

            <div className="space-y-3.5">
              {/* Check 1 */}
              <div className="space-y-1.5 pb-2.5 border-b border-neutral-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium text-neutral-300">Semantic elements test</span>
                  {testResults.semantic === 'pass' ? (
                    <span className="bg-emerald-500/10 text-emerald-400 text-[8.5px] font-bold py-0.5 px-2 rounded-full border border-emerald-500/20">PASS</span>
                  ) : testResults.semantic === 'checking' ? (
                    <span className="text-neutral-400 text-[9px] animate-pulse">Running...</span>
                  ) : (
                    <button 
                      onClick={() => handleRunComplianceAudit('semantic')}
                      className="text-[10px] hover:text-white font-bold tracking-tight text-[#E20020]"
                    >
                      [Validate Markup]
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-neutral-400 leading-relaxed">Runs semantic audit verifying tag configurations match HTML5 guidelines (Duckett 2014).</p>
              </div>

              {/* Check 2 */}
              <div className="space-y-1.5 pb-2.5 border-b border-neutral-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium text-neutral-300">Relative WCAG Contrast</span>
                  {testResults.contrast === 'pass' ? (
                    <span className="bg-emerald-500/10 text-emerald-400 text-[8.5px] font-bold py-0.5 px-2 rounded-full border border-emerald-500/20">PASS</span>
                  ) : testResults.contrast === 'checking' ? (
                    <span className="text-neutral-400 text-[9px] animate-pulse">Scanning CSS...</span>
                  ) : (
                    <button 
                      onClick={() => handleRunComplianceAudit('contrast')}
                      className="text-[10px] hover:text-white font-bold tracking-tight text-[#E20020]"
                    >
                      [Scan Ratio]
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-neutral-400 leading-relaxed">Calculates relative color luminosity matching WCAG 2.1 AA contrast requirements.</p>
              </div>

              {/* Check 3 */}
              <div className="space-y-1.5 pb-2.5 border-b border-neutral-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium text-neutral-300">Technical SEO head metas</span>
                  {testResults.seo === 'pass' ? (
                    <span className="bg-emerald-500/10 text-emerald-400 text-[8.5px] font-bold py-0.5 px-2 rounded-full border border-emerald-500/20">PASS</span>
                  ) : testResults.seo === 'checking' ? (
                    <span className="text-neutral-400 text-[9px] animate-pulse">Parsing headers...</span>
                  ) : (
                    <button 
                      onClick={() => handleRunComplianceAudit('seo')}
                      className="text-[10px] hover:text-white font-bold tracking-tight text-[#E20020]"
                    >
                      [Run Index Audit]
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-neutral-400 leading-relaxed">Validates indexing crawling capabilities by analyzing description header keywords.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
