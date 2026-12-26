# Blueprint Foto Katalog Agungjaya Aluminium

Pakai panduan ini untuk menyunting **foto asli produk Agungjaya** dengan generator gambar apa pun yang bisa memakai foto referensi. Walau generatornya berbeda, hasil yang siap dipasang harus mengikuti standar visual dan teknis yang sama untuk katalog Indonesia dan Inggris.

## Standar hasil katalog

| Aspek | Hasil yang diterima |
| --- | --- |
| Identitas produk | Jumlah daun dan panel, rasio lebar terhadap tinggi, arah bukaan, profil, finishing, pola kaca, dan letak aksesori sesuai foto asli. |
| Bingkai | Foto memenuhi kanvas vertikal **4:5**. Semua tepi produk terlihat. Targetkan jarak sekitar **8%** dari tepi yang paling dekat dengan produk, dengan latar menyambung sampai ke tepi kanvas. Pada produk yang lebar seperti jendela dapur, ruang di atas dan bawah bisa lebih besar. |
| Sudut foto | Ikuti sudut kamera pada sumber. Jaga garis kusen dan ambang tetap lurus sesuai perspektif. |
| Cahaya dan warna | Cahaya alami yang merata, bayangan lembut, warna aluminium sesuai sumber, dan pantulan kaca yang wajar. Hasilnya harus serasi saat diletakkan di sebelah produk sejenis di katalog. |
| Latar dan kebersihan | Dinding, lantai, atau plafon tetap terlihat masuk akal **dan sesuai konteks lokasi serta arah kamera foto asli** (misalnya dari ruang depan menghadap teras/halaman depan, bukan diubah menjadi taman belakang tertutup). Bersihkan orang, pantulannya, watermark, ikon tangkapan layar, dan benda lepas yang mengganggu. |
| File master | **WebP 1200 × 1500 px**, kualitas **94** saat diekspor dengan Sharp. |

Dua generator bisa menghasilkan detail latar dan pencahayaan yang sedikit berbeda. Pakai foto acuan yang sama dan cek hasilnya berdampingan. Variasi kecil di latar bisa diterima selama identitas produk dan komposisi kartunya lolos pengecekan.

Simpan prompt final, nama file sumber, dan nama file acuan yang dipakai untuk setiap foto yang disetujui. Jika alat menampilkan nama model atau pengaturan edit, catat juga agar prosesnya mudah diulang.

## Alur singkat untuk generator apa pun

