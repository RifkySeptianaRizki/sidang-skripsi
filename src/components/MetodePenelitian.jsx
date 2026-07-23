import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Database, FileSearch, BarChart, ChevronDown } from 'lucide-react';

export default function MetodePenelitian({ printConfig, activeIdx: activeIdxProp, setActiveIdx: setActiveIdxProp }) {
  const [internalActiveIdx, setInternalActiveIdx] = useState(printConfig?.activeIdx ?? 0);
  const activeIdx = activeIdxProp !== undefined ? activeIdxProp : internalActiveIdx;
  const setActiveIdx = setActiveIdxProp || setInternalActiveIdx;

  const methods = [
    { 
      label: "Desain Penelitian", 
      icon: PenTool,
      content: (
        <div className="flex flex-col gap-4">
          <p className="text-[1.45rem] lg:text-[1.75rem] leading-relaxed text-gray-800 font-medium text-justify">
            Penelitian ini menggunakan pendekatan <strong className="text-[#0057FF]">evaluatif kuantitatif dalam kerangka Design Science Research</strong>. Arsitektur <em>engineered transparency</em> diimplementasikan pada LuminaFund sebagai testbed greenfield/proof-of-concept dan dievaluasi dalam lingkungan sandbox.
          </p>

          {/* Alur Pelaksanaan DSR */}
          <div className="flex flex-col items-center gap-2 my-1 w-full bg-gradient-to-br from-white via-blue-50/80 to-blue-100/50 p-3.5 md:p-4 rounded-3xl border-2 border-blue-200/90 shadow-sm">
            <span className="text-sm md:text-base font-black text-[#0057FF] uppercase tracking-wider mb-0.5">
              Alur Pelaksanaan DSR
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-3 w-full">
              {[
                { name: "Problem & Motivation", desc: "Risiko transparansi transaksi donasi" },
                { name: "Solution Objectives", desc: "Bukti observabel dan kriteria K1–K5" },
                { name: "Design & Development", desc: "Pengembangan testbed LuminaFund" },
                { name: "Demonstration", desc: "Eksekusi skenario S1–S6" },
                { name: "Evaluation", desc: "Analisis bukti dan pengukuran K1–K5" },
                { name: "Communication", desc: "Pelaporan hasil penelitian" }
              ].map((b, bIdx) => (
                <div key={bIdx} className="relative overflow-hidden flex flex-col items-center justify-center bg-white border-2 border-blue-200 p-3.5 md:p-4 rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-[#0057FF] transition-all duration-300 text-center min-h-[90px] group">
                  {/* Top-Right Number */}
                  <span className="absolute right-3 top-2.5 text-xl md:text-2xl font-black text-blue-500/20 select-none pointer-events-none z-0">
                    0{bIdx + 1}
                  </span>

                  {/* Title Header */}
                  <h4 className="text-sm md:text-base font-bold text-[#0057FF] leading-tight mb-1 relative z-10 uppercase tracking-wide">
                    {b.name}
                  </h4>

                  {/* Content Description */}
                  <p className="text-[1.1rem] md:text-[1.25rem] lg:text-[1.35rem] font-bold text-gray-800 leading-snug relative z-10">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Note badge below diagram */}
            <span className="inline-block text-xs md:text-sm italic font-semibold text-gray-600 bg-blue-50/80 border border-blue-200/80 px-3.5 py-1 rounded-full mt-2">
              Mengacu pada Peffers et al. (2007)
            </span>
          </div>
        </div>
      )
    },
    { 
      label: "Teknik Evaluasi", 
      icon: FileSearch,
      content: (
        <div className="flex flex-col gap-3">
          <p className="text-[1.35rem] lg:text-[1.6rem] leading-relaxed text-gray-800 font-medium text-justify">
            Pengujian black-box dilakukan melalui enam skenario, kemudian hasilnya diukur menggunakan bukti grey-box berupa log, CSV, dan JSON.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-2">
            <div className="bg-white/60 p-3.5 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <span className="font-bold text-[#0057FF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S1: Webhook Duplicate/Replay</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Menguji payload identik berulang agar tidak menimbulkan efek bisnis ganda.</p>
            </div>
            <div className="bg-white/60 p-3.5 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <span className="font-bold text-[#0057FF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S2: Webhook Parallel/Race</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Menguji webhook identik secara bersamaan agar race condition tidak menimbulkan efek bisnis ganda.</p>
            </div>
            <div className="bg-white/60 p-3.5 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <span className="font-bold text-[#0057FF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S3: Out-of-Order Event</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Menguji event tidak berurutan agar status akhir tetap konsisten dan monotonik.</p>
            </div>
            <div className="bg-white/60 p-3.5 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <span className="font-bold text-[#0057FF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S4: Provider Reconciliation</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Menguji kesesuaian status Midtrans sandbox dan status internal melalui <em>ReconciliationResult</em>.</p>
            </div>
            <div className="bg-white/60 p-3.5 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <span className="font-bold text-[#0057FF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S5: Timeline & SSE Freshness</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Menguji cakupan <em>DonationTimelineEvent</em> dan kesegaran SSE melalui <em>SseFreshnessLog</em>.</p>
            </div>
            <div className="bg-white/60 p-3.5 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <span className="font-bold text-[#0057FF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S6: End-to-End Audit Coverage</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Menilai cakupan audit <em>PaymentTransaction</em> berdasarkan empat pemeriksaan K5.</p>
            </div>
          </div>
        </div>
      )
    },
    { 
      label: "Cakupan Data dan Unit Analisis", 
      icon: Database,
      content: (
        <div className="flex flex-col gap-4">
          <p className="text-[1.35rem] lg:text-[1.6rem] leading-relaxed text-gray-800 font-medium text-justify">
            Evaluasi menggunakan snapshot all-time berupa tujuh dataset CSV dengan total <span className="font-bold text-[#0057FF]">11.027 rekaman lintas run</span>, bukan hasil satu run. Setiap metrik memiliki unit analisis dan kriteria kelayakan berbeda. Perhitungan dapat diulang pada snapshot yang sama, meskipun reproduksi run identik masih dibatasi oleh metadata provenance yang belum lengkap.
          </p>
          
          <div className="flex flex-col gap-2.5 w-full">
            {[
              {
                metric: "K1",
                unit: <span><em>WebhookEvent</em> yang tersimpan</span>,
                formula: (
                  <span className="font-math italic text-[1.35rem] lg:text-[1.55rem] text-gray-900 font-bold" style={{ fontFamily: '"Cambria Math", Cambria, "STIX Two Text", "Times New Roman", Times, serif', fontStyle: 'italic' }}>
                    K1 = (1 − N<sub>bad</sub> / N<sub>total</sub>) × 100%
                  </span>
                )
              },
              {
                metric: "K2",
                unit: <span><em>ReconciliationResult</em> yang provider-valid</span>,
                formula: (
                  <span className="font-math italic text-[1.35rem] lg:text-[1.55rem] text-gray-900 font-bold" style={{ fontFamily: '"Cambria Math", Cambria, "STIX Two Text", "Times New Roman", Times, serif', fontStyle: 'italic' }}>
                    K2 = (N<sub>match</sub> / N<sub>sample</sub>) × 100%
                  </span>
                )
              },
              {
                metric: "K3",
                unit: <span>Transaksi success-like dan <em>DonationTimelineEvent</em></span>,
                formula: (
                  <div className="flex flex-wrap items-center justify-center gap-2 font-math italic text-[1.3rem] lg:text-[1.45rem] text-gray-900 font-bold" style={{ fontFamily: '"Cambria Math", Cambria, "STIX Two Text", "Times New Roman", Times, serif', fontStyle: 'italic' }}>
                    <span>conv<sub>timeline</sub> = (N<sub>timeline</sub> / N<sub>succ</sub>) × 100%</span>
                    <span className="text-gray-400 font-sans not-italic mx-1">|</span>
                    <span className="text-base font-sans not-italic text-gray-700 font-semibold">median / p95 / p99 ΔT</span>
                  </div>
                )
              },
              {
                metric: "K4",
                unit: <span><em>SseFreshnessLog</em> pada snapshot (n = 7.999)</span>,
                formula: (
                  <div className="flex flex-wrap items-center justify-center gap-2 font-math italic text-[1.3rem] lg:text-[1.45rem] text-gray-900 font-bold" style={{ fontFamily: '"Cambria Math", Cambria, "STIX Two Text", "Times New Roman", Times, serif', fontStyle: 'italic' }}>
                    <span>n<sub>K4</sub> = count(δt<sub>SSE</sub>)</span>
                    <span className="text-gray-400 font-sans not-italic mx-1">|</span>
                    <span className="text-base font-sans not-italic text-gray-700 font-semibold">median / p95 / p99 δt<sub>SSE</sub></span>
                  </div>
                )
              },
              {
                metric: "K5",
                unit: <span><em>PaymentTransaction</em> dan empat pemeriksaan operasional</span>,
                formula: (
                  <div className="flex flex-col items-center gap-1 font-math italic text-[1.25rem] lg:text-[1.4rem] text-gray-900 font-bold" style={{ fontFamily: '"Cambria Math", Cambria, "STIX Two Text", "Times New Roman", Times, serif', fontStyle: 'italic' }}>
                    <span>coverage<sub>All</sub> = (N<sub>completeAll</sub> / N<sub>tx</sub>) × 100%</span>
                    <span>coverage<sub>Success</sub> = (N<sub>completeSuccess</sub> / N<sub>success</sub>) × 100%</span>
                  </div>
                )
              }
            ].map((item, mIdx) => (
              <div key={mIdx} className="flex flex-col lg:flex-row lg:items-center justify-between bg-white/80 border border-blue-200/80 p-3.5 lg:p-4 rounded-2xl shadow-sm hover:shadow transition-all duration-200">
                {/* Metric Badge & Unit */}
                <div className="flex items-center gap-3 lg:w-1/2 pb-3 lg:pb-0 lg:pr-6">
                  <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-[#0057FF] text-white font-extrabold text-base flex items-center justify-center shadow-sm">
                    {item.metric}
                  </span>
                  <div className="text-[1.2rem] lg:text-[1.35rem] font-bold text-gray-800 leading-snug">
                    {item.unit}
                  </div>
                </div>

                {/* Pembatas */}
                <div className="h-[2px] w-full lg:w-[2px] lg:h-12 bg-blue-300 my-2 lg:my-0 flex-shrink-0"></div>

                {/* Simple Formula Text */}
                <div 
                  className="lg:w-1/2 flex items-center justify-center text-center font-math italic pt-3 lg:pt-0 lg:pl-6"
                  style={{ fontFamily: '"Cambria Math", Cambria, "STIX Two Text", "Times New Roman", Times, serif', fontStyle: 'italic' }}
                >
                  <div className="w-full flex flex-col items-center">
                    {item.formula}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="w-full max-w-full px-0 flex flex-col justify-center flex-grow pt-10 md:pt-14 lg:pt-16 pb-4">
      <div className="flex flex-col gap-3 lg:gap-4 w-full px-1 lg:px-2">
        
        {methods.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.1 * idx, duration: 0.5 }}
              className={`rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col transition-all duration-300 ${isActive ? 'px-5 py-3 lg:px-6 lg:py-4 scale-100 opacity-100' : 'px-4 py-2 lg:px-5 lg:py-3 scale-[0.98] opacity-50 hover:opacity-100 hover:scale-[1.0]'}`}
              style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
            >
              <div className="relative z-10 flex flex-col">
                <div 
                  className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                  onClick={() => setActiveIdx(isActive ? -1 : idx)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${isActive ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#0057FF] leading-tight">
                      {item.label}
                    </h3>
                  </div>
                  <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} />
                </div>
                
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 flex-grow">
                        {item.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}

      </div>
    </div>
  );
}
