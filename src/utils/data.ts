import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/utils";

export type ProductCategory =
  | "pintu-sliding"
  | "kitchen-set"
  | "pintu-lipat"
  | "partisi-kaca"
  | "jendela";

export interface ProductItem {
  title: string;
  description: string;
  category: ProductCategory;
  categoryLabel: string;
  finish: string;
  image: ImageMetadata | null;
  previewImage: ImageMetadata | null;
}

export interface FAQItem {
  question: string;
  answer: string;
}

const faqsByLocale: Record<Locale, FAQItem[]> = {
  id: [
    {
      question: "Bagaimana cara melakukan pemesanan?",
      answer:
        "Anda bisa menghubungi kami melalui WhatsApp, Instagram, atau TikTok yang tersedia di bagian bawah halaman ini. Tim kami akan melakukan survei lokasi, memberikan estimasi harga, dan memulai proses pengerjaan setelah kesepakatan.",
    },
    {
      question: "Apakah melayani area di luar Jabodetabek?",
      answer:
        "Saat ini kami fokus melayani area Jabodetabek dan sekitarnya. Untuk proyek di luar area tersebut, silakan hubungi kami terlebih dahulu untuk membahas kemungkinan pengerjaan dan biaya tambahan yang mungkin berlaku.",
    },
    {
      question: "Apa saja jenis produk aluminium yang tersedia?",
      answer:
        "Kami menyediakan berbagai produk aluminium premium meliputi pintu lipat, jendela geser, pintu utama, partisi kaca, kitchen set, sliding door swing, dan lain-lain. Setiap produk tersedia dalam berbagai model dan warna sesuai kebutuhan desain rumah Anda.",
    },
    {
      question: "Berapa lama proses pengerjaan dari pemesanan hingga pemasangan?",
      answer:
        "Proses pengerjaan umumnya memakan waktu 2-3 hari untuk perakitan dan 1 hari untuk pemasangan, dan bisa menyesuaikan volume pesanan. Estimasi waktu akan kami informasikan saat konsultasi awal.",
    },
    {
      question: "Apa saja merk aluminium yang tersedia?",
      answer:
        "Kami menyediakan berbagai merek aluminium seperti YKK, Alexindo, Inkalum, Alutama, Dacon, Forta, dan lainnya.",
    },
    {
      question: "Bagaimana sistem pembayarannya?",
      answer:
        "Sistem pembayaran kami biasanya melalui DP (Uang Muka) sebagai tanda jadi setelah survei dan kesepakatan, kemudian pelunasan dilakukan setelah proses pemasangan selesai. Kami menerima pembayaran via transfer bank maupun tunai.",
    },
    {
      question: "Apakah bisa request desain custom sesuai keinginan?",
      answer:
        "Tentu saja! Kami menerima pesanan custom untuk semua jenis produk. Kami mempersilakan Anda mengirimkan referensi gambar atau model yang diinginkan saat konsultasi, sehingga tim kami dapat menyesuaikan dengan kebutuhan Anda.",
    },
  ],
  en: [
    {
      question: "How do I place an order?",
      answer:
        "You can reach us via WhatsApp, Instagram, or TikTok linked at the bottom of this page. Our team will schedule a site survey, prepare a price estimate, and begin fabrication once everything is agreed.",
    },
    {
      question: "Do you serve areas outside Jabodetabek?",
      answer:
        "Currently we focus on Jabodetabek and surrounding areas. For projects outside the region, feel free to contact us first to discuss feasibility and any applicable mobilization costs.",
    },
    {
      question: "What types of aluminium products do you fabricate?",
      answer:
        "We fabricate a wide range of custom aluminium work including bi-fold doors, sliding windows, main doors, glass partitions, kitchen sets, sliding-swing doors, and more, tailored to your preferred style and color.",
    },
    {
      question: "How long does fabrication and installation take?",
      answer:
        "Fabrication typically takes 2-3 business days at our workshop and 1 day for on-site installation, depending on project volume. A specific timeline will be shared during consultation.",
    },
    {
      question: "Which aluminium profile brands do you offer?",
      answer:
        "We supply trusted aluminium profile brands such as YKK, Alexindo, Inkalum, Alutama, Dacon, Forta, and others based on your specification and budget.",
    },
    {
      question: "How does the payment process work?",
      answer:
        "Payment typically starts with a down payment after the site survey and final agreement, with the remaining balance settled after installation is completed. Both bank transfer and cash are accepted.",
    },
    {
      question: "Can I request a custom design?",
      answer:
        "Yes! All of our products can be customized. Simply share reference photos or design ideas during consultation so our team can match your exact dimensions and layout.",
    },
  ],
};

