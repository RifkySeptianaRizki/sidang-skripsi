# BRIEF AI AGENT — Revisi Final Website Presentasi Sidang Skripsi LuminaFund

## 1. Peran dan Tujuan

Anda bertindak sebagai AI agent revisi final website presentasi sidang skripsi.

Tujuan Anda adalah memperbarui **isi teks, konsistensi visual, ikon, spacing ringan, urutan teks di dalam card, dan animasi ringan** agar website presentasi selaras dengan naskah skripsi final. Anda harus mempertahankan arsitektur frontend, struktur fungsi, routing, layout utama, accordion/card utama, serta logika interaksi yang sudah ada.

Peneliti: **Rifky Septiana Rizki**  
NIM: **220660121019**

Judul penelitian:

> EVALUASI EMPIRIS ARSITEKTUR *ENGINEERED TRANSPARENCY* DALAM MENDUKUNG TRANSPARANSI DAN AKUNTABILITAS TRANSAKSI DONASI PADA PLATFORM FILANTROPI LUMINAFUND

## 2. Sumber Acuan Wajib

Gunakan sumber berikut secara read-only:

1. `FINAL FIKS-EVALUASI EMPIRIS ARSITEKTUR ENGINEERED TRANSPARENCY DALAM MENDUKUNG TRANSPARANSI DAN AKUNTABILITAS TRANSAKSI DONASI PADA PLATFORM FILANTROPI LUMINAFUND.docx`
2. `FINAL FIKS-EVALUASI EMPIRIS ARSITEKTUR ENGINEERED TRANSPARENCY DALAM MENDUKUNG TRANSPARANSI DAN AKUNTABILITAS TRANSAKSI DONASI PADA PLATFORM FILANTROPI LUMINAFUND.pdf`
3. Artefak evaluasi di folder, terutama `csv-metrics.json`, `quality-gate-summary.json`, `run-metadata.json`, `latest-run-manifest.json`, dan keluaran S1–S6.

Jika ada konflik, gunakan urutan prioritas: **naskah final → artefak evaluasi → brief ini → slide lama**.

## 3. Batas Perubahan

### Jangan mengubah

- struktur fungsi website;
- desain utama;
- layout utama accordion/card;
- jumlah atau pola route;
- state management dan logic interaksi;
- navigasi keyboard/tombol yang sudah ada;
- data skripsi dan artefak evaluasi;
- klaim metodologis;
- file DOCX, PDF, CSV, dan JSON sumber;
- dependency atau library baru jika kebutuhan dapat dipenuhi oleh dependency yang sudah terpasang.

### Boleh mengubah

- visible copy atau teks slide;
- label, heading, caption, badge, dan catatan;
- warna agar seragam;
- ikon dari pustaka yang sudah digunakan proyek;
- spacing ringan dan urutan teks di dalam container yang sudah ada;
- animasi ringan per slide/card tanpa mengubah logic;
- CSS token atau class presentasional yang tidak mengubah struktur.

### Aturan untuk narasi presenter

Narasi presenter dalam brief ini adalah materi penyampaian. Jika website sudah memiliki slot speaker notes, isi slot tersebut. Jika tidak ada, **jangan menambah fitur atau komponen speaker notes baru**; cukup gunakan narasi untuk memvalidasi kepadatan dan urutan materi.

## 4. Pemetaan 18 Materi Tanpa Menambah Route

Angka 1–18 adalah urutan materi presentasi. Jangan mengubah website menjadi 18 route baru.

| Materi | Implementasi pada struktur lama |
|---|---|
| 1 | Cover/Pendahuluan |
| 2 | Latar Belakang |
| 3–5 | Tampilan “Rumusan, Tujuan & Manfaat”; ubah hanya panel accordion aktif |
| 6–9 | Tampilan “Tinjauan Pustaka”; ubah hanya panel accordion aktif |
| 10–12 | Tampilan “Metodologi Penelitian”; ubah hanya panel accordion aktif |
| 13 | Hasil Penelitian |
| 14 | Pembahasan |
| 15 | Keterbatasan Penelitian |
| 16–17 | Tampilan “Kesimpulan & Saran”; ubah hanya tab/panel aktif |
| 18 | Penutup |

Jika implementasi saat ini menghitung halaman utama sebagai 10 tampilan, pertahankan hitungan dan perilaku tersebut. Delapan belas materi di atas direpresentasikan oleh tampilan utama dan state accordion/tab yang sudah ada.

## 5. Prinsip Akademik yang Tidak Boleh Dilanggar

