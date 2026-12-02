import type { ImageMetadata } from "astro";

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

const faqs = [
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
];

const productCategories: ReadonlyArray<ProductCategoryOption> = [
  { id: "all", label: "Semua Produk" },
  { id: "pintu-sliding", label: "Pintu Sliding" },
  { id: "kitchen-set", label: "Kitchen Set" },
  { id: "pintu-lipat", label: "Pintu Lipat" },
  { id: "partisi-kaca", label: "Partisi Kaca" },
  { id: "jendela", label: "Jendela & Pintu" },
];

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
  title: string;
  description: string;
  category: ProductCategory;
  categoryLabel: string;
  finish: string;
  image: string;
}> = [
  {
    title: "Pintu Lipat Aluminium",
    description:
      "Solusi hemat ruang yang bisa terbuka lebar sepenuhnya. Frame aluminium hitam dengan jaring bermotif memberikan tampilan industrial-modern yang kini sangat diminati.",
    category: "pintu-lipat",
    categoryLabel: "Pintu Lipat",
    finish: "Hitam Matte",
    image: "pintu-lipat.webp",
  },
  {
    title: "Jendela Jungkit / Awning",
    description:
      "Buka ke atas saat hujan sekalipun tanpa risiko air masuk. Desain grid klasik dua panel memberikan nuansa arsitektur Eropa yang timeless pada fasad rumah Anda.",
    category: "jendela",
    categoryLabel: "Jendela & Pintu",
    finish: "Hitam Matte",
    image: "jendela-jungkit.webp",
  },
  {
    title: "Sliding Swing 1 Daun",
    description:
      "Pintu yang bisa digeser sekaligus dibuka ayun, dua fungsi dalam satu produk. Kaca motif grid putih menghadirkan keeleganan klasik yang cocok untuk interior rumah modern.",
    category: "pintu-sliding",
    categoryLabel: "Pintu Sliding",
    finish: "Putih Powder Coat",
    image: "sliding-swing-2pintu.webp",
  },
  {
    title: "Kitchen Set Aluminium",
    description:
      "Lupakan rayap dan cat mengelupas. Kabinet aluminium hitam glossy ini tidak butuh perawatan khusus, cukup lap, selalu tampak baru seperti hari pertama dipasang.",
    category: "kitchen-set",
    categoryLabel: "Kitchen Set",
    finish: "Hitam Glossy",
    image: "kitchen-set.webp",
  },
  {
    title: "Lemari Bawah Tangga Custom",
    description:
      "Area segitiga di bawah tangga yang biasanya dibiarkan kosong kini disulap menjadi lemari penyimpanan penuh. Dibuat custom sesuai dimensi ruangan Anda, tidak ada satu ruang pun terbuang.",
    category: "kitchen-set",
    categoryLabel: "Kitchen Set",
    finish: "Custom Finish",
    image: "pintu-bawah-tangga.webp",
  },
  {
    title: "Sliding Door 4 Daun Ornamen",
    description:
      "Empat panel pintu geser berjejer rapi dengan motif grid putih, sehingga saat dibuka sepenuhnya, teras dan ruang tamu menyatu menjadi satu area yang lapang dan penuh cahaya.",
    category: "pintu-sliding",
    categoryLabel: "Pintu Sliding",
    finish: "Putih Powder Coat",
    image: "sliding-door-ornamen.webp",
  },
  {
    title: "Sliding Swing 4 Daun",
    description:
      "Sistem empat daun yang bisa digeser dan dibuka lebar penuh, dilengkapi bovenlight di atasnya agar cahaya masuk dari dua arah. Pilihan premium untuk ruang yang butuh fleksibilitas tinggi.",
    category: "pintu-sliding",
    categoryLabel: "Pintu Sliding",
    finish: "Putih Powder Coat",
    image: "sliding-swing-4pintu.webp",
  },
  {
    title: "Pintu & Jendela Kombinasi",
    description:
      "Satu frame, dua fungsi: jendela lebar kaca bening untuk pemandangan terbuka, pintu kaca buram di sisi untuk privasi. Finishing hitam matte memberi kesan arsitektur kontemporer yang kuat.",
    category: "jendela",
    categoryLabel: "Jendela & Pintu",
    finish: "Hitam Matte",
    image: "pintu-jendela.webp",
  },
  {
    title: "Pintu & Jendela Sliding",
    description:
      "Tiga panel besar yang bergeser senyap, menjadikan setiap panel kaca motif grid hitam seolah lukisan bingkai hitam di dinding putih. Cocok untuk ruang yang ingin tampil artistik.",
    category: "pintu-sliding",
    categoryLabel: "Pintu Sliding",
    finish: "Hitam Matte",
    image: "pintu-jendelasliding.webp",
  },
  {
    title: "Pintu Kaca Sandblast Double",
    description:
      "Kaca sandblast dua daun yang menyaring pandangan namun tetap mengalirkan cahaya lembut ke dalam ruangan. Handle bar hitam memanjang di tengah menjadi aksen desain yang menarik.",
    category: "partisi-kaca",
    categoryLabel: "Partisi Kaca",
    finish: "Kaca Sandblast",
    image: "pintu-kacaes.webp",
  },
  {
    title: "Pintu Sliding Kaca Buram",
    description:
      "Tiga panel kaca buram putih yang bergeser di rel atas: ketika ditutup memberi privasi penuh, ketika dibuka ruangan menyatu dengan sempurna. Ideal sebagai sekat antara ruang tamu dan ruang makan.",
    category: "partisi-kaca",
    categoryLabel: "Partisi Kaca",
    finish: "Kaca Buram & Rel Atas",
    image: "pintu-partisikaca.webp",
  },
  {
    title: "Pintu Utama Solid Aluminium",
    description:
      "Kesan pertama yang kuat dimulai dari sini. Panel datar hitam solid tanpa ornamen berlebihan justru menampilkan karakter rumah yang percaya diri: kokoh, tegas, dan bebas perawatan.",
    category: "jendela",
    categoryLabel: "Jendela & Pintu",
    finish: "Hitam Matte Solid",
    image: "pintu-utama.webp",
  },
  {
    title: "Pintu Double Ornamen Kaca",
    description:
      "Pintu double daun dengan motif grid kaca yang menciptakan permainan cahaya indah di dalam ruangan. Finishing hitam matte elegan tanpa terkesan berat, pilihan tepat untuk pintu belakang atau ruang santai.",
    category: "jendela",
    categoryLabel: "Jendela & Pintu",
    finish: "Hitam Matte",
    image: "pintu-double-ornamen.webp",
  },
  {
    title: "Jendela Swing 3 Daun",
    description:
      "Tiga daun jendela yang terbuka penuh ke kiri dan kanan. Di pagi hari hamparan cahaya dan angin segar langsung membanjiri ruangan. Motif grid menambah dimensi visual pada tampilan fasad.",
    category: "jendela",
    categoryLabel: "Jendela & Pintu",
    finish: "Hitam Matte",
    image: "jendela-swing-ornamen.webp",
  },
  {
    title: "Pintu Expanda / Kasa",
    description:
      "Angin segar boleh masuk, nyamuk tidak. Jaring bermotif bunga pada frame putih ini bukan sekadar pelindung, tampilannya jauh lebih menarik dari pintu kasa konvensional biasa.",
    category: "jendela",
    categoryLabel: "Jendela & Pintu",
    finish: "Putih Powder Coat",
    image: "pintu-expanda.webp",
  },
  {
    title: "Sliding Door 2 Daun Coklat",
    description:
      "Frame coklat tembaga yang hangat bertemu kaca bening full tinggi, kombinasi yang tak terduga namun sangat serasi. Membuat ruang terasa lebih tinggi dan bernilai saat sorotan lampu menyentuh permukaannya.",
    category: "pintu-sliding",
    categoryLabel: "Pintu Sliding",
    finish: "Coklat Tembaga",
    image: "sliding-2pintu.webp",
  },
];

const products: Array<ProductItem> = rawProducts.map((product) => ({
  ...product,
  image: resolveProductImage(product.image),
}));

export { faqs, products, productCategories };
