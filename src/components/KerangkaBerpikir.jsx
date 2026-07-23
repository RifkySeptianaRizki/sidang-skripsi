import React, { useRef, useState, useEffect } from 'react';
import { Maximize2, Minimize2, MousePointer2, Search, Target, PenTool, PlayCircle, CheckSquare, MessageCircle, LayoutDashboard, List, ArrowRight } from 'lucide-react';

export default function KerangkaBerpikir({ isSimpleMode }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.40);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const simpleSteps = [
    {
      title: "Identifikasi Masalah",
      desc: "Donasi kampus masih banyak dilakukan secara informal melalui transfer pribadi dan pencatatan manual. Kondisi ini menyebabkan donatur sulit menelusuri transaksi, pengelola rawan salah catat, dan institusi belum memiliki jejak audit teknis yang memadai.",
      icon: Search
    },
    {
      title: "Penentuan Tujuan Solusi",
      desc: "Penelitian menetapkan transparansi dan akuntabilitas sebagai properti arsitektur, bukan sekadar tampilan dashboard. Sistem harus mampu menghasilkan bukti transaksi yang dapat ditelusuri, diverifikasi, konsisten, tepat waktu, dan akuntabel.",
      icon: Target
    },
    {
      title: "Desain Artefak",
      desc: "LuminaFund dirancang sebagai testbed greenfield dengan komponen audit trail idempoten, ledger operasional transaksi donasi, rekonsiliasi provider–internal, dan Server-Sent Events untuk membentuk bukti transaksi donasi yang dapat ditelusuri.",
      icon: PenTool
    },
    {
      title: "Demonstrasi Artefak",
      desc: "Artefak diuji menggunakan sandbox payment gateway dan skenario black-box S1–S6 untuk menguji duplicate webhook, race condition, out-of-order event, rekonsiliasi, publikasi status, dan audit end-to-end.",
      icon: PlayCircle
    },
    {
      title: "Evaluasi Artefak",
      desc: "Data log/CSV dari alur transaksi dianalisis menggunakan metrik K1–K5, yaitu idempotensi, akurasi rekonsiliasi, sinkronisasi publikasi, kesegaran SSE, dan cakupan audit end-to-end.",
      icon: CheckSquare
    },
    {
      title: "Komunikasi Hasil",
      desc: "Hasil evaluasi digunakan untuk menjawab rumusan masalah, menyusun pembahasan Bab IV–V, serta menjelaskan kontribusi teoretis, implementatif, dan praktis penelitian.",
      icon: MessageCircle
    }
  ];

  const handleWheel = (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const newScale = Math.min(Math.max(0.2, scale - e.deltaY * 0.01), 2);
      setScale(newScale);
    }
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.addEventListener('wheel', handleWheel, { passive: false });
      return () => el.removeEventListener('wheel', handleWheel);
    }
  }, [scale]);

  const nodes = [
    // Spine
    { id: 'mulai', label: 'Mulai', x: 1200, y: 50, w: 120, h: 40, round: true },
    { id: 'id_masalah', label: 'IDENTIFIKASI MASALAH\nDAN MOTIVASI', x: 1200, y: 180, w: 220, h: 60, round: true },
    { id: 'penentuan', label: 'PENENTUAN TUJUAN\nSOLUSI', x: 1200, y: 400, w: 200, h: 60, round: true },
    { id: 'perancangan', label: 'PERANCANGAN DAN\nPENGEMBANGAN\nARTEFAK', x: 1200, y: 650, w: 220, h: 80, round: true },
    { id: 'demonstrasi', label: 'DEMONSTRASI ARTEFAK', x: 1200, y: 950, w: 220, h: 50, round: true },
    { id: 'evaluasi', label: 'EVALUASI ARTEFAK', x: 1200, y: 1450, w: 200, h: 50, round: true },
    { id: 'komunikasi', label: 'KOMUNIKASI HASIL', x: 1200, y: 1950, w: 200, h: 50, round: true },
    { id: 'selesai', label: 'Selesai', x: 1200, y: 2200, w: 120, h: 40, round: true },

    // Id_masalah left
    { id: 'donasi', label: 'Donasi kampus\nmasih informal', x: 900, y: 180, w: 160, h: 60, round: true },
    { id: 'transfer', label: 'Transfer ke\nrekening pribadi', x: 700, y: 180, w: 160, h: 60, round: true },
    { id: 'catat_manual', label: 'Pencatatan\ntransaksi manual', x: 500, y: 180, w: 160, h: 60, round: true },
    { id: 'belum_jejak', label: 'Belum tersedia\njejak audit yang\nmemadai', x: 260, y: 180, w: 180, h: 70, round: true },

    { id: 'dampak', label: 'Dampak tata\nkelola', x: 900, y: 340, w: 140, h: 60, round: true },
    { id: 'donatur_sulit', label: 'Donatur sulit\nmenelusuri\ntransaksi', x: 700, y: 340, w: 140, h: 70, round: true },
    { id: 'pengelola_rawan', label: 'Pengelola rawan\nsalah catat', x: 500, y: 340, w: 140, h: 60, round: true },
    { id: 'institusi_bukti', label: 'Institusi tidak\nmemiliki bukti teknis\nuntuk verifikasi', x: 260, y: 340, w: 180, h: 70, round: true },

    { id: 'r_teknis', label: 'Risiko Teknis\nWebhook', x: 900, y: 520, w: 140, h: 60, round: true },
    { id: 'w_berulang', label: 'Webhook dapat\nmengirim notifikasi\nberulang', x: 700, y: 520, w: 160, h: 70, round: true },
    { id: 'r_duplikasi', label: 'Risiko duplikasi\ntransaksi', x: 500, y: 520, w: 140, h: 60, round: true },
    { id: 'n_tak_urut', label: 'Notifikasi dapat\nditerima tidak\nberurutan', x: 260, y: 520, w: 160, h: 70, round: true },
    { id: 'p_konflik', label: 'Pemrosesan\nbersamaan dapat\nmenimbulkan konflik\ndata', x: 60, y: 520, w: 180, h: 80, round: true },

    // SVG Edges Layer for precise arrow routing
    { id: 'transparansi', label: 'Transparansi & Akuntabilitas\nsebagai Properti Arsitektur', x: 1550, y: 400, w: 260, h: 50, round: true },
    { id: 'd_telusuri', label: 'Dapat ditelusuri', x: 1850, y: 320, w: 160, h: 40, round: true },
    { id: 'terverifikasi', label: 'Terverifikasi', x: 2080, y: 320, w: 140, h: 40, round: true },
    { id: 'konsisten', label: 'Konsisten', x: 1850, y: 420, w: 160, h: 40, round: true },
    { id: 'tepat_waktu', label: 'Tepat waktu', x: 2080, y: 420, w: 140, h: 40, round: true },
    { id: 'akuntabel', label: 'Akuntabel', x: 1960, y: 520, w: 160, h: 40, round: true },

    // Perancangan right
    { id: 'testbed', label: 'Testbed greenfield LuminaFund', x: 1550, y: 650, w: 260, h: 50, round: true },
    { id: 'audit_idem', label: 'Audit trail idempoten\n\n(mencegah transaksi ganda\npada webhook)', x: 1500, y: 800, w: 200, h: 90, round: true },
    { id: 'unified_ledger', label: 'Ledger Operasional Transaksi Donasi\n\n(Dasar pencatatan dan\nrekonsiliasi)', x: 1750, y: 800, w: 200, h: 90, round: true },
    { id: 'sse', label: 'Server-Sent Events (SSE)\n\n(Publikasi status secara real-\ntime)', x: 2000, y: 800, w: 200, h: 90, round: true },

    // Demonstrasi left
    { id: 'sandbox', label: 'Sandbox payment gateway +\nSkenario Black-Box', x: 920, y: 950, w: 240, h: 60, round: true },
    { id: 's1', label: 'S1 Webhook\nduplikat/replay\n(K1, K5)', x: 680, y: 820, w: 160, h: 70, round: true },
    { id: 's2', label: 'S2 Webhook paralel /\nrace\n(K1, K5)', x: 440, y: 820, w: 160, h: 70, round: true },
    { id: 's3', label: 'S3 Out-of-order event\n(K5, K1 dipantau)', x: 200, y: 820, w: 160, h: 70, round: true },
    { id: 's6', label: 'S6 Audit coverage end-\nto-end\n(K5)', x: 680, y: 1080, w: 160, h: 70, round: true },
    { id: 's5', label: 'S5 SSE reconnect &\nfreshness\n(K3, K4)', x: 440, y: 1080, w: 160, h: 70, round: true },
    { id: 's4', label: 'S4 Rekonsiliasi\nprovider\n(K2, K5)', x: 200, y: 1080, w: 160, h: 70, round: true },

    // Data Log
    { id: 'datalog', label: 'DATA LOG / CSV\nOutput demonstrasi', x: 920, y: 1300, w: 200, h: 60, round: true },
    { id: 'webhook_event', label: '(WebhookEvent)\nlog webhook dan\nduplikasi', x: 680, y: 1180, w: 180, h: 70, round: true },
    { id: 'pay_trans', label: '(PaymentTransaction)\nstatus dan waktu\ntransaksi', x: 440, y: 1180, w: 180, h: 70, round: true },
    { id: 'pay_trans_ev', label: '(PaymentTransactionEvent)\njejak perubahan status', x: 160, y: 1180, w: 220, h: 70, round: true },
    { id: 'don_ledg', label: '(DonationLedger)\ncatatan debit/kredit', x: 680, y: 1420, w: 180, h: 60, round: true },
    { id: 'recon_res', label: '(ReconciliationResult)\nhasil rekonsiliasi', x: 440, y: 1420, w: 200, h: 60, round: true },
    { id: 'sse_fresh', label: '(SseFreshnessLog)\nlatensi SSE server-client', x: 160, y: 1420, w: 220, h: 60, round: true },
    { id: 'don_time', label: '(DonationTimelineEvent)\npublikasi timeline/dashboard', x: 440, y: 1550, w: 240, h: 60, round: true },

    // Evaluasi right
    { id: 'ev_log', label: 'Evaluasi log/CSV untuk\nmengukur K1-K5', x: 1500, y: 1450, w: 200, h: 60, round: true },
    { id: 'k1', label: '(K1 Reliabilitas Idempotensi)\nMenilai kemampuan sistem\nmencegah efek transaksi ganda', x: 1800, y: 1280, w: 240, h: 70, round: true },
    { id: 'k2', label: '(K2 Akurasi Rekonsiliasi)\nMenilai kesesuaian data provider\ndan status internal pada ReconciliationResult.', x: 2120, y: 1280, w: 240, h: 70, round: true },
    { id: 'k3', label: '(K3 Kinerja Sinkronisasi Publikasi)\nMenilai keberhasilan dan latensi\npublikasi status.', x: 1800, y: 1620, w: 240, h: 70, round: true },
    { id: 'k4', label: '(K4 Kesegaran SSE)\nMenilai latensi pembaruan real-\ntime server ke client', x: 2120, y: 1620, w: 240, h: 70, round: true },
    { id: 'k5', label: '(K5 Cakupan Audit End-to-End)\nMenilai kelengkapan jejak audit dari\nwebhook hingga ledger dan publikasi\nstatus', x: 1960, y: 1790, w: 280, h: 80, round: true },

    // Komunikasi left
    { id: 'hasil_k', label: 'Hasil K1-K5 digunakan untuk\nmenjawab rumusan masalah,\nmenyusun Bab IV-V, dan\nmenjelaskan kontribusi penelitian', x: 920, y: 1950, w: 260, h: 80, round: true },
    { id: 'k_teo', label: 'Kontribusi teoretis:\nKerangka evaluasi K1-K5', x: 500, y: 1780, w: 220, h: 60, round: true },
    { id: 'k_imp', label: 'Kontribusi implementatif:\nTestbed LuminaFund', x: 500, y: 1950, w: 220, h: 60, round: true },
    { id: 'k_pra', label: 'Kontribusi praktis:\nAcuan arsitektural filantropi digital', x: 500, y: 2120, w: 260, h: 60, round: true },
  ];

  // Map to access node bounds easily
  const nodeMap = nodes.reduce((acc, node) => {
    acc[node.id] = {
      ...node,
      left: node.x - node.w / 2,
      right: node.x + node.w / 2,
      top: node.y - node.h / 2,
      bottom: node.y + node.h / 2,
    };
    return acc;
  }, {});

  const renderArrow = (path, x, y, angle) => (
    <g>
      <path d={path} fill="none" stroke="#000000" strokeWidth="3" />
      <polygon points="-6,-6 6,0 -6,6" fill="#000000" transform={`translate(${x},${y}) rotate(${angle})`} />
    </g>
  );

  const drawLine = (fromId, toId, type = 'straight') => {
    const f = nodeMap[fromId];
    const t = nodeMap[toId];
    if (!f || !t) return null;

    if (type === 'bottom-to-top') {
      const p = `M ${f.x} ${f.bottom} L ${t.x} ${t.top}`;
      return renderArrow(p, t.x, t.top, 90);
    }
    if (type === 'right-to-left') {
      const p = `M ${f.right} ${f.y} L ${t.left} ${t.y}`;
      return renderArrow(p, t.left, t.y, 0);
    }
    if (type === 'left-to-right') {
      const p = `M ${f.left} ${f.y} L ${t.right} ${t.y}`;
      return renderArrow(p, t.right, t.y, 180);
    }
    if (type === 'fork-right-up') {
      const midX = f.right + 30;
      const p = `M ${f.right} ${f.y} L ${midX} ${f.y} L ${midX} ${t.y} L ${t.left} ${t.y}`;
      return renderArrow(p, t.left, t.y, 0);
    }
    if (type === 'fork-right-down') {
      const midX = f.right + 30;
      const p = `M ${f.right} ${f.y} L ${midX} ${f.y} L ${midX} ${t.y} L ${t.left} ${t.y}`;
      return renderArrow(p, t.left, t.y, 0);
    }
    if (type === 'fork-left-up') {
      const midX = f.left - 30;
      const p = `M ${f.left} ${f.y} L ${midX} ${f.y} L ${midX} ${t.y} L ${t.right} ${t.y}`;
      return renderArrow(p, t.right, t.y, 180);
    }
    if (type === 'fork-left-down') {
      const midX = f.left - 30;
      const p = `M ${f.left} ${f.y} L ${midX} ${f.y} L ${midX} ${t.y} L ${t.right} ${t.y}`;
      return renderArrow(p, t.right, t.y, 180);
    }
    if (type === 'fork-down-center') {
      const midY = f.bottom + 20;
      const p = `M ${f.x} ${f.bottom} L ${f.x} ${midY} L ${t.x} ${midY} L ${t.x} ${t.top}`;
      return renderArrow(p, t.x, t.top, 90);
    }

    return null;
  };

  const drawCustomPaths = () => {
    const paths = [];
    let p = '';

    const lineY = 430;
    paths.push(<path key="c1" d={`M 900 ${nodeMap.dampak.bottom} L 900 ${lineY}`} fill="none" stroke="#000000" strokeWidth="3" />);
    paths.push(<path key="c2" d={`M 700 ${nodeMap.donatur_sulit.bottom} L 700 ${lineY}`} fill="none" stroke="#000000" strokeWidth="3" />);
    paths.push(<path key="c3" d={`M 500 ${nodeMap.pengelola_rawan.bottom} L 500 ${lineY}`} fill="none" stroke="#000000" strokeWidth="3" />);
    paths.push(<path key="c4" d={`M 260 ${nodeMap.institusi_bukti.bottom} L 260 ${lineY}`} fill="none" stroke="#000000" strokeWidth="3" />);
    
    // Main horizontal line
    paths.push(<path key="c5" d={`M 900 ${lineY} L 60 ${lineY}`} fill="none" stroke="#000000" strokeWidth="3" />);
    
    // Drops to row 3
    paths.push(renderArrow(`M 900 ${lineY} L 900 ${nodeMap.r_teknis.top}`, 900, nodeMap.r_teknis.top, 90));
    paths.push(renderArrow(`M 700 ${lineY} L 700 ${nodeMap.w_berulang.top}`, 700, nodeMap.w_berulang.top, 90));
    paths.push(renderArrow(`M 500 ${lineY} L 500 ${nodeMap.r_duplikasi.top}`, 500, nodeMap.r_duplikasi.top, 90));
    paths.push(renderArrow(`M 260 ${lineY} L 260 ${nodeMap.n_tak_urut.top}`, 260, nodeMap.n_tak_urut.top, 90));
    paths.push(renderArrow(`M 60 ${lineY} L 60 ${nodeMap.p_konflik.top}`, 60, nodeMap.p_konflik.top, 90));

    // Right Side: Transparansi to Akuntabel // trigger reload
    p = `M ${nodeMap.transparansi.right} 400 L 1960 400 L 1960 ${nodeMap.akuntabel.top}`;
    paths.push(renderArrow(p, 1960, nodeMap.akuntabel.top, 90));

    // Left Side: Sandbox Trunk
    const trunkY = 950;
    // Trunk line from Sandbox left to S3 (x=200)
    paths.push(<path key="c6" d={`M ${nodeMap.sandbox.left} ${trunkY} L 200 ${trunkY}`} fill="none" stroke="#000000" strokeWidth="3" />);
    // Arrows UP to S1, S2, S3
    paths.push(renderArrow(`M 680 ${trunkY} L 680 ${nodeMap.s1.bottom}`, 680, nodeMap.s1.bottom, -90));
    paths.push(renderArrow(`M 440 ${trunkY} L 440 ${nodeMap.s2.bottom}`, 440, nodeMap.s2.bottom, -90));
    paths.push(renderArrow(`M 200 ${trunkY} L 200 ${nodeMap.s3.bottom}`, 200, nodeMap.s3.bottom, -90));
    // Arrows DOWN to S6, S5, S4
    paths.push(renderArrow(`M 680 ${trunkY} L 680 ${nodeMap.s6.top}`, 680, nodeMap.s6.top, 90));
    paths.push(renderArrow(`M 440 ${trunkY} L 440 ${nodeMap.s5.top}`, 440, nodeMap.s5.top, 90));
    paths.push(renderArrow(`M 200 ${trunkY} L 200 ${nodeMap.s4.top}`, 200, nodeMap.s4.top, 90));

    // Left Side: DATALOG Trunk
    const trunkY2 = 1300;
    paths.push(<path key="c7" d={`M ${nodeMap.datalog.left} ${trunkY2} L 160 ${trunkY2}`} fill="none" stroke="#000000" strokeWidth="3" />);
    // Arrows UP
    paths.push(renderArrow(`M 680 ${trunkY2} L 680 ${nodeMap.webhook_event.bottom}`, 680, nodeMap.webhook_event.bottom, -90));
    paths.push(renderArrow(`M 440 ${trunkY2} L 440 ${nodeMap.pay_trans.bottom}`, 440, nodeMap.pay_trans.bottom, -90));
    paths.push(renderArrow(`M 160 ${trunkY2} L 160 ${nodeMap.pay_trans_ev.bottom}`, 160, nodeMap.pay_trans_ev.bottom, -90));
    // Arrows DOWN
    paths.push(renderArrow(`M 680 ${trunkY2} L 680 ${nodeMap.don_ledg.top}`, 680, nodeMap.don_ledg.top, 90));
    paths.push(renderArrow(`M 440 ${trunkY2} L 440 ${nodeMap.recon_res.top}`, 440, nodeMap.recon_res.top, 90));
    paths.push(renderArrow(`M 160 ${trunkY2} L 160 ${nodeMap.sse_fresh.top}`, 160, nodeMap.sse_fresh.top, 90));

    return paths;
  };

  return (
    <div className="w-full flex-grow min-h-[70vh] flex flex-col pt-4 pb-4 px-4 relative">
      {isSimpleMode ? (
        <div className="flex-grow w-full bg-white/70 backdrop-blur-md rounded-3xl p-5 overflow-y-auto border border-blue-100 shadow-sm mt-8 flex flex-col items-center justify-center">
          <div className="max-w-[85rem] mx-auto w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 relative">
              {simpleSteps.map((step, idx) => (
                <div key={idx} className="bg-white p-5 md:p-6 rounded-3xl shadow-md border-l-4 border-l-blue-500 border-y border-r border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group flex flex-col md:flex-row gap-4 items-start md:items-center">
                  
                  <div className="flex flex-col flex-grow relative z-10 pr-16">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-1 leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                  
                  {/* Decorative number background */}
                  <div className="absolute right-8 text-[6rem] leading-none font-black text-blue-100 opacity-60 pointer-events-none transition-colors z-0">
                    {idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div 
            ref={containerRef}
            className="w-full h-[580px] min-h-[500px] relative overflow-hidden bg-white/50 backdrop-blur-sm border-2 border-dashed border-blue-200 rounded-3xl cursor-grab active:cursor-grabbing mt-4"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
        <div 
          className="absolute inset-0 origin-center transition-transform duration-75 ease-out"
          style={{ transform: `translate(${position.x}px, ${position.y}px) scale(${scale})` }}
        >
          <div className="relative w-[2400px] h-[2600px] left-1/2 top-1/2 -translate-x-[1200px] -translate-y-[1300px]">
            
            {/* SVG Edges Layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              {/* Spine */}
              {drawLine('mulai', 'id_masalah', 'bottom-to-top')}
              {drawLine('id_masalah', 'penentuan', 'bottom-to-top')}
              {drawLine('penentuan', 'perancangan', 'bottom-to-top')}
              {drawLine('perancangan', 'demonstrasi', 'bottom-to-top')}
              {drawLine('demonstrasi', 'evaluasi', 'bottom-to-top')}
              {drawLine('evaluasi', 'komunikasi', 'bottom-to-top')}
              {drawLine('komunikasi', 'selesai', 'bottom-to-top')}

              {/* Id Masalah Left */}
              {drawLine('id_masalah', 'donasi', 'right-to-left')}
              {drawLine('donasi', 'transfer', 'right-to-left')}
              {drawLine('transfer', 'catat_manual', 'right-to-left')}
              {drawLine('catat_manual', 'belum_jejak', 'right-to-left')}

              {drawLine('donasi', 'dampak', 'bottom-to-top')}
              {drawLine('transfer', 'donatur_sulit', 'bottom-to-top')}
              {drawLine('catat_manual', 'pengelola_rawan', 'bottom-to-top')}
              {drawLine('belum_jejak', 'institusi_bukti', 'bottom-to-top')}

              {/* Custom paths for the complex row 2->row 3 horizontal merging */}
              {drawCustomPaths()}

              {/* Penentuan Right */}
              {drawLine('penentuan', 'transparansi', 'left-to-right')}
              {drawLine('transparansi', 'd_telusuri', 'fork-right-up')}
              {drawLine('transparansi', 'konsisten', 'fork-right-down')}
              {drawLine('d_telusuri', 'terverifikasi', 'left-to-right')}
              {drawLine('konsisten', 'tepat_waktu', 'left-to-right')}

              {/* Perancangan Right */}
              {drawLine('perancangan', 'testbed', 'left-to-right')}
              {drawLine('testbed', 'audit_idem', 'fork-down-center')}
              {drawLine('testbed', 'unified_ledger', 'fork-down-center')}
              {drawLine('testbed', 'sse', 'fork-down-center')}

              {/* Demonstrasi Left */}
              {drawLine('demonstrasi', 'sandbox', 'right-to-left')}
              {drawLine('sandbox', 'datalog', 'bottom-to-top')}
              {drawLine('recon_res', 'don_time', 'bottom-to-top')}

              {/* Evaluasi Right */}
              {drawLine('evaluasi', 'ev_log', 'left-to-right')}
              {drawLine('ev_log', 'k1', 'fork-right-up')}
              {drawLine('ev_log', 'k3', 'fork-right-down')}
              {drawLine('ev_log', 'k5', 'fork-right-down')}
              {drawLine('k1', 'k2', 'left-to-right')}
              {drawLine('k3', 'k4', 'left-to-right')}

              {/* Komunikasi Left */}
              {drawLine('komunikasi', 'hasil_k', 'right-to-left')}
              {drawLine('hasil_k', 'k_teo', 'fork-left-up')}
              {drawLine('hasil_k', 'k_imp', 'right-to-left')}
              {drawLine('hasil_k', 'k_pra', 'fork-left-down')}
            </svg>

            {/* HTML Nodes Layer */}
            {nodes.map(node => (
              <div
                key={node.id}
                className={`absolute bg-white border-[3px] border-black flex items-center justify-center text-center shadow-sm z-10 p-2 hover:shadow-md transition-all ${node.round ? 'rounded-[1.25rem]' : 'rounded-md'}`}
                style={{
                  left: node.x,
                  top: node.y,
                  width: node.w,
                  height: node.h,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <span className="text-[12px] font-black text-black leading-snug whitespace-pre-wrap">
                  {node.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Zoom Controls Overlay */}
        <div className="absolute bottom-6 right-6 z-50 flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-blue-200 shadow-lg">
          <button onClick={() => setScale(s => Math.max(s - 0.1, 0.2))} className="p-2 hover:bg-blue-50 text-gray-700 rounded-full transition-colors" title="Zoom Out">
            <Minimize2 className="w-5 h-5" />
          </button>
          <input 
            type="range" 
            min="0.2" 
            max="2" 
            step="0.05" 
            value={scale} 
            onChange={(e) => setScale(parseFloat(e.target.value))}
            className="w-24 accent-blue-600 cursor-pointer"
            title="Atur Zoom"
          />
          <button onClick={() => setScale(s => Math.min(s + 0.1, 2))} className="p-2 hover:bg-blue-50 text-gray-700 rounded-full transition-colors" title="Zoom In">
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
