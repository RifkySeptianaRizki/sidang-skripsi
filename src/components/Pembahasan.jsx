import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Pembahasan({ printConfig, activePanel, setActivePanel }) {
  const [expanded, setExpanded] = useState(printConfig?.expanded ?? 'awal');

  useEffect(() => {
    if (!activePanel) return;
    setExpanded(activePanel);
  }, [activePanel]);

  const limitations = [
    {
      text: <>LuminaFund masih berupa <strong>greenfield testbed/proof-of-concept</strong> yang menggunakan Midtrans sandbox tanpa uang riil dan trafik produksi.</>,
      span: ""
    },
    {
      text: <>Penelitian <strong>hanya mengevaluasi technical transparency dan technical accountability</strong>; kepercayaan, kepuasan, usability, dan pengalaman pengguna tidak diukur.</>,
      span: ""
    },
    {
      text: <>Snapshot all-time terakumulasi lintas run dengan <strong>metadata provenance yang belum lengkap</strong>; <strong>31 join failure</strong> tetap tercatat sebagai anomali non-blocking.</>,
      span: ""
    },
    {
      text: <>K1 <strong>hanya mencakup WebhookEvent yang tersimpan</strong> dan tidak mengamati seluruh percobaan HTTP mentah.</>,
      span: ""
    },
    {
      text: <>K2 final menggunakan 130 data provider-valid dan <strong>mengecualikan 23 providerNotFound</strong>; rekonsiliasi bersifat teknis, <strong>bukan audit keuangan formal</strong>.</>,
      span: ""
    },
    {
      text: <>K4 menggunakan 7.999 SseFreshnessLog: 7.000 berlabel simulated telemetry, sedangkan 999 tidak memiliki label provenance yang sama; hasilnya <strong>tidak mewakili UX atau jaringan produksi</strong>.</>,
      span: ""
    },
    {
      text: <>SSE <strong>belum mendukung pemulihan event gap secara penuh</strong> melalui Last-Event-ID.</>,
      span: ""
    },
    {
      text: <>Evaluasi <strong>belum mencakup disbursement otomatis, penetration testing, kepatuhan regulasi, dan trafik produksi berskala besar</strong>.</>,
      span: ""
    }
  ];
  const groups = [
    { id: 'awal', title: 'Konteks dan Cakupan', items: limitations.slice(0, 4) },
    { id: 'lanjutan', title: 'Batas Data dan Produksi', items: limitations.slice(4, 8) }
  ];

  return (
    <div className="w-full flex-grow flex flex-col pt-10 md:pt-14 lg:pt-16 pb-4">
      <div
        className="grid grid-cols-1 md:[grid-template-columns:var(--panel-cols)] gap-4 lg:gap-6 w-full max-w-[1600px] mx-auto items-stretch flex-grow transition-[grid-template-columns] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ '--panel-cols': expanded === 'awal' ? 'minmax(0,1fr) 7rem' : '7rem minmax(0,1fr)' }}
      >
        {groups.map((group, groupIdx) => {
          const isOpen = expanded === group.id;
          return (
            <motion.div
              key={group.id}
              onClick={() => {
                setExpanded(group.id);
                setActivePanel?.(group.id);
              }}
              className={`cursor-pointer rounded-3xl bg-white/60 backdrop-blur-2xl border border-blue-100/50 shadow-[0_8px_34px_rgba(0,87,255,0.08)] relative flex flex-col group overflow-hidden transition-[box-shadow,opacity,background-color] duration-300 hover:shadow-[0_10px_40px_rgba(0,87,255,0.12)]
                ${isOpen ? 'p-5 lg:p-6 opacity-100' : 'p-4 md:p-6 opacity-75 hover:opacity-95'}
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
                    <div className="flex items-center justify-between gap-4 mb-4 lg:mb-5">
                      <h3 className="text-[1.45rem] lg:text-[1.75rem] font-black text-[#0057FF] leading-tight">
                        {group.title}
                      </h3>
                      <ChevronDown className="w-6 h-6 text-[#0057FF] rotate-180 transition-transform" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
                      {group.items.map((item, idx) => {
                        const number = groupIdx * 4 + idx + 1;
                        return (
                          <motion.div
                            key={number}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.34, delay: idx * 0.055, ease: [0.22, 1, 0.36, 1] }}
                            className="relative flex items-start gap-4 p-4 lg:p-5 rounded-3xl bg-white/75 border border-blue-100/50 border-l-[3px] border-l-[#0057FF]/50 shadow-[0_6px_20px_rgba(0,87,255,0.07)]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex-shrink-0 min-w-11 h-11 rounded-xl bg-blue-50/80 text-[#0057FF] flex items-center justify-center font-black text-base lg:text-lg mt-1 border border-blue-100">
                              {String(number).padStart(2, '0')}
                            </div>
                            <p className="text-gray-700 text-[1.42rem] lg:text-[1.65rem] leading-snug font-medium pt-1">
                              {item.text}
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="collapsed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex flex-col items-center justify-center h-full gap-5"
                  >
                    <h3 className="text-xl lg:text-2xl font-black text-gray-800 tracking-tight whitespace-nowrap hidden md:block" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                      {group.title}
                    </h3>
                    <h3 className="text-xl font-black text-gray-800 tracking-tight text-center md:hidden">
                      {group.title}
                    </h3>
                    <ChevronDown className="w-6 h-6 text-[#0057FF]" />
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
