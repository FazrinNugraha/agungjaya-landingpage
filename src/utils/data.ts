import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/utils";

export type ProductCategory =
  | "pintu-sliding"
  | "kitchen-set"
  | "pintu-lipat"
  | "partisi-kaca"
  | "jendela";

export type ProductCategoryFilter = "all" | ProductCategory;

export interface ProductCategoryOption {
  id: ProductCategoryFilter;
  label: string;
}

export interface ProductItem {
  title: string;
  description: string;
  category: ProductCategory;
  categoryLabel: string;
  finish: string;
  image: ImageMetadata | null;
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

const productCategoriesByLocale: Record<Locale, ReadonlyArray<ProductCategoryOption>> = {
  id: [
    { id: "all", label: "Semua Produk" },
    { id: "pintu-sliding", label: "Pintu Sliding" },
    { id: "kitchen-set", label: "Kitchen Set" },
    { id: "pintu-lipat", label: "Pintu Lipat" },
    { id: "partisi-kaca", label: "Partisi Kaca" },
    { id: "jendela", label: "Jendela & Pintu" },
  ],
  en: [
    { id: "all", label: "All Products" },
    { id: "pintu-sliding", label: "Sliding Doors" },
    { id: "kitchen-set", label: "Kitchen Sets" },
    { id: "pintu-lipat", label: "Bi-Fold Doors" },
    { id: "partisi-kaca", label: "Glass Partitions" },
    { id: "jendela", label: "Windows & Doors" },
  ],
};

/**
 * Muat semua foto produk WebP di `src/assets/products/` secara eager
 * agar bisa dioptimalkan dengan `getImage()` saat build.
 */
const productImageModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/products/*.webp",
  { eager: true }
);

function resolveProductImage(file: string): ImageMetadata | null {
  if (!file) return null;
  return productImageModules[`../assets/products/${file}`]?.default ?? null;
}

const rawProducts: Array<{
  category: ProductCategory;
  image: string;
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
    category: "pintu-lipat",
    image: "pintu-lipat.webp",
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
    image: "jendela-jungkit.webp",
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
    category: "pintu-sliding",
    image: "sliding-swing-2pintu.webp",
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
    category: "kitchen-set",
    image: "kitchen-set.webp",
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
    category: "kitchen-set",
    image: "pintu-bawah-tangga.webp",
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
    image: "sliding-swing-4pintu.webp",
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
    image: "pintu-jendela.webp",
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
    category: "pintu-sliding",
    image: "pintu-jendelasliding.webp",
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
    category: "partisi-kaca",
    image: "pintu-kacaes.webp",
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
    image: "pintu-utama.webp",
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
    category: "jendela",
    image: "pintu-double-ornamen.webp",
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
    category: "jendela",
    image: "jendela-swing-ornamen.webp",
    id: {
      title: "Jendela Aluminium Swing 3 Daun",
      description:
        "Tiga daun jendela yang terbuka penuh ke kiri dan kanan. Di pagi hari hamparan cahaya dan angin segar langsung membanjiri ruangan. Motif grid menambah dimensi visual pada tampilan fasad.",
      categoryLabel: "Jendela & Pintu",
      finish: "Hitam Matte",
    },
    en: {
      title: "3-Panel Casement Window",
      description:
        "Three outward-opening casement panels designed for maximum cross-ventilation and natural daylight, finished with clean architectural grids.",
      categoryLabel: "Windows & Doors",
      finish: "Matte Black",
    },
  },
  {
    category: "jendela",
    image: "pintu-expanda.webp",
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
    category: "pintu-sliding",
    image: "sliding-2pintu.webp",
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
];

export function getFaqs(locale: Locale): FAQItem[] {
  return faqsByLocale[locale];
}

export function getProductCategories(locale: Locale): ReadonlyArray<ProductCategoryOption> {
  return productCategoriesByLocale[locale];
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
  }));
}

const faqs = faqsByLocale.id;
const productCategories = productCategoriesByLocale.id;
const products = getProducts("id");

export { faqs, products, productCategories };
