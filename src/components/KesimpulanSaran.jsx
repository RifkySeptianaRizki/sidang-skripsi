import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Lightbulb, Rocket, Target, FileJson, AlertTriangle, PlayCircle, ShieldAlert, Activity, RefreshCcw } from 'lucide-react';

export default function KesimpulanSaran({ printConfig }) {
  const [expanded, setExpanded] = useState(printConfig?.expanded ?? 'kesimpulan');

  const kesimpulan = [
    { text: "Arsitektur engineered transparency berhasil dirancang dan diuji pada testbed LuminaFund.", icon: <CheckCircle2 className="w-6 h-6 text-emerald-500" /> },
    { text: "Transparansi dan akuntabilitas donasi digital terbukti sebagai properti teknis sistem melalui metrik K1–K5.", icon: <Target className="w-6 h-6 text-emerald-500" /> },
    { text: "Bukti evaluasi diperoleh dari log/CSV, offline verifier, quality gate, dan artefak JSON.", icon: <FileJson className="w-6 h-6 text-emerald-500" /> },
    { text: "Sistem mampu memitigasi duplicate processing, inkonsistensi rekonsiliasi, keterlambatan status, dan audit trail tidak lengkap.", icon: <CheckCircle2 className="w-6 h-6 text-emerald-500" /> },
    { text: "Hasil berlaku pada testbed greenfield dengan Midtrans Sandbox, bukan klaim kesiapan produksi.", icon: <AlertTriangle className="w-6 h-6 text-orange-400" /> },
  ];

  const saran = [
    { text: "Lakukan pengujian lanjutan pada lingkungan staging/production-like dengan volume transaksi lebih besar.", icon: <PlayCircle className="w-6 h-6 text-blue-500" /> },
    { text: "Tambahkan monitoring dan alerting untuk mendukung observabilitas sistem.", icon: <Activity className="w-6 h-6 text-blue-500" /> },
    { text: "Perkuat SSE recovery dengan Last-Event-ID dan replay buffer.", icon: <RefreshCcw className="w-6 h-6 text-blue-500" /> },
    { text: "Sebelum produksi, perlu dilakukan usability testing, trust evaluation, audit keuangan formal, dan penetration testing.", icon: <ShieldAlert className="w-6 h-6 text-blue-500" /> },
  ];

  return (
    <div className="w-full flex flex-col justify-center flex-grow pt-10 md:pt-14 lg:pt-16 pb-4">
      <div className="flex flex-col md:flex-row gap-6 lg:gap-8 w-full items-stretch flex-grow">
        
        {/* Left Panel: Kesimpulan */}
        <motion.div 
          layout
          transition={{ type: "spring", bounce: 0.15, duration: 0.8 }}
          onClick={() => setExpanded(expanded === 'kesimpulan' ? 'both' : 'kesimpulan')}
          className={`cursor-pointer rounded-3xl bg-white/60 backdrop-blur-2xl border border-emerald-100/50 shadow-[0_8px_40px_rgba(16,185,129,0.06)] relative flex flex-col group overflow-hidden hover:shadow-[0_8px_40px_rgba(16,185,129,0.12)] transition-[box-shadow] duration-500
            ${expanded === 'kesimpulan' || expanded === 'both' ? 'flex-[1_1_0%] p-6 md:p-8' : 'flex-none md:w-24 lg:w-32 p-4 md:p-6'}
          `}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-[60px] group-hover:bg-emerald-400/20 transition-all duration-1000 -z-10"></div>
          
          <AnimatePresence mode="popLayout">
            {(expanded === 'kesimpulan' || expanded === 'both') ? (
              <motion.div 
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 flex flex-col h-full min-w-[250px]"
              >
                <div className="flex items-center gap-4 mb-6 lg:mb-8">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-3xl bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center border border-emerald-200 shadow-sm flex-shrink-0">
                    <Target className="text-emerald-600 w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight flex flex-col xl:flex-row xl:items-center gap-1 xl:gap-3">
                    Kesimpulan
                    <span className="text-emerald-600 font-bold text-lg lg:text-xl xl:border-l-2 xl:border-emerald-300 xl:pl-3">Hasil Evaluasi Akhir</span>
                  </h3>
                </div>
                
                <div className="flex flex-col gap-3 lg:gap-4 flex-grow">
                  {kesimpulan.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + (idx * 0.1) }}
                      className="bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-emerald-100/60 transition-all duration-300 flex items-start gap-3 shadow-sm group/item"
                    >
                      <div className="flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <p className="text-gray-700 text-[1.35rem] lg:text-[1.55rem] leading-relaxed font-medium">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.3 } }}
                exit={{ opacity: 0 }}
                className="relative z-10 flex flex-col items-center justify-center h-full gap-6 opacity-70 group-hover:opacity-100 transition-opacity"
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-3xl bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center border border-emerald-200 shadow-sm flex-shrink-0">
                  <Target className="text-emerald-600 w-6 h-6" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight whitespace-nowrap hidden md:block" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                  Kesimpulan
                </h3>
                <h3 className="text-xl font-black text-gray-800 tracking-tight whitespace-nowrap md:hidden">
                  Kesimpulan
                </h3>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right Panel: Saran */}
        <motion.div 
          layout
          transition={{ type: "spring", bounce: 0.15, duration: 0.8 }}
          onClick={() => setExpanded(expanded === 'saran' ? 'both' : 'saran')}
          className={`cursor-pointer rounded-3xl bg-white/60 backdrop-blur-2xl border border-blue-100/50 shadow-[0_8px_40px_rgba(0,123,255,0.06)] relative flex flex-col group overflow-hidden hover:shadow-[0_8px_40px_rgba(0,123,255,0.12)] transition-[box-shadow] duration-500
            ${expanded === 'saran' || expanded === 'both' ? 'flex-[1_1_0%] p-6 md:p-8' : 'flex-none md:w-24 lg:w-32 p-4 md:p-6'}
          `}
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-[60px] group-hover:bg-blue-400/20 transition-all duration-1000 -z-10"></div>
          
          <AnimatePresence mode="popLayout">
            {(expanded === 'saran' || expanded === 'both') ? (
              <motion.div 
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 flex flex-col h-full min-w-[250px]"
              >
                <div className="flex items-center gap-4 mb-6 lg:mb-8">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center border border-blue-200 shadow-sm flex-shrink-0">
                    <Rocket className="text-[#007BFF] w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight flex flex-col xl:flex-row xl:items-center gap-1 xl:gap-3">
                    Saran
                    <span className="text-[#007BFF] font-bold text-lg lg:text-xl xl:border-l-2 xl:border-blue-300 xl:pl-3">Langkah Lanjutan</span>
                  </h3>
                </div>
                
                <div className="flex flex-col gap-3 lg:gap-4 flex-grow">
                  {saran.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (idx * 0.1) }}
                      className="bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-blue-100/60 transition-all duration-300 flex items-start gap-3 shadow-sm group/item"
                    >
                      <div className="flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform">
                        {item.icon}
                      </div>
                      <p className="text-gray-700 text-[1.35rem] lg:text-[1.55rem] leading-relaxed font-medium">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.3 } }}
                exit={{ opacity: 0 }}
                className="relative z-10 flex flex-col items-center justify-center h-full gap-6 opacity-70 group-hover:opacity-100 transition-opacity"
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center border border-blue-200 shadow-sm flex-shrink-0">
                  <Rocket className="text-[#007BFF] w-6 h-6" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight whitespace-nowrap hidden md:block" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                  Saran
                </h3>
                <h3 className="text-xl font-black text-gray-800 tracking-tight whitespace-nowrap md:hidden">
                  Saran
                </h3>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}
