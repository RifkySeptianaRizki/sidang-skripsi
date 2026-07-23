import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Database, ChevronDown } from 'lucide-react';

export default function HasilPembahasan({ activeIdx, setActiveIdx }) {
  const [isDatasetOpen, setIsDatasetOpen] = useState(false);
  const [openMetricIdx, setOpenMetricIdx] = useState(null);

  // Sync from Hero keyboard shortcuts
  useEffect(() => {
    if (activeIdx === undefined || activeIdx === null) return;
    if (activeIdx === -1) {
      setIsDatasetOpen(true);
      setOpenMetricIdx(null);
    } else if (activeIdx >= 0 && activeIdx <= 4) {
      setIsDatasetOpen(false);
      setOpenMetricIdx(activeIdx);
    }
  }, [activeIdx]);
  
  const mathFont = { fontFamily: '"Cambria Math", Cambria, "STIX Two Text", "Times New Roman", serif', fontStyle: 'italic' };

  const metrikData = [
    {
      k: "K1",
      nama: "Reliabilitas Idempotensi",
      sampelUtama: <><strong>573</strong> WebhookEvent tersimpan, termasuk <strong>174</strong> event replay.</>,
      rumus: (
        <div style={mathFont}>
          <div>K1 = (1 − 0/573) × 100% = <strong>100%</strong></div>
          <div className="text-gray-600 mt-1 not-italic" style={{ fontFamily: 'inherit' }}>Tidak terdapat bad duplicate.</div>
        </div>
      ),
      interpretasi: <>Mekanisme idempotensi mencegah efek bisnis ganda pada WebhookEvent yang diuji.</>,
      status: "PASS"
    },
    {
      k: "K2",
      nama: "Akurasi Rekonsiliasi",
      sampelUtama: <><strong>153</strong> ReconciliationResult diagnostik; <strong>130</strong> data provider-valid menjadi sampel final, sedangkan <strong>23</strong> lainnya berstatus providerNotFound.</>,
      rumus: (
        <div style={mathFont}>
          <div>Final: 129/130 × 100% = <strong>99,23%</strong></div>
          <div className="text-gray-600 mt-1">Diagnostik: 129/153 × 100% = 84,31%</div>
        </div>
      ),
      interpretasi: <>Rekonsiliasi menunjukkan kecocokan provider–internal sebesar 99,23%, dengan satu ketidaksesuaian.</>,
      status: "PASS"
    },
    {
      k: "K3",
      nama: "Sinkronisasi Publikasi",
      sampelUtama: <><strong>356</strong> transaksi success-like dan <strong>356</strong> publikasi DonationTimelineEvent.</>,
      rumus: (
        <div style={mathFont}>
          <div>conv<sub>Timeline</sub> = 356/356 × 100% = <strong>100%</strong></div>
          <div className="text-gray-600 mt-1">Median 168,5 ms; p95 512,5 ms; p99 1.223,35 ms.</div>
        </div>
      ),
      interpretasi: <>Seluruh transaksi success-like memiliki publikasi timeline dengan waktu publikasi sesuai target.</>,
      status: "PASS"
    },
    {
      k: "K4",
      nama: "Kesegaran SSE",
      sampelUtama: <><strong>7.999</strong> SseFreshnessLog, terdiri atas <strong>7.000</strong> data simulated telemetry dan <strong>999</strong> data tanpa label provenance yang sama.</>,
      rumus: (
        <div style={mathFont}>
          <div>n<sub>K4</sub> = count(δt<sub>SSE</sub>) = <strong>7.999</strong></div>
          <div className="text-gray-600 mt-1">Median 31 ms; p95 48 ms; p99 49 ms.</div>
        </div>
      ),
      interpretasi: <>SSE memenuhi target kesegaran pada lingkungan pengujian, bukan jaringan produksi.</>,
      status: "PASS"
    },
    {
      k: "K5",
      nama: "Cakupan Audit End-to-End",
      sampelUtama: <><strong>459</strong> PaymentTransaction, termasuk <strong>356</strong> transaksi success-like, yang dinilai melalui <strong>empat</strong> pemeriksaan K5.</>,
      rumus: (
        <div style={mathFont}>
          <div>coverage<sub>All</sub> = 459/459 × 100% = <strong>100%</strong></div>
          <div>coverage<sub>Success</sub> = 356/356 × 100% = <strong>100%</strong></div>
          <div className="text-gray-600 mt-1">Empat label anomali masing-masing bernilai 0.</div>
        </div>
      ),
      interpretasi: <>Seluruh transaksi memenuhi empat pemeriksaan audit teknis K5, bukan audit keuangan formal.</>,
      status: "PASS"
    }
  ];

  return (
    <div className="w-full flex-grow flex flex-col pt-6 md:pt-10 pb-4">
      <div className="w-full mx-auto flex flex-col gap-3 md:gap-4 px-0 items-stretch">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col transition-all duration-300 ${isDatasetOpen ? 'px-5 py-3 lg:px-6 lg:py-4 scale-100 opacity-100' : 'px-4 py-2 lg:px-5 lg:py-3 scale-[0.98] opacity-50 hover:opacity-100 hover:scale-[1.0]'}`}
          style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
        >
          <div className="relative z-10 flex flex-col">
            <button 
              onClick={() => { const next = !isDatasetOpen; setIsDatasetOpen(next); if (next) { setOpenMetricIdx(null); setActiveIdx?.(-1); } }}
              className="w-full flex items-center justify-between gap-4 cursor-pointer mb-1 group/header outline-none bg-transparent transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-black shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${isDatasetOpen ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                  <Database className="w-4 h-4 lg:w-5 lg:h-5" />
                </div>
                <h3 className={`font-extrabold text-[1.4rem] lg:text-[1.65rem] leading-tight transition-colors text-left ${isDatasetOpen ? 'text-[#0057FF]' : 'text-gray-800'}`}>
                  Dataset dan Hasil Evaluasi
                </h3>
              </div>
              <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${isDatasetOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
            {isDatasetOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0, marginTop: 0 }}
                animate={{ height: "auto", opacity: 1, marginTop: 4 }}
                exit={{ height: 0, opacity: 0, marginTop: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mt-1">
                  <div className="flex flex-col items-center justify-center text-center bg-white/70 backdrop-blur-sm p-4 lg:p-5 rounded-3xl border border-blue-100/50 shadow-[0_2px_10px_rgba(0,87,255,0.03)] hover:shadow-[0_4px_15px_rgba(0,87,255,0.08)] transition-all">
                    <span className="text-[0.85rem] lg:text-[0.95rem] text-blue-500 uppercase tracking-widest font-black mb-2">ID Run Evaluasi</span>
                    <span className="font-mono text-[1.15rem] lg:text-[1.3rem] font-bold text-[#0057FF]">BLKBOX-20260604-164751</span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center bg-white/70 backdrop-blur-sm p-4 lg:p-5 rounded-3xl border border-blue-100/50 shadow-[0_2px_10px_rgba(0,87,255,0.03)] hover:shadow-[0_4px_15px_rgba(0,87,255,0.08)] transition-all">
                    <span className="text-[0.85rem] lg:text-[0.95rem] text-blue-500 uppercase tracking-widest font-black mb-2">Metode Pengujian</span>
                    <span className="text-[1.15rem] lg:text-[1.3rem] font-bold text-gray-800">Black-box Log/CSV</span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center bg-white/70 backdrop-blur-sm p-4 lg:p-5 rounded-3xl border border-blue-100/50 shadow-[0_2px_10px_rgba(0,87,255,0.03)] hover:shadow-[0_4px_15px_rgba(0,87,255,0.08)] transition-all">
                    <span className="text-[0.85rem] lg:text-[0.95rem] text-blue-500 uppercase tracking-widest font-black mb-2">Struktur Dataset</span>
                    <span className="text-[1.15rem] lg:text-[1.3rem] font-bold text-gray-800">7 File Log Ekstraksi</span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center bg-white/70 backdrop-blur-sm p-4 lg:p-5 rounded-3xl border border-blue-100/50 shadow-[0_2px_10px_rgba(0,87,255,0.03)] hover:shadow-[0_4px_15px_rgba(0,87,255,0.08)] transition-all">
                    <span className="text-[0.85rem] lg:text-[0.95rem] text-blue-500 uppercase tracking-widest font-black mb-2">Total Perekaman</span>
                    <span className="text-[1.15rem] lg:text-[1.3rem] font-bold text-gray-800">11.027 Record Baris</span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center bg-emerald-50/50 backdrop-blur-sm p-4 lg:p-5 rounded-3xl border border-emerald-100/60 shadow-[0_2px_10px_rgba(16,185,129,0.04)] hover:shadow-[0_4px_15px_rgba(16,185,129,0.08)] transition-all">
                    <span className="text-[0.85rem] lg:text-[0.95rem] text-emerald-600 uppercase tracking-widest font-black mb-2">Skenario</span>
                    <span className="text-[1.15rem] lg:text-[1.3rem] font-bold text-gray-800 flex items-center justify-center gap-1.5">S1–S6 <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-lg text-[0.9rem] ml-1 font-extrabold">Passed</span></span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center bg-emerald-50/50 backdrop-blur-sm p-4 lg:p-5 rounded-3xl border border-emerald-100/60 shadow-[0_2px_10px_rgba(16,185,129,0.04)] hover:shadow-[0_4px_15px_rgba(16,185,129,0.08)] transition-all">
                    <span className="text-[0.85rem] lg:text-[0.95rem] text-emerald-600 uppercase tracking-widest font-black mb-2">Quality Gate</span>
                    <span className="text-[1.15rem] lg:text-[1.3rem] font-bold text-gray-800 flex items-center justify-center gap-1.5">G1–G8 <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-lg text-[0.9rem] ml-1 font-extrabold">PASS</span></span>
                  </div>
                  <div className="flex flex-col items-center justify-center text-center md:col-span-2 bg-emerald-50/50 backdrop-blur-sm p-4 lg:p-5 rounded-3xl border border-emerald-100/60 shadow-[0_2px_10px_rgba(16,185,129,0.04)] hover:shadow-[0_4px_15px_rgba(16,185,129,0.08)] transition-all">
                    <span className="text-[0.85rem] lg:text-[0.95rem] text-emerald-600 uppercase tracking-widest font-black mb-2">Laporan Bab IV</span>
                    <span className="text-[1.15rem] lg:text-[1.3rem] font-bold text-gray-800 flex items-center justify-center gap-1.5">Readiness <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-lg text-[0.9rem] ml-1 font-extrabold">Ready</span></span>
                  </div>
                </div>
                <div className="mt-3 md:mt-4 p-3.5 lg:p-4 rounded-2xl bg-white/65 border border-[#0057FF]/15 border-l-[3px] border-l-[#0057FF]/45 text-gray-800 text-[1.05rem] lg:text-[1.2rem] font-semibold shadow-[0_4px_16px_rgba(0,87,255,0.05)] text-center">
                  G1–G8 berstatus PASS, tetapi <strong>31 join failure</strong> tetap dilaporkan sebagai anomali non-blocking. PASS tidak berarti dataset sempurna atau kesimpulan bebas bias.
                </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Tabel Metrik Section -> Refactored to Compact Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full flex flex-col gap-2"
        >
          <div className="flex flex-col gap-1.5 md:gap-2">
            {metrikData.map((row, idx) => {
              const isOpen = openMetricIdx === idx;
              return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: 0.1 * idx, duration: 0.5 }}
                className={`rounded-3xl bg-gradient-to-br from-white/60 via-white/40 to-[#0057FF]/15 backdrop-blur-xl border border-white text-gray-700 shadow-[0_8px_30px_rgba(0,123,255,0.12)] relative group flex flex-col transition-all duration-300 ${isOpen ? 'px-5 py-3 lg:px-6 lg:py-4 scale-100 opacity-100' : 'px-4 py-2 lg:px-5 lg:py-3 scale-[0.98] opacity-50 hover:opacity-100 hover:scale-[1.0]'}`}
                style={{ WebkitBackfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
              >
                <div className="relative z-10 flex flex-col">
                  <div 
                    className="flex items-center justify-between gap-4 cursor-pointer mb-1 group/header"
                    onClick={() => { const nextIdx = isOpen ? null : idx; setOpenMetricIdx(nextIdx); if (!isOpen) { setIsDatasetOpen(false); setActiveIdx?.(idx); } }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-black text-[1.1rem] shadow-[0_0_10px_rgba(0,123,255,0.3)] transition-colors duration-300 ${isOpen ? 'bg-[#0057FF] text-white' : 'bg-white text-[#0057FF] group-hover/header:bg-[#0057FF] group-hover/header:text-white'}`}>
                        {row.k}
                      </div>
                      <h3 className={`font-extrabold text-[1.4rem] lg:text-[1.65rem] leading-tight transition-colors ${isOpen ? 'text-[#0057FF]' : 'text-gray-800'}`}>
                        {row.nama}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 md:gap-5">
                      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-emerald-100/80 text-emerald-700 font-extrabold rounded-full border border-emerald-200/50 text-[1.05rem] lg:text-[1.15rem]">
                        <CheckCircle2 className="w-5 h-5 lg:w-6 lg:h-6" /> {row.status}
                      </span>
                      <ChevronDown className={`w-6 h-6 text-[#0057FF] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pt-1 flex-grow">
                          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 px-2 md:px-[4.5rem] pt-2 border-t border-white/50 text-center">
                            <div className="relative pb-4 md:pb-0 md:pr-7">
                              <span className="text-[#0057FF] uppercase text-[1.1rem] lg:text-[1.2rem] tracking-widest font-black block mb-2">Sampel Utama</span>
                              <p className="text-[1.45rem] lg:text-[1.65rem] text-gray-900 leading-snug font-medium">{row.sampelUtama}</p>
                              <span className="absolute bottom-0 left-6 right-6 h-[3px] bg-gradient-to-r from-white via-[#0057FF]/70 to-white md:hidden" />
                              <span className="absolute right-0 top-2 bottom-2 hidden w-[3px] bg-gradient-to-b from-white via-[#0057FF]/70 to-white md:block" />
                            </div>
                            <div className="pb-3 md:pb-0 md:pl-7">
                              <span className="text-[#0057FF] uppercase text-[1.1rem] lg:text-[1.2rem] tracking-widest font-black block mb-2">Perhitungan dan Hasil</span>
                              <div className="text-[1.55rem] lg:text-[1.8rem] text-gray-900 leading-snug font-bold">{row.rumus}</div>
                            </div>
                            <div className="relative md:col-span-2 pt-5">
                              <span className="absolute top-0 left-8 right-8 h-[3px] bg-gradient-to-r from-white via-[#0057FF]/70 to-white" />
                              <span className="text-[#0057FF] uppercase text-[1.1rem] lg:text-[1.2rem] tracking-widest font-black block mb-2">Interpretasi Hasil Uji</span>
                              <p className="text-[1.45rem] lg:text-[1.65rem] text-gray-800 leading-snug font-medium">{row.interpretasi}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )})}
          </div>
        </motion.div>

        {/* Inti Hasil (Kesimpulan) Section */}


      </div>
    </div>
  );
}
