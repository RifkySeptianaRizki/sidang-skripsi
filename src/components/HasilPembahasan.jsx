import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Database, Flag } from 'lucide-react';

export default function HasilPembahasan() {
  const metrikData = [
    {
      k: "K1",
      nama: "Reliabilitas Idempotensi",
      sampel: <><strong>573</strong> webhook; <strong>100%</strong>; <strong>0</strong> bad duplicate</>,
      interpretasi: <>Webhook berulang <strong>tidak menghasilkan transaksi ganda</strong></>,
      status: "Passed"
    },
    {
      k: "K2",
      nama: "Akurasi Rekonsiliasi",
      sampel: <><strong>129 match</strong> dari 130 provider-valid sample; <strong>99,2308%</strong></>,
      interpretasi: <>Data provider, internal, dan ledger <strong>hampir seluruhnya konsisten</strong></>,
      status: "Passed"
    },
    {
      k: "K3",
      nama: "Sinkronisasi Publikasi",
      sampel: <><strong>356</strong> transaksi; coverage <strong>100%</strong>; median <strong>168,5 ms</strong></>,
      interpretasi: <>Seluruh transaksi sukses <strong>dipublikasikan ke timeline</strong></>,
      status: "Passed"
    },
    {
      k: "K4",
      nama: "Kesegaran SSE",
      sampel: <><strong>7.999</strong> log; median <strong>31 ms</strong>; P95 <strong>48 ms</strong></>,
      interpretasi: <>Pembaruan status diterima secara <strong>real-time</strong> dengan <strong>latensi rendah</strong></>,
      status: "Passed"
    },
    {
      k: "K5",
      nama: "Audit End-to-End",
      sampel: <><strong>459</strong> transaksi; <strong>100%</strong>; <strong>0 anomali</strong></>,
      interpretasi: <>Seluruh transaksi memiliki <strong>rantai bukti audit yang lengkap</strong></>,
      status: "Passed"
    }
  ];

  return (
    <div className="w-full flex-grow flex flex-col pt-6 md:pt-10 pb-4">
      <div className="w-full mx-auto flex flex-col gap-6 md:gap-8 px-0 items-stretch">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-2xl p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-[#007BFF]">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">Dataset dan Hasil Evaluasi</h3>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-2 md:gap-4 mt-2">
              <div className="bg-white/80 backdrop-blur-sm border border-blue-100/80 p-4 rounded-xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[0.85rem] lg:text-[0.95rem] text-blue-500 font-black uppercase tracking-widest mb-1.5 leading-snug">ID Run Evaluasi</span>
                <span className="font-mono text-[0.9rem] lg:text-[1.05rem] font-bold text-gray-800">BLKBOX-20260604-164751</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-blue-100/80 p-4 rounded-xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[0.85rem] lg:text-[0.95rem] text-blue-500 font-black uppercase tracking-widest mb-1.5 leading-snug">Metode Pengujian</span>
                <span className="text-[1.05rem] lg:text-[1.15rem] font-bold text-gray-800">Black-box Log/CSV</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-blue-100/80 p-4 rounded-xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[0.85rem] lg:text-[0.95rem] text-blue-500 font-black uppercase tracking-widest mb-1.5 leading-snug">Struktur Dataset</span>
                <span className="text-[1.05rem] lg:text-[1.15rem] font-bold text-gray-800">7 File Log Ekstraksi</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-blue-100/80 p-4 rounded-xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[0.85rem] lg:text-[0.95rem] text-blue-500 font-black uppercase tracking-widest mb-1.5 leading-snug">Total Data Perekaman</span>
                <span className="text-[1.05rem] lg:text-[1.15rem] font-bold text-gray-800">11.027 Record Baris</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 md:gap-4 mt-1">
              <div className="bg-emerald-50/80 backdrop-blur-sm border border-emerald-200/80 p-3 rounded-xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[0.75rem] lg:text-[0.85rem] text-emerald-600 font-black uppercase tracking-widest mb-1 leading-snug">Skenario Pengujian</span>
                <span className="text-[0.95rem] lg:text-[1.05rem] font-bold text-gray-800">S1–S6 <span className="text-emerald-600 bg-emerald-100/50 px-1.5 py-0.5 rounded ml-1">Passed</span></span>
              </div>
              <div className="bg-emerald-50/80 backdrop-blur-sm border border-emerald-200/80 p-3 rounded-xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[0.75rem] lg:text-[0.85rem] text-emerald-600 font-black uppercase tracking-widest mb-1 leading-snug">Quality Gate Dataset</span>
                <span className="text-[0.95rem] lg:text-[1.05rem] font-bold text-gray-800">G1–G8 <span className="text-emerald-600 bg-emerald-100/50 px-1.5 py-0.5 rounded ml-1">PASS</span></span>
              </div>
              <div className="bg-emerald-50/80 backdrop-blur-sm border border-emerald-200/80 p-3 rounded-xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[0.75rem] lg:text-[0.85rem] text-emerald-600 font-black uppercase tracking-widest mb-1 leading-snug">Laporan Bab IV</span>
                <span className="text-[0.95rem] lg:text-[1.05rem] font-bold text-gray-800">Readiness <span className="text-emerald-600 bg-emerald-100/50 px-1.5 py-0.5 rounded ml-1">Ready</span></span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabel Metrik Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full flex flex-col"
        >
          <div className="overflow-hidden rounded-2xl border border-white/50 shadow-[0_8px_30px_rgba(0,123,255,0.08)] bg-white/40 backdrop-blur-md">
            <div className="overflow-x-auto">
              <table className="w-full text-center border-collapse text-[1.05rem] lg:text-[1.15rem]">
                <thead>
                  <tr className="bg-gradient-to-r from-[#007BFF]/90 to-[#0056b3]/90 text-white shadow-sm">
                    <th className="p-3 lg:p-3 font-bold tracking-wide uppercase text-[0.85rem] lg:text-[0.95rem] w-[23%] border-r border-blue-400/30 text-center">Metrik</th>
                    <th className="p-3 lg:p-3 font-bold tracking-wide uppercase text-[0.85rem] lg:text-[0.95rem] w-[35%] border-r border-blue-400/30 text-center">Sampel dan Hasil Utama</th>
                    <th className="p-3 lg:p-3 font-bold tracking-wide uppercase text-[0.85rem] lg:text-[0.95rem] w-[32%] border-r border-blue-400/30 text-center">Interpretasi</th>
                    <th className="p-3 lg:p-3 font-bold text-center tracking-wide uppercase text-[0.85rem] lg:text-[0.95rem] w-[10%]">Status</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 font-medium divide-y divide-blue-100/50">
                  {metrikData.map((row, idx) => (
                    <tr key={idx} className={`${idx % 2 === 1 ? 'bg-blue-50/30' : ''} hover:bg-white/70 transition-colors duration-200 group`}>
                      <td className="p-2.5 lg:p-3 align-middle border-r border-blue-100/30 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="inline-block px-2 py-0.5 bg-blue-100/80 text-[#007BFF] font-black rounded border border-blue-200/50 w-max text-[0.85rem] lg:text-[0.9rem] group-hover:scale-105 transition-transform">{row.k}</span>
                          <span className="font-bold text-gray-800 text-[1rem] leading-tight">{row.nama}</span>
                        </div>
                      </td>
                      <td className="p-2.5 lg:p-3 align-middle leading-relaxed border-r border-blue-100/30 text-[1.15rem] lg:text-[1.3rem] text-gray-800 text-center">{row.sampel}</td>
                      <td className="p-2.5 lg:p-3 align-middle leading-relaxed border-r border-blue-100/30 text-[1.15rem] lg:text-[1.3rem] text-gray-800 text-center">{row.interpretasi}</td>
                      <td className="p-2.5 lg:p-3 align-middle text-center">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-100/80 text-emerald-700 font-bold rounded border border-emerald-200/50 text-[0.85rem] lg:text-[0.95rem]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Inti Hasil (Kesimpulan) Section */}


      </div>
    </div>
  );
}
