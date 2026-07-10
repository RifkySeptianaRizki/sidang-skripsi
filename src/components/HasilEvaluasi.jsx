import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareShare, FileSearch, ShieldCheck, Activity, Zap, CheckCircle2 } from 'lucide-react';

export default function HasilEvaluasi() {
  const pembahasanData = [
    {
      k: "K1",
      title: "Idempotensi",
      icon: <ShieldCheck className="w-6 h-6 text-[#007BFF]" />,
      desc: <>Nilai <strong>100%</strong> menunjukkan mekanisme deduplikasi mampu mencegah <strong>duplicate processing</strong> dan race condition. Dari <strong>573 webhook event</strong>, termasuk <strong>174 replay</strong>, <strong>tidak ditemukan</strong> efek transaksi ganda.</>
    },
    {
      k: "K2",
      title: "Rekonsiliasi",
      icon: <FileSearch className="w-6 h-6 text-[#007BFF]" />,
      desc: <>Nilai final <strong>99,2308%</strong> menunjukkan <strong>konsistensi tinggi</strong> antara provider, transaksi internal, dan ledger. Dari total 153 sampel, 23 <strong>providerNotFound</strong> tetap dilaporkan pada all-sample diagnostic sebesar <strong>84,3137%</strong> agar hasil evaluasi tetap transparan.</>
    },
    {
      k: "K3 & K4",
      title: "Transparansi Real-Time",
      icon: <Zap className="w-6 h-6 text-[#007BFF]" />,
      desc: <>Seluruh transaksi sukses <strong>berhasil dipublikasikan</strong> ke timeline. Median publikasi <strong>168,5 ms</strong> dan median SSE <strong>31 ms</strong> menunjukkan status dapat disampaikan dengan <strong>cepat</strong> pada lingkungan pengujian.</>
    },
    {
      k: "K5",
      title: "Auditability",
      icon: <Activity className="w-6 h-6 text-[#007BFF]" />,
      desc: <>Seluruh <strong>459 transaksi</strong> memiliki rantai bukti yang <strong>lengkap</strong> tanpa webhook hilang, status tidak konsisten, ledger tidak seimbang, atau timeline yang tidak terpublikasi.</>
    }
  ];

  return (
    <div className="w-full flex-grow flex flex-col pt-10 md:pt-14 lg:pt-16 pb-4">
      <div className="flex flex-col gap-6 w-full flex-grow">
        


          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {pembahasanData.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + (idx * 0.1) }}
                className="bg-white/80 backdrop-blur-md p-4 lg:p-5 rounded-3xl border border-blue-100/60 shadow-[0_4px_20px_rgba(0,123,255,0.05)] hover:shadow-[0_8px_30px_rgba(0,123,255,0.1)] transition-all flex flex-col gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-blue-50 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform flex-shrink-0 [&>svg]:w-5 [&>svg]:h-5">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-gray-800 text-[1.2rem] lg:text-[1.35rem] leading-tight flex items-center gap-2">
                    <span className="text-[#007BFF] font-black">{item.k} &ndash;</span>
                    {item.title}
                  </h4>
                </div>
                <p className="text-gray-700 text-[1.2rem] lg:text-[1.45rem] leading-relaxed text-justify mt-1">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        {/* Bottom Section: Implikasi */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, type: "spring", bounce: 0.3 }}
          className="relative rounded-3xl px-6 py-4 md:px-8 lg:px-12 lg:py-5 shadow-[0_8px_32px_0_rgba(0,123,255,0.07)] flex flex-col items-center justify-center gap-2 border border-white/60 mt-2 shrink-0 group text-center overflow-hidden bg-white/30 backdrop-blur-2xl hover:shadow-[0_12px_40px_0_rgba(0,123,255,0.12)] transition-shadow duration-500"
        >
          {/* Background elements */}
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-300/40 rounded-full blur-[40px] -z-10 mix-blend-multiply"></div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-blue-300/30 rounded-full blur-[40px] -z-10 mix-blend-multiply"></div>
          
          <div className="relative z-10 flex flex-col items-center gap-1">
            <h3 className="text-lg lg:text-xl font-black text-blue-900 tracking-widest uppercase flex items-center gap-2 bg-white/60 px-5 py-1.5 rounded-xl border border-white/80 shadow-[0_2px_10px_rgba(0,0,0,0.05)] backdrop-blur-md">
              <Zap className="w-5 h-5 text-blue-600" /> IMPLIKASI
            </h3>
          </div>
          
          <div className="relative z-10 w-full mt-1 flex flex-col gap-4">
            <p className="text-gray-800 text-[1.40rem] lg:text-[1.60rem] leading-relaxed font-medium">
              Berbeda dari studi sebelumnya yang berbasis persepsi, penelitian ini membuktikan transparansi secara kuantitatif. Kerangka K1–K5 berhasil mengukur <span className="bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 px-3 py-1 rounded-3xl font-bold italic shadow-inner inline-block mx-1 my-1 border border-blue-200/50">Technical Transparency</span> pada arsitektur <strong className="bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 px-3 py-1 rounded-3xl font-bold italic shadow-inner inline-block mx-1 my-1 border border-blue-200/50">Engineered Transparency</strong> melalui <strong className="bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 px-3 py-1 rounded-3xl font-bold italic shadow-inner inline-block mx-1 my-1 border border-blue-200/50">bukti teknis</strong> yang terverifikasi.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
