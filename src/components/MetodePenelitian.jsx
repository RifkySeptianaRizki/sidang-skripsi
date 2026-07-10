import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Database, FileSearch, BarChart, ChevronDown } from 'lucide-react';

export default function MetodePenelitian({ printConfig }) {
  const [activeIdx, setActiveIdx] = useState(printConfig?.activeIdx ?? 0);

  const methods = [
    { 
      label: "Desain Penelitian", 
      icon: PenTool,
      content: (
        <p className="text-[1.45rem] lg:text-[1.75rem] leading-relaxed text-gray-800 font-medium text-justify">
          Penelitian menggunakan pendekatan kuantitatif eksperimental dengan kerangka <strong className="text-[#007BFF]">Design Science Research</strong>. LuminaFund dikembangkan sebagai artefak atau <em>testbed greenfield</em> untuk merancang, mendemonstrasikan, dan mengevaluasi arsitektur <em>engineered transparency</em>.
        </p>
      )
    },
    { 
      label: "Teknik Evaluasi", 
      icon: FileSearch,
      content: (
        <div className="flex flex-col gap-3">
          <p className="text-[1.35rem] lg:text-[1.6rem] leading-relaxed text-gray-800 font-medium">Pengujian dilakukan secara black-box berbasis data log/CSV melalui enam skenario:</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-2">
            <div className="bg-white/60 p-3 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="font-bold text-[#007BFF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S1: Webhook Duplicate/Replay</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Memastikan webhook berulang (payload identik) tidak menghasilkan efek bisnis ganda pada ledger.</p>
            </div>
            <div className="bg-white/60 p-3 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="font-bold text-[#007BFF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S2: Webhook Parallel/Race</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Memastikan webhook identik yang masuk bersamaan tidak menyebabkan duplikasi akibat <em>race condition</em>.</p>
            </div>
            <div className="bg-white/60 p-3 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="font-bold text-[#007BFF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S3: Out-of-Order Event</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Memastikan event status yang datang tidak berurutan tidak merusak konsistensi status akhir (<em>monotonic state</em>).</p>
            </div>
            <div className="bg-white/60 p-3 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="font-bold text-[#007BFF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S4: Provider Reconciliation</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Memvalidasi pipeline rekonsiliasi antara catatan lokal/sintetis dengan <em>provider-valid sample</em> (Midtrans).</p>
            </div>
            <div className="bg-white/60 p-3 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="font-bold text-[#007BFF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S5: Timeline & SSE Freshness</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Memvalidasi publikasi transaksi ke timeline dan mengukur latensi (kesegaran) event SSE yang diterima klien.</p>
            </div>
            <div className="bg-white/60 p-3 lg:p-4 rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <span className="font-bold text-[#007BFF] text-[1.1rem] lg:text-[1.2rem] block mb-1">S6: End-to-End Audit Coverage</span>
              <p className="text-[1.35rem] lg:text-[1.6rem] text-gray-800 leading-snug">Memvalidasi kelengkapan rantai bukti audit dari webhook hingga publikasi status tanpa celah (<em>anomalies=0</em>).</p>
            </div>
          </div>
        </div>
      )
    },
    { 
      label: "Populasi dan Sampel Data", 
      icon: Database,
      content: (
        <div className="flex flex-col gap-4">
          <p className="text-[1.35rem] lg:text-[1.6rem] leading-relaxed text-gray-800 font-medium text-justify">
            Populasi penelitian adalah seluruh transaksi dan log sistem dalam scope evaluasi <span className="font-bold">all-time</span>. Sampel pengukuran meliputi:
          </p>
          
          <div className="overflow-hidden rounded-2xl border border-white/50 shadow-[0_8px_30px_rgba(0,123,255,0.08)] w-full mx-auto bg-white/40 backdrop-blur-md">
            <table className="w-full text-left border-collapse text-[1.1rem] lg:text-[1.15rem]">
              <thead>
                <tr className="bg-gradient-to-r from-[#007BFF]/90 to-[#0056b3]/90 text-white shadow-sm">
                  <th className="p-4 lg:p-5 font-bold w-24 text-center tracking-wide uppercase text-sm lg:text-base">Metrik</th>
                  <th className="p-4 lg:p-5 font-bold w-1/3 tracking-wide uppercase text-sm lg:text-base">Populasi / Sampel</th>
                  <th className="p-4 lg:p-5 font-bold text-center tracking-wide uppercase text-sm lg:text-base">Formula Pengukuran</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 font-medium divide-y divide-blue-100/50">
                <tr className="hover:bg-white/60 transition-colors duration-200 group">
                  <td className="p-3 lg:p-4 text-center">
                    <span className="inline-block px-3 py-1 bg-blue-100/80 text-[#007BFF] font-black rounded-lg shadow-sm border border-blue-200/50 group-hover:scale-105 transition-transform">K1</span>
                  </td>
                  <td className="p-3 lg:p-4 text-[1.05rem] lg:text-[1.15rem] leading-snug">Total Webhook Event (<i className="font-serif">N</i><sub className="text-[0.75em] text-gray-500">total</sub>)</td>
                  <td className="p-3 lg:p-4 font-serif text-[1.1rem] lg:text-[1.2rem] text-gray-800 tracking-wide text-center">
                    <div className="flex justify-center items-center gap-1.5">
                      <span className="font-sans text-[0.95em] text-gray-600 font-semibold">Reliabilitas <span className="mx-1">=</span></span>
                      <div className="flex flex-col items-center justify-center">
                        <span className="border-b-[1.5px] border-gray-800 px-3 pb-[3px] mb-[3px] leading-none">
                          <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">total</sub> <span className="mx-1 font-sans">−</span> <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">bad</sub>
                        </span>
                        <span className="leading-none pt-[1px]">
                          <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">total</sub>
                        </span>
                      </div>
                      <span className="ml-1 font-sans">×</span> 100%
                    </div>
                  </td>
                </tr>
                <tr className="bg-blue-50/30 hover:bg-white/60 transition-colors duration-200 group">
                  <td className="p-3 lg:p-4 text-center">
                    <span className="inline-block px-3 py-1 bg-blue-100/80 text-[#007BFF] font-black rounded-lg shadow-sm border border-blue-200/50 group-hover:scale-105 transition-transform">K2</span>
                  </td>
                  <td className="p-3 lg:p-4 text-[1.05rem] lg:text-[1.15rem] leading-snug">Transaksi dengan status valid dari provider</td>
                  <td className="p-3 lg:p-4 font-serif text-[1.1rem] lg:text-[1.2rem] text-gray-800 tracking-wide text-center">
                    <div className="flex justify-center items-center gap-1.5">
                      <span className="font-sans text-[0.95em] text-gray-600 font-semibold">Akurasi <span className="mx-1">=</span></span>
                      <div className="flex flex-col items-center justify-center">
                        <span className="border-b-[1.5px] border-gray-800 px-3 pb-[3px] mb-[3px] leading-none">
                          <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">match</sub>
                        </span>
                        <span className="leading-none pt-[1px]">
                          <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">provider_valid</sub>
                        </span>
                      </div>
                      <span className="ml-1 font-sans">×</span> 100%
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-white/60 transition-colors duration-200 group">
                  <td className="p-3 lg:p-4 text-center">
                    <span className="inline-block px-3 py-1 bg-blue-100/80 text-[#007BFF] font-black rounded-lg shadow-sm border border-blue-200/50 group-hover:scale-105 transition-transform">K3</span>
                  </td>
                  <td className="p-3 lg:p-4 text-[1.05rem] lg:text-[1.15rem] leading-snug">Transaksi berstatus <em className="text-gray-500 font-serif">success-like</em></td>
                  <td className="p-3 lg:p-4 font-serif text-[1.1rem] lg:text-[1.2rem] text-gray-800 tracking-wide text-center">
                    <div className="flex justify-center items-center gap-1.5">
                      <span className="font-sans text-[0.95em] text-gray-600 font-semibold">Sinkronisasi <span className="mx-1">=</span></span>
                      <div className="flex flex-col items-center justify-center">
                        <span className="border-b-[1.5px] border-gray-800 px-3 pb-[3px] mb-[3px] leading-none">
                          <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">published</sub>
                        </span>
                        <span className="leading-none pt-[1px]">
                          <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">success_like</sub>
                        </span>
                      </div>
                      <span className="ml-1 font-sans">×</span> 100%
                    </div>
                  </td>
                </tr>
                <tr className="bg-blue-50/30 hover:bg-white/60 transition-colors duration-200 group">
                  <td className="p-3 lg:p-4 text-center">
                    <span className="inline-block px-3 py-1 bg-blue-100/80 text-[#007BFF] font-black rounded-lg shadow-sm border border-blue-200/50 group-hover:scale-105 transition-transform">K4</span>
                  </td>
                  <td className="p-3 lg:p-4 text-[1.05rem] lg:text-[1.15rem] leading-snug">Log pengiriman Server-Sent Events (SSE)</td>
                  <td className="p-3 lg:p-4 font-serif text-[1.1rem] lg:text-[1.2rem] text-gray-800 tracking-wide text-center">
                    <div className="flex justify-center items-center gap-1.5 flex-wrap">
                      <span className="font-sans text-[0.95em] text-gray-600 font-semibold">Kesegaran SSE <span className="mx-1">=</span></span> 
                      <span>Median(Δ<i>t</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">SSE</sub>)</span>
                      <span className="text-gray-400 italic text-[0.9rem] lg:text-[1rem] mx-1"><span className="font-sans">atau</span></span> 
                      <span>Median(<i>T</i><sub className="text-[0.75em] ml-[1px]">client</sub> <span className="font-sans mx-1">−</span> <i>T</i><sub className="text-[0.75em] ml-[1px]">server</sub>)</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-white/60 transition-colors duration-200 group">
                  <td className="p-3 lg:p-4 text-center">
                    <span className="inline-block px-3 py-1 bg-blue-100/80 text-[#007BFF] font-black rounded-lg shadow-sm border border-blue-200/50 group-hover:scale-105 transition-transform">K5</span>
                  </td>
                  <td className="p-3 lg:p-4 text-[1.05rem] lg:text-[1.15rem] leading-snug">Total PaymentTransaction</td>
                  <td className="p-3 lg:p-4 font-serif text-[1.1rem] lg:text-[1.2rem] text-gray-800 tracking-wide text-center">
                    <div className="flex justify-center items-center gap-1.5">
                      <span className="font-sans text-[0.95em] text-gray-600 font-semibold">Cakupan Audit End-to-End <span className="mx-1">=</span></span>
                      <div className="flex flex-col items-center justify-center">
                        <span className="border-b-[1.5px] border-gray-800 px-3 pb-[3px] mb-[3px] leading-none">
                          <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">covered</sub>
                        </span>
                        <span className="leading-none pt-[1px]">
                          <i>N</i><sub className="text-[0.75em] text-gray-500 ml-[1px]">total</sub>
                        </span>
                      </div>
                      <span className="ml-1 font-sans">×</span> 100%
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <p className="text-[1.1rem] lg:text-[1.2rem] leading-relaxed text-gray-700 font-medium bg-blue-50/80 p-3 border-l-4 border-[#007BFF] rounded-r-lg mt-2">
            Data diperoleh melalui CSV exporter, offline verifier, API metrics, dan quality gate G1–G8, dengan perhitungan metrik yang diotomatisasi oleh sistem.
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="w-full max-w-full px-0 flex flex-col justify-center flex-grow pt-10 md:pt-14 lg:pt-16 pb-4">
      <div className="grid grid-cols-1 gap-3 lg:gap-4 w-full px-1 lg:px-2 items-stretch">
        
        {methods.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.1 * idx, duration: 0.5 }}
              className="px-5 py-3 lg:px-6 lg:py-4 rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#007BFF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col h-full"
              style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
            >
              <div className="relative z-10 flex flex-col h-full">
                <div 
                  className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                  onClick={() => setActiveIdx(isActive ? -1 : idx)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${isActive ? 'bg-[#007BFF] text-white' : 'bg-white text-[#007BFF] group-hover/header:bg-[#007BFF] group-hover/header:text-white'}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-[1.35rem] lg:text-[1.7rem] font-extrabold text-[#007BFF] leading-tight">
                      {item.label}
                    </h3>
                  </div>
                  <ChevronDown className={`w-6 h-6 text-[#007BFF] transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} />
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