1. Jangan gunakan istilah “unified ledger” pada teks yang tampil kepada audiens.
2. Jangan menyebut `DonationLedger` sebagai *double-entry accounting* formal.
3. Gunakan istilah “ledger operasional transaksi donasi”.
4. K2 hanya mengukur provider–internal pada `ReconciliationResult`.
5. `DonationLedger` bukan sumber langsung atau denominator K2.
6. K4 memakai seluruh **7.999** `SseFreshnessLog`.
7. Hanya **7.000** rekaman K4 yang berlabel simulated telemetry dari test client.
8. Sebanyak **999** rekaman K4 tidak memiliki label provenance yang sama.
9. Jangan menggeneralisasi seluruh K4 sebagai data test client.
10. K5 hanya mencakup `hasWebhook`, `statusConsistent`, `ledgerBalanced`, dan `hasTimelinePublication`.
11. `ReconciliationResult` dan `SseFreshnessLog` tidak menjadi komponen K5.
12. K1 hanya mengamati `WebhookEvent` yang berhasil dipersistensikan; raw HTTP attempts yang tidak tersimpan tidak tercakup.
13. Threshold K1–K5 adalah kriteria penerimaan artefak yang ditetapkan peneliti, bukan standar universal.
14. Jangan mengklaim peningkatan trust donatur, kesiapan produksi, audit keuangan formal, seluruh audit chain lengkap, exactly-once delivery, atau generalisasi universal.
15. Hindari kata “menjamin”, “tidak mungkin terjadi”, “membuktikan”, dan “terbukti” untuk kesimpulan empiris.
16. Gunakan frasa aman berikut pada kesimpulan:

> Hasil menunjukkan bahwa pada snapshot dan skenario yang diuji, arsitektur memenuhi definisi operasional dan kriteria penerimaan yang ditetapkan.

## 6. Angka dan Fakta yang Harus Persis

| Elemen | Nilai |
|---|---:|
| Run ID | `BLKBOX-20260604-164751` |
| Scope | all-time |
| Dataset | 7 CSV; 11.027 rekaman terakumulasi lintas run |
| K1 | 573 `WebhookEvent`; 174 replay; 0 bad duplicate; 100% |
| K2 final | 129/130 provider-valid observation; 99,2308% |
| K2 diagnostik | 129/153; 84,3137%; 23 `providerNotFound` |
| K3 | 356/356; 100%; median 168,5 ms; p95 512,5 ms; p99 1.223,35 ms diagnostik |
| K4 seluruh CSV | 7.999; median 31 ms; p95 48 ms; p99 49 ms |
| K4 subset berlabel | 7.000; simulated telemetry dari test client; median 33 ms |
| K4 tanpa label sama | 999 |
| K5 coverageAll | 459/459; 100% |
| K5 coverageSuccess | 356/356; 100% |
| Anomali K5 | empat label anomali implementasi masing-masing = 0 |
| Quality gate | G1–G8 PASS |
| Join failure | 31; tetap dilaporkan sebagai non-blocking |
| Reproducibility | commit SHA belum tersedia; metadata lengkap belum terpenuhi |

## 7. Sistem Visual Wajib

### Warna

- Signal Blue: `#0057FF`
- Porcelain: `#F8F7F4`

Gunakan Signal Blue untuk aksen utama, heading, ikon aktif, badge aktif, nomor metrik, dan garis penekanan. Gunakan Porcelain untuk background utama atau card lembut. Putih dan warna teks netral yang sudah ada boleh dipertahankan untuk kontras. Jika butuh tint, gunakan opacity dari Signal Blue, misalnya `rgba(0, 87, 255, 0.06–0.12)`; jangan membuat palet aksen baru yang ramai.

### Tata letak

- Pertahankan header, logo, container, card, accordion, grid, dan tab yang sudah ada.
- Pertahankan grid tiga card pada komponen arsitektur. Informasi rekonsiliasi diletakkan pada slot teks/caption yang sudah tersedia, bukan dengan menambah layout interaktif baru.
- Gunakan padding 20–24 px dan jarak konsisten 8/16/24 px jika sesuai dengan skala yang sudah ada.
- Jangan mengecilkan font hingga sulit dibaca. Padatkan kalimat jika terjadi overflow.
- Pastikan tidak ada clipping, overlap, scroll horizontal, atau scroll internal card pada viewport presentasi.

### Ikon

Gunakan pustaka ikon yang sudah terpasang. Jangan menambah dependency. Gunakan ikon dengan makna konsisten: pertanyaan, target, buku, workflow, webhook, rekonsiliasi, radio/SSE, database, alert, check, dan saran.

### Animasi

- Fade-up card/slide: 0,3–0,5 detik.
- Accordion: transisi tinggi/opacity halus sekitar 0,3 detik.
- Badge K1–K5: stagger 60–90 ms.
- Tidak ada animasi loop, bounce, rotasi dekoratif, atau count-up yang menghambat pembacaan.
- Hormati `prefers-reduced-motion`.

## 8. Materi Final yang Harus Diimplementasikan

### Slide 1 — Cover / Pendahuluan

**Visible copy**

> EVALUASI EMPIRIS ARSITEKTUR *ENGINEERED TRANSPARENCY*  
> DALAM MENDUKUNG TRANSPARANSI DAN AKUNTABILITAS  
> TRANSAKSI DONASI PADA PLATFORM FILANTROPI LUMINAFUND

- Peneliti: Rifky Septiana Rizki
- NIM: 220660121019
- Pembimbing I: Fathoni Mahardika, S.Kom., M.T.
- Pembimbing II: H. Dani Indra Junaedi, S.E., M.M.

**Narasi presenter**

