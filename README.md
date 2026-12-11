# Harvester Skill Checklist PWA – v13

Repository lengkap untuk aplikasi checklist observasi kompetensi operator Harvester Head.

## Isi repository
- `index.html` – aplikasi utama versi v13, checklist 7 Pass, COUNT/RESULT, rekap dan grafik otomatis, penyimpanan observasi di perangkat, export CSV, serta pengiriman ke Google Spreadsheet via Apps Script.
- `manifest.json` – konfigurasi PWA.
- `sw.js` – service worker untuk cache/offline dasar.
- `icon-192.png` dan `icon-512.png` – ikon PWA.
- `Code.gs` – contoh Google Apps Script untuk menerima data dari aplikasi dan menulis ke spreadsheet.

## Membuat repository GitHub Pages
1. Buat repository baru di GitHub.
2. Upload semua file di folder ini ke root repository (jangan upload ZIP saja).
3. Pastikan file utama bernama `index.html`.
4. Buka **Settings → Pages**.
5. Pilih deploy dari branch `main`, folder `/ (root)`, lalu Save.
6. Tunggu GitHub Pages membuat alamat website dan buka link tersebut.

## Google Spreadsheet (opsional)
1. Buat atau buka Google Spreadsheet.
2. Pilih **Extensions → Apps Script**.
3. Salin isi `Code.gs` ke editor Apps Script dan sesuaikan bila perlu.
4. Deploy sebagai **Web app**; pilih execute as akun Anda dan akses sesuai kebijakan organisasi.
5. Salin URL deployment yang berakhiran `/exec` ke kolom URL Apps Script di aplikasi.
6. Uji pengiriman data. Jika gagal, gunakan Export CSV sebagai alternatif dan periksa URL/deployment serta izin.

## Catatan
- Data observasi yang disimpan lokal tersimpan di browser/perangkat yang digunakan, bukan otomatis tersinkron ke perangkat lain.
- Untuk fungsi pengiriman ke Spreadsheet, Apps Script harus sudah di-deploy dan URL `/exec` dimasukkan ke aplikasi.
- Jika memperbarui file, commit perubahan ke repository lalu refresh website.
