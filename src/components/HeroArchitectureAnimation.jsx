import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  User, Server, Webhook, ShieldCheck, 
  CreditCard, Database, RefreshCcw, Radio, 
  Link2, CheckCircle2, Activity
} from 'lucide-react';

export default function HeroArchitectureAnimation() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const totalSteps = 10; // 1 to 9 are nodes, 10 is Evaluasi
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.1 });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === 'k') setIsPaused(prev => !prev);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    // Stop the timer if manually paused OR if the component is out of the viewport
    if (isPaused || !isInView) return;
    
    const timer = setInterval(() => {
      setCurrentStep(prev => (prev >= totalSteps ? 1 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, isInView, totalSteps]);

  const isActive = (step) => currentStep === step;
  const isEvaluasiActive = currentStep === 10;

  // Connection Line Component
  const Connector = ({ step, direction, highlightColor = 'blue' }) => {
    const isRight = direction === 'right';
    const isLeft = direction === 'left';
    const isDown = direction === 'down';
    
    const active = isActive(step); 

    let positioning = '';
    if (isRight) positioning = 'top-1/2 -right-[40px] w-[40px] h-[3px] -translate-y-1/2';
    if (isLeft) positioning = 'top-1/2 -left-[40px] w-[40px] h-[3px] -translate-y-1/2';
    if (isDown) positioning = 'bottom-[-40px] md:bottom-[-50px] left-1/2 w-[3px] h-[40px] md:h-[50px] -translate-x-1/2';

    return (
      <div className={`absolute ${positioning} overflow-hidden rounded-full z-0 bg-gray-200/60`}>
        {/* Animated Snake Gradient */}
        <motion.div
          animate={{ 
            left: isRight ? ['-100%', '100%'] : (isLeft ? ['100%', '-100%'] : '0%'),
            top: isDown ? ['-100%', '100%'] : '0%',
            opacity: active ? 1 : 0
          }}
          transition={{ 
            left: { repeat: Infinity, duration: 1.5, ease: "linear" },
            top: { repeat: Infinity, duration: 1.5, ease: "linear" },
            opacity: { duration: 0.8, ease: "easeInOut" }
          }}
          className={`absolute w-full h-full transform-gpu ${isDown ? 'bg-gradient-to-b' : (isLeft ? 'bg-gradient-to-l' : 'bg-gradient-to-r')} ${highlightColor === 'blue' ? 'from-transparent via-blue-500 to-transparent shadow-[0_0_8px_rgba(59,130,246,0.8)]' : 'from-transparent via-emerald-500 to-transparent shadow-[0_0_8px_rgba(16,185,129,0.8)]'}`}
          style={{ willChange: 'transform, left, top, opacity' }}
        />
      </div>
    );
  };

  const NodeCard = ({ step, icon: Icon, title, badge, highlightColor = 'blue', connectTo = [] }) => {
    const active = isActive(step);
    
    // Richer styling logic
    const glowColor = highlightColor === 'blue' ? 'rgba(59,130,246,0.5)' : 'rgba(16,185,129,0.5)';
    const beamColor = highlightColor === 'blue' ? '#3b82f6' : '#10b981';
    const activeBg = active ? (highlightColor === 'blue' ? 'bg-gradient-to-b from-blue-50 to-white' : 'bg-gradient-to-b from-emerald-50 to-white') : 'bg-white';
    const iconBgActive = highlightColor === 'blue' ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg' : 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg';
    const iconBgInactive = 'bg-gray-50 text-gray-400 shadow-inner border border-gray-100';
    const iconBg = active ? iconBgActive : iconBgInactive;
    const titleColor = active ? 'text-gray-900' : 'text-gray-500';

    return (
      <motion.div
        animate={{ 
          scale: active ? 1.05 : 1,
          boxShadow: active 
            ? `0 15px 35px -5px ${glowColor}` 
            : '0 4px 6px -1px rgba(0,0,0,0.05)'
        }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{ willChange: 'transform, box-shadow' }}
        className={`relative w-full h-[80px] md:h-[90px] rounded-3xl transition-all duration-1000 z-10 transform-gpu ${!active ? 'border border-gray-200/80 bg-white' : 'border-transparent'}`}
      >
        {/* Animated Border Beam (Always Mounted, Opacity Transition) */}
        <div className={`absolute inset-0 rounded-3xl overflow-hidden z-0 transition-opacity duration-1000 ease-in-out ${active ? 'opacity-100' : 'opacity-0'}`}>
          <div 
            className="absolute top-1/2 left-1/2 aspect-square w-[250%] animate-spin"
            style={{
              marginLeft: '-125%',
              marginTop: '-125%',
              background: `conic-gradient(from 0deg, transparent 75%, ${beamColor} 100%)`,
              animationDuration: '3s'
            }}
          />
        </div>

        {/* Inner Card (Mask - optimized by removing backdrop-blur) */}
        <div 
          className={`absolute ${active ? 'inset-[2px] md:inset-[3px]' : 'inset-0'} ${activeBg} z-10 flex flex-col items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,1)] transition-all duration-1000 ease-in-out`}
          style={{ borderRadius: active ? '21px' : '24px' }}
        >
          <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center mb-1 transition-all duration-500 ${iconBg}`}>
            <Icon className="w-4 h-4 md:w-5 md:h-5" />
          </div>
          <p className={`text-[11px] md:text-sm font-bold text-center leading-tight transition-colors duration-500 ${titleColor}`}>{title}</p>
        </div>
        
        {badge && (
          <div className={`absolute -top-3 left-1/2 -translate-x-1/2 ${active ? (highlightColor === 'blue' ? 'bg-gradient-to-r from-blue-600 to-blue-500' : 'bg-gradient-to-r from-emerald-500 to-emerald-400') : 'bg-gray-400'} text-white text-[10px] md:text-xs font-bold px-2 md:px-3 py-0.5 rounded-full shadow-md whitespace-nowrap z-20 transition-all duration-500 border border-white/20`}>
            {badge}
          </div>
        )}

        {connectTo.map((dir, i) => (
          <Connector key={i} step={step} direction={dir} />
        ))}
      </motion.div>
    );
  };

  return (
    <div ref={containerRef} className="w-full h-full flex flex-col relative bg-white rounded-b-[20px] overflow-hidden min-h-[480px]">
      
      {/* Subtle Dot Pattern Background */}
      <div className="absolute inset-0 opacity-[0.04] z-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>

      {/* Grid Layout Container */}
      <div className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="grid grid-cols-4 grid-rows-3 gap-x-[20px] md:gap-x-[40px] gap-y-[40px] md:gap-y-[50px] w-full max-w-5xl relative z-10 mx-auto mt-4 md:mt-2">
          
          {/* Row 1: Left to Right */}
          <div className="row-start-1 col-start-1 relative"><NodeCard step={1} icon={User} title="Donor" connectTo={['right']} /></div>
          <div className="row-start-1 col-start-2 relative"><NodeCard step={2} icon={Server} title="Midtrans Sandbox" connectTo={['right']} /></div>
          <div className="row-start-1 col-start-3 relative"><NodeCard step={3} icon={Webhook} title="Webhook Event" connectTo={['right']} /></div>
          <div className="row-start-1 col-start-4 relative"><NodeCard step={4} icon={ShieldCheck} title="Idempotency Check" badge="K1 Mencegah Duplicate" highlightColor="emerald" connectTo={['down']} /></div>
          
          {/* Row 2: Right to Left */}
          {/* Panel Skenario Uji (Elegan & Detail) */}
          <div className="col-start-1 row-start-2 flex items-center justify-center h-full p-0 md:p-1 relative z-10">
            <div className="w-full h-[80px] md:h-[90px] bg-white/95 backdrop-blur-xl border border-gray-200/80 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,1)] flex flex-col justify-center px-3 md:px-4 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
              {/* Header */}
              <div className="flex items-center justify-between mb-1.5 md:mb-2">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-blue-50 flex items-center justify-center">
                    <Activity className="w-2.5 h-2.5 md:w-3 md:h-3 text-blue-600" />
                  </div>
                  <span className="text-[10px] md:text-xs font-bold text-gray-800 uppercase tracking-widest">Skenario Uji</span>
                </div>
                <span className="relative flex h-2 w-2">
                  <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${currentStep < 10 ? 'bg-blue-400 animate-ping' : 'bg-emerald-400'}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${currentStep < 10 ? 'bg-blue-500' : 'bg-emerald-500'}`}></span>
                </span>
              </div>
              {/* Content */}
              <div className="flex flex-col gap-0.5 md:gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] md:text-xs font-medium text-gray-600 whitespace-nowrap overflow-hidden text-ellipsis mr-2">
                    {currentStep < 4 ? "Menyiapkan Event..." :
                     currentStep < 7 ? "Testing S1 (Idempotent)" :
                     currentStep === 7 ? "Testing S2 (Recon)" :
                     currentStep === 8 ? "Testing S3-S4 (SSE)" :
                     currentStep === 9 ? "Testing S5-S6 (Audit)" :
                     "Testing S1–S6"}
                  </span>
                  <span className={`text-[10px] md:text-xs font-black ${currentStep < 4 ? 'text-gray-400' : currentStep >= 10 ? 'text-blue-600' : 'text-blue-500 animate-pulse'}`}>
                    {currentStep < 4 ? "WAIT" : currentStep >= 10 ? "PASSED" : "RUNNING"}
                  </span>
                </div>
                <div className="w-full h-px bg-gray-100 my-0.5"></div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] md:text-xs font-medium text-gray-600">Quality Gate</span>
                  <span className={`text-[10px] md:text-xs font-black ${currentStep >= 10 ? 'text-emerald-500' : 'text-amber-500 animate-pulse'}`}>
                    {currentStep >= 10 ? "PASS" : "ANALYZING"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="row-start-2 col-start-2 relative"><NodeCard step={7} icon={RefreshCcw} title="Reconciliation" badge="K2 Provider↔Internal" connectTo={['down']} /></div>
          <div className="row-start-2 col-start-3 relative"><NodeCard step={6} icon={Database} title="DonationLedger" badge="Ledger Operasional" highlightColor="emerald" connectTo={['left']} /></div>
          <div className="row-start-2 col-start-4 relative"><NodeCard step={5} icon={CreditCard} title="Payment Transaction" connectTo={['left']} /></div>

          {/* Row 3: Left to Right */}
          <div className="row-start-3 col-start-2 relative"><NodeCard step={8} icon={Radio} title="Timeline & SSE" badge="K3, K4 Real-time" connectTo={['right']} /></div>
          <div className="row-start-3 col-start-3 relative"><NodeCard step={9} icon={Link2} title="Empat Pemeriksaan K5" badge="K5 End-to-End" highlightColor="emerald" connectTo={['right']} /></div>
          
          {/* Panel Kesimpulan (Elegan & Detail) */}
          <div className="col-start-4 row-start-3 flex items-center justify-center h-full p-0 md:p-1 relative z-10">
            <motion.div
              animate={{ 
                scale: isEvaluasiActive ? 1.05 : 1,
                borderColor: isEvaluasiActive ? 'rgba(16,185,129,0.3)' : 'rgba(229,231,235,0.8)',
                boxShadow: isEvaluasiActive 
                  ? `0 15px 35px -5px rgba(16,185,129,0.15), inset 0 1px 0 rgba(255,255,255,1)` 
                  : '0 8px 30px rgb(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,1)'
              }}
              style={{ willChange: 'transform, box-shadow, border-color' }}
              className={`w-full h-[80px] md:h-[90px] ${isEvaluasiActive ? 'bg-emerald-50/95' : 'bg-white/95'} border rounded-3xl flex flex-col justify-center px-3 md:px-4 transition-all duration-500 relative transform-gpu`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-1.5 md:mb-2">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full ${isEvaluasiActive ? 'bg-emerald-100' : 'bg-gray-100'} flex items-center justify-center transition-colors duration-500`}>
                    <ShieldCheck className={`w-2.5 h-2.5 md:w-3 md:h-3 ${isEvaluasiActive ? 'text-emerald-600' : 'text-gray-400'} transition-colors duration-500`} />
                  </div>
                  <span className={`text-[10px] md:text-xs font-bold uppercase tracking-widest transition-colors duration-500 ${isEvaluasiActive ? 'text-emerald-900' : 'text-gray-800'}`}>Kesimpulan</span>
                </div>
                {isEvaluasiActive && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                )}
              </div>
              {/* Content */}
              <div className="flex flex-col gap-0.5 md:gap-1">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] md:text-xs font-medium transition-colors duration-500 ${isEvaluasiActive ? 'text-emerald-700' : 'text-gray-600'}`}>Dataset</span>
                  <span className={`text-[10px] md:text-xs font-bold transition-colors duration-500 ${isEvaluasiActive ? 'text-emerald-600' : currentStep < 4 ? 'text-gray-400' : 'text-amber-500 animate-pulse'}`}>
                    {isEvaluasiActive ? 'TERVALIDASI' : currentStep < 4 ? 'STANDBY' : 'MENGUMPULKAN'}
                  </span>
                </div>
                <div className={`w-full h-px my-0.5 transition-colors duration-500 ${isEvaluasiActive ? 'bg-emerald-200/50' : 'bg-gray-100'}`}></div>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] md:text-xs font-medium transition-colors duration-500 ${isEvaluasiActive ? 'text-emerald-700' : 'text-gray-600'}`}>Metrik K1–K5</span>
                  <span className={`text-[10px] md:text-xs font-black transition-colors duration-500 ${isEvaluasiActive ? 'text-emerald-600' : 'text-gray-400'}`}>
                    {isEvaluasiActive ? 'PASS' : 'MENUNGGU'}
                  </span>
                </div>
              </div>
              {isEvaluasiActive && (
                <div className="absolute inset-0 rounded-3xl bg-emerald-400 blur-xl -z-10 opacity-20 animate-pulse"></div>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
