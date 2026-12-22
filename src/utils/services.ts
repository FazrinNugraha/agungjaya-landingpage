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
  relatedImages: readonly string[];
  referenceImages?: boolean;
  id: ServiceCopy;
  en: ServiceCopy;
}

const definitions: ServiceDefinition[] = [
  {
    slug: "pintu-sliding-swing-aluminium",
    images: ["sliding-swing-4pintu.webp", "sliding-swing-2pintu.webp"],
    relatedImages: ["sliding-swing-2pintu.webp", "sliding-door-ornamen.webp", "sliding-2pintu.webp", "pintu-lipat.webp"],
    id: {
      name: "Pintu Sliding & Swing Aluminium",
      summary: "Pintu geser dan ayun dalam satu sistem untuk bukaan yang fleksibel.",
      title: "Jasa Pasang Pintu Sliding Swing Jakarta Timur",
      description: "Jasa pemasangan pintu sliding swing aluminium custom satu atau beberapa daun di Jakarta Timur dan Jakarta. Konsultasi model, ukuran, dan survei lokasi.",
      intro: "Pintu sliding swing menggabungkan cara buka geser dan ayun dalam satu sistem. Agungjaya membuat dan memasang model ini sesuai lebar bukaan, kebutuhan akses, dan tata letak rumah atau ruang usaha.",
      workItems: ["Pintu sliding swing aluminium custom", "Pembuatan pintu satu atau beberapa daun sesuai bukaan", "Pemasangan pintu untuk rumah dan ruko"],
      considerations: "Konfigurasi daun, jalur geser, arah ayun, serta ruang di sekitar pintu perlu disesuaikan. Tim akan mengukur bukaan dan memeriksa kondisi bidang pemasangan sebelum menentukan model dan perangkat yang diperlukan.",
      price: "Harga pembuatan dan pemasangan pintu sliding swing mengikuti ukuran bukaan, jumlah daun, dan bahan yang dibutuhkan.",
      question: "Apa fungsi sistem sliding swing pada pintu aluminium?",
      answer: "Sistem ini memungkinkan pintu digeser sekaligus dibuka dengan gerakan ayun sesuai konfigurasi yang dipilih. Kesesuaian model ditentukan dari ukuran dan kondisi bukaan.",
    },
    en: {
      name: "Aluminium Sliding & Swing Doors",
      summary: "Combined sliding and swing operation for flexible access.",
      title: "Sliding Swing Door Installation in East Jakarta",
      description: "Custom single and multi-panel aluminium sliding-swing doors fabricated and installed in East Jakarta and Greater Jakarta.",
      intro: "Sliding-swing doors combine sliding and hinged operation in one system. Agungjaya fabricates and installs this model to match the opening width, access requirements and room layout.",
      workItems: ["Custom aluminium sliding-swing doors", "Single or multi-leaf doors made to your opening", "Door installation for homes and shop houses"],
      considerations: "Panel configuration, sliding path, swing direction and clearance must be considered together. Our team measures the opening and checks site conditions before selecting a suitable system.",
      price: "Fabrication and installation costs depend on opening dimensions, number of door leaves and required materials.",
      question: "How does a sliding-swing aluminium door work?",
      answer: "The system combines sliding and hinged movement in a configuration chosen for the opening and available clearance.",
    },
  },
  {
    slug: "pintu-aluminium",
    images: ["sliding-2pintu.webp", "pintu-utama.webp", "sliding-door-ornamen.webp", "pintu-double-ornamen.webp"],
    relatedImages: ["pintu-utama.webp", "sliding-door-ornamen.webp", "pintu-double-ornamen.webp", "sliding-swing-4pintu.webp"],
    id: {
      name: "Pintu Aluminium & Sliding Door",
      summary: "Pintu utama, pintu ayun, dan pintu geser custom sesuai ukuran.",
      title: "Jasa Pasang Pintu Aluminium & Sliding Jakarta",
      description: "Jasa pembuatan dan pemasangan pintu aluminium, sliding door, pintu utama dan pintu kaca custom di Jakarta Timur, Jakarta, dan Jabodetabek.",
      intro: "Agungjaya membuat dan memasang pintu aluminium serta sliding door untuk akses utama, teras, dapur, dan ruangan lainnya. Pintu dirakit sesuai ukuran bukaan dan kebutuhan rumah atau ruko Anda.",
      workItems: ["Pintu aluminium custom sesuai ukuran", "Pintu sliding (geser) dan pintu ayun", "Pembuatan dan pemasangan pintu untuk rumah serta ruko"],
      considerations: "Pertimbangkan arah bukaan, jumlah daun pintu, ruang untuk rel, jenis kaca, handle, dan finishing. Kami membantu menyesuaikan pilihan model dengan kondisi lantai, dinding, serta penggunaan sehari-hari.",
      price: "Biaya pembuatan dan pemasangan pintu aluminium mengikuti ukuran, model bukaan, dan pilihan bahan.",
      question: "Kapan sebaiknya memilih pintu sliding aluminium?",
      answer: "Pintu sliding cocok untuk area yang tidak memiliki banyak ruang ayun. Kondisi bukaan dan ruang untuk rel tetap perlu diperiksa sebelum pemasangan.",
    },
    en: {
      name: "Aluminium & Sliding Doors",
      summary: "Custom entrance doors, hinged doors and sliding doors for your space.",
      title: "Aluminium & Sliding Door Installation in Jakarta",
      description: "Custom aluminium entrance, swing and sliding glass doors fabricated and installed by Agungjaya in East Jakarta and Greater Jakarta.",
      intro: "Agungjaya fabricates and installs aluminium and sliding doors for entrances, patios, kitchens and interiors. Each door is assembled to match the opening and needs of your home or shop house.",
      workItems: ["Custom aluminium doors made to size", "Sliding and hinged doors", "Door fabrication and installation for homes and shop houses"],
      considerations: "Consider the opening direction, panel count, track clearance, glass, handles and finish. We help match the model to the floor, wall conditions and your daily use.",
      price: "Door fabrication and installation costs depend on dimensions, opening type and materials.",
      question: "When should I choose an aluminium sliding door?",
      answer: "Sliding doors can work well where swing clearance is limited. The opening and track space should still be checked before installation.",
    },
  },
  {
    slug: "jendela-aluminium",
    images: ["jendela-jungkit.webp", "jendela-swing-ornamen.webp", "pintu-jendelasliding.webp"],
    relatedImages: ["jendela-swing-ornamen.webp", "pintu-jendelasliding.webp", "pintu-jendela.webp", "sliding-2pintu.webp"],
    id: {
      name: "Jendela Aluminium & Sliding",
      summary: "Jendela geser, ayun, dan jungkit sesuai bukaan dan ventilasi.",
      title: "Jasa Pasang Jendela Aluminium & Sliding Jakarta",
      description: "Jendela aluminium custom model sliding, swing, jungkit, dan ornamen kaca. Agungjaya melayani pembuatan dan pemasangan di Jakarta Timur dan sekitarnya.",
      intro: "Agungjaya merakit dan memasang jendela aluminium sesuai ukuran bukaan, pencahayaan, kebutuhan ventilasi, dan desain fasad rumah atau ruko. Jenis bukaan bisa dipilih berdasarkan luas dan fungsi ruangan.",
      workItems: ["Jendela aluminium custom sesuai ukuran", "Jendela sliding (geser), swing, dan jungkit", "Pembuatan dan pemasangan jendela untuk rumah serta ruko"],
      considerations: "Arah bukaan, jumlah panel, tinggi ambang, visibilitas, serta jenis kaca perlu dipertimbangkan. Tim memeriksa ukuran dinding dan ruang di sekitar jendela sebelum menentukan model akhir.",
      price: "Harga pembuatan dan pemasangan jendela aluminium mengikuti ukuran, jenis bukaan, dan kebutuhan bahan.",
      question: "Jenis jendela apa yang cocok untuk ruang sempit?",
      answer: "Jendela sliding dapat menjadi pilihan karena daun bergerak sepanjang rel. Model jungkit atau swing bisa dipilih bila ada ruang bukaan yang cukup di sekitarnya.",
    },
    en: {
      name: "Aluminium & Sliding Windows",
      summary: "Custom sliding, casement and awning windows for your opening.",
      title: "Aluminium & Sliding Window Installation in Jakarta",
      description: "Custom sliding, casement, awning and decorative aluminium windows. Fabrication and installation in East Jakarta and the surrounding area.",
      intro: "Agungjaya fabricates and installs aluminium windows designed around your opening, daylight, ventilation needs and building facade. Window types can be chosen to suit the room size and function.",
      workItems: ["Custom aluminium windows made to size", "Sliding, casement and awning windows", "Window fabrication and installation for homes and shop houses"],
      considerations: "Consider the opening direction, number of panels, sill height, visibility and glazing. We measure the wall opening and check clearance before settling on a model.",
      price: "Window fabrication and installation costs depend on dimensions, opening type and materials.",
      question: "Which window design suits a room with limited clearance?",
      answer: "Sliding windows move along a track and can work well in tighter spaces. Awning or casement windows may suit openings with sufficient clearance around them.",
    },
  },
  {
    slug: "partisi-kaca",
    images: ["pintu-kacaes.webp", "pintu-partisikaca.webp"],
    relatedImages: ["pintu-partisikaca.webp", "sliding-door-ornamen.webp", "pintu-double-ornamen.webp", "pintu-jendela.webp"],
    id: {
      name: "Partisi Kaca",
      summary: "Sekat kaca, kaca buram, dan sistem geser untuk ruang interior.",
      title: "Jasa Pasang Partisi Kaca Jakarta Timur",
      description: "Pembuatan dan pemasangan partisi kaca rangka aluminium, pintu kaca geser, serta kaca buram custom untuk rumah dan ruang usaha di Jakarta Timur dan Jakarta.",
      intro: "Partisi kaca membantu membagi ruang sambil mempertahankan cahaya alami. Agungjaya mengerjakan sekat kaca untuk hunian dan ruang usaha, termasuk model pintu geser serta pintu kaca dua daun.",
      workItems: ["Partisi kaca aluminium untuk rumah dan kantor", "Sekat kaca dan pintu kaca geser", "Pembuatan partisi sesuai ukuran ruang"],
      considerations: "Pilih tingkat privasi, jenis kaca, tinggi sekat, jumlah panel, dan konfigurasi pintu. Untuk partisi geser, kondisi bidang pemasangan dan ruang untuk rel perlu diperiksa saat survei.",
      price: "Harga pembuatan dan pemasangan partisi kaca mengikuti ukuran ruang, bahan, dan kondisi lokasi.",
      question: "Bisakah partisi kaca dibuat lebih privat?",
      answer: "Bisa. Kami mengerjakan partisi dengan kaca buram atau sandblast yang memberi privasi sembari tetap meneruskan cahaya.",
    },
    en: {
      name: "Glass Partitions",
      summary: "Framed glass dividers, frosted glazing and sliding room partitions.",
      title: "Glass Partition Installation in East Jakarta",
      description: "Custom aluminium-framed glass partitions, sliding glass doors and frosted glazing for homes and business spaces in East Jakarta and Greater Jakarta.",
      intro: "Glass partitions divide a space while preserving natural light. Agungjaya fabricates partitions for homes and commercial spaces including sliding glass panels and double-leaf doors.",
      workItems: ["Aluminium-framed glass partitions for homes and offices", "Glass room dividers and sliding glass doors", "Partition fabrication to match room dimensions"],
      considerations: "Choose the desired privacy, glass type, partition height, panel count and door configuration. Sliding partitions also need an assessment of the mounting surface and track space.",
      price: "Partition fabrication and installation costs depend on dimensions, materials and site conditions.",
      question: "Can a glass partition provide more privacy?",
      answer: "Yes. We fabricate frosted and sandblasted glass partitions that soften sightlines while allowing light through.",
    },
  },
  {
    slug: "kitchen-set-aluminium",
    images: ["kitchen-set.webp", "pintu-bawah-tangga.webp"],
    relatedImages: ["pintu-bawah-tangga.webp", "pintu-partisikaca.webp", "pintu-kacaes.webp", "pintu-jendela.webp"],
    id: {
      name: "Kitchen Set Aluminium",
      summary: "Kabinet dapur aluminium custom sesuai tata letak ruangan.",
      title: "Kitchen Set Aluminium Custom Jakarta Timur",
      description: "Jasa pembuatan dan pemasangan kitchen set aluminium custom di Jakarta Timur dan Jakarta. Lemari dapur dirakit sesuai ukuran dan kebutuhan ruang.",
      intro: "Kitchen set aluminium membantu memanfaatkan ruang dapur dengan kabinet yang dibuat sesuai ukuran. Agungjaya juga mengerjakan lemari penyimpanan custom, termasuk area bawah tangga.",
      workItems: ["Kitchen set aluminium custom sesuai ukuran dapur", "Pembuatan lemari dapur dan kabinet aluminium", "Lemari penyimpanan bawah tangga sesuai ukuran"],
      considerations: "Rencanakan panjang dan tinggi kabinet, posisi kompor atau wastafel, bukaan pintu, area penyimpanan, serta warna. Kami mengukur kondisi dinding dan ruang yang tersedia sebelum perakitan.",
      price: "Harga pembuatan dan pemasangan kitchen set mengikuti ukuran dapur, jumlah lemari, dan bahan yang digunakan.",
      question: "Apakah kitchen set bisa dibuat mengikuti bentuk dapur?",
      answer: "Bisa. Tata letak, dimensi, warna, dan model kabinet disesuaikan berdasarkan kebutuhan serta hasil pengukuran ruang Anda.",
    },
    en: {
      name: "Aluminium Kitchen Sets",
      summary: "Custom aluminium kitchen cabinets and storage made to fit.",
      title: "Custom Aluminium Kitchen Sets in East Jakarta",
      description: "Custom aluminium kitchen cabinet and storage fabrication and installation in East Jakarta and Greater Jakarta. Assembled to fit your space.",
      intro: "An aluminium kitchen set makes use of your available space with custom-sized cabinetry. Agungjaya also fabricates custom storage, including cabinets for under-stair spaces.",
      workItems: ["Custom aluminium kitchen cabinets made to size", "Kitchen cabinet and storage fabrication", "Custom under-stair storage"],
      considerations: "Plan cabinet length and height, appliance and sink positions, door clearance, storage requirements and colour. We measure the walls and available space before assembly.",
      price: "Kitchen set fabrication and installation costs depend on kitchen dimensions, number of cabinets and required materials.",
      question: "Can a kitchen set be built to match my kitchen layout?",
      answer: "Yes. Layout, dimensions, colour and cabinet styles are customized according to your needs and the site measurements.",
    },
  },
  {
    slug: "pintu-lipat-aluminium",
    images: ["pintu-lipat.webp"],
    relatedImages: ["sliding-swing-4pintu.webp", "sliding-swing-2pintu.webp", "sliding-door-ornamen.webp", "pintu-double-ornamen.webp"],
    id: {
      name: "Pintu Lipat Aluminium",
      summary: "Pintu folding dengan beberapa daun untuk bukaan yang lebar.",
      title: "Jasa Pasang Pintu Lipat Aluminium Jakarta Timur",
      description: "Jasa pembuatan dan pemasangan pintu lipat aluminium custom untuk rumah dan ruko di Jakarta Timur dan Jakarta. Dirakit sesuai ukuran bukaan Anda.",
      intro: "Pintu lipat aluminium atau folding door cocok untuk bukaan yang lebar, seperti akses teras dan penghubung ruangan. Agungjaya merakit pintu lipat sesuai ukuran bukaan dan kebutuhan pemasangan di lokasi.",
      workItems: ["Pintu lipat aluminium (folding door) custom", "Pembuatan pintu sesuai lebar bukaan", "Pemasangan pintu lipat untuk rumah dan ruko"],
      considerations: "Jumlah daun, arah lipatan, lebar akses, serta ruang untuk menampung daun pintu perlu dipertimbangkan. Kami mengukur bukaan dan melihat kondisi lantai maupun dinding sebelum menentukan konfigurasi.",
      price: "Harga pembuatan dan pemasangan pintu lipat mengikuti lebar bukaan, jumlah daun, dan bahan yang digunakan.",
      question: "Apakah pintu lipat bisa dibuat sesuai lebar bukaan?",
      answer: "Bisa. Jumlah dan ukuran daun disesuaikan dengan kondisi bukaan serta ruang yang diperlukan ketika daun dilipat.",
    },
    en: {
      name: "Aluminium Folding Doors",
      summary: "Multi-panel folding doors for wider openings.",
      title: "Aluminium Folding Door Installation in East Jakarta",
      description: "Custom aluminium folding doors for homes and commercial spaces. Fabrication, sizing and installation in East Jakarta and Greater Jakarta.",
      intro: "Aluminium folding or bi-fold doors suit wide openings, including patio access and room connections. Agungjaya assembles folding doors to match the opening and installation requirements at your site.",
      workItems: ["Custom aluminium folding or bi-fold doors", "Doors fabricated to the opening width", "Folding door installation for homes and shop houses"],
      considerations: "Panel count, folding direction, clear opening and storage space for folded panels need consideration. We measure the opening and inspect floor and wall conditions before determining the configuration.",
      price: "Folding door fabrication and installation costs depend on opening width, number of door leaves and materials.",
      question: "Can folding doors be sized to my opening?",
      answer: "Yes. Panel dimensions and count can be tailored to the opening and the clearance needed when the panels fold.",
    },
  },
  {
    slug: "jendela-sliding-tumpuk",
    images: ["pintu-jendelasliding.webp"],
    relatedImages: ["jendela-jungkit.webp", "jendela-swing-ornamen.webp", "pintu-jendela.webp", "sliding-door-ornamen.webp"],
    referenceImages: true,
    id: {
      name: "Jendela Sliding Tumpuk",
      summary: "Jendela geser dengan daun bertumpuk untuk kebutuhan bukaan lebih lebar.",
      title: "Jasa Pasang Jendela Sliding Tumpuk Jakarta",
      description: "Jasa pemasangan jendela sliding tumpuk aluminium custom di Jakarta Timur dan Jakarta. Konsultasi jumlah daun, ukuran bukaan, dan kebutuhan rel.",
      intro: "Jendela sliding tumpuk menggunakan beberapa daun geser yang dapat berkumpul pada sisi bukaan. Agungjaya membantu menyesuaikan konfigurasi model dengan kebutuhan pencahayaan, ventilasi, dan ruang geser di rumah atau ruang usaha.",
      workItems: ["Jendela sliding tumpuk aluminium custom", "Pembuatan sesuai ukuran bukaan dan jumlah daun", "Jasa pemasangan jendela geser di lokasi"],
      considerations: "Lebar bukaan, posisi tumpukan daun, jumlah jalur rel, dan akses untuk membersihkan kaca perlu dibahas saat konsultasi. Tim akan memeriksa dimensi dan bidang pemasangan di lokasi.",
      price: "Harga pembuatan dan pemasangan jendela sliding tumpuk mengikuti ukuran bukaan, jumlah daun, dan bahan.",
      question: "Apakah jumlah daun jendela sliding tumpuk bisa disesuaikan?",
      answer: "Konfigurasi daun dapat dibahas sesuai lebar bukaan dan ruang yang tersedia untuk menumpuk daun. Pilihan akhir ditentukan setelah pengukuran.",
    },
    en: {
      name: "Stacking Sliding Windows",
      summary: "Sliding window panels that stack to support wider openings.",
      title: "Stacking Sliding Window Installation in Jakarta",
      description: "Custom stacking aluminium sliding windows in East Jakarta and Greater Jakarta. Consult on panel count, opening dimensions and track requirements.",
      intro: "Stacking sliding windows use multiple panels that can gather on one side of the opening. Agungjaya helps match the configuration to your lighting, ventilation and clearance requirements.",
      workItems: ["Custom stacking aluminium sliding windows", "Windows fabricated to your opening and number of leaves", "On-site sliding window installation"],
      considerations: "Opening width, panel stacking position, track configuration and cleaning access need to be discussed before installation. Our team checks dimensions and mounting conditions on site.",
      price: "Stacking window fabrication and installation costs depend on opening dimensions, number of leaves and materials.",
      question: "Can the number of stacking window panels be customized?",
      answer: "Panel configuration depends on the opening width and stacking clearance. The final specification can be established after measurement.",
    },
  },
  {
    slug: "pintu-expanda",
    images: ["pintu-expanda.webp"],
    relatedImages: ["pintu-utama.webp", "pintu-double-ornamen.webp", "pintu-lipat.webp", "pintu-jendela.webp"],
    id: {
      name: "Pintu Expanda Aluminium",
      summary: "Pintu kasa aluminium bermotif untuk sirkulasi udara dan akses rumah.",
      title: "Jasa Pasang Pintu Expanda Aluminium Jakarta",
      description: "Pembuatan dan pemasangan pintu expanda atau pintu kasa aluminium custom untuk rumah di Jakarta Timur dan Jakarta. Konsultasi model dan ukuran.",
      intro: "Pintu expanda atau pintu kasa aluminium membantu menjaga sirkulasi udara pada area pintu rumah. Agungjaya merakit dan memasang pintu expanda sesuai ukuran kusen dan kebutuhan Anda.",
      workItems: ["Pintu expanda atau pintu kasa aluminium custom", "Pembuatan pintu sesuai ukuran kusen", "Pemasangan pintu kasa untuk rumah"],
      considerations: "Ukuran bukaan, jenis jaring, desain motif, arah bukaan, serta gagang dan engsel perlu disesuaikan dengan kebutuhan. Tim dapat membahas pemasangan pada rangka yang sudah tersedia atau konfigurasi pintu baru.",
      price: "Harga pembuatan dan pemasangan pintu expanda mengikuti ukuran pintu, bahan aluminium, dan jenis kasa atau jaring.",
      question: "Apa kegunaan pintu expanda aluminium?",
      answer: "Pintu expanda dapat digunakan sebagai pintu kasa untuk membantu sirkulasi udara dan mengurangi masuknya serangga. Jenis jaring dan model disesuaikan dengan kebutuhan bukaan.",
    },
    en: {
      name: "Aluminium Expanda Screen Doors",
      summary: "Decorative aluminium mesh doors for ventilation and home access.",
      title: "Aluminium Expanda Screen Door Installation in Jakarta",
      description: "Custom aluminium Expanda and mesh screen doors fabricated and installed in East Jakarta and Greater Jakarta. Consult on models and measurements.",
      intro: "Expanda or aluminium screen doors help maintain airflow near a home entrance. Agungjaya assembles and installs Expanda doors to suit the frame dimensions and your requirements.",
      workItems: ["Custom Expanda or aluminium screen doors", "Doors fabricated to match the frame size", "Screen door installation for homes"],
      considerations: "Opening dimensions, mesh type, pattern, opening direction, handle and hinges need to suit the intended use. We can discuss an existing frame or a new door configuration during consultation.",
      price: "Expanda door fabrication and installation costs depend on door dimensions, aluminium materials and screen or mesh type.",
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
    relatedImages: service.relatedImages,
    referenceImages: service.referenceImages ?? false,
    ...service[locale],
  }));
}
