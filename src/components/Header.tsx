export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#11100E]/95 backdrop-blur-sm border-b border-[#F3EFE6]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="#beranda"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label="Pulung Sejagat — Beranda"
        >
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-06_at_09.17.07_a478783e.jpeg"
            alt="Logo Pulung Sejagat"
            className="h-11 w-auto bg-white p-1 border border-[#F3EFE6]/20 object-contain shrink-0"
          />
          <span className="font-display text-2xl font-semibold tracking-tight text-[#F3EFE6] group-hover:text-[#C8A064] transition-colors">
            Pulung Sejagat
          </span>
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm text-[#B8B2A6]"
        >
          <a
            href="#beranda"
            className="hover:text-[#F3EFE6] transition-colors whitespace-nowrap shrink-0"
          >
            Beranda
          </a>
          <a
            href="#tentang"
            className="hover:text-[#F3EFE6] transition-colors whitespace-nowrap shrink-0"
          >
            Tentang
          </a>
          <a
            href="#koleksi"
            className="hover:text-[#F3EFE6] transition-colors whitespace-nowrap shrink-0"
          >
            Koleksi
          </a>
          <a
            href="#warisan"
            className="hover:text-[#F3EFE6] transition-colors whitespace-nowrap shrink-0"
          >
            Proses Produksi
          </a>
          <a
            href="#kontak"
            className="hover:text-[#F3EFE6] transition-colors whitespace-nowrap shrink-0"
          >
            Kontak
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <a
          href="#koleksi"
          className="px-4 py-2 bg-[#C8A064] text-[#11100E] text-sm font-semibold hover:bg-[#D4B17C] transition-colors whitespace-nowrap shrink-0"
        >
          Lihat Varian
        </a>
      </div>
    </header>
  );
}
