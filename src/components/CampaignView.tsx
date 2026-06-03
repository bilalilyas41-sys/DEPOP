/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CAMPAIGN_MANIFESTO } from '../data';
import { 
  Sparkles, 
  MapPin, 
  Camera, 
  Share2, 
  Download, 
  Tv, 
  Check, 
  Eye, 
  RefreshCw,
  Award,
  BookOpen
} from 'lucide-react';

interface CampaignViewProps {}

export default function CampaignView({}: CampaignViewProps) {
  // Post Creator State
  const [selectedslogan, setSelectedSlogan] = useState("RE:WEAR THE STREETS");
  const [selectedBg, setSelectedBg] = useState("sunrise"); // sunrise, sunset, dusk, dawn, black
  const [customText, setCustomText] = useState("0% SELLER FEES FOR 30 DAYS");
  const [selectedLook, setSelectedLook] = useState("Y2K Retro"); // Y2K Retro, Gorpcore, Grunge, Minimalist
  const [activeTab, setActiveTab] = useState<'manifesto' | 'builder'>('manifesto');
  const [likesCount, setLikesCount] = useState(128);
  const [hasLiked, setHasLiked] = useState(false);

  const slogans = [
    "RE:WEAR THE STREETS",
    "YOUR STREET. YOUR RUNWAY.",
    "DEPOP UNFILTERED: WEAR THE REAL",
    "CHALLENGE THE COLD TROPES",
    "CIRCULAR SINCE DAY ONE"
  ];

  const backgroundGradients: Record<string, string> = {
    sunrise: "linear-gradient(135deg, #ED6506 0%, #E9520E 50%, #E20020 100%)",
    sunset: "linear-gradient(135deg, #E20020 0%, #92003F 50%, #41164F 100%)",
    dusk: "linear-gradient(135deg, #EDD7E3 0%, #FBF6F1 100%)",
    dawn: "linear-gradient(135deg, #E2E8F7 0%, #FBF6F1 100%)",
    black: "linear-gradient(135deg, #18181B 0%, #000000 100%)"
  };

  const getBgStyle = (bg: string) => {
    return { background: backgroundGradients[bg] || backgroundGradients.sunrise };
  };

  const handleLike = () => {
    if (hasLiked) {
      setLikesCount(prev => prev - 1);
    } else {
      setLikesCount(prev => prev + 1);
    }
    setHasLiked(!hasLiked);
  };

  return (
    <div className="space-y-8" id="campaign-view-root">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl text-white p-8 md:p-12 shadow-xl" style={getBgStyle('sunset')} id="campaign-hero">
        <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold tracking-wider uppercase mb-2 backdrop-blur-sm" id="campaign-badge">
            <Award size={14} /> D&AD New Blood Awards 2025
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-none font-sans" id="campaign-title">
            MAKE DEPOP THE <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-[#E20020] animate-pulse">
              TALK OF THE TOWN
            </span>
          </h1>
          <p className="text-base md:text-lg text-rose-100 font-sans leading-relaxed" id="campaign-description">
            Our award-winning digital marketing project proposal of the "depop" D&AD brief, built to W3C standards for Ravensbourne University DIM22104.
          </p>
          <div className="flex flex-wrap gap-4 pt-4" id="campaign-nav-buttons">
            <button 
              onClick={() => setActiveTab('manifesto')} 
              className={`px-5 py-2.5 rounded-xl font-bold transition-all text-sm flex items-center gap-2 ${activeTab === 'manifesto' ? 'bg-white text-black shadow-md' : 'bg-black/30 hover:bg-black/40 text-white'}`}
              id="btn-nav-manifesto"
            >
              <BookOpen size={16} /> Campaign Strategy
            </button>
            <button 
              onClick={() => setActiveTab('builder')} 
              className={`px-5 py-2.5 rounded-xl font-bold transition-all text-sm flex items-center gap-2 ${activeTab === 'builder' ? 'bg-white text-black shadow-md' : 'bg-black/30 hover:bg-black/40 text-white'}`}
              id="btn-nav-builder"
            >
              <Sparkles size={16} /> Interactive Post Builder
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'manifesto' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="manifesto-grid">
          {/* Main Manifesto */}
          <div className="lg:col-span-2 space-y-6" id="manifesto-left">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-neutral-100 space-y-6" id="manifesto-card">
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-wider text-[#E20020] font-bold">Campaign Concept</h3>
                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-neutral-900 font-sans uppercase">
                  {CAMPAIGN_MANIFESTO.title}
                </h2>
                <p className="text-sm text-neutral-500 font-mono italic">{CAMPAIGN_MANIFESTO.subtitle}</p>
              </div>

              <p className="text-neutral-700 leading-relaxed text-base">
                {CAMPAIGN_MANIFESTO.concept}
              </p>

              <hr className="border-neutral-100" />

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-neutral-900">How The Campaign Works</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {CAMPAIGN_MANIFESTO.howItWorks.map((step, idx) => (
                    <div key={idx} className="space-y-2 p-4 rounded-xl bg-neutral-50 border border-neutral-100/50 hover:border-[#E20020]/20 transition-all">
                      <div className="w-8 h-8 rounded-full bg-[#E20020]/10 text-[#E20020] flex items-center justify-center font-bold text-sm">
                        {idx + 1}
                      </div>
                      <h4 className="font-bold text-neutral-800 text-sm md:text-base">{step.title}</h4>
                      <p className="text-xs text-neutral-600 leading-relaxed">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Campaign Visual Pillars */}
            <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-100" id="pillars-card">
              <h3 className="text-lg font-bold text-neutral-900 mb-4">Core Disruption Pillars</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-neutral-100">
                  <div className="text-orange-500"><MapPin size={24} /></div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-neutral-800">Hyper-Local Activation</h4>
                    <p className="text-xs text-neutral-600">Posters and runways deployed directly across major UK urban hotspots targeting colleges and art schools.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-neutral-100">
                  <div className="text-[#E20020]"><Camera size={24} /></div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-neutral-800">Social-First Sourcing</h4>
                    <p className="text-xs text-neutral-600">Users' standard outfit uploads automatically sync to virtual closets, making it seamless to monetize current fits.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-neutral-100">
                  <div className="text-[#E20020]"><Share2 size={24} /></div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-neutral-800">Earned Media Over Paid Ads</h4>
                    <p className="text-xs text-neutral-600">Leverages the creative self-expression of the youth rather than relying on standard TV advertising channels.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-neutral-100">
                  <div className="text-violet-500"><Tv size={24} /></div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-neutral-800">Anti-AI-Slop Cleanliness</h4>
                    <p className="text-xs text-neutral-600">Keeping campaigns visual and human-generated representing the unedited textures of real, second-hand UK style.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Campaign Stats & Specs */}
          <div className="space-y-6" id="manifesto-right">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 space-y-4" id="stats-card">
              <h3 className="font-bold text-neutral-900 text-lg border-b border-neutral-100 pb-3 uppercase tracking-tight">Campaign Specs</h3>
              <div className="space-y-4">
                {CAMPAIGN_MANIFESTO.stats.map((stat, idx) => (
                  <div key={idx} className="flex justify-between items-center py-1 border-b border-dashed border-neutral-100 last:border-0">
                    <span className="text-sm text-neutral-500 font-medium">{stat.label}</span>
                    <span className="text-sm font-bold text-neutral-900" style={{ color: idx % 2 === 0 ? '#E20020' : undefined }}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Campaign Video Proposal Card */}
            <div className="bg-neutral-900 text-white rounded-2xl p-6 shadow-md border border-neutral-800 space-y-4" id="video-promo-card">
              <h3 className="font-bold text-[#E20020] text-xs uppercase tracking-wider font-mono">Creative Video Outline</h3>
              <h4 className="text-xl font-bold tracking-tight">"Where fashion comes last, and style rules."</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                As required by the D&AD brief, we designed a mock 2-minute pitch film showing the user journey.
              </p>
              <div className="relative aspect-video rounded-xl bg-neutral-800 flex flex-col justify-center items-center overflow-hidden group hover:border-[#E20020]/40 transition-all border border-neutral-700" id="video-sim-overlay">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-[#E20020]/10 mix-blend-multiply" />
                <Camera className="text-[#E20020] mb-2 animate-bounce" size={32} />
                <span className="text-xs text-white uppercase tracking-widest font-bold">Proposal Video</span>
                <span className="text-[10px] text-neutral-400 mt-1">2:00 MINS • HD READY</span>
                
                <div className="absolute bottom-3 left-3 flex gap-1.5 items-center">
                  <div className="w-2 h-2 rounded-full bg-[#E20020] animate-ping" />
                  <span className="text-[9px] text-[#ED6506] font-mono">PITCH_SIM_LIVE</span>
                </div>
              </div>
              <div className="space-y-2 text-xs text-neutral-300">
                <p className="flex gap-2 items-start"><Check className="text-emerald-500 flex-shrink-0" size={14} /> <span><strong>0:00 - 0:30</strong>: The Problem. Generic big-budget TV commercials.</span></p>
                <p className="flex gap-2 items-start"><Check className="text-emerald-500 flex-shrink-0" size={14} /> <span><strong>0:30 - 1:15</strong>: The Solution, RE:WEAR runway launch on Oxford St.</span></p>
                <p className="flex gap-2 items-start"><Check className="text-emerald-500 flex-shrink-0" size={14} /> <span><strong>1:15 - 2:00</strong>: Traction. Local community profits and user metrics.</span></p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* INTERACTIVE POST BUILDER: High-fidelity tool to create real promotional materials. Sets apart the design craftsmanship! */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="builder-grid">
          {/* Controls Panel */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 space-y-6" id="builder-controls">
            <div className="space-y-2 border-b border-neutral-100 pb-3">
              <h2 className="text-xl font-bold text-neutral-900 tracking-tight flex items-center gap-2">
                <Sparkles size={20} className="text-[#E20020]" /> PROMOTIONAL MATERIAL BUILDER
              </h2>
              <p className="text-xs text-neutral-500">
                Design custom, high-impact branding decals to answer the D&AD brief and invite users to checkout.
              </p>
            </div>

            {/* Slogan selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-700 uppercase tracking-wide">1. Select Creative Slogan</label>
              <div className="space-y-2">
                {slogans.map((slogan, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSlogan(slogan)}
                    className={`w-full text-left p-3 rounded-xl border text-xs font-bold transition-all flex justify-between items-center ${selectedslogan === slogan ? 'border-[#E20020] bg-rose-50/40 text-neutral-900' : 'border-neutral-100 hover:bg-neutral-50 text-neutral-600'}`}
                  >
                    <span>{slogan}</span>
                    {selectedslogan === slogan && <Check size={14} className="text-[#E20020]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Background Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-700 uppercase tracking-wide">2. Color Palette / Theme</label>
              <div className="grid grid-cols-5 gap-2">
                {Object.keys(backgroundGradients).map((bg) => (
                  <button
                    key={bg}
                    onClick={() => setSelectedBg(bg)}
                    className={`aspect-square rounded-lg border-2 relative overflow-hidden transition-all ${selectedBg === bg ? 'border-neutral-900 scale-105' : 'border-transparent'}`}
                    style={getBgStyle(bg)}
                    title={bg}
                  >
                    <span className="sr-only">{bg}</span>
                    {selectedBg === bg && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <Check size={16} className="text-white drop-shadow-sm" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
              <div className="text-[10px] text-neutral-400 italic">
                Derived directly from Depop's Sunrise, Sunset, Dusk, and Dawn brand standards.
              </div>
            </div>

            {/* Slogan Look Overlay */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-700 uppercase tracking-wide">3. Stylized Target Aesthetic</label>
              <div className="grid grid-cols-2 gap-2">
                {['Y2K Retro', 'Gorpcore', 'Grunge', 'Minimalist'].map((look) => (
                  <button
                    key={look}
                    onClick={() => setSelectedLook(look)}
                    className={`p-2.5 rounded-lg border text-xs font-semibold uppercase text-center transition-all ${selectedLook === look ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'}`}
                  >
                    {look}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom text parameters */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-700 uppercase tracking-wide">4. Call to Action (CTA)</label>
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value.toUpperCase())}
                placeholder="E.G. SCAN TO SWAP CLOSETS"
                className="w-full p-3 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#E20020]"
                maxLength={45}
              />
            </div>

            <div className="pt-4 border-t border-neutral-100 flex gap-4">
              <button 
                onClick={() => {
                  setSelectedSlogan(slogans[Math.floor(Math.random() * slogans.length)]);
                  const bgs = Object.keys(backgroundGradients);
                  setSelectedBg(bgs[Math.floor(Math.random() * bgs.length)]);
                }}
                className="flex-1 py-2.5 px-4 border border-neutral-300 rounded-xl text-xs font-bold hover:bg-neutral-50 transition-all text-neutral-700 flex items-center justify-center gap-2"
              >
                <RefreshCw size={14} /> Randomize
              </button>
            </div>
          </div>

          {/* Poster Showcase Render */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4" id="builder-preview-canvas">
            {/* Visual Canvas */}
            <div 
              className="w-full aspect-[4/5] rounded-3xl p-8 md:p-12 shadow-lg flex flex-col justify-between text-white relative overflow-hidden transition-all duration-500 border border-neutral-200"
              style={getBgStyle(selectedBg)}
              id="marketing-poster"
            >
              {/* Abstract Styling Layers */}
              <div className="absolute inset-0 bg-black/5 mix-blend-multiply" />
              
              {/* Header Info */}
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <h4 className="text-[10px] font-mono tracking-widest bg-black/20 py-1 px-2.5 rounded-full inline-block backdrop-blur-md">
                    DEPOP OUTDOOR INTERACTIVE
                  </h4>
                </div>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center font-black text-black select-none text-base shadow-sm">
                  d
                </div>
              </div>

              {/* Slogan Render Area */}
              <div className="relative z-10 space-y-4 max-w-lg my-auto">
                {/* Vintage Serifs / Display Sans pairings based on Depop lookbook styles */}
                <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase leading-none font-sans drop-shadow-sm select-none break-words">
                  {selectedslogan}
                </h2>
                <div className="h-1 w-16 bg-white rounded-full" />
                <p className="text-xs font-mono tracking-wider opacity-90 uppercase bg-white/15 py-1 px-3 rounded inline-block backdrop-blur-sm">
                  STYLE DIRECTION: {selectedLook}
                </p>
              </div>

              {/* Footer Information */}
              <div className="relative z-10 space-y-3 pt-4 border-t border-white/20">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono tracking-widest text-white/70">PROMOTION CALL TO ACTION</p>
                    <p className="text-sm font-extrabold tracking-tight shrink-0 select-none uppercase break-words">{customText || "VISIT DEPOP.ORG/NEWBUD"}</p>
                  </div>
                  
                  {/* Mock QR Asset */}
                  <div className="bg-white p-2 rounded-xl text-neutral-900 flex flex-col items-center gap-1 shrink-0 shadow-md">
                    <div className="w-12 h-12 bg-[#000000] rounded flex flex-col justify-center items-center relative overflow-hidden">
                      <div className="text-white text-[8px] font-black tracking-widest">DEPOP</div>
                      {/* Generates standard abstract pixel details mapping a QR */}
                      <div className="grid grid-cols-4 gap-0.5 mt-0.5 p-0.5 bg-white w-10 h-10 rounded">
                        {[...Array(16)].map((_, i) => (
                          <div key={i} className={`w-full h-full rounded-sm ${i % 3 === 0 || i % 5 === 1 ? 'bg-neutral-900' : 'bg-transparent'}`} />
                        ))}
                      </div>
                    </div>
                    <span className="text-[6px] font-black uppercase text-center block">SCAN TO APP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-sm border border-neutral-100">
              <div className="flex gap-2 items-center">
                <button 
                  onClick={handleLike}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${hasLiked ? 'bg-rose-50 border-rose-200 text-[#E20020]' : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={hasLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                  </svg>
                </button>
                <span className="text-xs font-bold text-neutral-600 font-mono text-center w-24">
                  {likesCount} Mock Likes
                </span>
              </div>
              <div className="flex-1 flex gap-2 justify-end">
                <button 
                  onClick={() => alert("Simulation: Creative file exported. The JPEG file 'campaign_poster.jpeg' is ready for export in 300dpi.")}
                  className="flex items-center gap-1.5 px-4 py-2 bg-neutral-900 text-white text-xs font-bold rounded-xl hover:bg-black transition-all shadow-md shrink-0"
                  id="btn-poster-sim"
                >
                  <Download size={14} /> Export Asset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
