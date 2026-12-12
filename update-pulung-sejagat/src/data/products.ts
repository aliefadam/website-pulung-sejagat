export type ProductCategory = 'Kretek Tangan' | 'Kretek Filter' | 'Edisi Terbatas';
export type ProductIntensity = 'Ringan' | 'Sedang' | 'Kuat';

export interface PriceTier {
  label: string;
  sticks: number;
  retail?: number;
  wholesale?: number;
  suggestedUser: number;
}

export interface ProductVariant {
  id: 'pack' | 'carton';
  name: string;
  detail: string;
  totalSticks: number;
  retailPrice?: number;
  wholesalePrice?: number;
  suggestedUserPrice?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  intensity: ProductIntensity;
  subtitle: string;
  description: string;
  image: string;
  imagePosition?: string;
  sticksPerPack: number;
  stickVariantsLabel: string;
  tarMg: number;
  nicotineMg: number;
  tobaccoOrigin: string;
  cloveOrigin: string;
  agingMonths: number;
  tastingNotes: string[];
  pricingTiers?: PriceTier[];
  pricingNote?: string;
  variants: ProductVariant[];
}

export const HERO_IMAGE = '/assets/aistudio/Gemini_Generated_Image_izjj3rizjj3rizjj_6c63664c.jpg';

