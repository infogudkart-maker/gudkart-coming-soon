/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

export default function App() {
  const [animationPhase, setAnimationPhase] = useState<'initial' | 'moving' | 'ready'>('initial');

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setAnimationPhase('moving');
    }, 1500);

    const timer2 = setTimeout(() => {
      setAnimationPhase('ready');
    }, 2300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-brand-light/30 flex flex-col">
      {/* Decorative Background Circles */}
      <div className="bg-circle bg-circle-tr" />
      <div className="bg-circle bg-circle-bl" />

      {/* Opening Animation Logo Placeholder */}
      <img
        src="1.png"
        id="logo"
        alt="GoodKart Logo"
        className={`intro-logo ${animationPhase !== 'initial' ? 'move-to-nav' : ''}`}
      />

      {/* Main Content */}
      <div className={`main-content flex flex-col min-h-screen ${animationPhase === 'ready' ? 'visible' : ''}`}>
        {/* Navbar */}
        <nav className="w-full px-8 py-4 flex items-center justify-between z-50 bg-white/80 backdrop-blur-sm border-b border-brand-border">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12" />
            <div className="flex items-baseline">
              <span className="text-2xl font-bold text-brand-primary">Good</span>
              <span className="text-2xl font-light text-brand-light">kart</span>
            </div>
          </div>
          <div className="hidden md:block text-sm font-medium text-slate-500">
            Good Deals. Good Life.
          </div>
        </nav>

        {/* Hero Section */}
        <main className="flex-1 flex flex-col justify-center items-center px-6 py-10 max-w-5xl mx-auto w-full text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            Something Big is On Its Way
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            India's seller-first marketplace where you keep every rupee you earn.
            No hidden cuts. Just pure profit — your way.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <span className="feature-pill">Seller-First Platform</span>
            <span className="feature-pill">Transparent Pricing</span>
            <span className="feature-pill">Maximum Profit</span>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
            <div className="stat-card">
              <span className="text-3xl font-bold text-brand-primary mb-2">100%</span>
              <span className="text-slate-600 font-medium">Your Profit</span>
            </div>
            <div className="stat-card">
              <span className="text-3xl font-bold text-brand-primary mb-2">Zero</span>
              <span className="text-slate-600 font-medium">Hidden Cuts</span>
            </div>
            <div className="stat-card">
              <span className="text-3xl font-bold text-brand-primary mb-2">∞</span>
              <span className="text-slate-600 font-medium">Possibilities</span>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-4 text-center border-t border-brand-border bg-brand-tint/30">
          <p className="text-slate-500 text-sm">
            © 2025 GoodKart · Built for Sellers, by Sellers
          </p>
        </footer>
      </div>
    </div>
  );
}
