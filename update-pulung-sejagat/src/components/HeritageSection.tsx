interface ProductionStage {
  step: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  spanClass: string;
}

const PRODUCTION_STAGES: ProductionStage[] = [
  {
    step: '01',
    title: 'Penanaman & Perawatan Tembakau',
    description:
      'Semua bermula dari hamparan ladang tembakau di lereng pegunungan yang subur. Setiap tanaman dirawat dengan tekun hingga daunnya tumbuh lebar, sehat, dan siap dipetik tepat di puncak kematangan.',
    image: '/assets/aistudio/Gemini_Generated_Image_pwwywzpwwywzpwwy_1641ea8e.jpg',
    alt: 'Kebun tembakau hijau di lereng pegunungan tempat bahan baku Pulung Sejagat ditanam',
    spanClass: 'lg:col-span-2',
  },
  {
    step: '02',
    title: 'Perajangan & Penataan di Rigen',
    description:
      'Daun tembakau segar dirajang halus, lalu ditebar merata di atas anyaman bambu (rigen). Ketebalan rajangan diatur cermat agar udara dan hangatnya cahaya pagi meresap ke setiap helaian.',
    image: '/assets/aistudio/Gemini_Generated_Image_v04tlpv04tlpv04t_e284975d.jpg',
    alt: 'Tembakau rajangan keemasan ditata di atas rigen bambu untuk persiapan penjemuran',
    spanClass: 'lg:col-span-2',
  },
  {
    step: '03',
    title: 'Penjemuran Mentari Pagi hingga Pukul 10',
    description:
      'Rajangan tembakau dijemur khusus di waktu pagi hingga pukul 10 saja untuk mendapatkan sinar mentari pagi yang hangat dan bersahabat. Hasilnya, tembakau mengering merata dengan warna keemasan serta aroma alami yang tetap utuh.',
    image: '/assets/aistudio/Gemini_Generated_Image_71t0i471t0i471t0_16f4ebd7.jpg',
    alt: 'Proses penjemuran tembakau rajangan di lapangan terbuka di bawah sinar mentari pagi hingga pukul 10',
    spanClass: 'lg:col-span-2',
  },
  {
    step: '04',
    title: 'Peracikan & Pelintingan Tangan',
    description:
      'Tembakau matang dipertemukan dengan cengkeh pilihan dari Madura, Temanggung, dan Kudus dalam takaran seimbang. Tangan-tangan terampil pengrajin lalu melinting setiap batang satu per satu agar kepadatan dan tarikannya selalu pas.',
    image: '/assets/aistudio/Gemini_Generated_Image_cvxu6ucvxu6ucvxu_67cebb9d.jpg',
    alt: 'Para pengrajin melinting rokok Pulung Sejagat secara manual di ruang produksi',
    spanClass: 'lg:col-span-3',
  },
  {
    step: '05',
    title: 'Pemeriksaan & Pembungkusan Rapi',
    description:
      'Setiap batang melalui pemeriksaan mutu secara teliti sebelum masuk ke tahap pembungkusan dan penyegelan rapat. Langkah akhir ini menjaga keharuman serta cita rasa autentik khas Kudus tetap utuh hingga dibuka.',
    image: '/assets/aistudio/Gemini_Generated_Image_j8w4ilj8w4ilj8w4_b77b69cb.jpg',
    alt: 'Tahap pemeriksaan mutu dan pembungkusan kemasan rokok Pulung Sejagat',
    spanClass: 'lg:col-span-3',
  },
];

export function HeritageSection() {
  return (
    <section
      id="warisan"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-t border-[#F3EFE6]/10 space-y-12"
    >
      {/* Editorial Intro Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-mono tracking-wide text-[#C8A064]">
          PROSES PRODUKSI
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F3EFE6] leading-tight text-balance">
          Dari Daun Hijau di Pegunungan hingga Kemasan di Tangan Anda
        </h2>
        <p className="text-base text-[#B8B2A6] leading-relaxed">
          Di balik kenikmatan setiap batang Pulung Sejagat, ada ketelitian yang tidak pernah
          ditawar. Mulai dari merawat tanaman tembakau di ladang subur, menjemurnya di waktu pagi
          hingga pukul 10 saja untuk menangkap sinar mentari pagi, hingga melinting dan membungkusnya
          dengan rapi agar kesegaran rasanya selalu terjaga.
        </p>
      </div>

      {/* 5-Stage Visual Production Storyboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        {PRODUCTION_STAGES.map((stage) => (
          <article
            key={stage.step}
            className={`${stage.spanClass} bg-[#181714] border border-[#F3EFE6]/10 flex flex-col overflow-hidden`}
          >
            <div className="w-full overflow-hidden border-b border-[#F3EFE6]/10 bg-[#11100E]">
              <img
                src={stage.image}
                alt={stage.alt}
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/11] object-cover block"
              />
            </div>
            <div className="p-5 sm:p-6 space-y-2.5 flex-1">
              <p className="font-mono text-xs tracking-wide text-[#C8A064] tabular-nums">
                TAHAP {stage.step}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#F3EFE6] leading-snug">
                {stage.title}
              </h3>
              <p className="text-sm text-[#B8B2A6] leading-relaxed">{stage.description}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Closing Heritage Note */}
      <div className="pt-6 border-t border-[#F3EFE6]/10 max-w-3xl space-y-1.5">
        <p className="text-xs font-mono tracking-wide text-[#C8A064]">
          DARI TANGAN PENGRAJIN KUDUS
        </p>
        <p className="text-sm text-[#D6D0C4] leading-relaxed">
          Ketekunan di setiap langkah, mulai dari ladang subur, hangatnya sinar mentari pagi,
          pelintingan tangan, hingga ruang pembungkusan, menjadi rahasia di balik karakter Pulung
          Sejagat yang khas dan selalu berkesan.
        </p>
      </div>
    </section>
  );
}
