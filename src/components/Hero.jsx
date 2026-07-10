import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, HelpCircle, Target, BookOpen, Microscope, CheckCircle2, XCircle, ChevronDown, ChevronLeft, ChevronRight, LayoutDashboard, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import KerangkaBerpikir from './KerangkaBerpikir';
import MetodePenelitian from './MetodePenelitian';
import HasilPembahasan from './HasilPembahasan';
import HasilEvaluasi from './HasilEvaluasi';
import Pembahasan from './Pembahasan';
import KesimpulanSaran from './KesimpulanSaran';
import TerimaKasih from './TerimaKasih';
import HeroArchitectureAnimation from './HeroArchitectureAnimation';

export default function Hero({ printConfig, onPrintReq }) {
  const [slide, setSlide] = useState(printConfig ? printConfig.slide : 0);
  const [activeAccordion, setActiveAccordion] = useState(printConfig?.activeAccordion || 'konsep');
  const [activeSlide2Accordion, setActiveSlide2Accordion] = useState(printConfig?.activeSlide2Accordion || 'rumusan');
  const [isSimpleMode, setIsSimpleMode] = useState(false);

  // Shared navigation helpers
  const goNext = useCallback(() => {
    setSlide((prev) => {
      if (prev === 3) return 5;
      return prev >= 10 ? 0 : prev + 1;
    });
  }, []);

  const goPrev = useCallback(() => {
    setSlide((prev) => {
      if (prev === 5) return 3;
      return prev <= 0 ? 10 : prev - 1;
    });
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowRight') {
      goNext();
    } else if (e.key === 'ArrowLeft') {
      goPrev();
    } else if (e.key === 'Escape' || e.key === 'f' || e.key === 'F') {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch((err) => {
          console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
    }
  }, [goNext, goPrev]);

  useEffect(() => {
    if (printConfig) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown, printConfig]);

  return (
    <div className="min-h-screen bg-blue-100 font-sans py-10 flex flex-col justify-center overflow-x-hidden">
      <div className="w-[96%] max-w-[1600px] mx-auto relative">

        {/* ═══════════════════════════════════════════════════
            TOP SECTION: two white "wings" on the sides
            with a gray gap (valley) in the center for nav
            ═══════════════════════════════════════════════════ */}
        <div className="relative h-[60px]">

          {/* ── Left Wing ── */}
          <div className="absolute top-0 left-0 w-[27%] h-full bg-white rounded-tl-[40px] rounded-tr-[25px] z-20 overflow-visible">
            {/* Inverted curve: SVG arc for smooth anti-aliased corner */}
            <svg
              className="absolute -right-[40px] -bottom-[30px] z-30"
              width="65" height="70" viewBox="0 0 30 30" fill="none"
            >
              <rect width="0" height="0" fill="#e6e8ec" />
              <path d="M 0 0 A 30 30 0 0 1 30 30 L 0 30 Z" fill="white" />
            </svg>
          </div>

          {/* ── Right Wing ── */}
          <div className="absolute top-0 right-0 w-[27%] h-full bg-white rounded-tr-[40px] rounded-tl-[25px] z-20 overflow-visible">
            {/* Inverted curve: SVG arc for smooth anti-aliased corner */}
            <svg
              className="absolute -left-[40px] -bottom-[30px] z-30"
              width="65" height="70" viewBox="0 0 30 30" fill="none"
            >
              <rect width="0" height="0" fill="#e6e8ec" />
              <path d="M 30 0 A 30 30 0 0 0 0 30 L 30 30 Z" fill="white" />
            </svg>
          </div>

          {/* ── Page Section Title (centered in the gray valley) ── */}
          <div className="absolute inset-0 flex items-center justify-center z-30 -mt-6 md:-mt-8">
            <div className="px-8 py-2 md:px-10 md:py-3 rounded-full 
                            bg-white/40 backdrop-blur-md border border-white/70 
                            shadow-[inset_0_1px_3px_rgba(255,255,255,1),_0_2px_5px_rgba(0,0,0,0.02)] flex items-center justify-center">
              <h2 
                onClick={() => {
                  if (slide === 4) setIsSimpleMode(!isSimpleMode);
                }}
                className={`text-lg md:text-2xl font-bold text-[#007BFF] tracking-widest uppercase transition-all inline-block ${slide === 4 ? 'cursor-pointer hover:text-blue-700 hover:scale-105 active:scale-95' : ''}`}
                title={slide === 4 ? "Klik untuk mengganti mode tampilan" : ""}
              >
                {slide === 0 ? 'Pendahuluan' : slide === 1 ? 'Latar Belakang' : slide === 2 ? 'Rumusan, Tujuan & Manfaat' : slide === 3 ? 'TINJAUAN PUSTAKA' : slide === 4 ? 'Kerangka Berpikir' : slide === 5 ? 'METODOLOGI PENELITIAN' : slide === 6 ? 'HASIL PENELITIAN' : slide === 7 ? 'PEMBAHASAN' : slide === 8 ? 'KETERBATASAN PENELITIAN' : slide === 9 ? 'Kesimpulan & Saran' : 'Terima Kasih'}
              </h2>
            </div>
          </div>

          {/* ── Logo UNSAP (top left) ── */}
          <div className="absolute top-4 md:top-5 left-6 md:left-11 z-30 flex items-center h-12 md:h-16">
            <img src="/logounsap.png" alt="Logo UNSAP" className="h-full w-auto max-w-[80px] md:max-w-[120px] object-contain" />
          </div>

          {/* ── Logo FTI (top right) ── */}
          <div className="absolute top-4 md:top-5 right-6 md:right-11 z-30 flex items-center h-12 md:h-16">
            <img src="/logofti.png" alt="Logo FTI" className="h-full w-auto max-w-[80px] md:max-w-[120px] object-contain" />
          </div>
        </div>

        {/* ── Mobile Navigation Arrows (visible only on mobile) ── */}
        {!printConfig && (
          <>
            <button
              onClick={goPrev}
              className="fixed left-3 top-1/2 -translate-y-1/2 z-50 md:hidden bg-white/70 backdrop-blur-md border border-white/80 shadow-lg rounded-full w-10 h-10 flex items-center justify-center text-blue-600 active:scale-90 transition-all no-print"
              aria-label="Slide sebelumnya"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={goNext}
              className="fixed right-3 top-1/2 -translate-y-1/2 z-50 md:hidden bg-white/70 backdrop-blur-md border border-white/80 shadow-lg rounded-full w-10 h-10 flex items-center justify-center text-blue-600 active:scale-90 transition-all no-print"
              aria-label="Slide berikutnya"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}


        {/* ═══════════════════════════════════════════════════
            MAIN CARD BODY
            ═══════════════════════════════════════════════════ */}
        <div className="bg-white rounded-b-[48px] relative z-10 px-6 md:px-8 pt-6 pb-10 shadow-[0_20px_60px_rgba(0,0,0,0.05)] overflow-hidden -mt-px min-h-[75vh] flex flex-col">

          {/* ── Hero Content (Sliding Container) ── */}
          <div className="flex flex-col items-center relative mt-0 lg:mt-2 w-full flex-grow">
            
            <AnimatePresence mode="wait">
              {slide === 0 && (
                <motion.div
                  key="slide-0"
                  initial={{ opacity: 0, x: -40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full flex flex-col items-center text-center"
                >
                  {/* Main Heading */}
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1 }}
                    className="text-base sm:text-lg md:text-xl lg:text-[24px] xl:text-[28px] font-bold text-brand-dark leading-[1.4] w-full max-w-full px-4 relative z-10"
                  >
                    EVALUASI EMPIRIS ARSITEKTUR{' '}
                    <em className="font-sans italic text-[#007BFF]">
                      ENGINEERED TRANSPARENCY
                    </em><br className="hidden md:block" />
                    DALAM MENDUKUNG TRANSPARANSI DAN AKUNTABILITAS<br className="hidden md:block" />
                    TRANSAKSI DONASI PADA PLATFORM FILANTROPI <em className="font-sans italic text-[#007BFF]">LUMINAFUND</em>
                  </motion.h1>

                  {/* Author & Supervisors Badges (Separated Glossy Blue Glassmorphism) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-3 flex flex-col md:flex-row flex-wrap items-center justify-center gap-4 md:gap-5 px-4 relative z-10"
                  >
                    {/* Pembimbing 1 */}
                    <div className="flex flex-col text-center px-5 py-2 md:py-3 rounded-[1.5rem] md:rounded-full 
                                    bg-gradient-to-b from-blue-100/40 to-blue-200/30 
                                    backdrop-blur-md border border-white/50 
                                    shadow-[inset_0_2px_1px_rgba(255,255,255,0.8),_inset_0_-2px_4px_rgba(0,0,0,0.05)]">
                      <span className="text-[10px] md:text-xs text-blue-700/80 font-bold tracking-widest uppercase mb-0.5">Pembimbing 1</span>
                      <span className="text-blue-950 font-bold text-sm md:text-base">Fathoni Mahardika, S.Kom., M.T.</span>
                    </div>

                    {/* Peneliti - Di Tengah Horisontal */}
                    <div className="flex flex-col text-center px-5 py-2 md:py-3 rounded-[1.5rem] md:rounded-full 
                                    bg-gradient-to-b from-blue-100/40 to-blue-200/30 
                                    backdrop-blur-md border border-white/50 
                                    shadow-[inset_0_2px_1px_rgba(255,255,255,0.8),_inset_0_-2px_4px_rgba(0,0,0,0.05)]">
                      <span className="text-[10px] md:text-xs text-blue-700/80 font-bold tracking-widest uppercase mb-0.5">Peneliti</span>
                      <span className="text-blue-950 font-bold text-sm md:text-base">Rifky Septiana Rizki</span>
                      <span className="text-blue-600 text-xs md:text-sm font-semibold tracking-wide">220660121019</span>
                    </div>

                    {/* Pembimbing 2 */}
                    <div className="flex flex-col text-center px-5 py-2 md:py-3 rounded-[1.5rem] md:rounded-full 
                                    bg-gradient-to-b from-blue-100/40 to-blue-200/30 
                                    backdrop-blur-md border border-white/50 
                                    shadow-[inset_0_2px_1px_rgba(255,255,255,0.8),_inset_0_-2px_4px_rgba(0,0,0,0.05)]">
                      <span className="text-[10px] md:text-xs text-blue-700/80 font-bold tracking-widest uppercase mb-0.5">Pembimbing 2</span>
                      <span className="text-blue-950 font-bold text-sm md:text-base">H. Dani Indra Junaedi, S.E., M.M.</span>
                    </div>
                  </motion.div>

                  {/* Dashboard Mockup Container */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="w-full max-w-[90%] lg:max-w-5xl xl:max-w-6xl mt-12 -mb-10 relative z-10 flex-grow"
                  >
                    {/* Star-like particles in the blue glow (moved to sides) */}
                    <div className="absolute top-[20%] -left-6 w-1.5 h-1.5 bg-[#007BFF] rounded-full opacity-80 shadow-[0_0_15px_#007BFF]"></div>
                    <div className="absolute top-[60%] -left-10 w-2 h-2 bg-[#66B2FF] rounded-full opacity-100 shadow-[0_0_20px_#66B2FF]"></div>
                    <div className="absolute top-[30%] -right-8 w-1.5 h-1.5 bg-[#007BFF] rounded-full opacity-80 shadow-[0_0_15px_#007BFF]"></div>
                    <div className="absolute top-[75%] -right-5 w-2 h-2 bg-[#66B2FF] rounded-full opacity-90 shadow-[0_0_20px_#66B2FF]"></div>

                    {/* Intense Blue Glow behind dashboard (moved to left and right) */}
                    <div className="absolute top-1/2 -translate-y-1/2 -left-12 w-[120px] h-[70%] bg-[#007BFF] rounded-[100%] blur-[40px] -z-10 opacity-20"></div>
                    <div className="absolute top-1/2 -translate-y-1/2 -right-12 w-[120px] h-[70%] bg-[#66B2FF] rounded-[100%] blur-[40px] -z-10 opacity-20"></div>

                    {/* Wrapper to hold the highlights exactly on the border without clipping */}
                    <div className="relative w-full z-20">
                      
                      {/* Dashboard Container with Flawless Native CSS Gradient Border */}
                      <div 
                        className="rounded-t-[24px] overflow-hidden relative min-h-0 flex flex-col w-full z-20
                                   border-t-[4px] border-l-[2px] border-r-[2px] border-transparent
                                   shadow-[0_-5px_25px_rgba(0,123,255,0.2)]"
                        style={{
                          background: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(180deg, #66B2FF 0%, rgba(0,123,255,0.15) 30%, transparent 100%) border-box'
                        }}
                      >
                        
                        {/* macOS Title Bar (Light mode) */}
                        <div className="flex items-center px-5 h-12 border-b border-gray-100 bg-gray-50/90 relative z-10 w-full flex-shrink-0">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm border border-black/5"></div>
                          <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm border border-black/5"></div>
                          <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm border border-black/5"></div>
                        </div>
                        {/* Window Title */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <span className="text-gray-500 text-xs font-mono font-semibold tracking-wider">Engineered transparency architecture</span>
                        </div>
                      </div>

                      {/* Animated Architecture Diagram */}
                      <div className="relative z-10 w-full min-h-[400px] md:min-h-[500px]">
                        <HeroArchitectureAnimation />
                      </div>
                    </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {slide === 1 && (
                <motion.div
                  key="slide-1"
                  initial={{ opacity: 0, x: 40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full max-w-full mt-4 px-0 flex flex-col justify-center flex-grow"
                >
                  <div className="w-[96%] max-w-[1600px] mx-auto items-center px-2 md:px-4">
                    
                    {/* Main Text (Uniform Formal Simple) */}
                    <div className="flex flex-col relative pl-10 md:pl-14 py-2 text-gray-700 gap-8 md:gap-10">
                      
                      {/* Garis Timeline Minimalis */}
                      <div className="absolute left-[15px] md:left-[19px] top-6 bottom-12 w-[2px] bg-blue-200"></div>
                      
                      {/* Konteks Makro */}
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="relative">
                        <div className="absolute -left-[32px] md:-left-[44px] top-2 w-4 h-4 rounded-full bg-white border-[3px] border-blue-400 z-10"></div>
                        <p className="text-[1.15rem] lg:text-[1.35rem] leading-relaxed text-gray-600 font-medium text-justify italic">
                          <span className="font-extrabold text-[#007BFF] not-italic">Konteks Makro:</span> Akses pendidikan tinggi berperan dalam mobilitas sosial, tetapi masih dipengaruhi kondisi ekonomi. Di Sumedang, penduduk miskin pada 2025 mencapai 105,82 ribu orang atau 8,81%, sehingga bantuan pendidikan tetap dibutuhkan.
                        </p>
                      </motion.div>
                      
                      {/* Konteks Mikro */}
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="relative">
                        <div className="absolute -left-[32px] md:-left-[44px] top-2 w-4 h-4 rounded-full bg-white border-[3px] border-blue-400 z-10"></div>
                        <p className="text-[1.5rem] lg:text-[1.8rem] leading-relaxed text-gray-800 font-medium text-justify">
                          <span className="font-extrabold text-[#007BFF]">Konteks Mikro:</span> Penggalangan dana pendidikan kampus masih sering informal melalui rekening pribadi dan pencatatan manual. Cara ini membantu jangka pendek, tetapi belum menyediakan pencatatan yang konsisten dan dapat diaudit.
                        </p>

                        <div className="mt-4 w-full flex flex-col items-center md:items-start pl-0 md:pl-4">
                          <div className="w-full">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                              {[
                                "Donatur sulit menelusuri status dan aliran transaksi.",
                                "Rentan terjadi kesalahan atau duplikasi pencatatan.",
                                "Institusi tidak memiliki jejak audit yang memadai.",
                                "Data transaksi sulit diverifikasi secara independen."
                              ].map((item, idx) => (
                                <motion.div 
                                  key={idx}
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: 0.5 + (idx * 0.1) }}
                                  className="bg-red-50/60 border border-red-200 p-4 rounded-3xl shadow-[0_4px_15px_rgba(239,68,68,0.05)] flex items-start gap-3 hover:bg-red-50 transition-colors"
                                >
                                  <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                                  <span className="text-[1.2rem] lg:text-[1.4rem] text-gray-800 font-medium leading-snug">{item}</span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                      
                      {/* Masalah yang Diangkat */}
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="relative">
                        <div className="absolute -left-[32px] md:-left-[44px] top-2 w-4 h-4 rounded-full bg-white border-[3px] border-blue-400 z-10"></div>
                        <p className="text-[1.5rem] lg:text-[1.8rem] leading-relaxed text-gray-800 font-medium text-justify">
                          <span className="font-extrabold text-[#007BFF]">Masalah yang Diangkat:</span> Digitalisasi donasi tidak otomatis menyelesaikan masalah. Integrasi payment gateway rentan terhadap duplicate webhook, race condition, inkonsistensi data, dan keterlambatan publikasi status.
                        </p>
                      </motion.div>
                      
                      {/* Urgensi Penelitian */}
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="relative mt-2">
                        <div className="absolute -left-[32px] md:-left-[44px] top-8 w-4 h-4 rounded-full bg-[#007BFF] ring-4 ring-blue-100 z-10"></div>
                        <div className="bg-blue-50/80 backdrop-blur-xl border border-blue-200/60 rounded-3xl p-6 md:p-7 shadow-[0_8px_30px_rgba(0,123,255,0.12)]">
                          <p className="text-[1.35rem] lg:text-[1.6rem] leading-relaxed text-gray-800 font-semibold text-justify">
                            <span className="text-[#007BFF] font-extrabold">Urgensi Penelitian:</span> Transparansi tidak cukup hanya ditampilkan melalui dashboard, tetapi harus dibangun sebagai properti teknis sistem yang dapat diukur, ditelusuri, dan dibuktikan melalui data.
                          </p>
                        </div>
                      </motion.div>

                    </div>
                  </div>
                </motion.div>
              )}

              {slide === 2 && (
                <motion.div
                  key="slide-2"
                  initial={{ opacity: 0, x: 40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full max-w-full mt-4 px-0 flex flex-col justify-center flex-grow"
                >
                  <div className="flex flex-col gap-3 lg:gap-4 w-full">
                    
                    {/* 1. Rumusan Masalah */}
                    <div className="px-6 py-5 md:px-8 lg:px-10 lg:py-6 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#007BFF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveSlide2Accordion(activeSlide2Accordion === 'rumusan' ? null : 'rumusan')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeSlide2Accordion === 'rumusan' ? 'bg-[#007BFF] text-white' : 'bg-white text-[#007BFF] group-hover/header:bg-[#007BFF] group-hover/header:text-white'}`}>
                              <HelpCircle className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#007BFF] leading-tight">
                              Rumusan Masalah
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#007BFF] transition-transform duration-300 ${activeSlide2Accordion === 'rumusan' ? 'rotate-180' : ''}`} />
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {activeSlide2Accordion === 'rumusan' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="flex flex-col gap-5 pt-5">
                                {[
                                  "Bagaimana merancang arsitektur engineered transparency yang mengintegrasikan audit trail idempoten, unified ledger, rekonsiliasi, dan Server-Sent Events?",
                                  "Bagaimana LuminaFund menghasilkan bukti observabel berupa log/CSV yang mencakup seluruh proses transaksi secara terintegrasi?",
                                  "Sejauh mana arsitektur tersebut mampu mengatasi duplikasi, inkonsistensi data, keterlambatan publikasi, dan audit trail yang tidak lengkap?"
                                ].map((text, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.1) }}
                                    className="flex gap-4 items-start"
                                  >
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#007BFF] text-white flex items-center justify-center font-bold text-lg shadow-[0_0_12px_rgba(0,123,255,0.4)] mt-1">
                                      {idx + 1}
                                    </div>
                                    <p className="text-[1.45rem] lg:text-[1.75rem] leading-relaxed text-gray-800 font-medium text-justify">
                                      {text}
                                    </p>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* 2. Tujuan Penelitian */}
                    <div className="px-6 py-5 md:px-8 lg:px-10 lg:py-6 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#007BFF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveSlide2Accordion(activeSlide2Accordion === 'tujuan' ? null : 'tujuan')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeSlide2Accordion === 'tujuan' ? 'bg-[#007BFF] text-white' : 'bg-white text-[#007BFF] group-hover/header:bg-[#007BFF] group-hover/header:text-white'}`}>
                              <Target className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#007BFF] leading-tight">
                              Tujuan Penelitian
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#007BFF] transition-transform duration-300 ${activeSlide2Accordion === 'tujuan' ? 'rotate-180' : ''}`} />
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {activeSlide2Accordion === 'tujuan' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="flex flex-col gap-5 pt-5">
                                {[
                                  "Merancang arsitektur yang mengintegrasikan audit trail idempoten, unified ledger, rekonsiliasi, dan Server-Sent Events.",
                                  "Membuktikan kemampuan LuminaFund menghasilkan log/CSV dari webhook, ledger, rekonsiliasi, audit trail, dan publikasi status.",
                                  "Mengevaluasi kemampuan arsitektur dalam mengatasi duplicate processing, inkonsistensi data, keterlambatan status, dan audit trail tidak lengkap menggunakan metrik K1–K5."
                                ].map((text, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.1) }}
                                    className="flex gap-4 items-start"
                                  >
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white text-[#007BFF] border-2 border-[#007BFF] flex items-center justify-center font-extrabold text-lg shadow-[0_0_12px_rgba(0,123,255,0.2)] mt-1">
                                      {idx + 1}
                                    </div>
                                    <p className="text-[1.45rem] lg:text-[1.75rem] leading-relaxed text-gray-800 font-medium text-justify">
                                      {text}
                                    </p>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* 3. Manfaat Penelitian */}
                    <div className="px-6 py-5 md:px-8 lg:px-10 lg:py-6 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#007BFF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveSlide2Accordion(activeSlide2Accordion === 'manfaat' ? null : 'manfaat')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeSlide2Accordion === 'manfaat' ? 'bg-[#007BFF] text-white' : 'bg-white text-[#007BFF] group-hover/header:bg-[#007BFF] group-hover/header:text-white'}`}>
                              <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#007BFF] leading-tight">
                              Manfaat Penelitian
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#007BFF] transition-transform duration-300 ${activeSlide2Accordion === 'manfaat' ? 'rotate-180' : ''}`} />
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {activeSlide2Accordion === 'manfaat' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="flex flex-col gap-5 pt-5">
                                {[
                                  { title: "Teoretis", desc: "Menghasilkan kerangka evaluasi transparansi teknis berbasis K1–K5." },
                                  { title: "Implementatif", desc: "Menghasilkan testbed greenfield LuminaFund." },
                                  { title: "Praktis", desc: "Menjadi acuan pengembangan platform donasi yang auditabel." },
                                  { title: "Institusional", desc: "Mendukung tata kelola donasi pendidikan yang lebih transparan dan akuntabel." }
                                ].map((item, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.1) }}
                                    className="flex gap-4 items-start"
                                  >
                                    <div className="w-3 h-3 rounded-full bg-[#007BFF] mt-3.5 flex-shrink-0 shadow-[0_0_8px_rgba(0,123,255,0.4)]"></div>
                                    <p className="text-[1.45rem] lg:text-[1.75rem] leading-relaxed text-gray-800 font-medium text-justify">
                                      <span className="font-extrabold text-[#007BFF]">{item.title}:</span> {item.desc}
                                    </p>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

              {slide === 3 && (
                <motion.div
                  key="slide-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="w-full max-w-full mt-4 px-0 flex flex-col justify-center flex-grow"
                >
                  <div className="flex flex-col gap-3 lg:gap-4 w-full">
                    
                    {/* 1. Konsep Utama */}
                    <div className="px-4 py-3 lg:px-5 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#007BFF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveAccordion(activeAccordion === 'konsep' ? null : 'konsep')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeAccordion === 'konsep' ? 'bg-[#007BFF] text-white' : 'bg-white text-[#007BFF] group-hover/header:bg-[#007BFF] group-hover/header:text-white'}`}>
                              <BookOpen className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#007BFF] leading-tight">
                              Konsep Utama
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#007BFF] transition-transform duration-300 ${activeAccordion === 'konsep' ? 'rotate-180' : ''}`} />
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {activeAccordion === 'konsep' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                                {[
                                  { title: "Filantropi Digital", desc: "Penghimpunan donasi berbasis teknologi/crowdfunding. Transparansi pencatatan penting untuk menjaga kepercayaan.", ref: "(Penabulu Foundation Research Institute, 2024; Putera & Suzianti, 2023)" },
                                  { title: "Engineered Transparency", desc: "Transparansi tidak hanya ditampilkan melalui dashboard, tetapi dibangun sejak awal ke dalam arsitektur sistem.", ref: "(Zieglmeier & Pretschner, 2021; Matheus et al., 2021)" }
                                ].map((item, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.05) }}
                                    className="bg-white/60 border border-blue-100 p-5 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                                  >
                                    <h4 className="font-bold text-[#007BFF] text-xl md:text-2xl leading-tight mb-2">{item.title}</h4>
                                    <p className="text-[1.4rem] lg:text-[1.6rem] text-gray-700 leading-relaxed mb-3">{item.desc}</p>
                                    <span className="inline-block text-xs md:text-sm font-bold text-blue-800 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">{item.ref}</span>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* 2. Teori Utama */}
                    <div className="px-4 py-3 lg:px-5 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#007BFF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveAccordion(activeAccordion === 'teori' ? null : 'teori')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeAccordion === 'teori' ? 'bg-[#007BFF] text-white' : 'bg-white text-[#007BFF] group-hover/header:bg-[#007BFF] group-hover/header:text-white'}`}>
                              <Target className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#007BFF] leading-tight">
                              Teori Utama
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#007BFF] transition-transform duration-300 ${activeAccordion === 'teori' ? 'rotate-180' : ''}`} />
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {activeAccordion === 'teori' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-1 gap-5 pt-2">
                                {[
                                  { title: "Design Science Research (DSR)", desc: "DSR digunakan untuk merancang, membangun, dan mengevaluasi artefak sistem secara empiris berdasarkan bukti teknis.", ref: "(Hevner et al., 2004; Peffers et al., 2007)" }
                                ].map((item, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.05) }}
                                    className="bg-white/60 border border-blue-100 p-5 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center"
                                  >
                                    <h4 className="font-bold text-[#007BFF] text-xl md:text-2xl leading-tight mb-2">{item.title}</h4>
                                    <p className="text-[1.4rem] lg:text-[1.6rem] text-gray-700 leading-relaxed mb-3">{item.desc}</p>
                                    <span className="inline-block text-xs md:text-sm font-bold text-blue-800 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">{item.ref}</span>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* 3. Komponen Arsitektur */}
                    <div className="px-4 py-3 lg:px-5 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#007BFF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveAccordion(activeAccordion === 'komponen' ? null : 'komponen')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeAccordion === 'komponen' ? 'bg-[#007BFF] text-white' : 'bg-white text-[#007BFF] group-hover/header:bg-[#007BFF] group-hover/header:text-white'}`}>
                              <LayoutDashboard className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#007BFF] leading-tight">
                              Komponen Arsitektur
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#007BFF] transition-transform duration-300 ${activeAccordion === 'komponen' ? 'rotate-180' : ''}`} />
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {activeAccordion === 'komponen' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                                {[
                                  { title: "Audit Trail Idempoten", desc: "Mencatat jejak transaksi dan mencegah duplicate processing pada webhook/payment notification.", ref: "(NIST SP 800-92, 2006)" },
                                  { title: "Unified Ledger Debit–Kredit", desc: "Single source of truth pencatatan mutasi donasi berbasis debit–kredit agar mudah direkonsiliasi dan diaudit.", ref: "(Romney & Steinbart, 2018; Ibañez et al., 2020)" },
                                  { title: "Server-Sent Events (SSE)", desc: "Digunakan untuk mempublikasikan status transaksi secara real-time dari server ke client.", ref: "(WHATWG HTML Standard, Server-Sent Events)" }
                                ].map((item, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.05) }}
                                    className="bg-white/60 border border-blue-100 p-5 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                                  >
                                    <div>
                                      <h4 className="font-bold text-[#007BFF] text-xl md:text-2xl leading-tight mb-2">{item.title}</h4>
                                      <p className="text-[1.4rem] lg:text-[1.6rem] text-gray-700 leading-relaxed mb-3">{item.desc}</p>
                                    </div>
                                    <span className="inline-block text-xs md:text-sm font-bold text-blue-800 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full mt-auto w-fit">{item.ref}</span>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* 4. Studi Terdahulu (Bawah) */}
                    <div className="px-4 py-3 lg:px-5 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#007BFF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveAccordion(activeAccordion === 'gap' ? null : 'gap')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeAccordion === 'gap' ? 'bg-[#007BFF] text-white' : 'bg-white text-[#007BFF] group-hover/header:bg-[#007BFF] group-hover/header:text-white'}`}>
                              <Microscope className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#007BFF] leading-tight">
                              Studi Terdahulu
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#007BFF] transition-transform duration-300 ${activeAccordion === 'gap' ? 'rotate-180' : ''}`} />
                        </div>
                        
                        <AnimatePresence initial={false}>
                          {activeAccordion === 'gap' && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                                <div className="flex flex-col gap-5 pt-2">
                                  <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex gap-4 items-start border-l-4 border-gray-400 pl-4">
                                    <p className="text-[1.35rem] lg:text-[1.65rem] text-gray-700 leading-relaxed font-medium text-justify">
                                      Penelitian sebelumnya (Ghoorah et al., 2025; Hamidah et al., 2024; Rizky et al., 2025) umumnya membahas transparansi melalui survei persepsi, kepercayaan donatur, kualitas informasi situs, blockchain, atau audit logging secara terpisah.
                                    </p>
                                  </motion.div>
                                  <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex gap-4 items-start border-l-4 border-red-400 pl-4">
                                    <div className="flex flex-col gap-1">
                                      <span className="font-bold text-red-500 text-lg uppercase tracking-wider text-sm">Research Gap</span>
                                      <p className="text-[1.35rem] lg:text-[1.65rem] text-gray-800 leading-relaxed font-medium text-justify">
                                        Belum ditemukan penelitian yang secara terpadu mengintegrasikan idempotensi webhook, unified ledger, rekonsiliasi provider–internal–ledger, publikasi SSE, dan evaluasi kuantitatif berbasis log/CSV dalam satu testbed transaksi donasi digital.
                                      </p>
                                    </div>
                                  </motion.div>
                                  <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex gap-4 items-start border-l-4 border-[#007BFF] pl-4">
                                    <p className="text-[1.35rem] lg:text-[1.65rem] text-[#007BFF] leading-relaxed font-bold text-justify">
                                      Penelitian ini mengisi gap tersebut melalui arsitektur LuminaFund dan kerangka evaluasi K1–K5.
                                    </p>
                                  </motion.div>
                                </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

              {slide === 4 && (
                <motion.div
                  key="slide-4"
                  initial={{ opacity: 0, x: -40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full h-full min-h-[70vh] flex flex-col -mt-8"
                >
                  <KerangkaBerpikir isSimpleMode={isSimpleMode} printConfig={printConfig} />
                </motion.div>
              )}

              {slide === 5 && (
                <motion.div
                  key="slide-5"
                  initial={{ opacity: 0, x: -40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full h-full min-h-[70vh] flex flex-col -mt-8"
                >
                  <MetodePenelitian printConfig={printConfig} />
                </motion.div>
              )}

              {slide === 6 && (
                <motion.div
                  key="slide-6"
                  initial={{ opacity: 0, x: -40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full h-full min-h-[70vh] flex flex-col -mt-8"
                >
                  <HasilPembahasan printConfig={printConfig} />
                </motion.div>
              )}

              {slide === 7 && (
                <motion.div
                  key="slide-7"
                  initial={{ opacity: 0, x: -40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full h-full min-h-[70vh] flex flex-col -mt-8"
                >
                  <HasilEvaluasi printConfig={printConfig} />
                </motion.div>
              )}

              {slide === 8 && (
                <motion.div
                  key="slide-8"
                  initial={{ opacity: 0, x: -40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full h-full min-h-[70vh] flex flex-col -mt-8"
                >
                  <Pembahasan printConfig={printConfig} />
                </motion.div>
              )}

              {slide === 9 && (
                <motion.div
                  key="slide-9"
                  initial={{ opacity: 0, x: -40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full h-full min-h-[70vh] flex flex-col -mt-8"
                >
                  <KesimpulanSaran printConfig={printConfig} />
                </motion.div>
              )}

              {slide === 10 && (
                <motion.div
                  key="slide-10"
                  initial={{ opacity: 0, x: -40, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full h-full min-h-[70vh] flex flex-col -mt-8"
                >
                  <TerimaKasih printConfig={printConfig} />
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>



    </div>
  );
}
