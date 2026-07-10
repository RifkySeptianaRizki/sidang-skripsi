import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

export default function Pembahasan() {
  const limitations = [
    "LuminaFund masih berupa testbed greenfield atau proof-of-concept.",
    "Payment gateway menggunakan Midtrans sandbox dan tidak melibatkan uang riil.",
    "Penelitian hanya mengevaluasi dimensi technical transparency.",
    "Persepsi kepercayaan, kepuasan, dan pengalaman pengguna tidak diukur.",
    "Rekonsiliasi yang dilakukan merupakan rekonsiliasi teknis, bukan audit keuangan formal.",
    "Data K4 berasal dari simulated telemetry atau test client, bukan jaringan pengguna produksi.",
    "SSE belum mendukung pemulihan event gap secara penuh melalui Last-Event-ID.",
    "Belum mencakup disbursement otomatis, penetration testing, kepatuhan regulasi, dan trafik produksi berskala besar."
  ];

  return (
    <div className="w-full flex-grow flex flex-col pt-10 md:pt-14 lg:pt-16 pb-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="w-full max-w-[1600px] mx-auto bg-white/70 backdrop-blur-xl p-3 lg:p-5 rounded-3xl border border-orange-100/60 shadow-[0_8px_30px_rgba(255,165,0,0.06)]"
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {limitations.map((text, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + (idx * 0.05) }}
              className="flex items-start gap-4 p-4 lg:p-6 rounded-3xl bg-white/60 border border-orange-50 hover:bg-orange-50/50 hover:border-orange-100 transition-colors group shadow-sm"
            >
              <div className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg lg:text-xl mt-1 shadow-sm border border-orange-200">
                {idx + 1}
              </div>
              <p className="text-gray-700 text-[1.45rem] lg:text-[1.70rem] leading-snug font-medium pt-1">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
