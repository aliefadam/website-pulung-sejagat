import { ArrowDown, MessageCircle } from 'lucide-react';
import heroCoverImage from '../assets/images/hero_cover_rokok_kudus_1796578560422.jpg';

export function HeroCover() {
  return (
    <section
      id="beranda"
      className="relative min-h-[78vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-[#F3EFE6]/10 bg-[#11100E]"
    >
      {/* Full-Bleed Signature Kretek Cigarette Backdrop */}
      <img
        src={heroCoverImage}
        alt="Batang rokok kretek dan filter bercengkeh di atas meja kayu hangat dengan bara menyala, kepulan asap aromatik, rajangan tembakau emas, dan cengkeh pilihan"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />

      {/* Measured Contrast Scrims preserving cigarette, ember & smoke details */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,13,11,0.68)_0%,rgba(14,13,11,0.48)_55%,rgba(14,13,11,0.82)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#11100E]/75 via-transparent to-[#11100E]/90"
        aria-hidden="true"
      />

      {/* Centered Cover Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 py-20 sm:py-24 text-center space-y-7">
        {/* Editorial Heritage Kicker */}
        <div className="inline-flex items-center justify-center gap-3.5 text-xs sm:text-sm font-medium tracking-[0.16em] text-[#D9B273]">
          <span className="h-px w-8 bg-[#C8A064]/65" aria-hidden="true" />
          <span>Sejak 2020</span>
          <span className="h-px w-8 bg-[#C8A064]/65" aria-hidden="true" />
        </div>

        {/* Two-Tone Grand Display Title */}
        <h1
          className="font-display font-semibold tracking-tight leading-[1.02] text-balance"
          style={{ fontSize: 'clamp(2.85rem, 6vw, 4.9rem)' }}
        >
          <span className="block text-[#F3EFE6] drop-shadow-sm">Pulung Sejagat</span>
          <span className="block bg-gradient-to-b from-[#F5DDA7] via-[#C8A064] to-[#966E36] bg-clip-text text-transparent">
            Kretek Nusantara
          </span>
        </h1>

        {/* Gold Signature Motto */}
        <p className="text-sm sm:text-base font-semibold tracking-[0.14em] text-[#D9B273] uppercase">
          &ldquo;Kreativitas Tanpa Batas&rdquo;
        </p>

        {/* Concise Lead Narrative */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#EAE4D8] leading-relaxed">
          Terinspirasi tradisi kretek Kudus yang melegenda, setiap tarikan Pulung Sejagat
          menyatukan hangatnya cengkeh Nusantara dengan keharuman tembakau pilihan. Diracik bagi
          penikmat rasa sejati yang menghargai ketelitian dan keaslian.
        </p>

        {/* Balanced Primary & Secondary Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <a
            href="https://wa.me/6285727272375"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C8A064] hover:bg-[#D4B17C] text-[#11100E] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Hubungi Admin WhatsApp</span>
          </a>

          <a
            href="#tentang"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#F3EFE6]/35 bg-[#11100E]/65 backdrop-blur-sm text-[#F3EFE6] hover:border-[#C8A064] hover:text-[#C8A064] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <span>Pelajari Selengkapnya</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
