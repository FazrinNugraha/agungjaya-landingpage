# Blueprint Foto Katalog Agungjaya Aluminium

Gunakan panduan ini setiap kali menambahkan model baru ke katalog Indonesia dan Inggris. Mulai dari foto asli model tersebut. Gunakan [pintu lipat](../src/assets/products/pintu-lipat-preview.webp), [jendela jungkit](../src/assets/products/jendela-jungkit-preview.webp), dan [kitchen set](../src/assets/products/kitchen-set-preview.webp) sebagai acuan gaya.

## Standar gambar

| Aspek | Standar |
| --- | --- |
| Ukuran final | **1200 × 1500 px** |
| Rasio dan orientasi | **4:5, vertikal** |
| Format wajib | **WebP** untuk semua foto hasil generate dan aset yang dipasang. Ekspor master dengan kualitas **94** pada skala Sharp. |
| Bingkai | Foto mengisi seluruh bidang dari tepi ke tepi |
| Komposisi | Seluruh produk dan batas kusennya terlihat. Usahakan jarak sekitar 8% dari setiap tepi, diisi dengan dinding, lantai, atau langit-langit yang menyambung. |
| Cahaya dan warna | Cahaya natural yang merata, warna netral, dan bayangan lembut. Jaga warna serta finishing asli aluminium dan kaca. |
| Detail | Tepi kusen tajam, kaca dan refleksi wajar, serta pola panel, engsel, gagang, kunci, dan rel sesuai foto asli. |
| Orang dalam foto | Hilangkan semua orang, termasuk potongan tubuh, bayangan, dan pantulan manusia. Pertahankan bentuk serta detail produk di sekitar area yang diedit. |
| Watermark | Hapus watermark, logo tempel digital, atau teks overlay yang ada pada foto referensi. Sambungkan tekstur yang tertutup tanpa mengubah rangka, panel, atau finishing produk. |
| Nama file | Foto asli `nama-model.webp` dan ilustrasi katalog `nama-model-preview.webp`. Gunakan huruf kecil dan tanda hubung. |

## 1. Siapkan referensi

1. Pilih foto asli paling tajam yang menunjukkan produk selengkap mungkin. Jika salah satu sudut tertutup atau terpotong, sertakan foto tambahan **dari model dan proyek yang sama** untuk memperjelas bagian itu.
2. Catat detail yang harus dipertahankan. Untuk pintu dan jendela, hitung daun dan kotak kaca, lalu cek posisi rel, engsel, gagang, kunci, serta arah bukaan. Untuk kabinet, hitung pintu, laci, dan ventilasi.
3. Lampirkan satu ilustrasi lama sebagai acuan **gaya**. Jelaskan peran tiap lampiran supaya model baru mengikuti konstruksi dari foto asli dan pencahayaan dari acuan gaya.

## 2. Salin template prompt

Ganti semua bagian dalam kurung siku dengan detail dari foto asli.

```text
Edit foto asli [NAMA MODEL] untuk katalog Agungjaya Aluminium.
Gambar 1 adalah sumber utama untuk bentuk produk, sudut kamera, dan finishing.
[Jika ada: Gambar 2 menunjukkan sudut lain dari produk yang sama untuk
memastikan bagian yang kurang jelas. Gambar terakhir adalah acuan gaya foto.]

Pertahankan [JUMLAH DAN POSISI DAUN/PANEL], [POLA DAN JENIS KACA],
[WARNA DAN FINISHING], serta [POSISI GAGANG, KUNCI, ENGSEL, DAN REL].
Untuk kabinet, pertahankan [JUMLAH PINTU, LACI, DAN VENTILASI].
Jaga proporsi, sudut kamera, dan arah bukaan yang terlihat pada foto utama.

Buat komposisi vertikal 4:5 untuk ekspor 1200 × 1500 px.
Tampilkan seluruh produk dari ujung ke ujung dengan ruang aman sekitar 8%
di setiap sisi. Perluas dinding, lantai, atau plafon sesuai garis perspektif
foto asli agar gambar mengisi bingkai sampai tepi.
Hilangkan semua orang, anggota tubuh, bayangan, dan pantulan manusia.
Hapus watermark, logo digital, dan teks overlay dari foto referensi.
Pulihkan tekstur di balik watermark sambil mempertahankan bentuk produk.
Untuk referensi dari tangkapan layar, hapus ikon putar, mute, dan elemen
antarmuka. Rapikan benda lepas di latar. Buat pencahayaan natural dan merata,
warna netral, tekstur realistis, serta tepi kusen jernih.

Hindari pemotongan kusen dan ambang, distorsi, perubahan hardware,
penambahan panel, pita latar buram, teks, logo baru, dan watermark.
```

## 3. Review dan ekspor

- Bandingkan hasil dan foto asli berdampingan. Cek jumlah panel, pola kaca, warna, arah bukaan, serta posisi gagang dan engsel. Jika ada perbedaan pada produk, regenerasi dengan koreksi yang spesifik, misalnya “pertahankan dua daun, masing-masing dengan kisi 2 kolom × 5 baris.”
- Periksa keempat tepi gambar. Kalau produk terlalu dekat dengan tepi, minta ruang tambahan di latar. Kalau detail asli belum terlihat jelas, pakai foto referensi tambahan atau pertahankan foto asli untuk sementara.
- Setelah komposisi 4:5 sesuai, ekspor tepat **1200 × 1500 px** ke WebP. Jika hasil generator punya rasio berbeda, sesuaikan bingkai di area latar. Hindari meregangkan produk atau memotong bagiannya untuk mengejar dimensi.
- Periksa kembali dimensi dan format WebP. Pastikan gambar bersih dari orang, pantulan manusia, dan sisa watermark. Lihat gambar pada ukuran kartu dan pastikan detail utama tetap terbaca di HP.

## 4. Pasang di katalog

1. Simpan foto asli dan WebP ilustrasi ke [folder aset produk](../src/assets/products/).
2. Isi kedua nama file di entri produk dalam [data katalog](../src/utils/data.ts).

   ```ts
   image: "nama-model.webp",
   previewImage: "nama-model-preview.webp",
   ```

3. Gunakan entri yang sama untuk versi Indonesia dan Inggris. [Komponen katalog](../src/components/CatalogPage.astro) memakai `previewImage` jika tersedia dan menghasilkan versi WebP lebar **320, 480, 640, dan 800 px** untuk browser. File **1200 × 1500 px** tetap menjadi master.
4. Jalankan `npm run build`, lalu cek `/katalog` dan `/en/katalog`. Pastikan setiap kartu menampilkan foto, nama, dan finishing yang sesuai, bingkai 4:5 terisi penuh, dan produk terlihat utuh pada satu kolom di HP, dua di tablet, serta empat di desktop.
