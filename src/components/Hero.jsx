import React, { useState, useEffect, useCallback } from 'react';
import { HelpCircle, Target, BookOpen, Microscope, CheckCircle2, XCircle, ChevronDown, ChevronLeft, ChevronRight, LayoutDashboard } from 'lucide-react';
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
  const [activeSlide5Idx, setActiveSlide5Idx] = useState(printConfig?.activeIdx ?? 0);
  const [activeSlide6Idx, setActiveSlide6Idx] = useState(-1);
  const [activeSlide8Panel, setActiveSlide8Panel] = useState(printConfig?.activeSlide8Panel || 'awal');
  const [activeSlide9Panel, setActiveSlide9Panel] = useState(printConfig?.activeSlide9Panel || 'kesimpulan');
  const [isSimpleMode, setIsSimpleMode] = useState(false);

  // Shared navigation helpers
  const goNext = useCallback(() => {
    setSlide((prev) => {
      if (prev === 3) return 5;
      if (prev >= 10) return 0;
      return prev + 1;
    });
  }, []);

  const goPrev = useCallback(() => {
    setSlide((prev) => {
      if (prev === 5) return 3;
      if (prev <= 0) return 10;
      return prev - 1;
    });
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowRight') {
      goNext();
    } else if (e.key === 'ArrowLeft') {
      goPrev();
    } else if (e.key === 'ArrowDown') {
      if (slide === 2) {
        const list = ['rumusan', 'tujuan', 'manfaat'];
        setActiveSlide2Accordion((prev) => {
          const idx = list.indexOf(prev);
          if (idx === -1) return list[0];
          return list[(idx + 1) % list.length];
        });
      } else if (slide === 3) {
        const list = ['konsep', 'teori', 'komponen', 'gap'];
        setActiveAccordion((prev) => {
          const idx = list.indexOf(prev);
          if (idx === -1) return list[0];
          return list[(idx + 1) % list.length];
        });
      } else if (slide === 5) {
        setActiveSlide5Idx((prev) => (prev + 1) % 4);
      } else if (slide === 6) {
        // -1=dataset, 0..4=K1-K5
        setActiveSlide6Idx((prev) => (prev + 1) > 4 ? -1 : prev + 1);
      } else if (slide === 8) {
        setActiveSlide8Panel('lanjutan');
      } else if (slide === 9) {
        setActiveSlide9Panel('saran');
      }
    } else if (e.key === 'ArrowUp') {
      if (slide === 2) {
        const list = ['rumusan', 'tujuan', 'manfaat'];
        setActiveSlide2Accordion((prev) => {
          const idx = list.indexOf(prev);
          if (idx === -1) return list[list.length - 1];
          return list[(idx - 1 + list.length) % list.length];
        });
      } else if (slide === 3) {
        const list = ['konsep', 'teori', 'komponen', 'gap'];
        setActiveAccordion((prev) => {
          const idx = list.indexOf(prev);
          if (idx === -1) return list[list.length - 1];
          return list[(idx - 1 + list.length) % list.length];
        });
      } else if (slide === 5) {
        setActiveSlide5Idx((prev) => (prev - 1 + 4) % 4);
      } else if (slide === 6) {
        // -1=dataset, 0..4=K1-K5
        setActiveSlide6Idx((prev) => (prev - 1) < -1 ? 4 : prev - 1);
      } else if (slide === 8) {
        setActiveSlide8Panel('awal');
      } else if (slide === 9) {
        setActiveSlide9Panel('kesimpulan');
      }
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
  }, [goNext, goPrev, slide]);

  useEffect(() => {
    if (printConfig) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown, printConfig]);

  return (
    <div className="min-h-screen bg-[#F8F7F4] font-sans py-6 md:py-10 flex flex-col justify-center overflow-x-hidden">
      <div className="w-[97%] max-w-[1880px] mx-auto relative">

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
                className={`text-lg md:text-2xl font-bold text-[#0057FF] tracking-widest uppercase transition-all inline-block ${slide === 4 ? 'cursor-pointer hover:text-blue-700 hover:scale-105 active:scale-95' : ''}`}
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
                    <em className="font-sans italic text-[#0057FF]">
                      ENGINEERED TRANSPARENCY
                    </em><br className="hidden md:block" />
                    DALAM MENDUKUNG TRANSPARANSI DAN AKUNTABILITAS<br className="hidden md:block" />
                    TRANSAKSI DONASI PADA PLATFORM FILANTROPI <em className="font-sans italic text-[#0057FF]">LUMINAFUND</em>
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
                      <span className="text-xs md:text-sm text-blue-700/80 font-bold tracking-widest uppercase mb-0.5">Pembimbing 1</span>
                      <span className="text-blue-950 font-bold text-base md:text-lg">Fathoni Mahardika, S.Kom., M.T.</span>
                    </div>

                    {/* Peneliti - Di Tengah Horisontal */}
                    <div className="flex flex-col text-center px-5 py-2 md:py-3 rounded-[1.5rem] md:rounded-full 
                                    bg-gradient-to-b from-blue-100/40 to-blue-200/30 
                                    backdrop-blur-md border border-white/50 
                                    shadow-[inset_0_2px_1px_rgba(255,255,255,0.8),_inset_0_-2px_4px_rgba(0,0,0,0.05)]">
                      <span className="text-xs md:text-sm text-blue-700/80 font-bold tracking-widest uppercase mb-0.5">Peneliti</span>
                      <span className="text-blue-950 font-bold text-base md:text-lg">Rifky Septiana Rizki</span>
                      <span className="text-blue-600 text-sm md:text-base font-semibold tracking-wide">220660121019</span>
                    </div>

                    {/* Pembimbing 2 */}
                    <div className="flex flex-col text-center px-5 py-2 md:py-3 rounded-[1.5rem] md:rounded-full 
                                    bg-gradient-to-b from-blue-100/40 to-blue-200/30 
                                    backdrop-blur-md border border-white/50 
                                    shadow-[inset_0_2px_1px_rgba(255,255,255,0.8),_inset_0_-2px_4px_rgba(0,0,0,0.05)]">
                      <span className="text-xs md:text-sm text-blue-700/80 font-bold tracking-widest uppercase mb-0.5">Pembimbing 2</span>
                      <span className="text-blue-950 font-bold text-base md:text-lg">H. Dani Indra Junaedi, S.E., M.M.</span>
                    </div>
                  </motion.div>

                  {/* Dashboard Mockup Container */}
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="w-full max-w-[90%] lg:max-w-5xl xl:max-w-6xl mt-12 -mb-10 relative z-10 flex-grow"
                  >
                    {/* Fine blue particles on the sides */}
                    {[
                      ['top-[12%]', '-left-12', 'w-1', 'h-1', 'bg-[#00A3FF]', 'opacity-95'],
                      ['top-[22%]', '-left-6', 'w-1', 'h-1', 'bg-[#38BDF8]', 'opacity-100'],
                      ['top-[36%]', '-left-16', 'w-1.5', 'h-1.5', 'bg-[#0096FF]', 'opacity-90'],
                      ['top-[52%]', '-left-9', 'w-1', 'h-1', 'bg-[#38BDF8]', 'opacity-100'],
                      ['top-[68%]', '-left-14', 'w-1', 'h-1', 'bg-[#00A3FF]', 'opacity-95'],
                      ['top-[82%]', '-left-5', 'w-1.5', 'h-1.5', 'bg-[#38BDF8]', 'opacity-95'],
                      ['top-[14%]', '-right-10', 'w-1', 'h-1', 'bg-[#38BDF8]', 'opacity-100'],
                      ['top-[28%]', '-right-16', 'w-1.5', 'h-1.5', 'bg-[#0096FF]', 'opacity-90'],
                      ['top-[44%]', '-right-7', 'w-1', 'h-1', 'bg-[#00A3FF]', 'opacity-95'],
                      ['top-[61%]', '-right-13', 'w-1', 'h-1', 'bg-[#38BDF8]', 'opacity-100'],
                      ['top-[76%]', '-right-6', 'w-1.5', 'h-1.5', 'bg-[#0096FF]', 'opacity-90'],
                      ['top-[88%]', '-right-15', 'w-1', 'h-1', 'bg-[#38BDF8]', 'opacity-95'],
                    ].map(([top, side, width, height, color, opacity], idx) => (
                      <div
                        key={idx}
                        className={`absolute z-30 ${top} ${side} ${width} ${height} ${color} ${opacity} rounded-full shadow-[0_0_8px_rgba(56,189,248,0.9)]`}
                      />
                    ))}

                    {/* Balanced blue glow behind the MacBook layout */}
                    <div className="absolute top-1/2 -translate-y-1/2 -left-12 w-[140px] h-[72%] bg-[#38BDF8] rounded-[100%] blur-[44px] -z-10 opacity-22"></div>
                    <div className="absolute top-1/2 -translate-y-1/2 -right-12 w-[140px] h-[72%] bg-[#38BDF8] rounded-[100%] blur-[44px] -z-10 opacity-22"></div>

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
                      <div className="absolute left-[15px] md:left-[19px] top-6 bottom-12 w-[2px] bg-[#0057FF]/30"></div>
                      
                      {/* Konteks Makro */}
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="relative">
                        <div className="absolute -left-[32px] md:-left-[44px] top-2 w-4 h-4 rounded-full bg-white border-[3px] border-[#0057FF] z-10"></div>
                        <p className="text-[1.35rem] lg:text-[1.65rem] leading-relaxed text-gray-700 font-medium text-justify italic">
                          <span className="font-extrabold text-[#0057FF] not-italic">Konteks makro:</span> Pendidikan tinggi mendukung mobilitas sosial, tetapi akses masih dipengaruhi kondisi ekonomi. Di Sumedang, penduduk miskin pada 2025 mencapai <strong className="text-[#0057FF] not-italic font-black">105,82 ribu orang atau 8,81%</strong>.
                        </p>
                      </motion.div>
                      
                      {/* Konteks Mikro */}
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="relative">
                        <div className="absolute -left-[32px] md:-left-[44px] top-2 w-4 h-4 rounded-full bg-white border-[3px] border-[#0057FF] z-10"></div>
                        <p className="text-[1.35rem] lg:text-[1.65rem] leading-relaxed text-gray-800 font-medium text-justify">
                          <span className="font-extrabold text-[#0057FF]">Konteks mikro:</span> Penggalangan dana pendidikan kampus dapat berlangsung informal melalui rekening pribadi, spreadsheet, atau pencatatan manual.
                        </p>

                        <div className="mt-5 w-full flex flex-col items-center md:items-start">
                          <div className="w-full">
                            <div className="flex items-center gap-2 mb-4">
                              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-red-100/80 text-red-700 font-black text-[0.95rem] lg:text-[1.05rem] uppercase tracking-wider border border-red-200/80 shadow-sm">
                                <XCircle className="w-4 h-4 text-red-600" /> Empat Persoalan Utama
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4.5">
                              {[
                                { num: "01", text: "Donatur sulit menelusuri status dan aliran transaksi." },
                                { num: "02", text: "Pencatatan rentan salah atau duplikat." },
                                { num: "03", text: "Institusi tidak memiliki bukti teknis yang memadai untuk verifikasi." },
                                { num: "04", text: "Data transaksi sulit dihitung ulang secara independen." }
                              ].map((item, idx) => (
                                <motion.div 
                                  key={idx}
                                  initial={{ opacity: 0, y: 12 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.4 + (idx * 0.08) }}
                                  className="group relative bg-gradient-to-br from-white via-red-50/40 to-red-100/30 border border-red-200/80 p-4 lg:p-5 rounded-2xl shadow-[0_4px_20px_rgba(239,68,68,0.06)] hover:shadow-[0_8px_30px_rgba(239,68,68,0.15)] hover:border-red-300 transition-all duration-300 flex items-start gap-3.5 backdrop-blur-md"
                                >
                                  <div className="flex-shrink-0 w-8 h-8 lg:w-9 lg:h-9 rounded-xl bg-gradient-to-br from-red-500 to-red-600 text-white font-black text-xs lg:text-sm flex items-center justify-center shadow-md shadow-red-500/25 group-hover:scale-110 transition-transform duration-300 mt-0.5">
                                    {item.num}
                                  </div>
                                  <span className="text-[1.25rem] lg:text-[1.45rem] text-gray-800 font-semibold leading-snug pt-0.5">
                                    {item.text}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                      
                      {/* Risiko ketika didigitalisasi */}
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="relative">
                        <div className="absolute -left-[32px] md:-left-[44px] top-2 w-4 h-4 rounded-full bg-white border-[3px] border-[#0057FF] z-10"></div>
                        <p className="text-[1.35rem] lg:text-[1.65rem] leading-relaxed text-gray-800 font-medium text-justify">
                          <span className="font-extrabold text-[#0057FF]">Risiko ketika didigitalisasi:</span> Integrasi payment gateway rentan terhadap duplicate webhook, race condition, ketidaksesuaian status, keterlambatan publikasi, dan jejak transaksi yang tidak lengkap.
                        </p>
                      </motion.div>
                      
                      {/* Urgensi penelitian */}
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="relative mt-2">
                        <div className="absolute -left-[32px] md:-left-[44px] top-8 w-4 h-4 rounded-full bg-[#0057FF] ring-4 ring-blue-100 z-10"></div>
                        <div className="bg-[#F8F7F4] backdrop-blur-xl border-2 border-[#0057FF] rounded-3xl p-6 md:p-7 shadow-[0_8px_30px_rgba(0,87,255,0.12)]">
                          <p className="text-[1.35rem] lg:text-[1.6rem] leading-relaxed text-gray-800 font-semibold text-justify">
                            <span className="text-[#0057FF] font-extrabold">Urgensi penelitian:</span> Transparansi tidak cukup ditampilkan melalui dashboard, tetapi perlu dibangun sebagai properti teknis sistem yang dapat diukur, ditelusuri, dan diverifikasi melalui data.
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
                    <div className="px-6 py-5 md:px-8 lg:px-10 lg:py-6 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveSlide2Accordion(activeSlide2Accordion === 'rumusan' ? null : 'rumusan')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeSlide2Accordion === 'rumusan' ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                              <HelpCircle className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#0057FF] leading-tight">
                              Rumusan Masalah
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${activeSlide2Accordion === 'rumusan' ? 'rotate-180' : ''}`} />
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
                                  "Bagaimana arsitektur engineered transparency pada testbed LuminaFund mengintegrasikan penanganan webhook idempoten, pencatatan status dan mutasi transaksi, rekonsiliasi teknis provider–internal, DonationTimelineEvent, dan Server-Sent Events untuk membentuk bukti transaksi donasi yang dapat ditelusuri?",
                                  "Bagaimana arsitektur tersebut menghasilkan artefak observabel berupa log, CSV, dan JSON yang dapat dihitung ulang untuk mengevaluasi transaksi dalam scope testbed?",
                                  "Bagaimana hasil evaluasi risiko duplicate effect, ketidaksesuaian provider–internal, keterlambatan publikasi status, kesegaran telemetri SSE, dan ketidaklengkapan jejak transaksi menurut definisi operasional K1–K5 pada dataset yang diuji?"
                                ].map((text, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.1) }}
                                    className="flex gap-4 items-start"
                                  >
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0057FF] text-white flex items-center justify-center font-bold text-lg shadow-[0_0_12px_rgba(0,123,255,0.4)] mt-1">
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
                    <div className="px-6 py-5 md:px-8 lg:px-10 lg:py-6 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveSlide2Accordion(activeSlide2Accordion === 'tujuan' ? null : 'tujuan')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeSlide2Accordion === 'tujuan' ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                              <Target className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#0057FF] leading-tight">
                              Tujuan Penelitian
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${activeSlide2Accordion === 'tujuan' ? 'rotate-180' : ''}`} />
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
                                  "Merancang dan mengimplementasikan arsitektur engineered transparency pada testbed LuminaFund yang mengintegrasikan penanganan webhook idempoten, pencatatan status dan mutasi transaksi, rekonsiliasi teknis provider–internal, DonationTimelineEvent, dan Server-Sent Events.",
                                  "Memverifikasi secara teknis kemampuan testbed menghasilkan artefak observabel berupa log, CSV, dan JSON yang dapat ditelusuri serta dihitung ulang.",
                                  "Mengevaluasi hasil mitigasi risiko duplicate effect, ketidaksesuaian provider–internal, keterlambatan publikasi status, kesegaran telemetri SSE, dan ketidaklengkapan jejak transaksi menurut definisi operasional K1–K5 pada dataset yang diuji."
                                ].map((text, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.1) }}
                                    className="flex gap-4 items-start"
                                  >
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white text-[#0057FF] border-2 border-[#0057FF] flex items-center justify-center font-extrabold text-lg shadow-[0_0_12px_rgba(0,123,255,0.2)] mt-1">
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
                    <div className="px-6 py-5 md:px-8 lg:px-10 lg:py-6 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveSlide2Accordion(activeSlide2Accordion === 'manfaat' ? null : 'manfaat')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeSlide2Accordion === 'manfaat' ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                              <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#0057FF] leading-tight">
                              Manfaat Penelitian
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${activeSlide2Accordion === 'manfaat' ? 'rotate-180' : ''}`} />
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
                                  { title: "Artefak", desc: "Testbed LuminaFund sebagai contoh arsitektur donasi digital berbasis engineered transparency." },
                                  { title: "Metodologis", desc: "Prosedur evaluasi skenario black-box dan bukti grey-box berbasis log, CSV, JSON, offline verifier, dan quality gate." },
                                  { title: "Empiris", desc: "Pengukuran K1–K5 pada snapshot all-time sebanyak 11.027 rekaman." },
                                  { title: "Praktis", desc: "Contoh awal instrumentasi dan pelaporan transaksi donasi digital yang mendukung auditability teknis." },
                                  { title: "Konseptual", desc: "Pemetaan risiko teknis ke mekanisme arsitektur dan artefak bukti observabel." }
                                ].map((item, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.1) }}
                                    className="flex gap-4 items-start"
                                  >
                                    <div className="w-3 h-3 rounded-full bg-[#0057FF] mt-3.5 flex-shrink-0 shadow-[0_0_8px_rgba(0,123,255,0.4)]"></div>
                                    <p className="text-[1.45rem] lg:text-[1.75rem] leading-relaxed text-gray-800 font-medium text-justify">
                                      <span className="font-extrabold text-[#0057FF]">{item.title}:</span> {item.desc}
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
                    <div className="px-4 py-3 lg:px-5 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveAccordion(activeAccordion === 'konsep' ? null : 'konsep')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeAccordion === 'konsep' ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                              <BookOpen className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#0057FF] leading-tight">
                              Konsep Utama
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${activeAccordion === 'konsep' ? 'rotate-180' : ''}`} />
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
                                  { title: "Filantropi Digital", desc: "Donasi digital mempercepat penghimpunan dan penyaluran informasi transaksi, tetapi membutuhkan pencatatan yang konsisten, dapat diverifikasi, dan dapat ditelusuri.", ref: "(Penabulu Foundation Research Institute, 2024; Putera & Suzianti, 2023)" },
                                  { title: "Engineered Transparency", desc: "Transparansi tidak hanya ditampilkan melalui dashboard, tetapi dirancang sejak awal ke dalam arsitektur sistem melalui mekanisme dan bukti teknis yang observabel.", ref: "(Zieni & Heckel, 2021; Dethier et al., 2024)" }
                                ].map((item, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.05) }}
                                    className="bg-white/60 border border-blue-100 p-5 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center"
                                  >
                                    <h4 className="font-bold text-[#0057FF] text-xl md:text-2xl leading-tight mb-2 text-center w-full">{item.title}</h4>
                                    <p className="text-[1.4rem] lg:text-[1.6rem] text-gray-700 leading-relaxed mb-3 text-center">{item.desc}</p>
                                    <span className="inline-block text-xs md:text-sm font-bold text-blue-800 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full mx-auto">{item.ref}</span>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* 2. Teori Utama */}
                    <div className="px-4 py-3 lg:px-5 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveAccordion(activeAccordion === 'teori' ? null : 'teori')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeAccordion === 'teori' ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                              <Target className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#0057FF] leading-tight">
                              Landasan Metodologis
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${activeAccordion === 'teori' ? 'rotate-180' : ''}`} />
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
                                  { 
                                    title: "Design Science Research (DSR)",                                     
                                    desc: "DSR merupakan pendekatan untuk merancang dan mengevaluasi artefak guna menyelesaikan masalah yang relevan. Pendekatan ini digunakan karena penelitian menghasilkan arsitektur engineered transparency dan testbed LuminaFund.", 
                                    ref: "(Hevner et al., 2004; Peffers et al., 2007; Hevner & vom Brocke, 2023)" 
                                  }
                                ].map((item, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.05) }}
                                    className="bg-white/70 border border-blue-100 p-5 lg:p-6 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center backdrop-blur-md"
                                  >
                                    <h4 className="font-bold text-[#0057FF] text-xl md:text-2xl leading-tight mb-2">{item.title}</h4>
                                    <p className="text-[1.35rem] lg:text-[1.55rem] text-gray-700 leading-relaxed mb-2.5 text-center">{item.desc}</p>

                                    {/* 3 Poin Ringkas DSR */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-3 w-full mb-6">
                                      {[
                                        { label: "ARTEFAK", detail: "Arsitektur pada testbed LuminaFund" },
                                        { label: "RELEVANSI", detail: "Risiko transparansi transaksi donasi" },
                                        { label: "EVALUASI", detail: "Pengukuran empiris K1–K5" }
                                      ].map((pt, pIdx) => (
                                        <div key={pIdx} className="bg-gradient-to-br from-white via-blue-50/80 to-blue-100/50 border-2 border-blue-200/90 p-3.5 md:p-4 rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 flex flex-col items-center text-center">
                                           <span className="text-base md:text-lg lg:text-xl font-black text-[#0057FF] uppercase tracking-wider mb-1">{pt.label}</span>
                                           <span className="text-base md:text-lg lg:text-xl font-bold text-gray-800 leading-snug">{pt.detail}</span>
                                        </div>
                                      ))}
                                    </div>

                                    <span className="inline-block text-xs md:text-sm italic font-semibold text-gray-600 bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 rounded-full">{item.ref}</span>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* 3. Komponen Arsitektur */}
                    <div className="px-4 py-3 lg:px-5 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveAccordion(activeAccordion === 'komponen' ? null : 'komponen')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeAccordion === 'komponen' ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                              <LayoutDashboard className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#0057FF] leading-tight">
                              Komponen Arsitektur
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${activeAccordion === 'komponen' ? 'rotate-180' : ''}`} />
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
                                  { title: "Audit Trail Idempoten", desc: "WebhookEvent mencatat notifikasi dan mendukung deduplikasi agar webhook berulang atau replay tidak menghasilkan duplicate effect pada persisted event.", ref: "(NIST SP 800-92, 2006)" },
                                  { title: "Ledger Operasional Transaksi Donasi", desc: "DonationLedger mencatat mutasi transaksi donasi melalui klasifikasi debit dan kredit. Komponen ini bukan double-entry accounting formal.", ref: "(Romney & Steinbart, 2018)" },
                                  { title: "Timeline & SSE", desc: "DonationTimelineEvent mencatat publikasi status, sedangkan SseFreshnessLog mengukur kesegaran SSE.", ref: "(WHATWG HTML Standard)" }
                                ].map((item, idx) => (
                                  <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (idx * 0.05) }}
                                    className="bg-white/60 border border-blue-100 p-5 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center justify-between"
                                  >
                                    <div className="flex flex-col items-center text-center w-full">
                                      <h4 className="font-bold text-[#0057FF] text-xl md:text-2xl leading-tight mb-2 text-center w-full">{item.title}</h4>
                                      <p className="text-[1.4rem] lg:text-[1.6rem] text-gray-700 leading-relaxed mb-3 text-center">{item.desc}</p>
                                    </div>
                                    <span className="inline-block text-xs md:text-sm font-bold text-blue-800 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full mt-auto mx-auto">{item.ref}</span>
                                  </motion.div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* 4. Studi Terdahulu (Bawah) */}
                    <div className="px-4 py-3 lg:px-5 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col" style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                      
                      <div className="relative z-10 flex flex-col">
                        <div 
                          className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                          onClick={() => setActiveAccordion(activeAccordion === 'gap' ? null : 'gap')}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${activeAccordion === 'gap' ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                              <Microscope className="w-5 h-5" />
                            </div>
                            <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#0057FF] leading-tight">
                              Studi Terdahulu
                            </h3>
                          </div>
                          <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${activeAccordion === 'gap' ? 'rotate-180' : ''}`} />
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
                                      Penelitian sebelumnya (Ghoorah et al., 2025; Hamidah et al., 2024; Rizky et al., 2025) umumnya membahas transparansi dan trust berbasis survei, keterbukaan informasi pada situs, blockchain untuk filantropi, atau audit logging dan observability secara umum.
                                    </p>
                                  </motion.div>
                                  <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex gap-4 items-start border-l-4 border-red-400 pl-4">
                                    <div className="flex flex-col gap-1">
                                      <span className="font-bold text-red-500 text-lg uppercase tracking-wider text-sm">Research Gap</span>
                                      <p className="text-[1.35rem] lg:text-[1.65rem] text-gray-800 leading-relaxed font-medium text-justify">
                                        Dalam korpus yang ditelaah, belum terlihat evaluasi empiris yang secara terpadu menghubungkan webhook idempoten, pencatatan status dan mutasi melalui ledger operasional transaksi donasi, rekonsiliasi provider–internal, publikasi status, kesegaran SSE, dan metrik K1–K5 berbasis log/CSV/JSON dalam satu testbed donasi digital.
                                      </p>
                                    </div>
                                  </motion.div>
                                  <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex gap-4 items-start border-l-4 border-[#0057FF] pl-4">
                                    <p className="text-[1.35rem] lg:text-[1.65rem] text-[#0057FF] leading-relaxed font-bold text-justify">
                                      LuminaFund mengisi gap tersebut melalui perancangan arsitektur dan evaluasi teknis K1–K5 pada snapshot testbed yang diuji.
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
                  <MetodePenelitian printConfig={printConfig} activeIdx={activeSlide5Idx} setActiveIdx={setActiveSlide5Idx} />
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
                  <HasilPembahasan printConfig={printConfig} activeIdx={activeSlide6Idx} setActiveIdx={setActiveSlide6Idx} />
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
                  <Pembahasan printConfig={printConfig} activePanel={activeSlide8Panel} setActivePanel={setActiveSlide8Panel} />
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
                  <KesimpulanSaran printConfig={printConfig} activePanel={activeSlide9Panel} setActivePanel={setActiveSlide9Panel} />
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
