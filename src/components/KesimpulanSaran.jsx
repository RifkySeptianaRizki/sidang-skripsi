import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, FileJson, Target, AlertTriangle, PlayCircle, ShieldAlert, Activity, RefreshCcw, Rocket } from 'lucide-react';

export default function KesimpulanSaran({ printConfig, activePanel, setActivePanel }) {
  const [expanded, setExpanded] = useState(printConfig?.expanded ?? 'kesimpulan');

  useEffect(() => {
    if (!activePanel) return;
    setExpanded(activePanel);
  }, [activePanel]);

  const kesimpulan = [
    { text: <>Arsitektur <em>engineered transparency</em> berhasil dirancang, diimplementasikan, dan dievaluasi pada testbed LuminaFund.</>, icon: <CheckCircle2 className="w-6 h-6 text-emerald-500" /> },
    { text: <>Arsitektur menghasilkan bukti observabel dan dapat dihitung ulang berupa log, tujuh dataset CSV, JSON, <em>offline verifier</em>, dan <em>quality gate</em>.</>, icon: <FileJson className="w-6 h-6 text-emerald-500" /> },
    { text: <>Pada snapshot dan skenario yang diuji, K1-K5 memenuhi definisi operasional serta ambang penerimaan penelitian. Hasilnya menunjukkan pencegahan <em>duplicate effect</em>, konsistensi provider-internal yang tinggi, kelengkapan publikasi timeline, kesegaran SSE, dan terpenuhinya empat pemeriksaan audit teknis K5.</>, icon: <Target className="w-6 h-6 text-emerald-500" /> },
    { text: <>Temuan tersebut memberikan bukti empiris bahwa arsitektur mendukung transparansi dan akuntabilitas teknis sesuai cakupan penelitian.</>, icon: <CheckCircle2 className="w-6 h-6 text-emerald-500" /> },
    { text: <>Hasil terbatas pada greenfield testbed dengan Midtrans sandbox dan bukan bukti kesiapan produksi, audit keuangan formal, atau generalisasi universal.</>, icon: <AlertTriangle className="w-6 h-6 text-emerald-500" /> },
  ];

  const saran = [
    { text: "Lakukan evaluasi berulang pada lingkungan staging atau production-like dengan volume dan konkurensi lebih besar melalui load, fault-injection, dan stress testing.", icon: <PlayCircle className="w-6 h-6 text-blue-500" /> },
    { text: "Tingkatkan observabilitas melalui monitoring dan alerting, pencatatan percobaan HTTP mentah, serta korelasi ReconciliationResult, PaymentTransaction, dan orderId.", icon: <Activity className="w-6 h-6 text-blue-500" /> },
    { text: "Perkuat pemulihan SSE melalui Last-Event-ID, replay buffer, dan deteksi event gap, serta pisahkan provenance data K4 sejak pembentukan data.", icon: <RefreshCcw className="w-6 h-6 text-blue-500" /> },
    { text: "Lengkapi metadata reproduksibilitas berupa commit SHA, checksum dataset, versi skema, environment fingerprint, zona waktu, konfigurasi threshold, dan perintah verifikasi read-only.", icon: <FileJson className="w-6 h-6 text-blue-500" /> },
    { text: "Sebelum implementasi produksi, lakukan usability testing, evaluasi kepercayaan, audit keuangan formal, penetration testing, dan evaluasi kepatuhan regulasi sebagai studi terpisah.", icon: <ShieldAlert className="w-6 h-6 text-blue-500" /> },
  ];

  const panels = [
    { id: 'kesimpulan', title: 'Kesimpulan', subtitle: 'Hasil Evaluasi Akhir', items: kesimpulan, accent: 'emerald' },
    { id: 'saran', title: 'Saran', subtitle: 'Langkah Lanjutan', items: saran, accent: 'blue' }
  ];

  return (
    <div className="w-full flex flex-col justify-center flex-grow pt-10 md:pt-14 lg:pt-16 pb-4">
      <div
        className="grid grid-cols-1 md:[grid-template-columns:var(--panel-cols)] gap-6 lg:gap-8 w-full items-stretch flex-grow transition-[grid-template-columns] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ '--panel-cols': expanded === 'kesimpulan' ? 'minmax(0,1fr) 7rem' : '7rem minmax(0,1fr)' }}
      >
        {panels.map((panel) => {
          const isOpen = expanded === panel.id;
          const isKesimpulan = panel.id === 'kesimpulan';
          return (
            <motion.div
              key={panel.id}
              onClick={() => {
                setExpanded(panel.id);
                setActivePanel?.(panel.id);
              }}
              className={`cursor-pointer rounded-3xl bg-white/60 backdrop-blur-2xl border relative flex flex-col group overflow-hidden transition-[box-shadow,opacity,background-color] duration-300
                ${isKesimpulan ? 'border-emerald-100/50 shadow-[0_8px_40px_rgba(16,185,129,0.07)] hover:shadow-[0_10px_40px_rgba(16,185,129,0.12)]' : 'border-blue-100/50 shadow-[0_8px_40px_rgba(0,87,255,0.07)] hover:shadow-[0_10px_40px_rgba(0,87,255,0.12)]'}
                ${isOpen ? 'p-6 md:p-8 opacity-100' : 'p-4 md:p-6 opacity-75 hover:opacity-95'}
              `}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex flex-col h-full min-w-[260px]"
                  >
                    <div className="flex items-center gap-4 mb-6 lg:mb-8">
                      <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-3xl flex items-center justify-center border shadow-sm flex-shrink-0 ${isKesimpulan ? 'bg-emerald-50 border-emerald-200' : 'bg-blue-50 border-blue-200'}`}>
                        {isKesimpulan ? <Target className="text-emerald-600 w-6 h-6" strokeWidth={2.5} /> : <Rocket className="text-[#0057FF] w-6 h-6" strokeWidth={2.5} />}
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight flex flex-col xl:flex-row xl:items-center gap-1 xl:gap-3">
                        {panel.title}
                        <span className={`font-bold text-lg lg:text-xl xl:border-l-2 xl:pl-3 ${isKesimpulan ? 'text-emerald-600 xl:border-emerald-300' : 'text-[#0057FF] xl:border-blue-300'}`}>
                          {panel.subtitle}
                        </span>
                      </h3>
                    </div>

                    <div className="flex flex-col gap-3 lg:gap-4 flex-grow">
                      {panel.items.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.34, delay: idx * 0.055, ease: [0.22, 1, 0.36, 1] }}
                          className={`bg-white/80 backdrop-blur-md p-4 rounded-3xl border transition-all duration-300 flex items-start gap-3 shadow-sm ${isKesimpulan ? 'border-emerald-100/60' : 'border-blue-100/60'}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex-shrink-0 mt-0.5">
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
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex flex-col items-center justify-center h-full gap-6"
                  >
                    <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-3xl flex items-center justify-center border shadow-sm flex-shrink-0 ${isKesimpulan ? 'bg-emerald-50 border-emerald-200' : 'bg-blue-50 border-blue-200'}`}>
                      {isKesimpulan ? <Target className="text-emerald-600 w-6 h-6" strokeWidth={2.5} /> : <Rocket className="text-[#0057FF] w-6 h-6" strokeWidth={2.5} />}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-black text-gray-800 tracking-tight whitespace-nowrap hidden md:block" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                      {panel.title}
                    </h3>
                    <h3 className="text-xl font-black text-gray-800 tracking-tight whitespace-nowrap md:hidden">
                      {panel.title}
                    </h3>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