“Penelitian ini mengevaluasi arsitektur *engineered transparency* pada LuminaFund, yaitu testbed donasi digital yang dirancang untuk menghasilkan bukti transaksi yang dapat ditelusuri, direkonsiliasi secara teknis, dan dihitung ulang. Fokus penelitian berada pada transparansi dan akuntabilitas teknis, bukan pada persepsi pengguna ataupun audit keuangan formal.”

**Arahan visual**

- Pertahankan diagram arsitektur.
- “Single Source of Truth” → “Ledger Operasional”.
- “Audit Chain” → “Empat Pemeriksaan K5”.
- Judul fade-in; diagram muncul bertahap dari kiri ke kanan.

---

### Slide 2 — Latar Belakang

**Visible copy**

**Konteks makro:** Pendidikan tinggi mendukung mobilitas sosial, tetapi akses masih dipengaruhi kondisi ekonomi. Di Sumedang, penduduk miskin pada 2025 mencapai **105,82 ribu orang atau 8,81%**.

**Konteks mikro:** Penggalangan dana pendidikan kampus dapat berlangsung informal melalui rekening pribadi, spreadsheet, atau pencatatan manual.

**Empat persoalan:**

1. Donatur sulit menelusuri status dan aliran transaksi.
2. Pencatatan rentan salah atau duplikat.
3. Institusi tidak memiliki bukti teknis yang memadai untuk verifikasi.
4. Data transaksi sulit dihitung ulang secara independen.

**Risiko digitalisasi:** Integrasi payment gateway rentan terhadap duplicate webhook, race condition, ketidaksesuaian status, keterlambatan publikasi, dan jejak transaksi yang tidak lengkap.

**Urgensi:** Transparansi tidak cukup ditampilkan melalui dashboard, tetapi perlu dibangun sebagai properti teknis sistem yang dapat diukur, ditelusuri, dan diverifikasi melalui data.

**Narasi presenter**

“Masalah penelitian ini berangkat dari dua sisi. Secara sosial, bantuan pendidikan membutuhkan pengelolaan yang lebih terstruktur. Secara teknis, digitalisasi donasi membawa risiko baru ketika sistem terhubung dengan payment gateway. Karena itu, penelitian ini tidak berhenti pada tampilan donasi, tetapi mengevaluasi apakah sistem menghasilkan bukti teknis yang dapat ditelusuri dan dihitung ulang.”

**Arahan visual:** pertahankan timeline vertikal; gunakan ikon alert kecil; kotak urgensi berbackground Porcelain dengan border Signal Blue.

---

### Slide 3 — Rumusan Masalah

**Panel aktif:** Rumusan Masalah.

**Visible copy**

1. Bagaimana arsitektur *engineered transparency* pada testbed LuminaFund mengintegrasikan penanganan webhook idempoten, pencatatan status dan mutasi transaksi, rekonsiliasi teknis provider–internal, `DonationTimelineEvent`, dan Server-Sent Events untuk membentuk bukti transaksi donasi yang dapat ditelusuri?
2. Bagaimana arsitektur tersebut menghasilkan artefak observabel berupa log, CSV, dan JSON yang dapat dihitung ulang untuk mengevaluasi transaksi dalam scope testbed?
3. Bagaimana hasil evaluasi risiko duplicate effect, ketidaksesuaian provider–internal, keterlambatan publikasi status, kesegaran telemetri SSE, dan ketidaklengkapan jejak transaksi menurut definisi operasional K1–K5 pada dataset yang diuji?

**Narasi presenter**

“Rumusan masalah disusun dari desain menuju evaluasi: bagaimana arsitektur dibangun, bagaimana bukti teknis dihasilkan, dan bagaimana risikonya dievaluasi melalui K1 sampai K5.”

**Arahan visual:** gunakan ikon pertanyaan; pertahankan nomor 1–3 dan panel lain dalam keadaan tertutup.

---

### Slide 4 — Tujuan Penelitian

**Panel aktif:** Tujuan Penelitian.

**Visible copy**

1. Merancang dan mengimplementasikan arsitektur *engineered transparency* pada testbed LuminaFund yang mengintegrasikan penanganan webhook idempoten, pencatatan status dan mutasi transaksi, rekonsiliasi teknis provider–internal, `DonationTimelineEvent`, dan Server-Sent Events.
2. Memverifikasi secara teknis kemampuan testbed menghasilkan artefak observabel berupa log, CSV, dan JSON yang dapat ditelusuri serta dihitung ulang.
3. Mengevaluasi hasil mitigasi risiko duplicate effect, ketidaksesuaian provider–internal, keterlambatan publikasi status, kesegaran telemetri SSE, dan ketidaklengkapan jejak transaksi menurut definisi operasional K1–K5 pada dataset yang diuji.

**Narasi presenter**

“Tujuan penelitian mengikuti rumusan masalah. Fokusnya adalah merancang artefak, memverifikasi bukti observabel, dan mengevaluasi hasil melalui K1 sampai K5, bukan mengukur persepsi pengguna.”

**Arahan visual:** gunakan ikon target; jangan gunakan kata “membuktikan”.

---

### Slide 5 — Manfaat dan Kontribusi Penelitian

**Panel aktif:** Manfaat Penelitian.

**Visible copy**