export const PRODUCTS: Product[] = [
  // SUGAR SERIES (3)
  {
    id: 'ps-sugar-grape',
    slug: 'ps-sugar-grape',
    name: 'PS. Sugar Grape',
    category: 'Edisi Terbatas',
    intensity: 'Ringan',
    subtitle: 'Edisi Rasa · Aroma Anggur Dominan',
    description:
      'Varian 12 sigaret kretek dengan rasa dan aroma anggur yang sangat dominan berpadu manis saus kretek lembut. Dirancang bagi penikmat rasa buah dewasa.',
    image: '/assets/aistudio/Gemini_Generated_Image_dsxyihdsxyihdsxy.jpg_d374384d.jpeg',
    sticksPerPack: 12,
    stickVariantsLabel: '12',
    tarMg: 15,
    nicotineMg: 1.0,
    tobaccoOrigin: 'Klaten & Jember',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 12,
    tastingNotes: ['Anggur Manis', 'Aroma Buah Segar', 'Cengkeh Ringan'],
    pricingTiers: [
      { label: 'PS. Sugar Grape (12 Btg)', sticks: 12, suggestedUser: 11000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '12 batang sigaret kretek beraroma anggur dominan.',
        totalSticks: 12,
        suggestedUserPrice: 11000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) edisi rasa anggur.',
        totalSticks: 120,
        suggestedUserPrice: 110000,
      },
    ],
  },
  {
    id: 'ps-sugar-greentea',
    slug: 'ps-sugar-greentea',
    name: 'PS. Sugar Green Tea',
    category: 'Edisi Terbatas',
    intensity: 'Ringan',
    subtitle: 'Edisi Rasa · Teh Hijau Dominan',
    description:
      'Varian 12 sigaret kretek dengan rasa dan aroma teh hijau yang sangat dominan serta tarikan ringan, diracik khusus bagi penikmat aroma teh dewasa.',
    image: '/assets/aistudio/Gemini_Generated_Image_vuhumfvuhumfvuhu.jpg_13f482cd.jpeg',
    imagePosition: '50% 60%',
    sticksPerPack: 12,
    stickVariantsLabel: '12',
    tarMg: 14,
    nicotineMg: 0.9,
    tobaccoOrigin: 'Klaten & Sleman',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 12,
    tastingNotes: ['Teh Hijau Segar', 'Manis Lembut', 'Cengkeh Tipis'],
    pricingTiers: [
      { label: 'PS. Sugar Green Tea (12 Btg)', sticks: 12, suggestedUser: 11000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '12 batang sigaret kretek dalam kemasan edisi PS. Sugar Green Tea.',
        totalSticks: 12,
        suggestedUserPrice: 11000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) dalam kotak slop edisi rasa.',
        totalSticks: 120,
        suggestedUserPrice: 110000,
      },
    ],
  },
  {
    id: 'ps-sugar-manggo',
    slug: 'ps-sugar-manggo',
    name: 'PS. Sugar Orange',
    category: 'Edisi Terbatas',
    intensity: 'Ringan',
    subtitle: 'Edisi Rasa · Mangga & Jeruk Tropis Dominan',
    description:
      'Edisi 12 sigaret kretek yang memadukan rasa dan aroma mangga serta jeruk tropis yang sangat dominan dengan dasar kretek ringan bagi penikmat rasa buah dewasa.',
    image: '/assets/aistudio/Gemini_Generated_Image_j6y2k6j6y2k6j6y2.jpg_1b773a61.jpeg',
    imagePosition: '50% 60%',
    sticksPerPack: 12,
    stickVariantsLabel: '12',
    tarMg: 15,
    nicotineMg: 1.0,
    tobaccoOrigin: 'Klaten & Wonogiri',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 12,
    tastingNotes: ['Mangga Tropis', 'Jeruk Manis', 'Aroma Segar'],
    pricingTiers: [
      { label: 'PS. Sugar Orange (12 Btg)', sticks: 12, suggestedUser: 11000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '12 batang sigaret kretek edisi rasa PS. Sugar Orange.',
        totalSticks: 12,
        suggestedUserPrice: 11000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) dengan keharuman buah tropis terjaga.',
        totalSticks: 120,
        suggestedUserPrice: 110000,
      },
    ],
  },

  // ROKOK KRETEK (10)
  {
    id: 'ps-tea-stik',
    slug: 'ps-tea-stik',
    name: 'PS. Tea Stick',
    category: 'Kretek Tangan',
    intensity: 'Sedang',
    subtitle: 'SKT · Rasa & Aroma Tea Tubruk',
    description:
      'Racikan 12 sigaret kretek dengan karakter rasa dan aroma Tea Tubruk yang sangat dominan, menghadirkan sensasi seduhan teh klasik bagi penikmat teh tubruk dewasa.',
    image: '/assets/aistudio/Gemini_Generated_Image_d5qb5jd5qb5jd5qb.jpg_36fc3e30.jpeg',
    imagePosition: '50% 62%',
    sticksPerPack: 12,
    stickVariantsLabel: '12',
    tarMg: 22,
    nicotineMg: 1.5,
    tobaccoOrigin: 'Klaten & Magelang',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 16,
    tastingNotes: ['Tea Tubruk', 'Daun Teh Sangrai', 'Cengkeh Hangat'],
    pricingTiers: [
      { label: 'PS. Tea Stick (12 Btg)', sticks: 12, suggestedUser: 11000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '12 batang sigaret kretek edisi aroma tea tubruk klasik.',
        totalSticks: 12,
        suggestedUserPrice: 11000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) dengan segel penjaga aroma teh.',
        totalSticks: 120,
        suggestedUserPrice: 110000,
      },
    ],
  },
  {
    id: 'ps-coklat',
    slug: 'ps-coklat',
    name: 'PS. Coklat',
    category: 'Kretek Tangan',
    intensity: 'Sedang',
    subtitle: 'SKT · Rasa Cokelat Asli & Tembakau',
    description:
      'Mengusung rasa cokelat asli serta komposisi tembakau dan cengkeh yang tepat sehingga menghasilkan karakter rasa unik di setiap batangnya.',
    image: '/assets/aistudio/Gemini_Generated_Image_xdkumuxdkumuxdku_ec3adfc6.jpg',
    imagePosition: '50% 60%',
    sticksPerPack: 12,
    stickVariantsLabel: '12',
    tarMg: 24,
    nicotineMg: 1.6,
    tobaccoOrigin: 'Temanggung & Weleri',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 18,
    tastingNotes: ['Cokelat Asli', 'Kayu Manis', 'Cengkeh Hangat'],
    pricingTiers: [
      { label: 'PS. Coklat (12 Btg)', sticks: 12, suggestedUser: 11000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '12 batang sigaret kretek dengan karakter rasa cokelat autentik.',
        totalSticks: 12,
        suggestedUserPrice: 11000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) dalam kemasan slop resmi.',
        totalSticks: 120,
        suggestedUserPrice: 110000,
      },
    ],
  },
  {
    id: 'ps-nuswantoro',
    slug: 'ps-nuswantoro',
    name: 'PS. Nuswantoro Orange',
    category: 'Kretek Tangan',
    intensity: 'Sedang',
    subtitle: 'SKT · Rasa Original Sedang & Cengkeh Nusantara',
    description:
      'Sigaret kretek isi 12 batang dengan rasa original tingkat sedang dan campuran cengkeh Nusantara, menghadirkan keseimbangan rasa hangat bagi penikmat kretek dewasa.',
    image: '/assets/aistudio/Iklan_Rokok_Kretek_Nuswantoro_Bernuansa_Hangat_2fb5cec8.png',
    imagePosition: '50% 60%',
    sticksPerPack: 12,
    stickVariantsLabel: '12',
    tarMg: 25,
    nicotineMg: 1.6,
    tobaccoOrigin: 'Bojonegoro & Muntilan',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 18,
    tastingNotes: ['Original Sedang', 'Cengkeh Nusantara', 'Kayu Manis'],
    pricingTiers: [
      { label: 'PS. Nuswantoro Orange (12 Btg)', sticks: 12, suggestedUser: 11000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '12 batang sigaret kretek dalam kemasan kuning-merah peta Nusantara.',
        totalSticks: 12,
        suggestedUserPrice: 11000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) siap simpan.',
        totalSticks: 120,
        suggestedUserPrice: 110000,
      },
    ],
  },
  {
    id: 'ps-nuswantoro-putih',
    slug: 'ps-nuswantoro-putih',
    name: 'PS. Nuswantoro Putih',
    category: 'Kretek Tangan',
    intensity: 'Sedang',
    subtitle: 'SKT · Kemasan Putih Isi 16 Batang',
    description:
      'Varian Sigaret Kretek Tangan PS. Nuswantoro Putih isi 16 batang dengan komposisi daun pilihan dan cengkeh Nusantara seimbang untuk kenikmatan harian penikmat kretek dewasa.',
    image: '/assets/aistudio/Gemini_Generated_Image_hph4i6hph4i6hph4_7c710ec4.jpeg',
    imagePosition: '50% 60%',
    sticksPerPack: 16,
    stickVariantsLabel: '16',
    tarMg: 24,
    nicotineMg: 1.6,
    tobaccoOrigin: 'Magelang & Weleri',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 16,
    tastingNotes: ['Daun Pilihan', 'Cengkeh Nusantara', 'Tarikan Halus'],
    pricingTiers: [
      { label: 'PS. Nuswantoro Putih (16 Btg)', sticks: 16, suggestedUser: 12000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '16 batang SKT PS. Nuswantoro Putih dalam kemasan segel resmi.',
        totalSticks: 16,
        suggestedUserPrice: 12000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (160 batang) dengan kontrol kelembapan.',
        totalSticks: 160,
        suggestedUserPrice: 120000,
      },
    ],
  },
  {
    id: 'ps-ampuh',
    slug: 'ps-ampuh',
    name: 'PS. Ampuh',
    category: 'Kretek Tangan',
    intensity: 'Kuat',
    subtitle: 'Extra Long Cerutu Coklat · Rasa Kopi Khas',
    description:
      'Varian 12 sigaret kretek dengan balutan batang cokelat menyerupai cerutu extra long dan rasa kopi khas yang pekat, dihadirkan untuk penikmat kretek dewasa berkarakter mantap.',
    image: '/assets/aistudio/Gemini_Generated_Image_d7usdnd7usdnd7us_dbb13e78.jpg',
    imagePosition: '50% 60%',
    sticksPerPack: 12,
    stickVariantsLabel: '12',
    tarMg: 31,
    nicotineMg: 2.0,
    tobaccoOrigin: 'Lereng Sindoro & Kudus',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 24,
    tastingNotes: ['Kopi Khas', 'Batang Cokelat Cerutu', 'Rempah Mantap'],
    pricingTiers: [
      { label: 'PS. Ampuh (12 Btg)', sticks: 12, suggestedUser: 12000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '12 batang extra long berbalut kertas cokelat rasa kopi khas.',
        totalSticks: 12,
        suggestedUserPrice: 12000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) untuk menjaga aroma kopi dan tembakau.',
        totalSticks: 120,
        suggestedUserPrice: 120000,
      },
    ],
  },
  {
    id: 'ps-suka',
    slug: 'ps-suka',
    name: 'PS. Suka',
    category: 'Kretek Tangan',
    intensity: 'Kuat',
    subtitle: 'SKT · Tembakau Original & Cengkeh Nusantara',
    description:
      'Sigaret kretek isi 16 batang dengan rasa original tembakau yang berpadu cengkeh Nusantara. Cita rasa klasik berkelas yang banyak diminati penikmat kretek dewasa.',
    image: '/assets/aistudio/Kemasan_Rokok_di_Tengah_Asap_Tembakau_68521a4f.png',
    imagePosition: '50% 60%',
    sticksPerPack: 16,
    stickVariantsLabel: '16',
    tarMg: 33,
    nicotineMg: 2.0,
    tobaccoOrigin: 'Kudus & Sumenep',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 24,
    tastingNotes: ['Tembakau Original', 'Cengkeh Nusantara', 'Rempah Klasik'],
    pricingTiers: [
      { label: 'PS. Suka (16 Btg)', sticks: 16, suggestedUser: 12000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '16 batang sigaret kretek dalam kotak cokelat-emas ikonik PS. Suka.',
        totalSticks: 16,
        suggestedUserPrice: 12000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (160 batang) dalam selongsong arsip resmi.',
        totalSticks: 160,
        suggestedUserPrice: 120000,
      },
    ],
  },
  {
    id: 'ps-bungsu-black',
    slug: 'ps-bungsu-black',
    name: 'PS. Suka Bungsu Black',
    category: 'Kretek Tangan',
    intensity: 'Ringan',
    subtitle: 'SKT · Lembut Aroma & Tarikan Ringan',
    description:
      'Sigaret kretek berkarakter rasa original khas dengan aroma lembut dan tarikan ringan. Diramu khusus bagi penikmat kretek dewasa dalam pilihan kemasan isi 12 dan 16 batang.',
    image: '/assets/aistudio/Gemini_Generated_Image_31jd4e31jd4e31jd_0fd1f52d.jpeg',
    sticksPerPack: 12,
    stickVariantsLabel: '12 & 16',
    tarMg: 18,
    nicotineMg: 1.2,
    tobaccoOrigin: 'Bojonegoro & Kudus',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 14,
    tastingNotes: ['Original Halus', 'Aroma Lembut', 'Cengkeh Ringan'],
    pricingTiers: [
      { label: 'PS. Suka Bungsu Black (12 Btg)', sticks: 12, suggestedUser: 11000 },
      { label: 'PS. Suka Bungsu Black (16 Btg)', sticks: 16, suggestedUser: 12000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: 'Tersedia dalam kemasan isi 12 dan 16 batang SKT beraroma lembut.',
        totalSticks: 12,
        suggestedUserPrice: 11000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (varian isi 12 atau 16 batang) dengan kelembapan terjaga.',
        totalSticks: 120,
        suggestedUserPrice: 110000,
      },
    ],
  },
  {
    id: 'ps-suka-bungsu-coklat',
    slug: 'ps-suka-bungsu-coklat',
    name: 'PS. Suka Bungsu Coklat',
    category: 'Kretek Tangan',
    intensity: 'Kuat',
    subtitle: 'SKT · Campuran Rempah & Cengkeh Nusantara',
    description:
      'Sigaret Kretek Tangan rasa original dengan paduan rempah dan cengkeh Nusantara sehingga karakter khas rempah di setiap batang lebih terasa. Juga tersedia dalam pilihan kemasan isi 12 dan 16 batang.',
    image: '/assets/aistudio/Gemini_Generated_Image_pnxkxtpnxkxtpnxk_40ecf945.jpeg',
    sticksPerPack: 16,
    stickVariantsLabel: '12 & 16',
    tarMg: 34,
    nicotineMg: 2.1,
    tobaccoOrigin: 'Kudus & Temanggung',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 24,
    tastingNotes: ['Rempah Pekat', 'Cengkeh Nusantara', 'Tembakau Matang'],
    pricingTiers: [
      { label: 'PS. Suka Bungsu Coklat (12 Btg)', sticks: 12, suggestedUser: 11000 },
      { label: 'PS. Suka Bungsu Coklat (16 Btg)', sticks: 16, suggestedUser: 12000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: 'Tersedia dalam kemasan isi 12 dan 16 batang SKT klasik cokelat-emas.',
        totalSticks: 16,
        suggestedUserPrice: 12000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (160 batang) dalam kemasan slop resmi Pulung Sejagat.',
        totalSticks: 160,
        suggestedUserPrice: 120000,
      },
    ],
  },
  {
    id: 'ps-suka-exc',
    slug: 'ps-suka-exc',
    name: 'PS. Suka EXC',
    category: 'Kretek Tangan',
    intensity: 'Sedang',
    subtitle: 'SKT · Aroma Wangi Rempah Pilihan',
    description:
      'Hadir dalam kemasan 12 sigaret kretek dengan aroma wangi rempah serta takaran campuran tembakau dan cengkeh yang tepat untuk kenikmatan merata bagi penikmat kretek dewasa.',
    image: '/assets/aistudio/Gemini_Generated_Image_a2pdmba2pdmba2pd.jpg_7a7ab6fe.jpeg',
    imagePosition: '50% 62%',
    sticksPerPack: 12,
    stickVariantsLabel: '12',
    tarMg: 25,
    nicotineMg: 1.6,
    tobaccoOrigin: 'Kudus & Bojonegoro',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 18,
    tastingNotes: ['Wangi Rempah', 'Tembakau Halus', 'Cengkeh Seimbang'],
    pricingTiers: [
      { label: 'PS. Suka EXC (12 Btg)', sticks: 12, suggestedUser: 11000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: '12 batang sigaret kretek dalam kotak putih beraksen ungu-hijau.',
        totalSticks: 12,
        suggestedUserPrice: 11000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) siap distribusi.',
        totalSticks: 120,
        suggestedUserPrice: 110000,
      },
    ],
  },
  {
    id: 'ps-bungsu-natural',
    slug: 'ps-bungsu-natural',
    name: 'PS. Bungsu Natural',
    category: 'Kretek Tangan',
    intensity: 'Kuat',
    subtitle: 'SKT · Kemasan Hijau Isi 12 & 16 Batang',
    description:
      'Varian Sigaret Kretek Tangan PS. Bungsu Natural tersedia dalam pilihan kemasan isi 12 dan 16 batang dengan racikan tembakau alami dan cengkeh Nusantara berkarakter mantap.',
    image: '/assets/aistudio/Gemini_Generated_Image_lpjnlblpjnlblpjn_7c090277.jpeg',
    imagePosition: '50% 60%',
    sticksPerPack: 12,
    stickVariantsLabel: '12 & 16',
    tarMg: 30,
    nicotineMg: 1.3,
    tobaccoOrigin: 'Jember & Temanggung',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 20,
    tastingNotes: ['Tembakau Alami', 'Cengkeh Nusantara', 'Karakter Mantap'],
    pricingTiers: [
      { label: 'PS. Bungsu Natural (12 Btg)', sticks: 12, retail: 10000, wholesale: 9800, suggestedUser: 12000 },
      { label: 'PS. Bungsu Natural (16 Btg)', sticks: 16, retail: 12000, wholesale: 11800, suggestedUser: 14000 },
    ],
    pricingNote: 'Daftar Harga Resmi Pulung Sejagat (01 Feb 2026)',
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: 'Tersedia dalam pilihan kemasan 12 dan 16 batang SKT seri PS. Bungsu Natural.',
        totalSticks: 12,
        retailPrice: 10000,
        wholesalePrice: 9800,
        suggestedUserPrice: 12000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (120 batang) dalam kemasan slop resmi.',
        totalSticks: 120,
        retailPrice: 100000,
        wholesalePrice: 98000,
        suggestedUserPrice: 120000,
      },
    ],
  },

  // ROKOK FILTER (4)
  {
    id: 'ps-bungsu-bold-12',
    slug: 'ps-bungsu-bold-12',
    name: 'PS. Bungsu Filter',
    category: 'Kretek Filter',
    intensity: 'Kuat',
    subtitle: 'SKM Filter · Extra Clove Filter Choice',
    description:
      'Sigaret Kretek Mesin (SKM) dengan racikan cengkeh ekstra dan tarikan filter padat berkarakter tegas. Tersedia dalam pilihan kemasan isi 12 dan 20 batang.',
    image: '/assets/aistudio/Gemini_Generated_Image_ag0g6vag0g6vag0g_9d30fd20.jpeg',
    sticksPerPack: 12,
    stickVariantsLabel: '12 / 16 / 20',
    tarMg: 28,
    nicotineMg: 1.8,
    tobaccoOrigin: 'Temanggung & Lombok',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 20,
    tastingNotes: ['Minyak Cengkeh', 'Tembakau Tegas', 'Filter Padat'],
    pricingTiers: [
      { label: 'PS. Bungsu Filter (12 Btg)', sticks: 12, retail: 15000, wholesale: 14800, suggestedUser: 17000 },
      { label: 'PS. Bungsu Filter (20 Btg)', sticks: 20, retail: 25000, wholesale: 24800, suggestedUser: 27000 },
    ],
    pricingNote: 'Daftar Harga Resmi Pulung Sejagat (01 Feb 2026)',
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: 'Tersedia dalam kemasan isi 12 dan 20 batang SKM Extra Clove Filter.',
        totalSticks: 12,
        retailPrice: 15000,
        wholesalePrice: 14800,
        suggestedUserPrice: 17000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (varian isi 12 atau 20 batang) dalam kotak slop resmi.',
        totalSticks: 120,
        retailPrice: 150000,
        wholesalePrice: 148000,
        suggestedUserPrice: 170000,
      },
    ],
  },
  {
    id: 'ps-suka-bungsu-black-12',
    slug: 'ps-suka-bungsu-black-12',
    name: 'PS. Bungsu Bold',
    category: 'Kretek Filter',
    intensity: 'Sedang',
    subtitle: 'SKM Filter · Seri PS. Bungsu Bold (12 & 20)',
    description:
      'Varian SKM Filter dari lini PS. Bungsu Bold dengan keseimbangan tembakau matang dan cengkeh ekstra dalam pilihan kemasan isi 12 dan 20 batang.',
    image: '/assets/aistudio/Gemini_Generated_Image_qztgehqztgehqztg_01711eae.jpeg',
    imagePosition: '50% 68%',
    sticksPerPack: 12,
    stickVariantsLabel: '12 / 16 / 20',
    tarMg: 26,
    nicotineMg: 1.7,
    tobaccoOrigin: 'Situbondo & Pamekasan',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 20,
    tastingNotes: ['Tembakau Matang', 'Cengkeh Halus', 'Aroma Bersih'],
    pricingTiers: [
      { label: 'PS. Bungsu Bold (12 Btg)', sticks: 12, retail: 15000, wholesale: 14800, suggestedUser: 17000 },
      { label: 'PS. Bungsu Bold (20 Btg)', sticks: 20, retail: 25000, wholesale: 24800, suggestedUser: 27000 },
    ],
    pricingNote: 'Daftar Harga Resmi Pulung Sejagat (01 Feb 2026)',
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: 'Tersedia dalam kemasan isi 12 dan 20 batang seri PS. Bungsu Bold.',
        totalSticks: 12,
        retailPrice: 15000,
        wholesalePrice: 14800,
        suggestedUserPrice: 17000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (varian isi 12 atau 20 batang) dalam kemasan slop resmi.',
        totalSticks: 120,
        retailPrice: 150000,
        wholesalePrice: 148000,
        suggestedUserPrice: 170000,
      },
    ],
  },
  {
    id: 'ps-bungsu-red-12',
    slug: 'ps-bungsu-red-12',
    name: 'PS. Red Bungsu',
    category: 'Kretek Filter',
    intensity: 'Sedang',
    subtitle: 'SKM Filter · Extra Clove Filter Choice',
    description:
      'Sigaret Kretek Mesin dengan keseimbangan rasa tembakau pilihan dan sentuhan cengkeh hangat yang stabil di setiap hisapan. Tersedia dalam pilihan isi 12 dan 20 batang.',
    image: '/assets/aistudio/Gemini_Generated_Image_qntgkvqntgkvqntg_5389336c.jpeg',
    imagePosition: '50% 76%',
    sticksPerPack: 12,
    stickVariantsLabel: '12 / 16 / 20',
    tarMg: 22,
    nicotineMg: 1.5,
    tobaccoOrigin: 'Jember & Magelang',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 16,
    tastingNotes: ['Cengkeh Seimbang', 'Saus Hangat', 'Tarikan Halus'],
    pricingTiers: [
      { label: 'PS. Red Bungsu (12 Btg)', sticks: 12, retail: 15000, wholesale: 14800, suggestedUser: 17000 },
      { label: 'PS. Red Bungsu (20 Btg)', sticks: 20, retail: 25000, wholesale: 24800, suggestedUser: 27000 },
    ],
    pricingNote: 'Daftar Harga Resmi Pulung Sejagat (01 Feb 2026)',
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: 'Tersedia dalam kemasan isi 12 dan 20 batang SKM filter merah-emas.',
        totalSticks: 12,
        retailPrice: 15000,
        wholesalePrice: 14800,
        suggestedUserPrice: 17000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (varian isi 12 atau 20 batang) menjaga kesegaran aroma cengkeh.',
        totalSticks: 120,
        retailPrice: 150000,
        wholesalePrice: 148000,
        suggestedUserPrice: 170000,
      },
    ],
  },
  {
    id: 'ps-neutral',
    slug: 'ps-neutral',
    name: 'PS. Bungsu Neutral',
    category: 'Kretek Filter',
    intensity: 'Ringan',
    subtitle: 'SKM · Pilihan Isi 12 / 16 / 20 Batang',
    description:
      'Varian resmi Pulung Sejagat seri PS. Bungsu Neutral dalam pilihan kemasan isi 12, 16, dan 20 batang dengan karakter tembakau jernih tanpa rasa getir berlebih, dirancang untuk hisapan ringan dan halus.',
    image: '/assets/aistudio/Gemini_Generated_Image_244b82244b82244b_d4938c34.jpeg',
    imagePosition: '50% 60%',
    sticksPerPack: 12,
    stickVariantsLabel: '12 / 16 / 20',
    tarMg: 14,
    nicotineMg: 1.0,
    tobaccoOrigin: 'Klaten & Wonogiri',
    cloveOrigin: 'Madura, Temanggung & Kudus',
    agingMonths: 12,
    tastingNotes: ['Tembakau Alami', 'Aroma Bersih', 'Tarikan Ringan'],
    pricingTiers: [
      { label: 'PS. Bungsu Neutral (12 Btg)', sticks: 12, suggestedUser: 18000 },
      { label: 'PS. Bungsu Neutral (16 Btg)', sticks: 16, suggestedUser: 24000 },
      { label: 'PS. Bungsu Neutral (20 Btg)', sticks: 20, suggestedUser: 28000 },
    ],
    variants: [
      {
        id: 'pack',
        name: 'Kemasan Bungkus',
        detail: 'Tersedia dalam kemasan isi 12, 16, dan 20 batang seri PS. Bungsu Neutral.',
        totalSticks: 12,
        suggestedUserPrice: 18000,
      },
      {
        id: 'carton',
        name: 'Kemasan Slop',
        detail: '10 bungkus tersegel (varian isi 12, 16, atau 20 batang) dalam kemasan slop resmi.',
        totalSticks: 120,
        suggestedUserPrice: 180000,
      },
    ],
  },
];
