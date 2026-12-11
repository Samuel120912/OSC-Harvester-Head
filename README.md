# Operator Skill Checklist – Harvester Head (PWA Full v9)

## File
- `index.html` — aplikasi lengkap (HTML, CSS, JavaScript sudah menyatu)
- `manifest.json` — metadata PWA
- `sw.js` — service worker untuk cache/offline
- `icon-192.png`, `icon-512.png` — ikon aplikasi
- `Code.gs` — Google Apps Script endpoint untuk menyimpan ke Google Spreadsheet

## Fitur saat ini
- Form observasi Operator Skill Checklist Harvester Head
- Tombol navigasi Unit Kompetensi di atas; tombol terpilih berubah hijau
- Pass berulang: klik pertama `1` (hijau), klik kedua `0` (merah), klik ketiga `-` (belum dinilai)
- COUNT dan RESULT per item otomatis
- Rekap Maintain / Medium / High Improvement
- Simpan data lokal, export CSV, dan kirim ke Google Spreadsheet melalui Apps Script
- Rule of Thumb bersifat tetap pada tiap item
- PWA cache/offline melalui service worker

## Menjalankan sebagai PWA
1. Upload seluruh file dalam folder ini ke hosting yang mendukung HTTPS (misalnya GitHub Pages).
2. Pastikan `index.html`, `manifest.json`, `sw.js`, dan kedua ikon berada dalam satu folder/path.
3. Buka URL `index.html` di Chrome/Edge.
4. Install melalui menu browser **Install app** / **Add to Home Screen**.
5. Untuk menguji offline, buka aplikasi online terlebih dahulu sampai service worker terpasang, lalu coba akses kembali tanpa koneksi.

## Google Spreadsheet
1. Buka Google Spreadsheet tujuan.
2. Pilih Extensions > Apps Script, salin isi `Code.gs`.
3. Deploy > New deployment > Web app.
4. Execute as: Me. Atur akses sesuai kebijakan organisasi (misalnya Anyone jika memang diperbolehkan).
5. Copy URL deployment `/exec` dan masukkan ke kolom URL Apps Script di aplikasi.
6. Kirim data dengan tombol **Kirim ke Spreadsheet**.

Catatan: Pastikan kebijakan akses Apps Script dan data operator sesuai aturan internal/site. Nilai threshold RESULT awal pada aplikasi perlu disesuaikan dengan standar perusahaan/site bila berbeda.
