# Perincian Asia Selatan dan Asia Timur (peta v5)

Peta naik dari 278 ke 599 wilayah (daratan 187→±547 termasuk Nusantara; 112 negara, sebelumnya 86). Titik wilayah ada di `tools/seeds-detail.mjs`, dipanggil dari akhir `tools/seeds.mjs` (`applyDetail`). Jalankan `node tools/build-map.mjs` lalu `node tools/make.mjs`. Profil negara baru dibuat oleh `tools/add-profiles.py` (idempoten) ke `data/east-asia.json`.

## Prinsip
- Pembagian mengikuti satuan administratif sekitar 1350: Yuan per provinsi/lu (Zhongshu, Henan Jiangbei, Shaanxi, Sichuan, Yunnan, Huguang, Jiangzhe, Jiangxi, Fujian, Guangdong, Liaoyang), Korea per do, Jepang per kuni besar, Dai Viet per lu, India per iqta/mandala.
- Wilayah kosong yang dulu dibagi ke negara terdekat oleh Voronoi (Tibet, Tarim, stepa Asia Tengah, Afghanistan timur) kini punya titik dan pemilik sendiri.
- ID lama dipertahankan berdasarkan jenis+nama; ID baru dibuat berurutan dari ID tertinggi. Bangun ulang peta **selalu dari `data/map-data.json` yang sudah di-commit** agar ID tidak bergeser. Titik harus berada di daratan (peringatan `titik di laut` di keluaran build); titik di laut menghasilkan provinsi kosong yang dibuang dan ID-nya hilang.

## Koreksi sejarah
- Ssangseong (Hamheung, Gilju) milik Yuan sampai 1356, bukan Goryeo. Tamna tetap Yuan.
- Rajahmundry kini Reddi, Kochi menjadi kerajaan sendiri.
- Tibet: negara baru Sakya (negara upeti Yuan). Asia Tengah: Moghulistan, Qaraunas, Horde Emas.
- Asia Selatan: Kashmir, Mewar, Ahom, Kamata, Tripura, Arakan, Reddi, Venad, Kolathunadu, Kochi. Delhi diperluas (Punjab, Doab, Bihar, Rajasthan, Gujarat, Khandesh/Berar).
- Penguasa bertanda `real:false` adalah dewan contoh karena nama penguasa awal 1350 tidak dipastikan.

## Migrasi
`G.mapVersion=5` lewat `fixDetailWorld`: hanya mengisi wilayah baru (pemilik awal, agama, `pv` bila milik pemain, pengetahuan peta), menambah pasukan/armada untuk negara baru, dan menjadikan Sakya upeti Yuan. Progres lama tidak diubah. Provinsi lama yang dibelah tetap utuh; wilayah barunya dimiliki bangsa asal.

## Batas
Titik adalah pendekatan; batas Voronoi tetap abstraksi, bukan peta batas 1350. Dengan provinsi lebih banyak, Yuan (±138 provinsi) jauh lebih besar dari negara lain; keseimbangan belum diuji. Mongolia di utara 46°LU masih di luar peta. Belum dites di HP fisik.