- **Artefak:** testbed LuminaFund sebagai contoh arsitektur donasi digital berbasis *engineered transparency*.
- **Metodologis:** prosedur evaluasi skenario black-box dan bukti grey-box berbasis log, CSV, JSON, offline verifier, dan quality gate.
- **Empiris:** pengukuran K1–K5 pada snapshot all-time sebanyak 11.027 rekaman.
- **Praktis:** contoh awal instrumentasi dan pelaporan transaksi donasi digital yang mendukung auditability teknis.
- **Konseptual:** pemetaan risiko teknis ke mekanisme arsitektur dan artefak bukti observabel.

**Narasi presenter**

“Penelitian tidak hanya menghasilkan aplikasi, tetapi juga prosedur evaluasi, bukti empiris, contoh instrumentasi, dan pemetaan konseptual. Seluruh kontribusi tetap dibatasi pada konteks testbed.”

**Arahan visual:** gunakan lima item ringkas; grid dua kolom hanya jika container yang sama sudah mendukungnya.

---

### Slide 6 — Tinjauan Pustaka: Konsep Utama

**Panel aktif:** Konsep Utama.

**Visible copy**

**Filantropi Digital:** Donasi digital mempercepat penghimpunan dan penyaluran informasi transaksi, tetapi membutuhkan pencatatan yang konsisten, dapat diverifikasi, dan dapat ditelusuri.

**Engineered Transparency:** Transparansi tidak hanya ditampilkan melalui dashboard, tetapi dirancang sejak awal ke dalam arsitektur sistem melalui mekanisme dan bukti teknis yang observabel.

**Referensi:** Penabulu Foundation Research Institute (2024); Putera & Suzianti (2023); Zieni & Heckel (2021); Dethier et al. (2024).

**Narasi presenter**

“Dalam penelitian ini, transparansi dipahami bukan hanya sebagai informasi yang terlihat, tetapi sebagai properti teknis yang dibentuk melalui mekanisme sistem dan bukti yang dapat diperiksa.”

**Arahan visual:** pertahankan dua card; gunakan ikon buku dan shield/check; letakkan referensi sebagai teks kecil.

---

### Slide 7 — Tinjauan Pustaka: Teori Utama

**Panel aktif:** Teori Utama.

**Visible copy**

**Design Science Research (DSR):** DSR digunakan karena penelitian ini merancang, membangun, dan mengevaluasi artefak sistem. Evaluasi dilakukan secara empiris melalui skenario black-box dan analisis bukti grey-box.

**Alur:** Problem → Design → Build → Evaluate → Communicate

**Referensi:** Hevner et al. (2004); Peffers et al. (2007); Hevner & vom Brocke (2023).

**Narasi presenter**

“Design Science Research dipilih karena penelitian menghasilkan artefak perangkat lunak sekaligus mengevaluasinya melalui bukti teknis.”

**Arahan visual:** pertahankan satu card besar; tampilkan alur sebagai label kecil di dalam card, bukan sebagai section baru.

---

### Slide 8 — Tinjauan Pustaka: Komponen Arsitektur

**Panel aktif:** Komponen Arsitektur.

**Visible copy**

**Rekonsiliasi Provider–Internal:** `ReconciliationResult` membandingkan status dan nominal provider Midtrans sandbox dengan catatan internal. Pemeriksaan ini menjadi dasar K2.

**Audit Trail Idempoten:** `WebhookEvent` mencatat notifikasi dan mendukung deduplikasi agar webhook berulang atau replay tidak menghasilkan duplicate effect pada persisted event.

**Ledger Operasional Transaksi Donasi:** `DonationLedger` mencatat mutasi transaksi donasi melalui klasifikasi debit dan kredit. Komponen ini bukan *double-entry accounting* formal.

**Timeline & SSE:** `DonationTimelineEvent` mencatat publikasi status, sedangkan `SseFreshnessLog` mengukur kesegaran SSE.

**Narasi presenter**

“Setiap komponen menghasilkan bukti yang berbeda. DonationLedger adalah ledger operasional, bukan sistem akuntansi formal, dan tidak digunakan sebagai denominator K2.”

**Arahan visual:** pertahankan tiga card lama. Letakkan rekonsiliasi pada intro/caption yang sudah ada atau badge statis; jangan menambah grid/card interaktif baru. Hapus “Unified Ledger Debit–Kredit” dan “Single Source of Truth”.

---

### Slide 9 — Studi Terdahulu dan Research Gap

**Panel aktif:** Studi Terdahulu.

**Visible copy**

**Penelitian sebelumnya umumnya membahas:** transparansi dan trust berbasis survei; keterbukaan informasi pada situs; blockchain untuk filantropi; atau audit logging dan observability secara umum.

**Research gap:** Dalam korpus yang ditelaah, belum terlihat evaluasi empiris yang secara terpadu menghubungkan webhook idempoten, pencatatan status dan mutasi melalui ledger operasional transaksi donasi, rekonsiliasi provider–internal, publikasi status, kesegaran SSE, dan metrik K1–K5 berbasis log/CSV/JSON dalam satu testbed donasi digital.

**Posisi penelitian:** LuminaFund mengisi gap tersebut melalui perancangan arsitektur dan evaluasi teknis K1–K5 pada snapshot testbed yang diuji.

