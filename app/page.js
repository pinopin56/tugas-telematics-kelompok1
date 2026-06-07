import Reveal from "./components/reveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <img
          src="/logo-astratech.png"
          alt="Logo AstraTech"
          className="h-18 w-auto object-contain"
        />

        <img
          src="/logo-trpab.png"
          alt="Logo TRPAB"
          className="h-20 w-auto object-contain"
        />

        <img
          src="/logo-tadano.png"
          alt="Logo Tadano"
          className="h-12 w-auto object-contain"
        />
      </div>

    </div>

    <nav className="flex gap-6 text-sm font-medium text-slate-200">
      <a href="#dashboard" className="hover:text-[#005BAC]">
        Dashboard
      </a>
      <a href="#hello-net" className="hover:text-[#005BAC]">
        HELLO-NET
      </a>
      <a href="#unit" className="hover:text-[#005BAC]">
        Unit
      </a>
      <a href="#perancang" className="hover:text-[#005BAC]">
        Perancang
      </a>
    </nav>
  </div>
</header>

      <section id="dashboard" className="px-6 pb-24 pt-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid min-h-[80vh] items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="mb-4 text-sm font-semibold tracking-widest text-[#005BAC]">
                  TUGAS TELEMATIC SYSTEM
                </p>

                <h2 className="max-w-5xl text-4xl font-bold leading-tight md:text-6xl">
                  Implementasi Teknologi Telematika dalam Manajemen Alat Berat
                </h2>

                <p className="mt-6 max-w-4xl text-lg leading-relaxed text-slate-300">
                  Website ini dibuat sebagai media informasi untuk menjelaskan
                  sistem telematics pada alat berat, khususnya HELLO-NET yang
                  digunakan oleh Perusahaan TADANO untuk mendukung monitoring
                  unit, pengelolaan data operasional, dan kebutuhan perawatan.
                </p>

                <a
                  href="#hello-net"
                  className="mt-8 inline-block rounded-full bg-[#005BAC] px-6 py-3 font-semibold text-white hover:bg-[#0072CE]"
                >
                  Pelajari HELLO-NET
                </a>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="flex justify-center lg:justify-end">
                <img
                  src="/tadano-crane.png"
                  alt="Unit crane TADANO"
                  className="w-full max-w-xl object-contain drop-shadow-2xl"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Reveal delay={100}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold text-[#005BAC]">01</p>
                <h3 className="mt-3 text-xl font-bold text-white">
                  Definisi Sistem
                </h3>
                <p className="mt-3 text-slate-300">
                  Telematika alat berat menggabungkan teknologi telekomunikasi,
                  sensor, GPS/GNSS, dan sistem informasi dalam penerapannya.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold text-[#005BAC]">02</p>
                <h3 className="mt-3 text-xl font-bold text-white">
                  Mekanisme Kerja
                </h3>
                <p className="mt-3 text-slate-300">
                  Data alat dikirim dari unit menuju pusat data melalui jaringan
                  seluler atau satelit.
                </p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold text-[#005BAC]">03</p>
                <h3 className="mt-3 text-xl font-bold text-white">Fungsi</h3>
                <p className="mt-3 text-slate-300">
                  Sistem ini membantu memantau bahan bakar, perawatan,
                  keselamatan, dan keamanan aset.
                </p>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold text-[#005BAC]">04</p>
                <h3 className="mt-3 text-xl font-bold text-white">
                  Dampak Implementasi
                </h3>
                <p className="mt-3 text-slate-300">
                  Data yang dikirim oleh unit dan diolah di pusat data mendukung
                  efisiensi bisnis, produktivitas, dan pengurangan biaya
                  operasional.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8">
              <p className="mb-3 text-sm font-semibold tracking-widest text-[#005BAC]">
                DEFINISI DAN KONSEP DASAR
              </p>

              <h3 className="text-2xl font-bold text-white md:text-3xl">
                Sistem Telematika pada Alat Berat
              </h3>

              <p className="mt-5 leading-relaxed text-slate-300">
                Sistem telematika pada alat berat merupakan hasil integrasi
                antara teknologi telekomunikasi nirkabel dan teknologi
                informasi. Sistem ini memadukan perangkat sensor, navigasi
                satelit berbasis Global Positioning System atau Global
                Navigation Satellite System (GPS/GNSS), serta analisis data
                dalam skala besar untuk menyediakan informasi mengenai kondisi
                dan aktivitas aset secara waktu nyata.
              </p>

              <p className="mt-4 leading-relaxed text-slate-300">
                Pada dasarnya, teknologi telematika berfungsi mengubah data
                mentah yang berasal dari mesin menjadi informasi operasional dan
                strategis. Informasi tersebut dapat digunakan oleh perusahaan
                untuk mendukung proses pemantauan, evaluasi kinerja,
                pemeliharaan, serta pengambilan keputusan dalam pengelolaan
                armada alat berat.
              </p>
            </div>
          </Reveal>

          <div className="mt-16">
            <Reveal>
              <div>
                <p className="mb-3 text-sm font-semibold tracking-widest text-[#005BAC]">
                  ARSITEKTUR DAN MEKANISME KERJA
                </p>

                <h3 className="text-2xl font-bold text-white md:text-3xl">
                  Lapisan Teknologi dalam Sistem Telematika
                </h3>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Reveal delay={100}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-xl font-bold text-[#005BAC]">
                    Akuisisi Data pada Alat
                  </h4>
                  <p className="mt-3 leading-relaxed text-slate-300">
                    Perangkat telematika dipasang pada alat berat dan
                    dihubungkan dengan Engine Control Module (ECM) melalui
                    Controller Area Network Bus atau CAN Bus. Koneksi ini
                    memungkinkan sistem membaca data penting seperti konsumsi
                    bahan bakar, suhu hidrolik, tekanan oli, putaran mesin, jam
                    kerja, dan kode kerusakan diagnostik.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-xl font-bold text-[#005BAC]">
                    Penentuan Posisi Aset
                  </h4>
                  <p className="mt-3 leading-relaxed text-slate-300">
                    Posisi alat berat dapat diketahui melalui penerima GNSS yang
                    mendukung sistem satelit seperti GPS, GLONASS, Galileo, dan
                    BeiDou. Tingkat ketelitian posisi dapat ditingkatkan dengan
                    teknologi Real-Time Kinematic (RTK) untuk pekerjaan presisi.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={300}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-xl font-bold text-[#005BAC]">
                    Transmisi Data
                  </h4>
                  <p className="mt-3 leading-relaxed text-slate-300">
                    Data dari alat berat dikirim menuju pusat pengolahan data
                    melalui jaringan komunikasi seluler seperti 4G atau 5G.
                    Untuk lokasi yang tidak memiliki jaringan seluler,
                    pengiriman data dapat menggunakan jaringan satelit. Jika
                    sinyal hilang, perangkat dapat menyimpan data sementara
                    melalui mekanisme offline buffering.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={400}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-xl font-bold text-[#005BAC]">
                    Penyimpanan dan Analisis Data
                  </h4>
                  <p className="mt-3 leading-relaxed text-slate-300">
                    Data yang dikirimkan disimpan dan diolah melalui platform
                    komputasi awan. Sistem analitik mengubah data tersebut
                    menjadi dasbor, grafik, notifikasi, dan laporan kinerja
                    untuk memantau kondisi alat, pemanfaatan aset, konsumsi
                    bahan bakar, jadwal perawatan, serta produktivitas operator.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-16">
            <Reveal>
              <div>
                <p className="mb-3 text-sm font-semibold tracking-widest text-[#005BAC]">
                  FUNGSI OPERASIONAL DAN KEGUNAAN UTAMA
                </p>

                <h3 className="text-2xl font-bold text-white md:text-3xl">
                  Manfaat Telematika dalam Pengelolaan Armada
                </h3>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Reveal delay={100}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-xl font-bold text-[#005BAC]">
                    Optimalisasi Bahan Bakar
                  </h4>
                  <p className="mt-3 leading-relaxed text-slate-300">
                    Sistem telematika dapat mengidentifikasi waktu mesin menyala
                    tanpa aktivitas produktif atau idle time. Data ini membantu
                    perusahaan mengevaluasi pola pengoperasian alat, mengurangi
                    waktu tunggu, dan menekan biaya operasional.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-xl font-bold text-[#005BAC]">
                    Pemeliharaan Prediktif
                  </h4>
                  <p className="mt-3 leading-relaxed text-slate-300">
                    Teknologi telematika mendukung pemeliharaan berdasarkan
                    kondisi aktual komponen. Sensor dapat memantau suhu,
                    tekanan, getaran, dan kualitas pelumas. Jika sistem
                    mendeteksi kondisi tidak normal, peringatan dapat dikirim
                    kepada pengelola armada atau teknisi.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={300}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-xl font-bold text-[#005BAC]">
                    Peningkatan Keselamatan Kerja
                  </h4>
                  <p className="mt-3 leading-relaxed text-slate-300">
                    Sistem telematika dapat memantau perilaku operator, seperti
                    kecepatan berlebih, pengereman mendadak, percepatan tidak
                    wajar, penggunaan alat di luar prosedur, dan durasi kerja
                    operator. Data ini dapat digunakan untuk evaluasi dan
                    pelatihan.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={400}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h4 className="text-xl font-bold text-[#005BAC]">
                    Keamanan Aset dan Geofencing
                  </h4>
                  <p className="mt-3 leading-relaxed text-slate-300">
                    Fitur geofencing memungkinkan perusahaan menetapkan batas
                    wilayah operasional secara virtual. Sistem akan memberi
                    notifikasi jika alat keluar dari wilayah yang ditentukan,
                    digunakan di luar waktu yang diizinkan, atau berpindah tanpa
                    persetujuan.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal>
            <div className="mt-16 rounded-3xl border border-[#005BAC]/30 bg-[#005BAC]/10 p-8">
              <p className="mb-3 text-sm font-semibold tracking-widest text-[#005BAC]">
                DAMPAK STRATEGIS DAN EFISIENSI BISNIS
              </p>

              <h3 className="text-2xl font-bold text-white md:text-3xl">
                Efisiensi, Produktivitas, dan Keberlanjutan
              </h3>

              <p className="mt-5 leading-relaxed text-slate-300">
                Implementasi teknologi telematika memberikan dampak strategis
                terhadap peningkatan efisiensi dan profitabilitas perusahaan.
                Data operasional yang tersedia secara waktu nyata memungkinkan
                perusahaan mengetahui tingkat pemanfaatan setiap alat berat,
                mengevaluasi produktivitas, dan mengidentifikasi aset yang tidak
                digunakan secara optimal.
              </p>

              <p className="mt-4 leading-relaxed text-slate-300">
                Dalam kegiatan pertambangan dan konstruksi, sistem manajemen
                armada berbasis telematika dapat membantu mengatur pergerakan
                alat, mengurangi waktu antrean, menyesuaikan jumlah alat dengan
                kapasitas produksi, dan meningkatkan efisiensi proses
                pengangkutan.
              </p>

              <p className="mt-4 leading-relaxed text-slate-300">
                Teknologi telematika juga mendukung pengurangan dampak
                lingkungan. Pengendalian waktu idle, optimalisasi rute, dan
                peningkatan efisiensi penggunaan mesin dapat mengurangi konsumsi
                bahan bakar serta emisi karbon dioksida.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="hello-net" className="min-h-screen px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-semibold tracking-widest text-[#005BAC]">
                HELLO-NET
              </p>

              <h2 className="text-3xl font-bold md:text-5xl">
                Apa Itu HELLO-NET?
              </h2>

              <p className="mt-6 max-w-4xl text-lg leading-relaxed text-slate-300">
                HELLO-NET adalah sistem telematics dari TADANO yang digunakan
                untuk memantau informasi unit secara jarak jauh. Sistem ini
                membantu pengguna mengetahui kondisi unit, lokasi, status
                operasional, dan informasi perawatan.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Reveal delay={100}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-bold text-[#005BAC]">
                  Cara Kerja
                </h3>
                <p className="mt-3 text-slate-300">
                  Data dari unit dikirim ke sistem pusat, lalu dapat diakses
                  oleh pengguna untuk melihat kondisi unit secara digital.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-bold text-[#005BAC]">
                  Data yang Ditampilkan
                </h3>
                <p className="mt-3 text-slate-300">
                  Sistem dapat menampilkan data lokasi, status operasional, jam
                  kerja, riwayat penggunaan, dan informasi maintenance.
                </p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-bold text-[#005BAC]">Manfaat</h3>
                <p className="mt-3 text-slate-300">
                  HELLO-NET membantu meningkatkan efisiensi pengawasan,
                  mempercepat perawatan, dan mendukung manajemen armada alat
                  berat.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="unit" className="min-h-screen px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-semibold tracking-widest text-[#005BAC]">
                UNIT TADANO
              </p>

              <h2 className="text-3xl font-bold md:text-5xl">
                Unit yang Mendukung HELLO-NET
              </h2>

              <p className="mt-6 max-w-4xl text-lg leading-relaxed text-slate-300">
                Berikut adalah contoh unit TADANO yang mendukung sistem
                HELLO-NET sebagai bagian dari teknologi monitoring dan manajemen
                alat berat.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full border-collapse text-left">
                <thead className="bg-[#005BAC] text-white">
                  <tr>
                    <th className="p-4">No</th>
                    <th className="p-4">Nama Unit</th>
                    <th className="p-4">Jenis Unit</th>
                  </tr>
                </thead>

                <tbody className="bg-white/5 text-slate-300">
                  <tr className="border-t border-white/10">
                    <td className="p-4">1</td>
                    <td className="p-4 font-semibold text-white">GR-1600XL</td>
                    <td className="p-4">Rough Terrain Crane</td>
                  </tr>

                  <tr className="border-t border-white/10">
                    <td className="p-4">2</td>
                    <td className="p-4 font-semibold text-white">GR-800EX</td>
                    <td className="p-4">Rough Terrain Crane</td>
                  </tr>

                  <tr className="border-t border-white/10">
                    <td className="p-4">3</td>
                    <td className="p-4 font-semibold text-white">GR-600EX</td>
                    <td className="p-4">Rough Terrain Crane</td>
                  </tr>

                  <tr className="border-t border-white/10">
                    <td className="p-4">4</td>
                    <td className="p-4 font-semibold text-white">GR-500EXL</td>
                    <td className="p-4">Rough Terrain Crane</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="perancang" className="min-h-screen px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div>
              <p className="mb-3 text-sm font-semibold tracking-widest text-[#005BAC]">
                PERANCANG
              </p>

              <h2 className="text-3xl font-bold md:text-5xl">
                Tim Perancang Website
              </h2>

              <p className="mt-6 max-w-4xl text-lg leading-relaxed text-slate-300">
                Website ini dirancang oleh kelompok mahasiswa sebagai media
                informasi mengenai identifikasi sistem telematics TADANO
                HELLO-NET.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-6">
            <Reveal delay={100}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 text-center md:col-span-2">
                <h3 className="text-xl font-bold text-white">
                  Aditya Ardiansyah
                </h3>
                <p className="mt-2 text-[#005BAC]">NIM: 0720230035</p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 text-center md:col-span-2">
                <h3 className="text-xl font-bold text-white">
                  Alfino Arif Fadhillah
                </h3>
                <p className="mt-2 text-[#005BAC]">NIM: 0720230039</p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 text-center md:col-span-2">
                <h3 className="text-xl font-bold text-white">
                  Berlian Bregas Arya Kamajaya
                </h3>
                <p className="mt-2 text-[#005BAC]">NIM: 0720230044</p>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 text-center md:col-span-2 md:col-start-2">
                <h3 className="text-xl font-bold text-white">
                  Gita Rahma Fitriani
                </h3>
                <p className="mt-2 text-[#005BAC]">NIM: 0720230049</p>
              </div>
            </Reveal>

            <Reveal delay={500}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 text-center md:col-span-2">
                <h3 className="text-xl font-bold text-white">
                  Teuku Reyhamdizkar
                </h3>
                <p className="mt-2 text-[#005BAC]">NIM: 0720230063</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-slate-400">
        © 2026 Tugas Telematics Kelompok 1
      </footer>
    </main>
  );
}