/**
 * Muat hanya foto preview produk WebP (`*-preview.webp`) secara eager
 * agar foto sumber mentah tidak ikut masuk ke graf build.
 */
const productImageModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/products/*-preview.webp",
  { eager: true }
);

function resolveProductImage(file: string): ImageMetadata | null {
  if (!file) return null;
  return productImageModules[`../assets/products/${file}`]?.default ?? null;
}

const rawProducts: Array<{
  category: ProductCategory;
  image: string;
  previewImage?: string;
  id: {
    title: string;
    description: string;
    categoryLabel: string;
    finish: string;
  };
  en: {
    title: string;
    description: string;
    categoryLabel: string;
    finish: string;
  };
}> = [
  {
    category: "pintu-sliding",
    image: "sliding-swing-pintu-utama.webp",
    previewImage: "sliding-swing-pintu-utama-preview.webp",
    id: {
      title: "Sliding Swing & Pintu Utama",
      description: "Set tiga daun dengan pintu kaca sliding swing di kiri, pintu utama ayun di kanan, dan kaca tetap di atas.",
      categoryLabel: "Pintu Sliding Swing",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Sliding Swing & Entry Door",
      description: "A three-leaf set with sliding swing glass doors on the left, a hinged entry door on the right, and fixed glazing above.",
      categoryLabel: "Sliding Swing Doors",
      finish: "Black Aluminium",
    },
  },
  {
    category: "kitchen-set",
    image: "lemari-bawah-tangga-kaca.webp",
    previewImage: "lemari-bawah-tangga-kaca-preview.webp",
    id: {
      title: "Lemari Bawah Tangga Kaca",
      description: "Lemari mengikuti kemiringan tangga dan menyatu dengan lemari pakaian berpintu kaca serta rak di dalamnya.",
      categoryLabel: "Lemari Aluminium",
      finish: "Aluminium Hitam · Kaca",
    },
    en: {
      title: "Under-Stair Glass Wardrobe",
      description: "Under-stair storage connects to a glass-fronted wardrobe with interior shelves.",
      categoryLabel: "Aluminium Cabinets",
      finish: "Black Aluminium · Glass",
    },
  },
  {
    category: "jendela",
    image: "jendela-swing-3-daun.webp",
    previewImage: "jendela-swing-3-daun-preview.webp",
    id: {
      title: "Jendela Swing 3 Daun",
      description: "Jendela aluminium hitam dengan tiga daun ayun berkisi dan tiga bidang kaca tetap di atasnya.",
      categoryLabel: "Jendela",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "3-Sash Aluminium Casement Window",
      description: "A black aluminium window with three gridded casement sashes and three fixed transom panes above.",
      categoryLabel: "Windows",
      finish: "Black Aluminium",
    },
  },
  {
    category: "partisi-kaca",
    image: "partisi-kaca-kantor.webp",
    previewImage: "partisi-kaca-kantor-preview.webp",
    id: {
      title: "Partisi Kaca Kantor",
      description: "Sekat kantor berbingkai aluminium hitam dengan kaca bening di atas dan kaca buram bergaris di bagian bawah untuk privasi.",
      categoryLabel: "Partisi Kaca",
      finish: "Aluminium Hitam · Kaca Buram",
    },
    en: {
      title: "Office Glass Partition",
      description: "A black aluminium-framed office divider with clear upper glazing and striped frosted glass below for privacy.",
      categoryLabel: "Glass Partitions",
      finish: "Black Aluminium · Frosted Glass",
    },
  },
  {
    category: "pintu-sliding",
    image: "set-pintu-jendela-sliding-dapur.webp",
    previewImage: "set-pintu-jendela-sliding-dapur-preview.webp",
    id: {
      title: "Set Pintu & Jendela Sliding Dapur",
      description: "Set aluminium hitam dengan jendela geser dua daun, pintu geser berpanel solid di bawah, dan kaca mati di atas.",
      categoryLabel: "Pintu & Jendela Sliding",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Kitchen Sliding Door & Window Set",
      description: "A black aluminium set with a two-sash sliding window, a sliding door with a solid lower panel, and fixed upper glazing.",
      categoryLabel: "Sliding Doors & Windows",
      finish: "Black Aluminium",
    },
  },
  {
    category: "pintu-sliding",
    image: "sliding-swing-4pintu.webp",
    previewImage: "sliding-swing-4pintu-preview.webp",
    id: {
      title: "Pintu Aluminium Sliding Swing 4 Daun",
      description:
        "Sistem empat daun yang bisa digeser dan dibuka lebar penuh, dilengkapi bovenlight di atasnya agar cahaya masuk dari dua arah. Pilihan premium untuk ruang yang butuh fleksibilitas tinggi.",
      categoryLabel: "Pintu Sliding",
      finish: "Putih Powder Coat",
    },
    en: {
      title: "4-Panel Sliding Swing Door",
      description:
        "A four-panel sliding and swing door system topped with fixed transom windows to maximize natural light and wide-open room access.",
      categoryLabel: "Sliding Doors",
      finish: "White Powder Coat",
    },
  },
  {
    category: "jendela",
    image: "set-pintu-kupu-kupu.webp",
    previewImage: "set-pintu-kupu-kupu-preview.webp",
    id: {
      title: "Set Pintu Kupu-Kupu Aluminium",
      description: "Set pintu utama dua daun dengan lebar berbeda, aksen garis metal, dan jendela ramping di kedua sisi.",
      categoryLabel: "Jendela & Pintu",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Aluminium Double Door and Side Window Set",
      description: "An unequal-leaf double entrance door with metal accents and a narrow window on either side.",
      categoryLabel: "Windows & Doors",
      finish: "Black Aluminium",
    },
  },
  {
    category: "kitchen-set",
    image: "kitchen-set.webp",
    previewImage: "kitchen-set-preview.webp",
    id: {
      title: "Kitchen Set Aluminium",
      description:
        "Kabinet kitchen set aluminium dengan finishing hitam glossy. Ukuran dan tata letak kabinet dapat disesuaikan dengan dapur, serta permukaannya mudah dibersihkan.",
      categoryLabel: "Kitchen Set",
      finish: "Hitam Glossy",
    },
    en: {
      title: "Aluminium Kitchen Set",
      description:
        "Glossy black aluminium kitchen cabinets with easy-to-clean surfaces. Cabinet dimensions and layout can be customized to the kitchen.",
      categoryLabel: "Kitchen Sets",
      finish: "Glossy Black",
    },
  },
  {
    category: "pintu-lipat",
    image: "pintu-lipat.webp",
    previewImage: "pintu-lipat-preview.webp",
    id: {
      title: "Pintu Lipat Aluminium",
      description:
        "Pintu lipat dengan rangka aluminium hitam matte dan panel bermotif. Daun pintu melipat untuk membuka akses yang lebar, cocok untuk penghubung ruang atau teras.",
      categoryLabel: "Pintu Lipat",
      finish: "Hitam Matte",
    },
    en: {
      title: "Aluminium Bi-Fold Door",
      description:
        "A space-saving folding door that opens wide completely. Sleek matte black aluminium framing creates the sought-after modern industrial look.",
      categoryLabel: "Bi-Fold Doors",
      finish: "Matte Black",
    },
  },
  {
    category: "jendela",
    image: "set-pintu-double-putih.webp",
    previewImage: "set-pintu-double-putih-preview.webp",
    id: {
      title: "Set Pintu Double Putih",
      description: "Set pintu putih dua daun dengan kaca vertikal dan jendela samping.",
      categoryLabel: "Jendela & Pintu",
      finish: "Aluminium Putih",
    },
    en: {
      title: "White Double Door Set",
      description: "A white double door set with narrow vertical glazing and windows on both sides.",
      categoryLabel: "Windows & Doors",
      finish: "White Aluminium",
    },
  },
  {
    category: "partisi-kaca",
    image: "partisi-kaca-shower.webp",
    previewImage: "partisi-kaca-shower-preview.webp",
    id: {
      title: "Partisi Kaca Shower",
      description: "Pembatas area shower dari kaca bening dengan kisi aluminium hitam.",
      categoryLabel: "Partisi Kaca",
      finish: "Aluminium Hitam · Kaca Bening",
    },
    en: {
      title: "Glass Shower Screen",
      description: "A clear glass shower screen with a black aluminium grid.",
      categoryLabel: "Glass Partitions",
      finish: "Black Aluminium · Clear Glass",
    },
  },
  {
    category: "pintu-sliding",
    image: "sliding-swing-spandrel-ornamen.webp",
    previewImage: "sliding-swing-spandrel-ornamen-preview.webp",
    id: {
      title: "Sliding Swing Spandrel Mix Kaca Ornamen",
      description: "Pintu sliding swing dengan kaca berkisi di bagian atas dan panel spandrel solid di bagian bawah.",
      categoryLabel: "Pintu Sliding Swing",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Sliding Swing Door with Spandrel and Decorative Glass",
      description: "A sliding swing door with decorative grid glazing above and solid spandrel panels below.",
      categoryLabel: "Sliding Swing Doors",
      finish: "Black Aluminium",
    },
  },
  {
    category: "pintu-sliding",
    image: "sliding-swing-3-daun.webp",
    previewImage: "sliding-swing-3-daun-preview.webp",
    id: {
      title: "Pintu Sliding Swing 3 Daun",
      description: "Tiga daun pintu aluminium berbingkai hitam dengan kaca berkisi dan gagang tarik pada daun terdepan.",
      categoryLabel: "Pintu Sliding Swing",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "3-Leaf Sliding Swing Door",
      description: "A three-leaf sliding swing door with black aluminium frames, grid glazing, and a pull handle on the leading leaf.",
      categoryLabel: "Sliding Swing Doors",
      finish: "Black Aluminium",
    },
  },
  {
    category: "jendela",
    image: "set-pintu-double-hitam.webp",
    previewImage: "set-pintu-double-hitam-preview.webp",
    id: {
      title: "Set Pintu Double Hitam",
      description: "Pintu dua daun hitam dengan jendela jungkit di kedua sisi dan panel kaca di atas.",
      categoryLabel: "Jendela & Pintu",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Black Double Door Set",
      description: "A black double door with an awning window on either side and transom glazing above.",
      categoryLabel: "Windows & Doors",
      finish: "Black Aluminium",
    },
  },
  {
    category: "pintu-sliding",
    image: "pintu-sliding-tumpuk.webp",
    previewImage: "pintu-sliding-tumpuk-preview.webp",
    id: {
      title: "Pintu Sliding Tumpuk Aluminium",
      description: "Pintu kaca berbingkai aluminium hitam dengan daun yang bergeser dan berkumpul di satu sisi bukaan.",
      categoryLabel: "Pintu Sliding",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Stacking Aluminium Sliding Door",
      description: "A black aluminium-framed glass door with panels that slide and gather at one side of the opening.",
      categoryLabel: "Sliding Doors",
      finish: "Black Aluminium",
    },
  },
  {
    category: "kitchen-set",
    image: "pintu-bawah-tangga.webp",
    previewImage: "pintu-bawah-tangga-preview.webp",
    id: {
      title: "Lemari Aluminium Bawah Tangga Custom",
      description:
        "Lemari penyimpanan aluminium yang dibuat mengikuti bentuk dan dimensi area bawah tangga. Desain custom membantu memanfaatkan ruang penyimpanan yang tersedia.",
      categoryLabel: "Kitchen Set",
      finish: "Custom Finish",
    },
    en: {
      title: "Custom Under-Stair Cabinet",
      description:
        "Enclosed aluminium storage customized to the dimensions and shape of an under-stair space.",
      categoryLabel: "Kitchen Sets",
      finish: "Custom Finish",
    },
  },
  {
    category: "pintu-sliding",
    image: "sliding-door-ornamen.webp",
    previewImage: "sliding-door-ornamen-preview.webp",
    id: {
      title: "Pintu Sliding Aluminium 4 Daun Ornamen",
      description:
        "Empat panel pintu geser berjejer rapi dengan motif grid putih, sehingga saat dibuka sepenuhnya, teras dan ruang tamu menyatu menjadi satu area yang lapang dan penuh cahaya.",
      categoryLabel: "Pintu Sliding",
      finish: "Putih Powder Coat",
    },
    en: {
      title: "4-Panel Decorative Sliding Door",
      description:
        "Four neatly aligned glass grid sliding panels that merge your terrace and living space into one bright, open area when opened wide.",
      categoryLabel: "Sliding Doors",
      finish: "White Powder Coat",
    },
  },
  {
    category: "pintu-sliding",
    image: "sliding-swing-kaca-mati.webp",
    previewImage: "sliding-swing-kaca-mati-preview.webp",
    id: {
      title: "Pintu Sliding Swing dengan Kaca Mati",
      description: "Pintu sliding swing rangka aluminium putih dengan kaca gelap berkisi dan panel kaca mati di bagian atas.",
      categoryLabel: "Pintu Sliding",
      finish: "Aluminium Putih",
    },
    en: {
      title: "Sliding Swing Door with Fixed Glazing",
      description: "A white aluminium sliding swing door with dark grid glazing and fixed glass panels above.",
      categoryLabel: "Sliding Doors",
      finish: "White Aluminium",
    },
  },
  {
    category: "jendela",
    image: "pintu-jendela.webp",
    previewImage: "pintu-jendela-preview.webp",
    id: {
      title: "Kusen Aluminium Pintu & Jendela Kombinasi",
      description:
        "Kusen aluminium hitam matte yang menggabungkan jendela kaca bening lebar dan pintu kaca buram dalam satu rangka. Cocok untuk bukaan yang membutuhkan cahaya serta privasi.",
      categoryLabel: "Jendela & Pintu",
      finish: "Hitam Matte",
    },
    en: {
      title: "Combined Door & Window Unit",
      description:
        "Two functions in a single rigid frame: a wide clear-glass window alongside a frosted glass door for privacy, finished in contemporary matte black.",
      categoryLabel: "Windows & Doors",
      finish: "Matte Black",
    },
  },
  {
    category: "kitchen-set",
    image: "kitchen-set-minimalis.webp",
    previewImage: "kitchen-set-minimalis-preview.webp",
    id: {
      title: "Kitchen Set Minimalis",
      description: "Kabinet bawah aluminium hitam dengan tiga pintu beralur dan pegangan perak.",
      categoryLabel: "Kitchen Set",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Minimalist Kitchen Cabinet",
      description: "A black aluminium base cabinet with three grooved doors and silver pulls.",
      categoryLabel: "Kitchen Sets",
      finish: "Black Aluminium",
    },
  },
  {
    category: "pintu-sliding",
    image: "pintu-jendelasliding.webp",
    previewImage: "pintu-jendelasliding-preview.webp",
    id: {
      title: "Pintu & Jendela Sliding Aluminium",
      description:
        "Pintu dan jendela geser tiga panel dengan motif grid hitam dan kaca lebar. Model ini cocok untuk penghubung ruang yang membutuhkan cahaya dan bukaan geser.",
      categoryLabel: "Pintu Sliding",
      finish: "Hitam Matte",
    },
    en: {
      title: "Sliding Door & Window Set",
      description:
        "Three large sliding glass panels with black grid framing, suitable for connecting rooms while maintaining natural light.",
      categoryLabel: "Sliding Doors",
      finish: "Matte Black",
    },
  },
  {
    category: "jendela",
    image: "pintu-double-ornamen.webp",
    previewImage: "pintu-double-ornamen-preview.webp",
    id: {
      title: "Pintu Double Ornamen Kaca",
      description:
        "Pintu double daun dengan motif grid kaca yang menciptakan permainan cahaya indah di dalam ruangan. Finishing hitam matte elegan tanpa terkesan berat, pilihan tepat untuk pintu belakang atau ruang santai.",
      categoryLabel: "Jendela & Pintu",
      finish: "Hitam Matte",
    },
    en: {
      title: "Double Grid Glass Door",
      description:
        "French-style double glass doors framed in slim matte black aluminium, brightening interior rooms cleanly for patios or family spaces.",
      categoryLabel: "Windows & Doors",
      finish: "Matte Black",
    },
  },
  {
    category: "partisi-kaca",
    image: "pintu-kacaes.webp",
    previewImage: "pintu-kacaes-preview.webp",
    id: {
      title: "Pintu Kaca Sandblast Double",
      description:
        "Kaca sandblast dua daun yang menyaring pandangan namun tetap mengalirkan cahaya lembut ke dalam ruangan. Handle bar hitam memanjang di tengah menjadi aksen desain yang menarik.",
      categoryLabel: "Partisi Kaca",
      finish: "Kaca Sandblast",
    },
    en: {
      title: "Double Sandblasted Glass Door",
      description:
        "Dual-leaf frosted sandblasted glass doors that soften sightlines while letting ambient light flow through, accented with tall matte black pull bars.",
      categoryLabel: "Glass Partitions",
      finish: "Sandblasted Glass",
    },
  },
  {
    category: "partisi-kaca",
    image: "pintu-partisikaca.webp",
    previewImage: "pintu-partisikaca-preview.webp",
    id: {
      title: "Pintu Sliding Kaca Buram",
      description:
        "Partisi tiga panel kaca buram dengan sistem geser pada rel atas. Model ini membantu menjaga privasi dan memungkinkan bukaan antara ruang tamu dan ruang makan.",
      categoryLabel: "Partisi Kaca",
      finish: "Kaca Buram & Rel Atas",
    },
    en: {
      title: "Frosted Glass Sliding Partition",
      description:
        "Three frosted glass panels on an overhead track that provide privacy when closed and seamlessly open up adjoining living and dining rooms.",
      categoryLabel: "Glass Partitions",
      finish: "Frosted Glass & Top Track",
    },
  },
  {
    category: "jendela",
    image: "jendela-jungkit-kaca-mati.webp",
    previewImage: "jendela-jungkit-kaca-mati-preview.webp",
    id: {
      title: "Jendela Jungkit Kaca Mati",
      description: "Jendela aluminium hitam tiga bidang dengan dua daun jungkit di samping, panel kaca mati di tengah, dan kaca atas.",
      categoryLabel: "Jendela",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Awning & Fixed Glass Window",
      description: "A three-bay black aluminium window with two awning sashes on the sides, a fixed center glass panel, and upper transom glazing.",
      categoryLabel: "Windows",
      finish: "Black Aluminium",
    },
  },
  {
    category: "pintu-sliding",
    image: "pintu-geser-kaca-ornamen.webp",
    previewImage: "pintu-geser-kaca-ornamen-preview.webp",
    id: {
      title: "Pintu Geser Kaca Ornamen",
      description: "Pintu geser satu daun dengan rangka putih, kaca bertekstur, dan kisi kotak.",
      categoryLabel: "Pintu Sliding",
      finish: "Aluminium Putih",
    },
    en: {
      title: "Decorative Glass Sliding Door",
      description: "A single sliding door with a white frame, textured glass, and a rectangular grid.",
      categoryLabel: "Sliding Doors",
      finish: "White Aluminium",
    },
  },
  {
    category: "pintu-sliding",
    image: "sliding-swing-2pintu.webp",
    previewImage: "sliding-swing-2pintu-preview.webp",
    id: {
      title: "Pintu Aluminium Sliding Swing 1 Daun",
      description:
        "Pintu aluminium satu daun dengan sistem geser dan ayun. Kaca motif grid pada rangka putih powder coat melengkapi desain interior rumah.",
      categoryLabel: "Pintu Sliding",
      finish: "Putih Powder Coat",
    },
    en: {
      title: "Single-Leaf Sliding Swing Door",
      description:
        "Dual-action door that both slides and swings open for flexible access. Crisp white powder-coat grid glass fits seamlessly into modern interiors.",
      categoryLabel: "Sliding Doors",
      finish: "White Powder Coat",
    },
  },
  {
    category: "jendela",
    image: "jendela-swing-ornamen.webp",
    previewImage: "jendela-swing-ornamen-preview.webp",
    id: {
      title: "Jendela Aluminium Swing 2 Daun",
      description: "Jendela aluminium berkisi dengan dua daun ayun di sisi kiri dan kanan serta satu bidang kaca di tengah.",
      categoryLabel: "Jendela & Pintu",
      finish: "Hitam Matte",
    },
    en: {
      title: "2-Sash Aluminium Casement Window",
      description: "A gridded aluminium window with two side casement sashes and a centre glazed section.",
      categoryLabel: "Windows & Doors",
      finish: "Matte Black",
    },
  },
  {
    category: "jendela",
    image: "pintu-utama.webp",
    previewImage: "pintu-utama-preview.webp",
    id: {
      title: "Pintu Utama Solid Aluminium",
      description:
        "Pintu utama aluminium dengan panel solid datar dan finishing hitam matte. Model minimalis dapat disesuaikan dengan ukuran bukaan pintu rumah.",
      categoryLabel: "Jendela & Pintu",
      finish: "Hitam Matte Solid",
    },
    en: {
      title: "Solid Aluminium Main Door",
      description:
        "A minimalist solid aluminium main door with a flat panel and matte black finish. Dimensions can be matched to the entrance opening.",
      categoryLabel: "Windows & Doors",
      finish: "Solid Matte Black",
    },
  },
  {
    category: "pintu-sliding",
    image: "sliding-2pintu.webp",
    previewImage: "sliding-2pintu-preview.webp",
    id: {
      title: "Pintu Sliding Aluminium 2 Daun Coklat",
      description:
        "Frame coklat tembaga yang hangat bertemu kaca bening full tinggi, kombinasi yang tak terduga namun sangat serasi. Membuat ruang terasa lebih tinggi dan bernilai saat sorotan lampu menyentuh permukaannya.",
      categoryLabel: "Pintu Sliding",
      finish: "Coklat Tembaga",
    },
    en: {
      title: "2-Panel Copper Brown Sliding Door",
      description:
        "Warm copper-brown anodized framing paired with full-height clear glass makes ceilings feel taller and brings refined warmth to modern interiors.",
      categoryLabel: "Sliding Doors",
      finish: "Copper Brown",
    },
  },
  {
    category: "jendela",
    image: "jendela-sliding-dapur.webp",
    previewImage: "jendela-sliding-dapur-preview.webp",
    id: {
      title: "Jendela Sliding Dapur",
      description: "Jendela geser dua panel berbingkai hitam dengan bentuk rendah dan memanjang untuk dapur minimalis.",
      categoryLabel: "Jendela",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Kitchen Sliding Window",
      description: "A low, wide two-panel sliding window with a black frame for compact kitchens.",
      categoryLabel: "Windows",
      finish: "Black Aluminium",
    },
  },
  {
    category: "jendela",
    image: "pintu-expanda.webp",
    previewImage: "pintu-expanda-preview.webp",
    id: {
      title: "Pintu Expanda / Kasa",
      description:
        "Pintu kasa Expanda dengan rangka aluminium putih dan jaring bermotif bunga. Membantu ventilasi sambil mengurangi masuknya serangga.",
      categoryLabel: "Jendela & Pintu",
      finish: "Putih Powder Coat",
    },
    en: {
      title: "Security Screen Door",
      description:
        "An aluminium screen door with white powder-coated framing and decorative mesh, designed to allow ventilation while helping keep insects out.",
      categoryLabel: "Windows & Doors",
      finish: "White Powder Coat",
    },
  },
  {
    category: "jendela",
    image: "pintu-aluminium-spandrel.webp",
    previewImage: "pintu-aluminium-spandrel-preview.webp",
    id: {
      title: "Pintu Aluminium Spandrel",
      description: "Pintu ayun aluminium hitam dengan panel spandrel bergaris horizontal.",
      categoryLabel: "Jendela & Pintu",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Spandrel Aluminium Door",
      description: "A black aluminium swing door with horizontal spandrel panels.",
      categoryLabel: "Windows & Doors",
      finish: "Black Aluminium",
    },
  },
  {
    category: "jendela",
    image: "pintu-aluminium-acp.webp",
    previewImage: "pintu-aluminium-acp-preview.webp",
    id: {
      title: "Pintu Aluminium ACP",
      description: "Pintu ayun aluminium putih dengan panel ACP polos dan gagang tuas.",
      categoryLabel: "Jendela & Pintu",
      finish: "Aluminium Putih",
    },
    en: {
      title: "ACP Aluminium Door",
      description: "A white aluminium swing door with a plain ACP panel and lever handle.",
      categoryLabel: "Windows & Doors",
      finish: "White Aluminium",
    },
  },
  {
    category: "jendela",
    image: "jendela-sliding-hitam.webp",
    previewImage: "jendela-sliding-hitam-preview.webp",
    id: {
      title: "Jendela Sliding Hitam",
      description: "Jendela geser aluminium hitam dengan kaca bening dan pegangan berkunci.",
      categoryLabel: "Jendela",
      finish: "Aluminium Hitam",
    },
    en: {
      title: "Black Sliding Window",
      description: "A black aluminium sliding window with clear glass and locking handles.",
      categoryLabel: "Windows",
      finish: "Black Aluminium",
    },
  },
  {
    category: "jendela",
    image: "jendela-jungkit.webp",
    previewImage: "jendela-jungkit-preview.webp",
    id: {
      title: "Jendela Aluminium Jungkit / Awning",
      description:
        "Jendela aluminium dua panel dengan sistem bukaan jungkit dan ornamen grid hitam. Model ini dapat membantu ventilasi sambil menahan sebagian tampias hujan.",
      categoryLabel: "Jendela & Pintu",
      finish: "Hitam Matte",
    },
    en: {
      title: "Aluminium Awning Window",
      description:
        "A two-panel aluminium awning window with decorative black grid framing. The outward-opening design allows ventilation and can help shelter the opening from light rain.",
      categoryLabel: "Windows & Doors",
      finish: "Matte Black",
    },
  },
  {
    category: "jendela",
    image: "ventilasi-aluminium.webp",
    previewImage: "ventilasi-aluminium-preview.webp",
    id: {
      title: "Ventilasi Aluminium",
      description: "Ventilasi dua bidang dengan rangka putih. Daun kiri memakai bukaan jungkit dan panel kanan berupa kaca tetap.",
      categoryLabel: "Jendela & Ventilasi",
      finish: "Aluminium Putih",
    },
    en: {
      title: "Aluminium Ventilation Window",
      description: "A two-section white aluminium ventilation window with an awning opening on the left and fixed glazing on the right.",
      categoryLabel: "Windows & Ventilation",
      finish: "White Aluminium",
    },
  },
];

export function getFaqs(locale: Locale): FAQItem[] {
  return faqsByLocale[locale];
}

export function getProducts(locale: Locale, imageFiles?: readonly string[]): Array<ProductItem> {
  const selectedProducts = imageFiles
    ? imageFiles.flatMap((imageFile) => {
        const product = rawProducts.find((item) => item.image === imageFile);
        return product ? [product] : [];
      })
    : rawProducts;
  return selectedProducts.map((product) => ({
    ...product[locale],
    category: product.category,
    image: resolveProductImage(product.image),
    previewImage: product.previewImage ? resolveProductImage(product.previewImage) : null,
  }));
}