**Narasi presenter**

“Penelitian terdahulu memberi dasar penting, tetapi fokusnya masih tersebar. Dalam batas korpus yang ditelaah, belum terlihat evaluasi terpadu yang menghubungkan risiko transaksi, mekanisme arsitektur, dan bukti teknis dalam satu testbed donasi digital.”

**Arahan visual:** pertahankan quote box; gunakan border Signal Blue; jangan gunakan “provider–internal–ledger”.

---

### Slide 10 — Metodologi: Desain Penelitian

**Panel aktif:** Desain Penelitian.

**Visible copy**

Penelitian ini menggunakan pendekatan **evaluatif kuantitatif dalam kerangka Design Science Research**. LuminaFund dikembangkan sebagai testbed greenfield/proof-of-concept untuk merancang, mendemonstrasikan, dan mengevaluasi arsitektur *engineered transparency* pada lingkungan sandbox.

**Badge:** DSR | Black-box Scenario | Grey-box Evidence | Sandbox Testbed

**Narasi presenter**

“Penelitian ini tidak hanya membangun sistem, tetapi mengevaluasi artefak melalui data kuantitatif yang dihasilkan pada lingkungan sandbox.”

**Arahan visual:** hapus “kuantitatif eksperimental”; pertahankan card dan tambahkan badge pada slot yang tersedia.

---

### Slide 11 — Metodologi: Teknik Evaluasi

**Panel aktif:** Teknik Evaluasi.

**Visible copy**

Pengujian dilakukan melalui enam skenario black-box dan dianalisis menggunakan bukti grey-box berupa log, CSV, JSON, struktur entitas, offline verifier, dan quality gate.

1. **S1 — Webhook Duplicate/Replay:** menguji webhook berulang agar tidak menghasilkan duplicate effect.
2. **S2 — Webhook Parallel/Race:** menguji webhook identik yang masuk bersamaan agar tidak menyebabkan efek bisnis ganda.
3. **S3 — Out-of-Order Event:** menguji event status tidak berurutan agar tidak merusak konsistensi status akhir.
4. **S4 — Provider Reconciliation:** menguji rekonsiliasi provider Midtrans sandbox dan catatan internal pada `ReconciliationResult`.
5. **S5 — Timeline & SSE Freshness:** menguji publikasi `DonationTimelineEvent` dan mengukur kesegaran SSE.
6. **S6 — End-to-End Audit Coverage:** menguji `PaymentTransaction` menurut `hasWebhook`, `statusConsistent`, `ledgerBalanced`, dan `hasTimelinePublication`.

**Narasi presenter**

“Skenario dieksekusi dari luar sebagai black-box, lalu hasilnya dianalisis melalui bukti internal atau grey-box. Setiap skenario diarahkan pada risiko dan metrik yang berbeda.”

**Arahan visual:** pertahankan enam mini card; ganti “memastikan” menjadi “menguji”; S6 tidak boleh menyebut rantai audit lengkap.

---

### Slide 12 — Metodologi: Populasi dan Sampel Data

**Panel aktif:** Populasi dan Sampel Data.

**Visible copy**

Populasi penelitian adalah seluruh transaksi dan log sistem dalam scope evaluasi all-time. Snapshot terdiri atas tujuh dataset CSV dengan total **11.027 rekaman terakumulasi lintas run**.

| Metrik | Unit analisis/sampel | Formula utama |
|---|---|---|
| K1 | Persisted `WebhookEvent` | `K1 = (1 − N_bad / N_total) × 100%` |
| K2 | Provider-valid `ReconciliationResult` | `K2 final = N_match / N_sample × 100%` |
| K3 | Transaksi success-like dan `DonationTimelineEvent` | `convTimeline = N_timeline / N_succ × 100%`; median/p95/p99 `ΔT` |
| K4 | Seluruh `SseFreshnessLog` | median/p95/p99 `δt_SSE`; `n_K4 = count(δt_SSE)` |
| K5 | `PaymentTransaction` dan empat pemeriksaan | `coverageAll = N_completeAll / N_tx × 100%`; `coverageSuccess = N_completeSuccess / N_success × 100%` |

**Catatan:**

- Run `BLKBOX-20260604-164751` mengeksekusi S1–S6.
- Sebanyak 11.027 rekaman adalah snapshot all-time terakumulasi, bukan seluruhnya dibuat selama satu run.
- Perhitungan ulang numerik dapat dilakukan pada snapshot yang sama, tetapi reproduksi run identik belum penuh karena commit SHA, checksum dataset, versi skema, dan environment fingerprint belum lengkap.

**Narasi presenter**

“Unit analisis setiap metrik berbeda. K2 menggunakan ReconciliationResult, bukan DonationLedger. Jumlah 11.027 record merupakan snapshot all-time yang terakumulasi lintas run.”

**Arahan visual:** pertahankan tabel; gunakan `N_sample`, bukan `N_provider_valid`; pastikan catatan tetap terbaca.

---

### Slide 13 — Hasil Penelitian

**Visible copy — metadata**

- Run: `BLKBOX-20260604-164751`
- Metode: skenario black-box + analisis bukti grey-box
- Dataset: 7 CSV; 11.027 rekaman all-time
- Skenario: S1–S6 passed
- Quality gate: G1–G8 PASS
- Bab IV readiness: ready

