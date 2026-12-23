import type { Locale } from "../i18n/utils";

interface ServiceCopy {
  name: string;
  summary: string;
  title: string;
  description: string;
  intro: string;
  workItems: string[];
  considerations: string;
  price: string;
  question: string;
  answer: string;
}

interface ServiceDefinition {
  slug: string;
  images: readonly string[];
  relatedSlugs: readonly string[];
  referenceImages?: boolean;
  id: ServiceCopy;
  en: ServiceCopy;
}

const definitions: ServiceDefinition[] = [
  {
    slug: "pintu-sliding-swing-aluminium",
    images: ["sliding-swing-4pintu.webp", "sliding-swing-2pintu.webp"],
    relatedSlugs: ["pintu-aluminium", "pintu-lipat-aluminium", "partisi-kaca", "pintu-expanda"],
    id: {
      name: "Pintu Sliding & Swing Aluminium",
      summary: "Pintu geser dan ayun dalam satu sistem untuk bukaan yang fleksibel.",
      title: "Jasa Pasang Pintu Sliding Swing Jakarta Timur",
      description: "Jasa pemasangan pintu sliding swing aluminium custom satu atau beberapa daun di Jakarta Timur dan Jakarta. Konsultasi model, ukuran, dan survei lokasi.",
      intro: "Saat pintu dibuka, daunnya bisa digeser lalu diayun ke sisi bukaan. Untuk akses teras atau ruko, Agungjaya menyesuaikan jalur geser dan arah ayun dengan ruang yang tersedia.",
      workItems: [
        "Ukur lebar dan tinggi bukaan pintu",
        "Tentukan sisi tempat daun pintu berkumpul",
        "Sisakan ruang ayun di dekat dinding dan perabot",
      ],
      considerations: "Konfigurasi daun, jalur geser, arah ayun, serta ruang di sekitar pintu perlu disesuaikan. Tim akan mengukur bukaan dan memeriksa kondisi bidang pemasangan sebelum menentukan model dan perangkat yang diperlukan.",
      price: "Jumlah dan lebar daun menentukan kebutuhan rangka. Panjang rel dan perangkat untuk gerakan geser serta ayun juga memengaruhi biaya.",
      question: "Apa fungsi sistem sliding swing pada pintu aluminium?",
      answer: "Sistem ini memungkinkan pintu digeser sekaligus dibuka dengan gerakan ayun sesuai konfigurasi yang dipilih. Kesesuaian model ditentukan dari ukuran dan kondisi bukaan.",
    },
    en: {
      name: "Aluminium Sliding & Swing Doors",
      summary: "Combined sliding and swing operation for flexible access.",
      title: "Sliding Swing Door Installation in East Jakarta",
      description: "Custom single and multi-panel aluminium sliding-swing doors fabricated and installed in East Jakarta and Greater Jakarta.",
      intro: "The door leaves slide along a track and swing to one side. For patios and shop entrances, Agungjaya plans the track and swing direction around the space available.",
      workItems: [
        "Measure the width and height of the opening",
        "Choose which side the leaves should gather on",
        "Allow room for the swing near walls and furniture",
      ],
      considerations: "Panel configuration, sliding path, swing direction and clearance must be considered together. Our team measures the opening and checks site conditions before selecting a suitable system.",
      price: "The number and width of the leaves determine how much framing we need. Track length and the sliding and swing hardware also affect the cost.",
      question: "How does a sliding-swing aluminium door work?",
      answer: "The system combines sliding and hinged movement in a configuration chosen for the opening and available clearance.",
    },
  },
  {
    slug: "pintu-aluminium",
    images: ["sliding-2pintu.webp", "pintu-utama.webp", "sliding-door-ornamen.webp", "pintu-double-ornamen.webp"],
    relatedSlugs: ["pintu-sliding-swing-aluminium", "pintu-lipat-aluminium", "pintu-expanda", "partisi-kaca"],
    id: {
      name: "Pintu Aluminium & Sliding Door",
      summary: "Pintu utama, pintu ayun, dan pintu geser custom sesuai ukuran.",
      title: "Jasa Pasang Pintu Aluminium & Sliding Jakarta",
      description: "Jasa pembuatan dan pemasangan pintu aluminium, sliding door, pintu utama dan pintu kaca custom di Jakarta Timur, Jakarta, dan Jabodetabek.",
      intro: "Pintu geser cocok untuk teras atau dapur dengan ruang ayun terbatas. Untuk pintu utama, model ayun bisa dipilih jika ada ruang di depan atau di belakang pintu. Agungjaya merakit keduanya sesuai ukuran kusen.",
      workItems: [
        "Ukur bagian dalam kusen yang sudah ada",
        "Untuk pintu geser, cek ruang di samping bukaan",
        "Untuk pintu ayun, tentukan sisi engsel dan arah buka",
      ],
      considerations: "Pertimbangkan arah bukaan, jumlah daun pintu, ruang untuk rel, jenis kaca, handle, dan finishing. Kami membantu menyesuaikan pilihan model dengan kondisi lantai, dinding, serta penggunaan sehari-hari.",
      price: "Pintu geser memerlukan rel dan roda, sedangkan pintu ayun memakai engsel. Ukuran daun, jenis kaca, dan pilihan kunci ikut menentukan harga.",
      question: "Kapan sebaiknya memilih pintu sliding aluminium?",
      answer: "Pintu sliding cocok untuk area yang tidak memiliki banyak ruang ayun. Kondisi bukaan dan ruang untuk rel tetap perlu diperiksa sebelum pemasangan.",
    },
    en: {
      name: "Aluminium & Sliding Doors",
      summary: "Custom entrance doors, hinged doors and sliding doors for your space.",
      title: "Aluminium & Sliding Door Installation in Jakarta",
      description: "Custom aluminium entrance, swing and sliding glass doors fabricated and installed by Agungjaya in East Jakarta and Greater Jakarta.",
      intro: "Sliding doors suit patios and kitchens with little room for a door to swing. A hinged front door works well if there is space to open it inwards or outwards. Agungjaya builds both to fit your frame.",
      workItems: [
        "Measure the inside of the existing frame",
        "For a sliding door, check the space beside the opening",
        "For a hinged door, choose the hinge side and swing direction",
      ],
      considerations: "Consider the opening direction, panel count, track clearance, glass, handles and finish. We help match the model to the floor, wall conditions and your daily use.",
      price: "Sliding doors need tracks and rollers, while swing doors use hinges. Door size, glazing and lock choice also affect the price.",
      question: "When should I choose an aluminium sliding door?",
      answer: "Sliding doors can work well where swing clearance is limited. The opening and track space should still be checked before installation.",
    },
  },
  {
    slug: "jendela-aluminium",
    images: ["jendela-jungkit.webp", "jendela-swing-ornamen.webp", "pintu-jendelasliding.webp"],
    relatedSlugs: ["jendela-sliding-tumpuk", "pintu-aluminium", "partisi-kaca", "pintu-expanda"],
    id: {
      name: "Jendela Aluminium & Sliding",
      summary: "Jendela geser, ayun, dan jungkit sesuai bukaan dan ventilasi.",
      title: "Jasa Pasang Jendela Aluminium & Sliding Jakarta",
      description: "Jendela aluminium custom model sliding, swing, jungkit, dan ornamen kaca. Agungjaya melayani pembuatan dan pemasangan di Jakarta Timur dan sekitarnya.",
      intro: "Untuk jendela di dekat lorong, model sliding bisa dibuka tanpa menghalangi jalan. Agungjaya juga merakit jendela ayun dan jungkit sesuai arah aliran udara dan ruang di sekitar bukaan.",
      workItems: [
        "Jendela geser untuk area dengan ruang terbatas",
        "Jendela ayun untuk bukaan ke samping",
        "Jendela jungkit untuk ventilasi dengan bukaan dari bawah",
      ],
      considerations: "Arah bukaan, jumlah panel, tinggi ambang, visibilitas, serta jenis kaca perlu dipertimbangkan. Tim memeriksa ukuran dinding dan ruang di sekitar jendela sebelum menentukan model akhir.",
      price: "Luas kaca dan jumlah daun yang bisa dibuka memengaruhi harga. Model geser memakai rel dan roda, sementara model ayun dan jungkit memakai engsel.",
      question: "Jenis jendela apa yang cocok untuk ruang sempit?",
      answer: "Jendela sliding dapat menjadi pilihan karena daun bergerak sepanjang rel. Model jungkit atau swing bisa dipilih bila ada ruang bukaan yang cukup di sekitarnya.",
    },
    en: {
      name: "Aluminium & Sliding Windows",
      summary: "Custom sliding, casement and awning windows for your opening.",
      title: "Aluminium & Sliding Window Installation in Jakarta",
      description: "Custom sliding, casement, awning and decorative aluminium windows. Fabrication and installation in East Jakarta and the surrounding area.",
      intro: "A sliding window beside a walkway keeps the path clear when open. Agungjaya also builds casement and awning windows to suit the available clearance and ventilation needs.",
      workItems: [
        "Sliding windows for tight spaces",
        "Side-hinged casement windows for a wider opening",
        "Top-hinged awning windows that open out at the bottom",
      ],
      considerations: "Consider the opening direction, number of panels, sill height, visibility and glazing. We measure the wall opening and check clearance before settling on a model.",
      price: "The glass area and number of opening sections affect the price. Sliding windows use tracks and rollers, while casement and awning windows use hinges.",
      question: "Which window design suits a room with limited clearance?",
      answer: "Sliding windows move along a track and can work well in tighter spaces. Awning or casement windows may suit openings with sufficient clearance around them.",
    },
  },
  {
    slug: "partisi-kaca",
    images: ["pintu-kacaes.webp", "pintu-partisikaca.webp"],
    relatedSlugs: ["pintu-aluminium", "pintu-sliding-swing-aluminium", "pintu-lipat-aluminium", "kitchen-set-aluminium"],
    id: {
      name: "Partisi Kaca",
      summary: "Sekat kaca, kaca buram, dan sistem geser untuk ruang interior.",
      title: "Jasa Pasang Partisi Kaca Jakarta Timur",
      description: "Pembuatan dan pemasangan partisi kaca rangka aluminium, pintu kaca geser, serta kaca buram custom untuk rumah dan ruang usaha di Jakarta Timur dan Jakarta.",
      intro: "Partisi kaca membagi ruang tanpa menghalangi seluruh cahaya. Untuk ruang kerja atau ruang tamu, Agungjaya menyesuaikan letak pintu dan jenis kaca dengan kebutuhan akses dan privasi.",
      workItems: [
        "Kaca bening untuk menjaga pandangan antarruang",
        "Kaca buram untuk membatasi pandangan",
        "Pintu geser untuk jalur masuk dengan ruang ayun terbatas",
      ],
      considerations: "Pilih tingkat privasi, jenis kaca, tinggi sekat, jumlah panel, dan konfigurasi pintu. Untuk partisi geser, kondisi bidang pemasangan dan ruang untuk rel perlu diperiksa saat survei.",
      price: "Lebar dan tinggi sekat menentukan luas kaca. Jenis kaca, pembagian rangka, dan penambahan pintu geser ikut memengaruhi biaya pemasangan.",
      question: "Bisakah partisi kaca dibuat lebih privat?",
      answer: "Bisa. Kami mengerjakan partisi dengan kaca buram atau sandblast yang memberi privasi sembari tetap meneruskan cahaya.",
    },
    en: {
      name: "Glass Partitions",
      summary: "Framed glass dividers, frosted glazing and sliding room partitions.",
      title: "Glass Partition Installation in East Jakarta",
      description: "Custom aluminium-framed glass partitions, sliding glass doors and frosted glazing for homes and business spaces in East Jakarta and Greater Jakarta.",
      intro: "Glass partitions separate rooms while letting light through. For offices and living areas, Agungjaya positions the doorway and selects glazing to suit access and privacy needs.",
      workItems: [
        "Clear glass for an open view between rooms",
        "Frosted glass for privacy",
        "Sliding doors where swing clearance is limited",
      ],
      considerations: "Choose the desired privacy, glass type, partition height, panel count and door configuration. Sliding partitions also need an assessment of the mounting surface and track space.",
      price: "Partition width and height determine the glass area. The type of glass, frame layout and addition of a sliding door also affect installation costs.",
      question: "Can a glass partition provide more privacy?",
      answer: "Yes. We fabricate frosted and sandblasted glass partitions that soften sightlines while allowing light through.",
    },
  },
  {
    slug: "kitchen-set-aluminium",
    images: ["kitchen-set.webp", "pintu-bawah-tangga.webp"],
    relatedSlugs: ["partisi-kaca", "jendela-aluminium", "pintu-aluminium", "jendela-sliding-tumpuk"],
    id: {
      name: "Kitchen Set Aluminium",
      summary: "Kabinet dapur aluminium custom sesuai tata letak ruangan.",
      title: "Kitchen Set Aluminium Custom Jakarta Timur",
      description: "Jasa pembuatan dan pemasangan kitchen set aluminium custom di Jakarta Timur dan Jakarta. Lemari dapur dirakit sesuai ukuran dan kebutuhan ruang.",
      intro: "Posisi kompor, bak cuci, dan peralatan dapur menentukan ruang yang tersisa untuk lemari. Agungjaya merakit kabinet aluminium sesuai ukuran dinding dan kebutuhan penyimpanan Anda.",
      workItems: [
        "Ukur panjang dinding untuk lemari atas dan bawah",
        "Tandai posisi bak cuci, pipa, dan kompor",
        "Cek ruang untuk membuka pintu lemari dan laci",
      ],
      considerations: "Rencanakan panjang dan tinggi kabinet, posisi kompor atau wastafel, bukaan pintu, area penyimpanan, serta warna. Kami mengukur kondisi dinding dan ruang yang tersedia sebelum perakitan.",
      price: "Dua dapur dengan panjang yang sama bisa berbeda biaya. Jumlah lemari atas dan bawah, rak, laci, serta engsel menentukan kebutuhan bahan dan aksesori.",
      question: "Apakah kitchen set bisa dibuat mengikuti bentuk dapur?",
      answer: "Bisa. Tata letak, dimensi, warna, dan model kabinet disesuaikan berdasarkan kebutuhan serta hasil pengukuran ruang Anda.",
    },
    en: {
      name: "Aluminium Kitchen Sets",
      summary: "Custom aluminium kitchen cabinets and storage made to fit.",
      title: "Custom Aluminium Kitchen Sets in East Jakarta",
      description: "Custom aluminium kitchen cabinet and storage fabrication and installation in East Jakarta and Greater Jakarta. Assembled to fit your space.",
      intro: "The hob, sink and appliances determine how much space is left for cupboards. Agungjaya builds aluminium cabinets to fit your walls and the items you need to store.",
      workItems: [
        "Measure the wall space for upper and lower cabinets",
        "Mark the positions of the sink, pipes and hob",
        "Check the clearance for cabinet doors and drawers",
      ],
      considerations: "Plan cabinet length and height, appliance and sink positions, door clearance, storage requirements and colour. We measure the walls and available space before assembly.",
      price: "Two kitchens of the same length can cost different amounts. The number of wall and base units, shelves, drawers and hinges determines material and hardware costs.",
      question: "Can a kitchen set be built to match my kitchen layout?",
      answer: "Yes. Layout, dimensions, colour and cabinet styles are customized according to your needs and the site measurements.",
    },
  },
  {
    slug: "pintu-lipat-aluminium",
    images: ["pintu-lipat.webp"],
    relatedSlugs: ["pintu-sliding-swing-aluminium", "pintu-aluminium", "partisi-kaca", "pintu-expanda"],
    id: {
      name: "Pintu Lipat Aluminium",
      summary: "Pintu folding dengan beberapa daun untuk bukaan yang lebar.",
      title: "Jasa Pasang Pintu Lipat Aluminium Jakarta Timur",
      description: "Jasa pembuatan dan pemasangan pintu lipat aluminium custom untuk rumah dan ruko di Jakarta Timur dan Jakarta. Dirakit sesuai ukuran bukaan Anda.",
      intro: "Daun pintu lipat aluminium terhubung dengan engsel dan terlipat ke sisi bukaan. Untuk akses teras atau penghubung antarruang, Agungjaya menyesuaikan lebar tiap daun agar lipatannya tidak menghalangi jalur masuk.",
      workItems: [
        "Ukur lebar bukaan dari sisi kiri ke kanan",
        "Pilih arah lipatan sesuai letak dinding dan perabot",
        "Perhitungkan lebar akses saat semua daun terlipat",
      ],
      considerations: "Jumlah daun, arah lipatan, lebar akses, serta ruang untuk menampung daun pintu perlu dipertimbangkan. Kami mengukur bukaan dan melihat kondisi lantai maupun dinding sebelum menentukan konfigurasi.",
      price: "Semakin banyak daun pintu, semakin banyak sambungan dan engsel yang dibutuhkan. Tinggi pintu dan panjang rel juga memengaruhi harga.",
      question: "Apakah pintu lipat bisa dibuat sesuai lebar bukaan?",
      answer: "Bisa. Jumlah dan ukuran daun disesuaikan dengan kondisi bukaan serta ruang yang diperlukan ketika daun dilipat.",
    },
    en: {
      name: "Aluminium Folding Doors",
      summary: "Multi-panel folding doors for wider openings.",
      title: "Aluminium Folding Door Installation in East Jakarta",
      description: "Custom aluminium folding doors for homes and commercial spaces. Fabrication, sizing and installation in East Jakarta and Greater Jakarta.",
      intro: "Aluminium folding doors have hinged sections that fold to the side. For patios and adjoining rooms, Agungjaya sizes each section so the folded doors leave enough space to walk through.",
      workItems: [
        "Measure the full width of the opening",
        "Choose a folding direction that clears walls and furniture",
        "Check the width left for access when the doors are folded",
      ],
      considerations: "Panel count, folding direction, clear opening and storage space for folded panels need consideration. We measure the opening and inspect floor and wall conditions before determining the configuration.",
      price: "More sections require more joints and hinges. Door height and track length also affect the price.",
      question: "Can folding doors be sized to my opening?",
      answer: "Yes. Panel dimensions and count can be tailored to the opening and the clearance needed when the panels fold.",
    },
  },
  {
    slug: "jendela-sliding-tumpuk",
    images: ["pintu-jendelasliding.webp"],
    relatedSlugs: ["jendela-aluminium", "partisi-kaca", "kitchen-set-aluminium", "pintu-aluminium"],
    referenceImages: true,
    id: {
      name: "Jendela Sliding Tumpuk",
      summary: "Jendela geser dengan daun bertumpuk untuk kebutuhan bukaan lebih lebar.",
      title: "Jasa Pasang Jendela Sliding Tumpuk Jakarta",
      description: "Jasa pemasangan jendela sliding tumpuk aluminium custom di Jakarta Timur dan Jakarta. Konsultasi jumlah daun, ukuran bukaan, dan kebutuhan rel.",
      intro: "Pada jendela sliding tumpuk, beberapa daun bergeser di jalur berbeda lalu berkumpul di satu sisi. Agungjaya menyesuaikan jumlah jalur dengan kedalaman ambang dan lebar bukaan yang Anda butuhkan.",
      workItems: [
        "Ukur lebar bukaan dan kedalaman ambang jendela",
        "Tentukan sisi tempat daun jendela menumpuk",
        "Pastikan kedua sisi kaca mudah dijangkau saat dibersihkan",
      ],
      considerations: "Lebar bukaan, posisi tumpukan daun, jumlah jalur rel, dan akses untuk membersihkan kaca perlu dibahas saat konsultasi. Tim akan memeriksa dimensi dan bidang pemasangan di lokasi.",
      price: "Jumlah jalur menentukan kebutuhan rel, sedangkan jumlah daun memengaruhi kebutuhan rangka dan roda. Luas kaca juga ikut menentukan harga.",
      question: "Apakah jumlah daun jendela sliding tumpuk bisa disesuaikan?",
      answer: "Konfigurasi daun dapat dibahas sesuai lebar bukaan dan ruang yang tersedia untuk menumpuk daun. Pilihan akhir ditentukan setelah pengukuran.",
    },
    en: {
      name: "Stacking Sliding Windows",
      summary: "Sliding window panels that stack to support wider openings.",
      title: "Stacking Sliding Window Installation in Jakarta",
      description: "Custom stacking aluminium sliding windows in East Jakarta and Greater Jakarta. Consult on panel count, opening dimensions and track requirements.",
      intro: "Stacking windows slide along separate tracks and gather on one side. Agungjaya matches the track layout to the depth of the sill and the width you want to leave open.",
      workItems: [
        "Measure the opening width and sill depth",
        "Choose which side the window sections should stack on",
        "Check that both sides of the glass are accessible for cleaning",
      ],
      considerations: "Opening width, panel stacking position, track configuration and cleaning access need to be discussed before installation. Our team checks dimensions and mounting conditions on site.",
      price: "The number of tracks affects the rail system required. Each sliding section needs a frame and rollers, and the total glass area also affects the price.",
      question: "Can the number of stacking window panels be customized?",
      answer: "Panel configuration depends on the opening width and stacking clearance. The final specification can be established after measurement.",
    },
  },
  {
    slug: "pintu-expanda",
    images: ["pintu-expanda.webp"],
    relatedSlugs: ["pintu-aluminium", "jendela-aluminium", "pintu-lipat-aluminium", "pintu-sliding-swing-aluminium"],
    id: {
      name: "Pintu Expanda Aluminium",
      summary: "Pintu kasa aluminium bermotif untuk sirkulasi udara dan akses rumah.",
      title: "Jasa Pasang Pintu Expanda Aluminium Jakarta",
      description: "Pembuatan dan pemasangan pintu expanda atau pintu kasa aluminium custom untuk rumah di Jakarta Timur dan Jakarta. Konsultasi model dan ukuran.",
      intro: "Pintu kasa Expanda membantu udara masuk sambil mengurangi masuknya serangga. Jika dipasang berdampingan dengan pintu utama, Agungjaya menyesuaikan arah buka agar kedua gagang tidak berbenturan.",
      workItems: [
        "Ukur lebar dan tinggi bagian dalam kusen",
        "Cek posisi engsel dan gagang pintu utama",
        "Pilih jenis kasa dan motif sesuai kebutuhan",
      ],
      considerations: "Ukuran bukaan, jenis jaring, desain motif, arah bukaan, serta gagang dan engsel perlu disesuaikan dengan kebutuhan. Tim dapat membahas pemasangan pada rangka yang sudah tersedia atau konfigurasi pintu baru.",
      price: "Ukuran rangka, jenis jaring, dan motif Expanda memengaruhi harga. Kondisi kusen juga menentukan apakah pemasangan memerlukan penyesuaian tambahan.",
      question: "Apa kegunaan pintu expanda aluminium?",
      answer: "Pintu expanda dapat digunakan sebagai pintu kasa untuk membantu sirkulasi udara dan mengurangi masuknya serangga. Jenis jaring dan model disesuaikan dengan kebutuhan bukaan.",
    },
    en: {
      name: "Aluminium Expanda Screen Doors",
      summary: "Decorative aluminium mesh doors for ventilation and home access.",
      title: "Aluminium Expanda Screen Door Installation in Jakarta",
      description: "Custom aluminium Expanda and mesh screen doors fabricated and installed in East Jakarta and Greater Jakarta. Consult on models and measurements.",
      intro: "An Expanda screen door lets air in while helping keep insects out. When fitting a screen alongside an entrance door, Agungjaya plans the swing so the two handles clear each other.",
      workItems: [
        "Measure the inside width and height of the frame",
        "Check the position of the main door hinges and handle",
        "Choose the mesh and decorative pattern",
      ],
      considerations: "Opening dimensions, mesh type, pattern, opening direction, handle and hinges need to suit the intended use. We can discuss an existing frame or a new door configuration during consultation.",
      price: "Frame dimensions, mesh type and the Expanda pattern affect the price. The condition of the existing frame determines whether fitting requires extra work.",
      question: "What is an aluminium Expanda screen door used for?",
      answer: "It can be used as a screen door to help maintain airflow and reduce insect entry. Mesh and door configurations can be discussed according to the opening.",
    },
  },
];

export const serviceSlugs = definitions.map((service) => service.slug);

export function getServices(locale: Locale) {
  return definitions.map((service) => ({
    slug: service.slug,
    images: service.images,
    relatedSlugs: service.relatedSlugs,
    referenceImages: service.referenceImages ?? false,
    ...service[locale],
  }));
}
