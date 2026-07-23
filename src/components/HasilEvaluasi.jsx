import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareShare, FileSearch, ShieldCheck, Activity, Zap, CheckCircle2 } from 'lucide-react';

export default function HasilEvaluasi() {
  const pembahasanData = [
    {
      k: "K1",
      title: "Idempotensi",
      icon: <ShieldCheck className="w-6 h-6 text-[#0057FF]" />,
      desc: <><strong>K1 100%</strong> menunjukkan bahwa pada persisted <em>WebhookEvent</em> dalam snapshot yang diuji tidak ditemukan bad duplicate. Hasil mendukung <strong><em>exactly-once effect</em>, bukan <em>exactly-once delivery</em></strong>.</>
    },
    {
      k: "K2",
      title: "Rekonsiliasi",
      icon: <FileSearch className="w-6 h-6 text-[#0057FF]" />,
      desc: <><strong>K2 final 99,2308%</strong> menunjukkan konsistensi tinggi antara provider Midtrans sandbox dan catatan internal pada <em>ReconciliationResult</em>. Terdapat <strong>satu mismatch status</strong>; <em>DonationLedger</em> bukan denominator K2.</>
    },
    {
      k: "K3 & K4",
      title: "Publikasi Timeline dan Kesegaran SSE",
      icon: <Zap className="w-6 h-6 text-[#0057FF]" />,
      desc: <>K3 menunjukkan <strong>356/356 transaksi success-like memiliki timeline</strong>. K4 menunjukkan distribusi selisih timestamp pada lingkungan testbed dan <strong>tidak mewakili UX, browser, atau jaringan produksi</strong>.</>
    },
    {
      k: "K5",
      title: "Auditability Teknis",
      icon: <Activity className="w-6 h-6 text-[#0057FF]" />,
      desc: <><strong>K5 100%</strong> menunjukkan seluruh <em>PaymentTransaction</em> memenuhi empat pemeriksaan operasional implementasi. Hasil bukan bukti seluruh audit chain dan <strong>bukan audit keuangan formal</strong>.</>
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
                className="bg-white/80 backdrop-blur-md p-4 lg:p-5 rounded-3xl border border-blue-100/60 shadow-[0_4px_20px_rgba(0,87,255,0.05)] hover:shadow-[0_8px_30px_rgba(0,87,255,0.1)] transition-all flex flex-col gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-blue-50 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform flex-shrink-0 [&>svg]:w-5 [&>svg]:h-5">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-gray-800 text-[1.2rem] lg:text-[1.35rem] leading-tight flex items-center gap-2">
                    <span className="text-[#0057FF] font-black">{item.k} &ndash;</span>
                    {item.title}
                  </h4>
                </div>
                <p className="text-gray-700 text-[1.3rem] lg:text-[1.55rem] leading-relaxed text-justify mt-1">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

        {/* Bottom Section: Implikasi */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, type: "spring", bounce: 0.3 }}
          className="relative rounded-3xl px-6 py-4 md:px-8 lg:px-12 lg:py-5 shadow-[0_8px_32px_0_rgba(0,87,255,0.07)] flex flex-col items-center justify-center gap-2 border border-white/60 mt-2 shrink-0 group text-center overflow-hidden bg-[#F8F7F4] backdrop-blur-2xl hover:shadow-[0_12px_40px_0_rgba(0,87,255,0.12)] transition-shadow duration-500"
        >
          {/* Background elements */}
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-300/40 rounded-full blur-[40px] -z-10 mix-blend-multiply"></div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-blue-300/30 rounded-full blur-[40px] -z-10 mix-blend-multiply"></div>
          
          <div className="relative z-10 flex flex-col items-center gap-1">
            <h3 className="text-lg lg:text-xl font-black text-[#0057FF] tracking-widest uppercase flex items-center gap-2 bg-white/60 px-5 py-1.5 rounded-xl border border-white/80 shadow-[0_2px_10px_rgba(0,0,0,0.05)] backdrop-blur-md">
              <Zap className="w-5 h-5 text-blue-600" /> IMPLIKASI
            </h3>
          </div>
          
          <div className="relative z-10 w-full mt-1 flex flex-col gap-4">
            <p className="text-gray-800 text-[1.40rem] lg:text-[1.60rem] leading-relaxed font-medium">
              K1–K5 memberikan bukti empiris bahwa arsitektur <em>engineered transparency</em> pada testbed LuminaFund <strong>mendukung transparansi dan akuntabilitas teknis sesuai cakupan pengujian</strong>. Keduanya dapat dievaluasi melalui <strong>bukti teknis yang dihitung ulang</strong>, bukan hanya berdasarkan persepsi atau tampilan dashboard.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
