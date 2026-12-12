export function Footer() {
  return (
    <footer
      id="peringatan"
      className="bg-[#0C0B0A] border-t border-[#F3EFE6]/10 mt-12"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 space-y-10">
        {/* Official Health Warning Block */}
        <div className="p-6 bg-[#181714] border border-[#F3EFE6]/15 space-y-2">
          <p className="text-xs font-mono tracking-wide text-[#C8A064]">
            PERINGATAN KESEHATAN PEMERINTAH REPUBLIK INDONESIA
          </p>
          <p className="text-sm sm:text-base font-medium text-[#F3EFE6] leading-relaxed">
            PERINGATAN: KARENA MEROKOK, SAYA TERKENA KANKER TENGGOROKAN. LAYANAN BERHENTI
            MEROKOK (0800-177-6565).
          </p>
        </div>

        {/* Contact & Social Media Grid */}
        <div
          id="kontak"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2"
        >
          <div className="space-y-2">
            <p className="text-xs text-[#8E897E]">Alamat Perusahaan</p>
            <p className="text-sm font-medium text-[#F3EFE6]">
              Perusahaan Rokok Pulung Sejagat
            </p>
            <p className="text-xs text-[#B8B2A6] leading-relaxed">
              Jl. Ring Road Utara, Klumpit No. 077, Kec. Gebog, Kab. Kudus, Pos 59333, Jawa Tengah, Indonesia
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-[#8E897E]">Email Resmi</p>
            <a
              href="mailto:pulungsejagat07@gmail.com"
              className="block text-sm font-medium text-[#F3EFE6] hover:text-[#C8A064] transition-colors break-all"
            >
              pulungsejagat07@gmail.com
            </a>
            <p className="text-xs text-[#8E897E]">
              Manajemen Pulung Sejagat
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-[#8E897E]">No. Telepon / WA Admin</p>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                <a
                  href="tel:+6285225993347"
                  className="font-mono text-sm tabular-nums text-[#F3EFE6] hover:text-[#C8A064] transition-colors"
                >
                  +62-85225-993347
                </a>
                <a
                  href="https://wa.me/6285225993347"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#B8B2A6] hover:text-[#C8A064] underline underline-offset-4 decoration-[#F3EFE6]/25 hover:decoration-[#C8A064] transition-colors"
                >
                  WhatsApp Admin
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                <a
                  href="tel:+6285727272375"
                  className="font-mono text-sm tabular-nums text-[#F3EFE6] hover:text-[#C8A064] transition-colors"
                >
                  +6285727272375
                </a>
                <a
                  href="https://wa.me/6285727272375"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#B8B2A6] hover:text-[#C8A064] underline underline-offset-4 decoration-[#F3EFE6]/25 hover:decoration-[#C8A064] transition-colors"
                >
                  WhatsApp Admin
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-[#8E897E]">Media Sosial</p>
            <ul className="space-y-1.5 text-sm text-[#F3EFE6]">
              <li className="flex flex-wrap items-baseline gap-x-2">
                <a
                  href="https://instagram.com/pulungsejagat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A064] underline underline-offset-4 decoration-[#F3EFE6]/25 hover:decoration-[#C8A064] transition-colors"
                >
                  Instagram
                </a>
                <span className="text-xs text-[#8E897E]">@pulungsejagat</span>
              </li>
              <li className="flex flex-wrap items-baseline gap-x-2">
                <a
                  href="https://facebook.com/pulungsejagat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A064] underline underline-offset-4 decoration-[#F3EFE6]/25 hover:decoration-[#C8A064] transition-colors"
                >
                  Facebook
                </a>
                <span className="text-xs text-[#8E897E]">pulung sejagat</span>
              </li>
              <li className="flex flex-wrap items-baseline gap-x-2">
                <a
                  href="https://www.tiktok.com/@pulungsejagat33"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A064] underline underline-offset-4 decoration-[#F3EFE6]/25 hover:decoration-[#C8A064] transition-colors"
                >
                  TikTok
                </a>
                <span className="text-xs text-[#8E897E]">pulungsejagat33</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quiet Footer Links */}
        <div className="pt-6 border-t border-[#F3EFE6]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8E897E]">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-06_at_09.17.07_a478783e.jpeg"
              alt="Logo Pulung Sejagat"
              className="h-10 w-auto bg-white p-1 border border-[#F3EFE6]/15 object-contain shrink-0"
            />
            <span className="font-display text-base text-[#F3EFE6]">Pulung Sejagat</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#C8A064]">Kudus Kota Kretek</span>
            <span aria-hidden="true">·</span>
            <span>Kab. Kudus, Jawa Tengah, Indonesia</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#koleksi" className="hover:text-[#F3EFE6] transition-colors">
              Koleksi
            </a>
            <a href="#warisan" className="hover:text-[#F3EFE6] transition-colors">
              Warisan
            </a>
            <a href="#kontak" className="hover:text-[#F3EFE6] transition-colors">
              Kontak
            </a>
            <span>Hak Cipta © 2020 Pulung Sejagat</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