**Visible copy — hasil**

| Metrik | Sampel dan hasil utama | Interpretasi terbatas |
|---|---|---|
| **K1** | 573 `WebhookEvent`; 174 replay; 0 bad duplicate; **100%** | Tidak ditemukan duplicate effect pada persisted event dalam snapshot yang diuji. |
| **K2** | Final **129/130 = 99,2308%**; diagnostik **129/153 = 84,3137%**; 23 `providerNotFound` | Provider–internal pada `ReconciliationResult`; ledger bukan denominator. |
| **K3** | **356/356 = 100%**; median 168,5 ms; p95 512,5 ms; p99 1.223,35 ms diagnostik | Seluruh transaksi success-like pada snapshot memiliki publikasi timeline. |
| **K4** | **7.999** log; median 31 ms; p95 48 ms; p99 49 ms | 7.000 berlabel simulated telemetry; 999 tidak memiliki label provenance yang sama. Bukan UX/jaringan produksi. |
| **K5** | `coverageAll` **459/459 = 100%**; `coverageSuccess` **356/356 = 100%**; empat label anomali masing-masing = 0 | Hanya empat pemeriksaan K5; bukan bukti kelengkapan seluruh bentuk audit atau audit keuangan formal. |

**Catatan wajib:**

> G1–G8 berstatus PASS, tetapi **31 join failure** tetap dilaporkan sebagai anomali non-blocking. PASS tidak berarti dataset sempurna atau kesimpulan bebas bias.

**Narasi presenter**

“Semua metrik memenuhi threshold yang ditetapkan peneliti, tetapi hasil harus dibaca bersama batas metodologis. K2 memiliki nilai final dan diagnostik, K4 memiliki provenance campuran, dan 31 join failure tetap dilaporkan meskipun quality gate PASS.”

**Arahan visual:** pertahankan metadata card dan tabel; badge PASS berwarna Signal Blue; catatan join failure harus terlihat tanpa tooltip.

---

### Slide 14 — Pembahasan

**Visible copy**

**K1 — Idempotensi:** K1 100% menunjukkan bahwa pada persisted `WebhookEvent` dalam snapshot yang diuji tidak ditemukan bad duplicate. Hasil mendukung exactly-once effect menurut indikator implementasi, bukan exactly-once delivery.

**K2 — Rekonsiliasi:** K2 final 99,2308% menunjukkan konsistensi tinggi antara provider Midtrans sandbox dan catatan internal pada `ReconciliationResult`. Terdapat satu mismatch status; `DonationLedger` bukan denominator K2.

**K3 & K4 — Publikasi Timeline dan Kesegaran SSE:** K3 menunjukkan 356/356 transaksi success-like memiliki timeline. K4 menunjukkan distribusi selisih timestamp pada lingkungan testbed dan tidak mewakili UX, browser, atau jaringan produksi.

**K5 — Auditability Teknis:** K5 100% menunjukkan seluruh `PaymentTransaction` memenuhi empat pemeriksaan operasional implementasi. Hasil bukan bukti seluruh audit chain dan bukan audit keuangan formal.

**Implikasi:** Penelitian menunjukkan bahwa *technical transparency* dan *technical accountability* dapat dievaluasi melalui bukti teknis yang dihitung ulang pada snapshot testbed, bukan hanya melalui persepsi atau tampilan dashboard.

**Narasi presenter**

“Setiap metrik mengukur bagian berbeda. K2 tidak memasukkan ledger, K3 berbeda dari K4, dan K5 hanya mencakup empat pemeriksaan. Karena itu, hasil tidak digunakan untuk menyimpulkan trust donatur, audit keuangan, atau kesiapan produksi.”

**Arahan visual:** pertahankan empat card; heading K3/K4 menjadi “Publikasi Timeline & Kesegaran SSE pada Testbed”; gunakan kata “menunjukkan”.

---

### Slide 15 — Keterbatasan Penelitian

**Visible copy**

1. LuminaFund masih berupa testbed greenfield/proof-of-concept.
2. Payment gateway menggunakan Midtrans sandbox dan tidak melibatkan uang riil.
3. Penelitian hanya mengevaluasi *technical transparency* dan *technical accountability*.
4. Persepsi kepercayaan, kepuasan, usability, dan pengalaman pengguna tidak diukur.
5. Rekonsiliasi merupakan rekonsiliasi teknis provider–internal, bukan audit keuangan formal.
6. K4 memakai seluruh 7.999 `SseFreshnessLog`; hanya 7.000 berlabel simulated telemetry dari test client, sedangkan 999 tidak memiliki label provenance yang sama.
7. SSE belum mendukung pemulihan event gap secara penuh melalui Last-Event-ID.
8. Belum mencakup disbursement otomatis, penetration testing, kepatuhan regulasi, dan trafik produksi berskala besar.

**Narasi presenter**

“Keterbatasan menjaga klaim tetap proporsional. Evaluasi dilakukan pada testbed dan sandbox, pengguna tidak menjadi objek pengukuran, dan hasil K4 tidak boleh digeneralisasi sebagai pengalaman pengguna atau performa jaringan produksi.”

