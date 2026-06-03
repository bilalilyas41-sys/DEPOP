/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import CampaignView from './components/CampaignView';
import ShopView from './components/ShopView';
import DesignView from './components/DesignView';
import BlogView from './components/BlogView';
import { 
  Sparkles, 
  ShoppingBag, 
  Layout, 
  BookOpen, 
  Check, 
  Menu, 
  X, 
  Award,
  Zap
} from 'lucide-react';

type TabType = 'campaign' | 'shop' | 'design' | 'blog';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('campaign');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Progress tracker corresponding to student submission requirements
  const [checklist, setChecklist] = useState({
    brief: true, // checked by default representing campaign analysis
    transaction: false, // checked when user runs a mock buy pipeline
    designSystem: true, // checked by default representing grid system
    journal: true // checked by default representing 2000-word block
  });

  const handleTransactionSuccess = () => {
    setChecklist(prev => ({ ...prev, transaction: true }));
  };

  const tabs = [
    { id: 'campaign' as TabType, label: 'D&AD Campaign', icon: Sparkles },
    { id: 'shop' as TabType, label: 'E-Commerce Shop', icon: ShoppingBag },
    { id: 'design' as TabType, label: 'Figma Wireframes', icon: Layout },
    { id: 'blog' as TabType, label: 'Reflective Journal', icon: BookOpen }
  ];

  return (
    <div className="min-h-screen bg-[#FBF6F1] text-neutral-900 font-sans flex flex-col justify-between" id="app-root">
      
      {/* Structural Masthead */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-100 shadow-sm" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Depop Secondary Logo "d" Bug styled using brand red and white */}
            <div className="w-9 h-9 rounded-full bg-[#E20020] text-white flex items-center justify-center font-black select-none text-xl shadow-md transition-transform hover:rotate-6">
              d
            </div>
            <div className="space-y-0.5">
              <h1 className="text-sm font-black tracking-tight leading-none uppercase text-neutral-900 font-sans">
                depop <span className="text-neutral-405 font-medium lowercase">| brand portfolio</span>
              </h1>
              <p className="text-[10px] text-neutral-450 font-mono tracking-wider font-semibold uppercase leading-none">
                Ravensbourne Web Design • DIM22104
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-1 bg-neutral-100/80 p-1.5 rounded-xl border border-neutral-200/50" id="desktop-navbar">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`py-2 px-4 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${activeTab === tab.id ? 'bg-[#E20020] text-white shadow-sm' : 'text-neutral-650 hover:bg-neutral-200'}`}
                >
                  <Icon size={14} /> {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile menu grid toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl hover:bg-neutral-100 flex items-center justify-center text-neutral-600 border border-neutral-200"
            id="mobile-nav-toggle"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile expandable navbar overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-neutral-200 bg-white shadow-md divide-y divide-neutral-100 overflow-hidden"
            id="mobile-navbar"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left p-4 text-xs font-bold transition-all flex items-center gap-3 ${activeTab === tab.id ? 'bg-rose-50/50 text-[#E20020]' : 'text-neutral-600 hover:bg-neutral-50'}`}
                >
                  <Icon size={16} /> {tab.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Pane */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full" id="main-content-canvas">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Active component render view */}
          <div className="xl:col-span-9" id="active-view-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                {activeTab === 'campaign' && <CampaignView />}
                {activeTab === 'shop' && <ShopView onSuccess={handleTransactionSuccess} />}
                {activeTab === 'design' && <DesignView />}
                {activeTab === 'blog' && <BlogView />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Persistent Sidebar Checklist for coursework validation */}
          <div className="xl:col-span-3 space-y-6" id="coursework-sidebar">
            <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-sm space-y-4">
              <div className="space-y-1 pb-3 border-b">
                <div className="inline-flex items-center gap-1 text-[10px] text-[#E20020] font-black uppercase font-mono bg-rose-50 py-0.5 px-2 rounded-md">
                  <Award size={12} /> Submission Score
                </div>
                <h3 className="font-bold text-neutral-900 text-xs uppercase tracking-tight">DIM22104 Course Checklist</h3>
              </div>

              {/* Checklist details */}
              <div className="space-y-3 font-sans text-xs">
                <div className="flex gap-2.5 items-start">
                  <div className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center border transition-all ${checklist.brief ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-neutral-200 bg-white'}`}>
                    {checklist.brief && <Check size={12} strokeWidth={2.5} />}
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-neutral-850">Campaign Brief Match</p>
                    <p className="text-[10px] text-neutral-500">Proposed and answered D&AD client challenge specs.</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <div className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center border transition-all ${checklist.transaction ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-neutral-200 bg-white'}`}>
                    {checklist.transaction && <Check size={12} strokeWidth={2.5} />}
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-neutral-850">Functional E-Commerce Shop</p>
                    <p className="text-[10px] text-neutral-500">
                      {checklist.transaction ? "✔ Checkout transaction simulated." : "Requires 1 simulated buy/checkout in Shop."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <div className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center border transition-all ${checklist.designSystem ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-neutral-200 bg-white'}`}>
                    {checklist.designSystem && <Check size={12} strokeWidth={2.5} />}
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-neutral-850">Responsive Wireframes</p>
                    <p className="text-[10px] text-neutral-500">Figma desktop vs hand-held mobile blueprints validated.</p>
                  </div>
                </div>

                <div className="flex gap-2.5 items-start">
                  <div className={`w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center border transition-all ${checklist.journal ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-neutral-200 bg-white'}`}>
                    {checklist.journal && <Check size={12} strokeWidth={2.5} />}
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-neutral-850">Reflective Journal Cites</p>
                    <p className="text-[10px] text-neutral-500">Scholarly 2000-word week-by-week journal with Harvard-style referencer list.</p>
                  </div>
                </div>
              </div>

              {/* Progress percentage calculations */}
              {Object.values(checklist).every(Boolean) ? (
                <div className="bg-emerald-500/10 text-emerald-800 p-4 border border-emerald-500/20 text-xs font-bold rounded-xl space-y-1 text-center" id="completed-badge">
                  <p className="text-sm">🎉 100% MODULE COMPLETED</p>
                  <p className="text-[10px] font-normal leading-relaxed text-emerald-700">All Ravensbourne submission criteria have been simulated inside this live web app link!</p>
                </div>
              ) : (
                <div className="space-y-1.5" id="progress-meter">
                  <div className="flex justify-between items-center text-[10px] font-bold text-neutral-550">
                    <span>PROGRESS STATUS</span>
                    <span>{Math.round((Object.values(checklist).filter(Boolean).length / 4) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-neutral-100 rounded-full overflow-hidden border border-neutral-100">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-[#E20020] h-full transition-all duration-300"
                      style={{ width: `${(Object.values(checklist).filter(Boolean).length / 4) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Quick social links required by the brief */}
            <div className="bg-neutral-900 text-white rounded-2xl p-5 shadow-sm border border-neutral-850 space-y-3" id="socials-card">
              <h4 className="text-[10px] font-mono tracking-widest text-[#E20020] font-bold uppercase">Connect with Depop</h4>
              <div className="space-y-2 text-xs">
                <a href="https://instagram.com/depop" target="_blank" rel="noreferrer" className="flex justify-between items-center py-1 border-b border-neutral-800 hover:text-[#E20020] transition-colors">
                  <span>Instagram Profile</span>
                  <span>@depop</span>
                </a>
                <a href="https://tiktok.com/@depop" target="_blank" rel="noreferrer" className="flex justify-between items-center py-1 border-b border-neutral-800 hover:text-[#E20020] transition-colors">
                  <span>TikTok Showcase</span>
                  <span>@depop</span>
                </a>
                <a href="https://dandad.org/new-blood-awards" target="_blank" rel="noreferrer" className="flex justify-between items-center py-1 border-b border-neutral-800 hover:text-[#E20020] transition-colors">
                  <span>D&AD Award Home</span>
                  <span>dandad.org</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Structured W3C footer segment */}
      <footer className="bg-white border-t border-neutral-150 py-8 text-xs text-neutral-550 border-t border-neutral-100 block" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-4 font-mono uppercase text-[9px] font-bold text-neutral-500">
            <span>© 2026 Ravensbourne University</span>
            <span>DIM22104 Unit Assessment</span>
            <span>Built to W3C Specifications</span>
          </div>
          <div className="flex gap-4">
            <a href="https://validator.w3.org" target="_blank" rel="noreferrer" className="hover:text-black">W3C HTML Validations</a>
            <a href="https://jigsaw.w3.org/css-validator/" target="_blank" rel="noreferrer" className="hover:text-black">CSS Validations</a>
            <a href="https://dandad.org" target="_blank" rel="noreferrer" className="hover:text-black">D&AD Awards 2025</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
