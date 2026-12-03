# Tidak Sehaluan, Tetap Bersatu

## Kemas kini GitHub Pages

Ekstrak `galeri-kemas-kini-github.zip`. Muat naik **isi** folder hasil ekstrak ke akar cawangan `main` bagi `loyidian-prog/ruang-suara-quiz` dan komit perubahan. Kekalkan tetapan Pages pada `main` dan `/ (root)`. Pastikan fail `index.html`, `gaya.css`, `soalan.js`, `kuiz.js` dan `konfigurasi.js` berada di aras yang sama. Laman asal dan kod QR bercetak terus menggunakan https://loyidian-prog.github.io/ruang-suara-quiz/.

## Sunting soalan dan gaya

- `gallery/web/soalan.js` mengandungi soalan, pilihan dan maklum balas.
- `gallery/web/index.html` dan `gaya.css` mengawal susun atur.
- `gallery/web/kuiz.js` mengawal aliran, pemarkahan dan penghantaran penyertaan.
- `gallery/web/konfigurasi.js` menetapkan titik akhir undian. Jika hos undian tiada, tetapkan `endpoint` kepada `""`. Kuiz dan keputusan individu masih boleh digunakan.
- Untuk ujian setempat, jalankan `python -m http.server 3000 --directory gallery/web` dan buka `http://localhost:3000/?pratonton=1`. Mod pratonton tidak menghantar undian.

## Hos undian bersama

Worker disediakan dalam `gallery/worker.mjs`. Salinan hos menggunakan pangkalan data Cloudflare D1, pengikatan `DB` dan migrasi `drizzle/0000_galeri.sql`. Tetapkan rahsia `ORGANISER_KEY` pada hos sebelum penerbitan. Jangan letakkan kod akses di repositori awam. Untuk membina artifak Worker daripada projek Sites ini, letakkan bahan muat turun dalam `gallery/delivery`, jalankan `node gallery/build.mjs /laluan/ke/artifak-worker` dan terbitkan artifak melalui Sites. Untuk menukar hos hadapan, kemas kini asal yang dibenarkan dalam Worker dan titik akhir dalam `konfigurasi.js`.

Papan pemuka `/penganjur/` meminta kod akses untuk mendapatkan data dan skema. Undian menyimpan pilihan, alasan, skor dan pengecam penghantaran rawak. Penyerahan semula dengan pengecam yang sama tidak menambah undi. Peserta boleh membuat percubaan baharu.

## Lembaran cetak

PDF untuk peserta tersedia sebagai `gallery/web/kuiz-cetak.pdf`. Untuk menjana semula lembaran dan skema, pasang `reportlab` dan jalankan `python gallery/cetak.py --output bahan-cetak`. Salin PDF yang dijana ke `gallery/web/kuiz-cetak.pdf` dan `gallery/skema-penganjur.pdf` sebelum membina Worker. Skema disediakan untuk penganjur melalui papan pemuka.