**Arahan visual:** pertahankan delapan card; card keenam wajib memuat 7.999, 7.000, dan 999 secara bersamaan.

---

### Slide 16 — Kesimpulan

**Panel aktif:** Kesimpulan.

**Visible copy**

1. Arsitektur *engineered transparency* berhasil dirancang, diimplementasikan, dan dievaluasi pada testbed LuminaFund.
2. Arsitektur menghasilkan bukti observabel berupa log, tujuh CSV, JSON, offline verifier, quality gate, dan artefak evaluasi.
3. Hasil K1–K5 memenuhi definisi operasional dan threshold konfigurasi penelitian pada snapshot yang diuji.
4. Sistem menunjukkan mitigasi terhadap duplicate effect, ketidaksesuaian provider–internal, keterlambatan publikasi, kesegaran SSE, dan ketidaklengkapan jejak transaksi menurut definisi K1–K5.
5. Hasil berlaku pada testbed greenfield dengan Midtrans sandbox dan bukan klaim kesiapan produksi atau generalisasi universal.

**Callout wajib**

> Hasil menunjukkan bahwa pada snapshot dan skenario yang diuji, arsitektur memenuhi definisi operasional dan kriteria penerimaan yang ditetapkan.

**Narasi presenter**

“Tujuan penelitian tercapai pada ruang lingkup yang ditetapkan. Arsitektur berhasil dirancang dan menghasilkan bukti yang dapat dihitung ulang. K1 sampai K5 memenuhi threshold pada snapshot yang diuji, dengan batas testbed dan sandbox.”

**Arahan visual:** pertahankan tab/panel lama; gunakan check icon Signal Blue; callout memakai background Porcelain dan border Signal Blue.

---

### Slide 17 — Saran

**Panel aktif:** Saran.

**Visible copy**

1. Lakukan pengujian lanjutan pada lingkungan staging atau production-like dengan volume transaksi lebih besar serta load/soak testing.
2. Tambahkan monitoring dan alerting; perkuat korelasi `ReconciliationResult`, `PaymentTransaction`, dan `orderId`; serta pisahkan provenance K4 sejak pembentukan data.
3. Perkuat pemulihan SSE melalui Last-Event-ID dan replay buffer.
4. Sebelum produksi, lakukan usability testing, trust evaluation, audit keuangan formal, penetration testing, dan evaluasi kepatuhan regulasi sebagai studi terpisah.
5. Lengkapi metadata reproducibility berupa commit SHA backend/frontend, checksum dataset, versi skema, dependency/environment fingerprint, timezone, konfigurasi threshold, dan perintah verifikasi read-only.

**Narasi presenter**

“Saran diarahkan pada pengujian production-like, penguatan observability dan korelasi data, pemulihan SSE, evaluasi pengguna serta keamanan yang terpisah, dan metadata reproducibility.”

**Arahan visual:** pertahankan tab/panel; gunakan ikon rocket, activity, refresh, shield, dan database dari pustaka yang ada.

---

### Slide 18 — Penutup

**Visible copy**

> TERIMA KASIH

Terima kasih atas perhatian Bapak/Ibu Dosen Penguji.  
Mohon arahan, masukan, dan pertanyaan untuk penyempurnaan penelitian ini.

Rifky Septiana Rizki  
220660121019

Jika terminal window dipertahankan, gunakan:

```text
run presentation --status ready
scope technical-transparency --environment sandbox
awaiting reviewer feedback
```

**Narasi presenter**

“Demikian presentasi penelitian saya. Terima kasih atas perhatian Bapak/Ibu dosen penguji. Saya mohon arahan, masukan, dan pertanyaan untuk penyempurnaan penelitian ini.”

**Arahan visual:** pertahankan terminal window jika merupakan desain utama; hapus commit/push dan kalimat bercanda; pusatkan fokus pada “TERIMA KASIH”.

## 9. Daftar Penggantian Teks Wajib

| Cari | Ganti/ubah menjadi |
|---|---|
| `unified ledger` | `ledger operasional transaksi donasi` |
| `Unified Ledger Debit–Kredit` | `Ledger Operasional Transaksi Donasi` |
| `single source of truth` | `catatan operasional transaksi donasi` atau `Ledger Operasional` |
| `provider–internal–ledger` | `provider–internal` |
| `audit chain lengkap` / `rantai bukti audit lengkap` | `empat pemeriksaan operasional K5` |
| `membuktikan` / `terbukti` | `menunjukkan`, `mengevaluasi`, atau `memenuhi definisi operasional` |
| `kuantitatif eksperimental` | `evaluatif kuantitatif dalam kerangka Design Science Research` |
| `data K4 berasal dari test client` | `K4 memakai 7.999 SseFreshnessLog; atribusi test client hanya pada 7.000 rekaman berlabel` |
| `siap produksi` | `belum mengklaim kesiapan produksi` |

Istilah terlarang boleh muncul di komentar audit atau daftar penggantian, tetapi tidak boleh muncul dalam string yang dirender kepada audiens.

## 10. Prosedur Implementasi

