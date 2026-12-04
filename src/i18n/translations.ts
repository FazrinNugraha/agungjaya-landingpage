import type { Locale } from "./utils";

const WA_NUMBER = "6282261018391";

export function buildWaUrl(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const translations = {
  id: {
    seo: {
      homeTitle: "Agungjaya Aluminium | Spesialis Aluminium & Kaca",
      homeDescription:
        "Spesialis kusen, pintu, jendela, partisi kaca & kitchen set aluminium di Jakarta Timur. Rapi, presisi, melayani Jabodetabek.",
      catalogTitle: "Katalog Portofolio",
      catalogDescription:
        "Galeri pemasangan pintu lipat, pintu sliding, partisi kaca, dan kitchen set aluminium Agungjaya Aluminium di Jakarta Timur & Jabodetabek.",
      ogAlt: "Produk aluminium Agungjaya",
      inLanguage: "id-ID",
      ogLocale: "id_ID",
    },
    layout: {
      skipToMain: "Langsung ke konten utama",
      floatingWaLabel: "Konsultasi via WhatsApp",
      floatingWaText:
        "Halo Agungjaya Aluminium, saya ingin konsultasi produk aluminium dan kaca.",
    },
    nav: {
      ariaLabel: "Utama",
      brandAlt: "Logo Agungjaya Aluminium",
      home: "Beranda",
      about: "Tentang Kami",
      catalog: "Katalog",
      faq: "FAQ",
      contact: "Kontak",
      contactButton: "Hubungi Kami",
      openMenuLabel: "Buka menu navigasi",
      closeMenuLabel: "Tutup menu navigasi",
      switchLanguageLabel: "Pilih bahasa",
    },
    footer: {
      navLabel: "Footer",
      groups: [
        {
          title: "Agungjaya",
          links: [
            { label: "Beranda", path: "", hash: "" },
            { label: "Tentang Kami", path: "", hash: "tentang-kami" },
            { label: "Keunggulan", path: "", hash: "keunggulan" },
            { label: "Cara Kerja", path: "", hash: "cara-kerja" },
            { label: "Katalog", path: "katalog", hash: "" },
          ],
        },
        {
          title: "Bantuan",
          links: [
            { label: "Lokasi Workshop", path: "", hash: "lokasi" },
            { label: "FAQ", path: "", hash: "faq" },
            { label: "Hubungi Kami", path: "", hash: "kontak" },
            { label: "Kembali ke atas", path: "", hash: "#top-only" },
          ],
        },
      ],
      contactGroupTitle: "Kontak",
      contactLinks: [
        {
          label: "WhatsApp 0822-6101-8391",
          href: "https://wa.me/6282261018391",
        },
        {
          label: "Peta Google Maps",
          href: "https://www.google.com/maps/search/?api=1&query=Agungjaya+Aluminium+Jl.+Pondok+Bambu+Batas+No.+7+Jakarta+Timur",
        },
        {
          label: "Instagram",
          href: "https://www.instagram.com/agungjaya_aluminiumm?igsh=MWJ0NHhpenRtNXJ0",
        },
        {
          label: "TikTok",
          href: "https://www.tiktok.com/@agungjaya_aluminium",
        },
      ],
      bio: "Spesialis pembuatan dan pemasangan kusen, pintu, jendela, partisi kaca, dan kitchen set aluminium berpengalaman lebih dari 20 tahun.",
      address: "Jl. Pondok Bambu Batas No. 7, Jakarta Timur · Melayani Jabodetabek",
      copyright: "Agungjaya Aluminium. Hak cipta dilindungi.",
    },
    hero: {
      imageAlt:
        "Bengkel Agungjaya Aluminium di Pondok Bambu, Jakarta Timur, tempat perakitan kusen dan pintu aluminium",
      title:
        "Agungjaya Menghadirkan Solusi Aluminium dan Kaca Presisi untuk Hunian Impian Anda",
      subtitle:
        "Wujudkan kusen, pintu, jendela, dan partisi impian bersama tim Agungjaya sekarang!",
      primaryCta: "Mulai Konsultasi",
      waText:
        "Halo Agungjaya Aluminium, saya ingin konsultasi mengenai pembuatan dan pemasangan produk aluminium dan kaca.",
      secondaryCta: "Lihat Katalog",
      stats: [
        { target: 20, suffix: "+", unit: "Tahun", detail: "Pengalaman lapangan" },
        { target: 150, suffix: "+", unit: "Proyek", detail: "Rumah & ruko selesai" },
        { target: 25, suffix: "+", unit: "Model", detail: "Pintu, jendela & kitchen set" },
        {
          target: 12,
          suffix: "k+",
          unit: "Followers",
          detail: "TikTok",
          href: "https://www.tiktok.com/@agungjaya_aluminium",
          ariaLabel: "Buka TikTok Agungjaya Aluminium @agungjaya_aluminium",
        },
      ],
    },
    industries: {
      headingLead: "Setiap ",
      headingHighlight: "Pengerjaan Menyesuaikan Ruang",
      headingTail: " dan Kebutuhan Anda",
      subtitle:
        "Bersama tim profesional dan berpengalaman, Agungjaya memastikan setiap kusen, pintu, dan partisi aluminium memiliki ukuran serta karakter yang sesuai dengan ruang Anda. Setiap detail dikerjakan dengan teliti, menghasilkan hunian yang rapi dan kokoh bertahun-tahun.",
      cardAriaPrefix: "Lihat contoh ",
      cta: "Lihat Katalog Produk",
      cards: [
        {
          id: "pintu-sliding",
          title: "Pintu Sliding",
          alt: "Pintu Sliding aluminium 4 daun putih karya Agungjaya Aluminium",
        },
        {
          id: "kitchen-set",
          title: "Kitchen Set",
          alt: "Kitchen Set aluminium hitam glossy karya Agungjaya Aluminium",
        },
        {
          id: "pintu-lipat",
          title: "Pintu Lipat",
          alt: "Pintu Lipat aluminium hitam matte karya Agungjaya Aluminium",
        },
        {
          id: "partisi-kaca",
          title: "Partisi Kaca",
          alt: "Partisi Kaca buram rangka aluminium karya Agungjaya Aluminium",
        },
      ],
    },
    whoWeAre: {
      headingLead: "Partner Terpercaya untuk ",
      headingHighlight: "Aluminium & Kaca",
      subtitle:
        "Agungjaya Aluminium di Jakarta Timur melayani pembuatan dan pemasangan kusen, pintu, jendela, hingga partisi kaca dengan hasil rapi dan struktur kokoh.",
      pillars: [
        {
          id: "quality",
          title: "Standar Kualitas Tinggi",
          description:
            "Material aluminium dan kaca pilihan yang kokoh, tahan rayap, dan rapi untuk pemakaian jangka panjang.",
        },
        {
          id: "precision",
          title: "Presisi & Akurasi",
          description:
            "Setiap potongan dan sambungan disesuaikan kondisi lapangan agar terpasang rapat tanpa celah.",
        },
        {
          id: "ontime",
          title: "Penyelesaian Tepat Waktu",
          description:
            "Dikerjakan tenaga berpengalaman dengan jadwal pengerjaan yang terukur sesuai kesepakatan.",
        },
      ],
    },
    comparison: {
      headingLead: "Kenapa ",
      headingHighlight: "Agungjaya Aluminium",
      headingTail: "?",
      subtitle:
        "Kami menghadirkan standar pengerjaan yang rapi dan terbuka untuk kebutuhan aluminium dan kaca bangunan Anda.",
      ourTitle: "Agungjaya Aluminium",
      ourPoints: [
        "Harga Transparan",
        "Jaminan Tepat Waktu",
        "Proses Transparan",
        "Garansi Pengerjaan",
      ],
      conventionalTitle: "Layanan Konvensional",
      conventionalPoints: [
        "Over Budget",
        "Keterlambatan Proyek",
        "Komunikasi dan Koordinasi Buruk",
        "Garansi Tidak Efektif",
      ],
    },
    orderFlow: {
      headingLead: "Cara Kerja ",
      headingHighlight: "Agungjaya",
      headingTail: "",
      subtitle:
        "5 langkah mudah dari konsultasi awal hingga terpasang rapi di lokasi Anda.",
      steps: [
        {
          number: "01",
          title: "Konsultasi Model",
          description:
            "Sampaikan kebutuhan ruang, perkiraan ukuran, atau kirim foto referensi model lewat WhatsApp.",
        },
        {
          number: "02",
          title: "Estimasi & Merek",
          description:
            "Terima perkiraan rincian harga beserta pilihan merek profil seperti YKK, Alexindo, Inkalum, atau Dacon.",
        },
        {
          number: "03",
          title: "Survei Lokasi",
          description:
            "Tim kami datang mengukur dimensi bukaan dan kondisi lapangan secara presisi di area Jabodetabek.",
        },
        {
          number: "04",
          title: "DP & Perakitan",
          description:
            "Setelah rincian disepakati dan DP dibayarkan, unit dirakit rapi di workshop dalam 2-3 hari kerja.",
        },
        {
          number: "05",
          title: "Pasang & Pelunasan",
          description:
            "Pemasangan di lokasi umumnya selesai 1 hari hingga presisi, lalu pelunasan dilakukan setelah selesai.",
        },
      ],
    },
    faq: {
      headingLead: "Pertanyaan Yang ",
      headingHighlight: "Sering Ditanyakan",
    },
    location: {
      imageAlt: "Kitchen set aluminium Agungjaya Aluminium di Pondok Bambu, Jakarta Timur",
      headingLead: "Kunjungi Workshop ",
      headingHighlight: "Agungjaya",
      address:
        "Jl. Pondok Bambu Batas No. 7, Pondok Bambu, Jakarta Timur, DKI Jakarta. Melayani konsultasi langsung, pemilihan material, serta survei lokasi area Jabodetabek.",
      cta: "Kunjungi",
    },
    cta: {
      heading: "Hunian Rapi & Presisi Berawal di Sini",
      subtitle:
        "Konsultasikan kebutuhan pintu, jendela, partisi kaca, atau kitchen set bersama tim Agungjaya Aluminium sekarang.",
      buttonLabel: "Mulai Konsultasi",
      waText:
        "Halo Agungjaya Aluminium, saya ingin konsultasi mengenai pembuatan dan pemasangan produk aluminium dan kaca.",
    },
    catalog: {
      backHome: "Kembali ke Beranda",
      headingLead: "Katalog ",
      headingHighlight: "Portofolio",
      subtitle:
        "Koleksi hasil pengerjaan kusen, pintu, jendela, partisi kaca, dan kitchen set aluminium untuk hunian maupun ruang usaha di Jabodetabek.",
      photoSoon: "Foto segera hadir",
      viewDetails: "Lihat Detail",
      customTitle: "Butuh Ukuran atau Model Custom?",
      customSubtitle:
        "Kirimkan foto referensi atau jadwalkan survei lokasi di Jabodetabek untuk menyesuaikan dimensi, warna, dan merek profil aluminium.",
      customCta: "Konsultasi Desain Custom",
      customWaText:
        "Halo Agungjaya Aluminium, saya ingin konsultasi model custom dari halaman katalog.",
      closeModalAria: "Tutup detail produk",
      closeButton: "Tutup",
      modalWaButton: "Tanya Produk Ini via WhatsApp",
      modalWaTemplate:
        'Halo Agungjaya Aluminium, saya tertarik dengan produk "{title}" ({category} - {finish}). Mohon info estimasi harga dan survei lokasi.',
    },
  },
  en: {
    seo: {
      homeTitle: "Agungjaya Aluminium | Aluminium & Glass Specialists",
      homeDescription:
        "Custom aluminium frames, doors, windows, glass partitions & kitchen sets in East Jakarta. Neat, precise, serving Jabodetabek.",
      catalogTitle: "Portfolio Catalog",
      catalogDescription:
        "Gallery of custom bi-fold doors, sliding doors, glass partitions, and aluminium kitchen sets by Agungjaya Aluminium across Jakarta & Jabodetabek.",
      ogAlt: "Agungjaya Aluminium products",
      inLanguage: "en-US",
      ogLocale: "en_US",
    },
    layout: {
      skipToMain: "Skip to main content",
      floatingWaLabel: "Consult via WhatsApp",
      floatingWaText:
        "Hello Agungjaya Aluminium, I would like to consult about aluminium and glass products.",
    },
    nav: {
      ariaLabel: "Primary",
      brandAlt: "Agungjaya Aluminium Logo",
      home: "Home",
      about: "About Us",
      catalog: "Catalog",
      faq: "FAQ",
      contact: "Contact",
      contactButton: "Contact Us",
      openMenuLabel: "Open navigation menu",
      closeMenuLabel: "Close navigation menu",
      switchLanguageLabel: "Select language",
    },
    footer: {
      navLabel: "Footer",
      groups: [
        {
          title: "Agungjaya",
          links: [
            { label: "Home", path: "", hash: "" },
            { label: "About Us", path: "", hash: "tentang-kami" },
            { label: "Why Choose Us", path: "", hash: "keunggulan" },
            { label: "How It Works", path: "", hash: "cara-kerja" },
            { label: "Catalog", path: "katalog", hash: "" },
          ],
        },
        {
          title: "Support",
          links: [
            { label: "Workshop Location", path: "", hash: "lokasi" },
            { label: "FAQ", path: "", hash: "faq" },
            { label: "Contact Us", path: "", hash: "kontak" },
            { label: "Back to top", path: "", hash: "#top-only" },
          ],
        },
      ],
      contactGroupTitle: "Contact",
      contactLinks: [
        {
          label: "WhatsApp +62 822-6101-8391",
          href: "https://wa.me/6282261018391",
        },
        {
          label: "Google Maps",
          href: "https://www.google.com/maps/search/?api=1&query=Agungjaya+Aluminium+Jl.+Pondok+Bambu+Batas+No.+7+Jakarta+Timur",
        },
        {
          label: "Instagram",
          href: "https://www.instagram.com/agungjaya_aluminiumm?igsh=MWJ0NHhpenRtNXJ0",
        },
        {
          label: "TikTok",
          href: "https://www.tiktok.com/@agungjaya_aluminium",
        },
      ],
      bio: "Specialists in fabricating and installing custom aluminium frames, doors, windows, glass partitions, and kitchen sets with over 20 years of workshop experience.",
      address: "Jl. Pondok Bambu Batas No. 7, East Jakarta · Serving Jabodetabek",
      copyright: "Agungjaya Aluminium. All rights reserved.",
    },
    hero: {
      imageAlt:
        "Agungjaya Aluminium workshop in Pondok Bambu, East Jakarta, assembling custom aluminium frames and doors",
      title:
        "Agungjaya Delivers Precision Aluminium and Glass Solutions for Your Dream Home",
      subtitle:
        "Build custom frames, doors, windows, and glass partitions with the Agungjaya team today.",
      primaryCta: "Start Consultation",
      waText:
        "Hello Agungjaya Aluminium, I would like to consult about fabricating and installing aluminium and glass products.",
      secondaryCta: "View Catalog",
      stats: [
        { target: 20, suffix: "+", unit: "Years", detail: "Field experience" },
        { target: 150, suffix: "+", unit: "Projects", detail: "Homes & shops completed" },
        { target: 25, suffix: "+", unit: "Models", detail: "Doors, windows & kitchen sets" },
        {
          target: 12,
          suffix: "k+",
          unit: "Followers",
          detail: "TikTok",
          href: "https://www.tiktok.com/@agungjaya_aluminium",
          ariaLabel: "Visit Agungjaya Aluminium TikTok @agungjaya_aluminium",
        },
      ],
    },
    industries: {
      headingLead: "Every ",
      headingHighlight: "Build Fits Your Space",
      headingTail: " and Requirements",
      subtitle:
        "With an experienced fabrication team, Agungjaya ensures every aluminium frame, door, and partition matches your exact dimensions and interior style. Every detail is crafted carefully for a neat, durable finish that lasts for years.",
      cardAriaPrefix: "View examples of ",
      cta: "View Product Catalog",
      cards: [
        {
          id: "pintu-sliding",
          title: "Sliding Doors",
          alt: "4-panel white aluminium sliding door by Agungjaya Aluminium",
        },
        {
          id: "kitchen-set",
          title: "Kitchen Sets",
          alt: "Glossy black aluminium kitchen set by Agungjaya Aluminium",
        },
        {
          id: "pintu-lipat",
          title: "Bi-Fold Doors",
          alt: "Matte black aluminium bi-fold door by Agungjaya Aluminium",
        },
        {
          id: "partisi-kaca",
          title: "Glass Partitions",
          alt: "Frosted sliding glass partition with aluminium frame by Agungjaya Aluminium",
        },
      ],
    },
    whoWeAre: {
      headingLead: "Your Trusted Partner for ",
      headingHighlight: "Aluminium & Glass",
      subtitle:
        "Agungjaya Aluminium in East Jakarta fabricates and installs frames, doors, windows, and glass partitions with neat craftsmanship and durable structures.",
      pillars: [
        {
          id: "quality",
          title: "High Quality Standards",
          description:
            "Selected aluminium profiles and glass built to stay sturdy, termite-proof, and clean over long-term use.",
        },
        {
          id: "precision",
          title: "Precision & Accuracy",
          description:
            "Every cut and joint is measured against on-site conditions for a tight, gap-free installation.",
        },
        {
          id: "ontime",
          title: "On-Time Completion",
          description:
            "Handled by seasoned installers with a clear, reliable schedule matched to your agreement.",
        },
      ],
    },
    comparison: {
      headingLead: "Why Choose ",
      headingHighlight: "Agungjaya Aluminium",
      headingTail: "?",
      subtitle:
        "We uphold clean workmanship and transparent service for every aluminium and glass need.",
      ourTitle: "Agungjaya Aluminium",
      ourPoints: [
        "Transparent Pricing",
        "On-Time Guarantee",
        "Clear Process",
        "Workmanship Warranty",
      ],
      conventionalTitle: "Conventional Contractors",
      conventionalPoints: [
        "Over Budget",
        "Project Delays",
        "Poor Communication & Coordination",
        "Unreliable Warranty",
      ],
    },
    orderFlow: {
      headingLead: "How ",
      headingHighlight: "Agungjaya",
      headingTail: " Works",
      subtitle:
        "5 clear steps from initial consultation to neat installation at your site.",
      steps: [
        {
          number: "01",
          title: "Model Consultation",
          description:
            "Share your space needs, approximate dimensions, or reference photos with us via WhatsApp.",
        },
        {
          number: "02",
          title: "Estimate & Profile Brands",
          description:
            "Receive an itemized cost estimate along with profile choices such as YKK, Alexindo, Inkalum, or Dacon.",
        },
        {
          number: "03",
          title: "On-Site Survey",
          description:
            "Our team visits your property across Jabodetabek to take exact opening measurements and inspect site conditions.",
        },
        {
          number: "04",
          title: "Down Payment & Assembly",
          description:
            "Once specs and down payment are confirmed, units are neatly fabricated at our workshop within 2-3 business days.",
        },
        {
          number: "05",
          title: "Installation & Final Payment",
          description:
            "On-site installation typically finishes in 1 day with precise alignment, followed by final payment upon completion.",
        },
      ],
    },
    faq: {
      headingLead: "Frequently ",
      headingHighlight: "Asked Questions",
    },
    location: {
      imageAlt: "Aluminium kitchen set by Agungjaya Aluminium in Pondok Bambu, East Jakarta",
      headingLead: "Visit ",
      headingHighlight: "Agungjaya Workshop",
      address:
        "Jl. Pondok Bambu Batas No. 7, Pondok Bambu, East Jakarta, DKI Jakarta. Open for direct consultation, profile selection, and site surveys across Jabodetabek.",
      cta: "Directions",
    },
    cta: {
      heading: "A Neat, Precise Space Starts Here",
      subtitle:
        "Consult with the Agungjaya Aluminium team today for doors, windows, glass partitions, or kitchen sets.",
      buttonLabel: "Start Consultation",
      waText:
        "Hello Agungjaya Aluminium, I would like to consult about fabricating and installing aluminium and glass products.",
    },
    catalog: {
      backHome: "Back to Home",
      headingLead: "Portfolio ",
      headingHighlight: "Catalog",
      subtitle:
        "Completed custom aluminium frames, doors, windows, glass partitions, and kitchen sets for homes and commercial spaces across Jabodetabek.",
      photoSoon: "Photo coming soon",
      viewDetails: "View Details",
      customTitle: "Need Custom Dimensions or Models?",
      customSubtitle:
        "Send us a reference photo or book an on-site survey in Jabodetabek to customize sizing, finishes, and aluminium profile brands.",
      customCta: "Consult Custom Design",
      customWaText:
        "Hello Agungjaya Aluminium, I would like to consult about a custom model from your catalog page.",
      closeModalAria: "Close product details",
      closeButton: "Close",
      modalWaButton: "Ask About This Product via WhatsApp",
      modalWaTemplate:
        'Hello Agungjaya Aluminium, I am interested in "{title}" ({category} - {finish}). Could you share a price estimate and site survey info?',
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return translations[locale];
}