1. Unggah **satu foto asli untuk satu model**. Kalau ada bagian penting yang tertutup atau terpotong, tambahkan foto lain dari produk yang sama.
2. Gunakan **foto acuan katalog yang sama** setiap kali mengerjakan keluarga produk sejenis. Tandai peran foto produk dan acuan gaya di prompt. Jika alatnya hanya menerima satu foto, gunakan foto produk sebagai masukan dan pakai acuan gaya untuk mengecek hasil secara manual.
3. Salin [prompt utama](#2-prompt-utama-siap-salin), isi bagian bertanda kurung siku, lalu minta satu hasil.
4. Cocokkan hasilnya dengan foto asli dan acuan katalog. Kalau ada perbedaan, gunakan [prompt koreksi](#4-koreksi-hasil) yang menyebutkan bagian persis yang perlu dibetulkan.
5. Setelah bentuk dan komposisinya lolos pengecekan, unduh file gambar dan [ekspor ke WebP](#6-ekspor-file-katalog).

## Arahan wajib untuk AI Agent sebelum generate

Setiap kali AI Agent diminta membuat foto katalog baru dari foto asli, lakukan langkah persiapan ini **sebelum** menulis prompt atau menjalankan generator gambar:

1. **Periksa foto katalog yang sudah jadi di [`src/assets/products/`](../src/assets/products/).**
   - Cari 2–3 pasangan foto dari kategori/jenis produk yang paling mirip dengan produk baru: bandingkan file sumber (`<nama-model>.webp`) dengan hasil generate yang sudah disetujui (`<nama-model>-preview.webp`).
   - Amati langsung bagaimana standar katalog Agungjaya merapikan latar, menjaga pencahayaan alami, mempertahankan warna aluminium, menghasilkan pantulan kaca yang wajar, dan menjaga jarak bingkai 4:5 agar seragam saat tampil berdampingan di halaman `/katalog`.
   - Jadikan `*-preview.webp` yang paling mirip kategori dan sudutnya sebagai **acuan gaya**, bukan untuk disalin desain atau lokasinya.
2. **Pahami konteks lokasi & arah kamera foto asli.**
   - Pastikan dulu apakah foto diambil dari dalam ruangan menghadap keluar atau dari luar menghadap ke dalam, serta berada di bagian rumah mana (depan rumah/teras/carport, ruang tamu, dapur, kamar mandi, area tangga, dll.).
   - Pertahankan konteks lingkungan tersebut — hanya rapikan bagian yang berantakan/belum jadi, jangan memindahkan produk ke suasana atau lokasi yang berbeda.
3. **Tampilkan preview untuk persetujuan dulu.**
   - Jangan langsung memasukkan file hasil generate ke `src/assets/products/` atau `src/utils/data.ts` sebelum hasil preview (rasio 4:5) diperlihatkan dan disetujui oleh pemilik website.

## 1. Siapkan foto dan catat detail produk

| Lampiran | Gunakan untuk |
| --- | --- |
| **A — Foto asli utama** | Bentuk, sambungan profil, jumlah panel, posisi bukaan, warna, material, dan sudut pengambilan. Pilih foto paling tajam, dengan kusen dan ambang terlihat. |
| **B — Foto tambahan, jika perlu** | Memperjelas bagian yang tertutup atau berada di luar bingkai. Gunakan produk dan lokasi yang sama. |
| **C — Acuan gaya** | Pencahayaan, kebersihan latar, dan jarak produk dari tepi gambar. Bentuk produk tetap mengikuti foto A dan B. |

Kalau hanya punya tangkapan layar, pilih frame paling tajam saat tangan dan kontrol video sesedikit mungkin menutup produk. Jika angka atau bentuk yang penting tidak bisa dibaca dari foto, cari referensi tambahan.

Pilih acuan dengan bentuk yang mendekati produk baru supaya ukuran objek di dalam kartu konsisten.

| Jenis produk | Pilihan acuan gaya |
| --- | --- |
| Pintu, kaca shower, atau partisi vertikal | [Pintu Lipat Aluminium](../src/assets/products/pintu-lipat-preview.webp) atau [Partisi Kaca Shower](../src/assets/products/partisi-kaca-shower-preview.webp) |
| Jendela dan ventilasi | [Jendela Jungkit](../src/assets/products/jendela-jungkit-preview.webp) atau [Jendela Sliding Dapur](../src/assets/products/jendela-sliding-dapur-preview.webp) |
| Kabinet dan lemari | [Kitchen Set Aluminium](../src/assets/products/kitchen-set-preview.webp) atau [Lemari Bawah Tangga Kaca](../src/assets/products/lemari-bawah-tangga-kaca-preview.webp) |

Sebelum menulis prompt, catat jumlah daun, jumlah panel tetap, pola kisi, jenis kaca, warna aluminium, dan posisi gagang, kunci, engsel, atau rel. Sebutkan kiri dan kanan **dari sudut pandang kamera**. Untuk kabinet, hitung pintu dan laci yang terlihat, jelaskan posisi rak, serta catat modul yang tertutup. Tetapkan kondisi asli setiap daun sebagai terbuka, tertutup, atau bertumpuk. Untuk kaca, sebutkan bagian yang bening, buram, berwarna, bertekstur, atau berupa cermin.

Catat juga **konteks lokasi dan arah kamera** dari foto asli sebelum menyunting:
- **Arah kamera**: apakah diambil dari **dalam ruangan menghadap ke luar** (misalnya gagang jendela menghadap kamera) atau dari **luar menghadap ke dalam**.
- **Lingkungan asli**: apakah area tersebut fasad/depan rumah (teras depan, carport, halaman depan, rumah seberang), ruang keluarga, dapur, kamar mandi, atau halaman belakang. Pembersihan latar hanya merapikan dan membersihkan area yang berantakan/belum jadi — **jangan memindahkan produk ke konteks ruangan atau lingkungan yang berbeda**.

## 2. Prompt utama siap salin

Pilih mode **edit foto** atau **image-to-image** dengan foto asli sebagai sumber. Jika generator menyediakan pengaturan kekuatan referensi, prioritaskan kemiripan bentuk dengan foto asli dan mulai dengan edit ringan. Kalau tersedia pilihan rasio, atur ke **4:5**. Untuk penghapusan noda, watermark, atau pantulan, seleksi area yang bermasalah jika alatnya mendukung edit area. Untuk memperluas bingkai, edit area latarnya dan pertahankan produk di tengah. Jika alat hanya bisa membuat gambar dari teks, gunakan editor foto untuk penyesuaian pada foto asli agar bentuk model tetap terjaga.

Ganti setiap bagian dalam **[kurung siku]**. Hapus baris lampiran tambahan yang tidak dipakai dan sesuaikan nomor lampiran dengan urutan unggahan. Kalau alat punya kolom khusus untuk hal yang harus dihindari, pindahkan larangan dari bagian komposisi ke kolom tersebut. Pakai isi prompt yang sama saat berpindah alat, lalu sesuaikan pengaturan berdasarkan hasil foto karena skala setiap alat bisa berbeda.

```text
Edit foto asli [NAMA MODEL] untuk katalog Agungjaya Aluminium. Hasilkan satu foto realistis untuk satu model.

Peran lampiran
- Gambar [1] adalah foto asli utama. Ikuti bentuk produk, sudut kamera, posisi buka-tutup, warna, dan material dari gambar ini.
- Gambar [2] adalah sudut tambahan produk yang sama. Gunakan untuk memperjelas [BAGIAN YANG TERTUTUP ATAU TERPOTONG].
- Gambar [3] adalah acuan gaya katalog. Ikuti kejernihan, pencahayaan, dan jarak objek dari tepi. Jangan salin desain produk atau lokasi dari gambar acuan gaya.

Detail yang harus sama dengan foto asli
- Produk dan susunan komponennya: [JUMLAH DAUN/PANEL, POSISI PANEL TETAP, PINTU ATAU LACI].
- Bukaan dan mekanisme dari sudut kamera: [KIRI/KANAN, TERBUKA/TERTUTUP, REL, ENGSEL].
- Kaca, kisi, dan panel: [JENIS KACA, JUMLAH BARIS × KOLOM KISI, LETAK PANEL SOLID].
- Warna, permukaan, dan perangkat: [WARNA ALUMINIUM, FINISHING, POSISI GAGANG DAN KUNCI].
- Ciri khusus: [AMBANG, KACA ATAS, JENDELA SAMPING, LERENG TANGGA, ATAU DETAIL LAIN].
- Konteks lokasi & arah kamera: [DARI DALAM KE LUAR / DARI LUAR KE DALAM; LOKASI ASLI SEPERTI RUANG DEPAN MENGHADAP TERAS/CARPORT, DAPUR, KAMAR MANDI, DLL.]. Pertahankan konteks ruangan dan lingkungan di balik kaca sesuai foto asli — hanya rapikan agar bersih dan layak katalog, jangan memindahkan ke tipe ruangan atau halaman lain.
Jaga proporsi dan susunan konstruksi asli. Jangan mengubah, mencerminkan, menambah, atau menebak jumlah komponen yang tidak terlihat. Bila bagian penting tidak bisa dipastikan dari lampiran, sebutkan bagian itu dan minta foto pendukung.

Yang perlu dibersihkan
Hilangkan orang, bagian tubuh, bayangan manusia, dan pantulan orang di kaca atau cermin. Hapus watermark, logo tempel digital, dan tulisan overlay. Jika sumbernya tangkapan layar, hapus ikon putar, mute, panah, titik carousel, dan batas antarmuka. Rapikan barang lepas yang mengganggu di latar. Pulihkan permukaan di belakang objek yang dihapus mengikuti tekstur dan garis perspektif di sekitarnya.

Komposisi dan pencahayaan
Gunakan bingkai vertikal 4:5, dengan target ekspor akhir 1200 × 1500 px. Tampilkan produk utuh dari sudut yang setia pada foto asli. Sisakan ruang kira-kira 8% di sekelilingnya sejauh memungkinkan. Isi ruang itu dengan kelanjutan dinding, plafon, atau lantai yang wajar sampai ke tepi. Gunakan cahaya alami yang merata, tepi profil yang tajam, serta pantulan kaca yang realistis. Pertahankan warna asli produk. Hindari pita latar, bingkai dekoratif, kolase, teks baru, dan penajaman berlebihan.
```

## 3. Contoh mengisi detail produk

Contoh berikut menunjukkan tingkat detail yang perlu ditulis. Sesuaikan angka dan posisi dengan foto asli model yang sedang dikerjakan.

- **Sliding Swing & Pintu Utama.** Tiga daun secara keseluruhan. Daun sliding swing berkaca kisi berkumpul di sisi kiri. Satu pintu utama solid berengsel terbuka di sisi kanan. Bukaan tengah dibiarkan terbuka. Di atasnya ada tiga bidang kaca tetap. Pertahankan aksen garis logam dan posisi gagang pintu kanan.
- **Jendela Sliding Dapur.** Jendela rendah dan memanjang dengan dua bidang kaca bening, satu profil pertemuan di tengah, rel atas dan bawah, serta kusen aluminium hitam. Pertahankan tampak serong dari dalam ruangan. Perluas dinding seperlunya agar kedua ujung kusen masuk bingkai.
- **Partisi Kaca Shower.** Satu panel pembatas tetap dengan rangka hitam dan kaca bening. Kisi terdiri dari dua kolom dan empat baris. Pertahankan ubin, arah perspektif, dan jalur masuk di samping panel. Hilangkan logo dan ikon tangkapan layar. Jangan membuat daun pintu, gagang, atau panel tambahan.
- **Kitchen Set Minimalis.** Tiga pintu kabinet bawah beralur vertikal, tiga gagang perak melengkung, dan permukaan meja batu abu-abu. Dua gagang berdekatan pada pasangan pintu kiri dan satu gagang pada pintu kanan. Pertahankan jumlah modul dan pola panel saat merapikan barang di atas meja.
- **Lemari Bawah Tangga Kaca.** Pertahankan bagian rendah yang mengikuti kemiringan tangga serta muka lemari tinggi berpintu kaca atau cermin. Hapus pantulan orang sambil mempertahankan pantulan ruangan dan garis tangga. Kalau rak berada di balik pintu tertutup, sebutkan di deskripsi katalog sesuai informasi pemilik produk dan biarkan tampilan lemari mengikuti foto.

## 4. Koreksi hasil

Simpan foto asli sebagai pembanding saat mengoreksi hasil. Jika alat menerima dua gambar, lampirkan foto asli dan hasil terakhir, lalu tandai perannya. Jika hanya menerima satu gambar, gunakan hasil terakhir untuk koreksi setempat. Mulai kembali dari foto asli kalau bentuk produk telanjur meleset. Sebutkan bagian yang sudah benar dan batasi perubahan pada bagian yang keliru.

```text
Revisi hasil terakhir. Gunakan foto asli sebagai rujukan untuk bagian ini: [BAGIAN YANG SALAH].
Di foto asli, [DETAIL YANG BENAR]. Hasil terakhir menunjukkan [PERBEDAAN YANG TERLIHAT].
Perbaiki hanya area itu. Pertahankan seluruh bagian lain yang sudah benar, termasuk framing 4:5, warna, arah bukaan, jumlah komponen lain, dan pencahayaan. Hasilkan satu versi revisi.
```

| Masalah yang terlihat | Contoh arahan koreksi |
| --- | --- |
| Kisi atau jumlah daun berubah | “Kembalikan kisi ke dua kolom dan empat baris pada satu panel tetap. Pertahankan ukuran panel dan posisi pembatas.” |
| Kusen, rel, atau ambang terpotong | “Perluas dinding di sisi kanan dan lantai di bawah. Tampilkan kembali ujung kusen dan ambang seperti di foto asli tanpa mengubah proporsi produk.” |
| Mekanisme atau posisi bukaan berubah | “Pintu solid tetap berengsel di kanan dan terbuka pada sudut yang sama. Daun kaca tetap terkumpul di kiri.” |
| Warna atau jenis kaca meleset | “Pulihkan aluminium hitam seperti di foto referensi. Kaca tetap bening dengan pantulan ringan.” |
| Masih ada watermark atau pantulan orang | “Bersihkan logo dan pantulan orang pada bidang kaca kiri. Pertahankan sambungan garis kisi dan pantulan ruangan.” |
| Bagian penting tertutup atau tidak terlihat | Ambil foto sudut tambahan dari unit yang sama. Kalau belum ada, simpan versi asli dan tunda pemasangan hasil generasi. |

Jika revisi berulang membuat bentuk meleset, mulai lagi dari foto asli dengan daftar komponen lebih spesifik. Gunakan hasil terbaru hanya jika strukturnya kembali sesuai referensi.

## 5. Cek hasil sebelum ekspor

Bandingkan tiga gambar di layar yang sama. Pakai foto asli untuk memeriksa konstruksi dan foto katalog sejenis untuk memeriksa jarak ke tepi, ketajaman, dan cahaya. Periksa detail pada skala 100%, lalu perkecil ketiganya sampai kira-kira selebar kartu di HP. Untuk satu batch, bandingkan juga beberapa hasil berdampingan supaya ukuran objek di dalam kartu terasa seragam.

- [ ] **Jumlah dan posisi komponen cocok.** Hitung daun, kotak kaca, panel tetap, laci, dan aksesori. Cek kiri dan kanan dari sudut kamera.
- [ ] **Material dan warna cocok.** Kaca bening, buram, bertekstur, atau cermin masih berperilaku seperti di foto asli. Profil aluminium tidak berubah warna atau finishing.
- [ ] **Produk masuk bingkai.** Ujung kusen, rel, ambang, atau sisi kabinet terlihat. Latar menyambung natural hingga tepi, tanpa strip kosong.
- [ ] **Konteks lokasi & arah kamera sesuai.** Sisi dalam/luar kamera cocok dengan posisi aksesori (seperti gagang), dan lingkungan di sekitar serta di balik kaca tetap sesuai konteks foto asli (hanya dirapikan, tidak berpindah lokasi).
- [ ] **Benda yang dibersihkan hilang.** Periksa sisa watermark, ikon antarmuka, orang, bayangan, dan pantulan orang.
- [ ] **Detail tetap terbaca.** Gagang, garis kisi, dan profil terlihat jelas di HP. Saat diperbesar, cek garis bengkok, tekstur ganda, bekas sambungan, atau aksesori yang tercipta saat penyuntingan.

## 6. Ekspor file katalog

| Aspek | Standar yang dipakai |
| --- | --- |
| Ukuran master | **1200 × 1500 px**, rasio **4:5 vertikal** |
| Format master | **WebP** dengan kualitas **94** jika memakai Sharp |
| Penamaan | Huruf kecil dan tanda hubung. Contoh `jendela-sliding-dapur-preview.webp` untuk hasil suntingan. |
| Sumber | Simpan file asli tetap utuh. Untuk aset sumber di repo, gunakan nama pasangan tanpa `-preview`, misalnya `jendela-sliding-dapur.webp`. |

Unduh file gambar dari generator yang dipakai dan cek dimensi serta formatnya di informasi file. Gunakan editor atau konverter gambar yang bisa mengekspor WebP jika generator hanya memberi PNG atau JPEG. Untuk satu batch, gunakan aplikasi dan pengaturan ekspor yang sama supaya hasilnya konsisten.

1. Atur kanvas ke **4:5**. Kalau perlu menambah atau memangkas area, lakukan di **latar** sambil memeriksa keempat tepi produk. Jika ruang latarnya kurang, pakai prompt perluasan latar sebelum ekspor.
2. Skalakan foto secara proporsional ke **1200 × 1500 px**. Jaga lebar dan tinggi produk tetap sebanding dengan foto aslinya.
3. Ekspor sebagai **WebP**. Pilih jenis file WebP di pengaturan ekspor agar data file benar-benar berubah format.
4. Buka file WebP hasil ekspor dan cek kembali ukurannya, ketajamannya, serta batas bingkai.

Jika alat yang dipakai mendukung ekspor lewat perintah teks, salin pesan berikut setelah gambarnya disetujui.

```text
Ekspor gambar yang sudah saya setujui menjadi file WebP 1200 × 1500 piksel, rasio 4:5. Pertahankan proporsi produk dan seluruh tepi kusen. Sesuaikan area latar saja jika perlu. Pakai kualitas 94 jika memakai Sharp. Beri saya file unduhan bernama [nama-model]-preview.webp dan sebutkan dimensi serta format file hasil ekspor. Jika ekspor file tidak tersedia di sesi ini, beri tahu saya agar saya dapat mengubah format dari file hasil unduhan.
```

## 7. Pasang di website

Bagian ini dipakai setelah file WebP selesai dicek.

1. Simpan pasangan aset sumber dan WebP katalog ke [folder aset produk](../src/assets/products/).
2. Masukkan nama file di [data katalog](../src/utils/data.ts). Gunakan nama model singkat dan akurat, serta isi deskripsi Indonesia dan Inggris.

   ```ts
   image: "nama-model.webp",
   previewImage: "nama-model-preview.webp",
   ```

3. [Komponen katalog](../src/components/CatalogPage.astro) memilih `previewImage` dan membuat WebP responsif dengan lebar **320, 480, 640, dan 800 px** dari master.
4. Jalankan `npm run build` dan cek `/katalog` serta `/en/katalog`. Buka pada ukuran HP dan desktop. Pastikan foto memenuhi kartu 4:5, nama model dan finishing cocok, serta tombol **Hubungi Kami** membawa nama model yang benar ke formulir Kontak.