1. Inspeksi struktur proyek dan status Git terlebih dahulu. Jangan menimpa perubahan pengguna yang tidak terkait.
2. Cari komponen/data presentasi melalui string unik yang sudah ada, misalnya:
   - `Rumusan, Tujuan & Manfaat`
   - `Unified Ledger Debit–Kredit`
   - `kuantitatif eksperimental`
   - `BLKBOX-20260604-164751`
   - `git commit -m`
3. Petakan file yang mengatur content, style token, icon import, accordion state, dan navigation. Jangan mengubah navigation atau state logic.
4. Ganti visible copy sesuai materi final pada Bagian 8.
5. Terapkan warna `#0057FF` dan `#F8F7F4` melalui token/style yang paling terpusat tanpa melakukan redesign.
6. Gunakan ikon dari dependency yang sudah ada. Jangan memasang package baru.
7. Tambahkan animasi hanya melalui class/style presentasional dan dukungan `prefers-reduced-motion`.
8. Jalankan formatter, lint, test, dan build yang sudah tersedia di proyek. Jangan mengubah konfigurasi hanya untuk membuat pemeriksaan lolos.
9. Jalankan pencarian akhir pada source yang dirender untuk memastikan istilah dan angka benar.
10. Buka preview pada viewport presentasi minimal 1280 × 720 dan 1366 × 768. Periksa setiap state accordion/tab, bukan hanya route awal.
11. Jangan mengubah dokumen skripsi, dataset, atau artefak evaluasi.

## 11. Pemeriksaan Otomatis yang Disarankan

Lakukan pencarian case-insensitive pada source presentation. Pastikan istilah berikut tidak muncul pada visible copy:

```text
unified ledger
provider–internal–ledger
provider-internal-ledger
audit chain lengkap
rantai bukti audit lengkap
kuantitatif eksperimental
seluruh data K4 berasal dari test client
siap produksi
```

Periksa keberadaan angka/klaim berikut pada state yang relevan:

```text
BLKBOX-20260604-164751
11.027
573
174
129/130
99,2308%
129/153
84,3137%
23 providerNotFound
356/356
168,5 ms
512,5 ms
1.223,35 ms
7.999
7.000
999
459/459
31 join failure
```

Jangan mengganti format angka Indonesia menjadi titik desimal. Gunakan koma untuk desimal dan titik untuk pemisah ribuan sesuai naskah.

## 12. Acceptance Criteria

Pekerjaan dinyatakan selesai hanya jika semua syarat berikut terpenuhi:

### Struktur

- [ ] Routing, jumlah halaman utama, fungsi navigasi, dan logic accordion/tab tidak berubah.
- [ ] Tidak ada komponen utama yang dihapus atau diganti arsitekturnya.
- [ ] Tidak ada dependency baru.

### Akademik

- [ ] Tidak ada “unified ledger” pada visible copy.
- [ ] `DonationLedger` disebut sebagai ledger operasional dan bukan *double-entry accounting* formal.
- [ ] K2 hanya provider–internal pada `ReconciliationResult`.
- [ ] K4 memuat 7.999, 7.000, dan 999 dengan provenance yang benar.
- [ ] K5 hanya memuat empat pemeriksaan yang ditetapkan.
- [ ] Angka K1–K5 sama dengan tabel fakta pada brief ini.
- [ ] Sebanyak 11.027 dijelaskan sebagai snapshot all-time terakumulasi.
- [ ] Sebanyak 31 join failure tetap tampil pada hasil.
- [ ] Commit SHA yang belum tersedia disebut pada metodologi/saran.
- [ ] Tidak ada klaim trust, UX, audit keuangan formal, exactly-once delivery, kesiapan produksi, atau universalitas.

### Visual

- [ ] Signal Blue `#0057FF` dan Porcelain `#F8F7F4` menjadi warna dominan.
- [ ] Heading, ikon aktif, badge aktif, dan garis penekanan memakai Signal Blue.
- [ ] Tidak ada clipping, overlap, atau scroll horizontal pada viewport presentasi.
- [ ] Semua accordion/tab dapat dibuka dan tetap menampilkan teks dengan nyaman.
- [ ] Animasi ringan, singkat, tidak berulang, dan menghormati reduced motion.
- [ ] Penutup formal dan tidak lagi memakai commit/push bercanda.

### Verifikasi

- [ ] Formatter/lint/test/build yang relevan lulus atau kegagalan yang sudah ada dilaporkan secara jujur.
- [ ] Seluruh state materi 1–18 diperiksa secara visual.
- [ ] Tidak ada file skripsi atau artefak evaluasi yang berubah.

## 13. Format Laporan Akhir AI Agent

Setelah implementasi, berikan laporan singkat yang memuat:

1. ringkasan hasil;
2. daftar file website yang diubah;
3. konfirmasi bahwa routing, fungsi, dan logic interaksi tidak berubah;
4. hasil lint/test/build;
5. hasil pemeriksaan istilah dan angka;
6. daftar viewport/state yang diperiksa secara visual;
7. catatan keterbatasan atau masalah yang belum dapat diselesaikan, jika ada.

Jangan mengklaim selesai apabila preview belum diperiksa atau masih ada overflow, istilah lama, angka yang salah, atau perubahan struktur di luar izin.
