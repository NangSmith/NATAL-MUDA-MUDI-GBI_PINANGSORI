# Natal Muda-Mudi GBI Pinang Sori

Website digital booklet untuk perayaan Natal Muda-Mudi GBI Pinang Sori. Website dibangun menggunakan HTML5, CSS3, JavaScript vanilla, Bootstrap, Bootstrap Icons, dan aset lokal.

Tema utama:

- **The True Lights: Glow for the Nation**
- **Terang yang Sesungguhnya: Bersinar untuk Bangsa**
- **Yohanes 1:5**
- Tanggal dan waktu perayaan: sesuaikan pada file `index.html` sebelum publikasi

## Struktur Project

```text
NATAL_GBI2026/
├── index.html
├── README.md
├── assets/
│   ├── icons/
│   ├── images/
│   └── fonts/
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── gallery.js
│   └── script.js
├── pages/
│   ├── tata-acara.html
│   ├── lagu-pujian.html
│   ├── petugas.html
│   ├── firman-tuhan.html
│   ├── galeri.html
│   └── informasi.html
├── vendor/
│   ├── bootstrap/
│   └── bootstrap-icons/
└── bootstrap/
```

## Menjalankan dengan XAMPP

### Persyaratan

- XAMPP terpasang
- Apache aktif
- Browser modern

### Cara menjalankan

1. Pastikan project berada di:

```text
C:\xampp\htdocs\NATAL_GBI2026
```

2. Buka XAMPP Control Panel.
3. Tekan **Start** pada Apache.
4. Buka browser.
5. Buka:

```text
http://localhost/NATAL_GBI2026
```

Aplikasi dapat dibuka juga melalui:

```text
http://localhost/NATAL_GBI2026/index.html
```

Jika halaman belum terbuka, pastikan folder XAMPP tidak tertutup atau Apache tidak terkena konflik port. Apache umumnya memakai port `80`.

## Menambahkan atau Mengubah Konten

### Informasi tanggal dan tema

Konten utama berada pada:

```text
index.html
```

Sesuaikan:

- Nama gereja
- Tanggal acara
- Tema dan subtema
- Ayat Alkitab
- Lokasi kegiatan
- Countdown
- Teks footer

Elemen countdown menggunakan atribut berikut:

```html
<div id="countdown" data-event-date="2026-12-25T18:00:00+08:00">
```

Format waktu menggunakan ISO 8601:

```text
Tahun-Bulan-TanggalTJam:Menit:Detik+08:00
```

Contoh:

```text
2026-12-25T18:00:00+08:00
```

### Tata acara

Susunan kegiatan berada pada:

```text
pages/tata-acara.html
```

Bagian utama terdiri atas:

- Acara Umum
- Kebaktian
- Perayaan Natal
- Penutup

Untuk mengubah satu kegiatan, cari blok `<li>` pada bagian yang bersangkutan, lalu ubah teks di dalam `<strong>` atau `<span>`.

Waktu yang belum final dapat digunakan sebagai placeholder:

```html
[Waktu]
```

### Lagu Pujian

Halaman lagu pujian berada pada:

```text
pages/lagu-pujian.html
```

Pastikan hanya memasukkan lirik yang diperkenankan panitia atau lirik yang hak penggunaannya telah tersedia. Jangan menyalin lirik berhak cipta tanpa izin.

### Petugas dan Panitia

Ubah data pada:

```text
pages/petugas.html
```

Untuk foto petugas, tempatkan file pada:

```text
assets/images/
```

Kemudian ubah path gambar pada halaman petugas.

### Galeri Foto

Tempatkan foto pada:

```text
assets/images/
```

Format yang direkomendasikan:

- JPG atau WebP
- Lebar maksimal 1600 piksel
- Ukuran file ideal di bawah 500 KB per foto
- Nama file tanpa spasi

Contoh nama file:

```text
ibadah-muda-mudi-01.jpg
latihan-natal-01.jpg
foto-panitia-01.jpg
```

Untuk memperkecil ukuran foto, gunakan [Squoosh](https://squoosh.app/) atau fitur ekspor kualitas sedang pada aplikasi pengolah gambar.

### Aset Lokasi

Letakkan:

- Foto pada `assets/images/`
- Favicon atau ikon pada `assets/icons/`
- Font tambahan pada `assets/fonts/`

Gunakan path relatif dari halaman yang bersangkutan.

Contoh dari halaman di folder `pages/`:

```text
../assets/images/nama-foto.jpg
```

Contoh dari `index.html`:

```text
assets/images/nama-foto.jpg
```

## Pengecekan Sebelum Publikasi

Periksa hal berikut:

- Semua tautan menu dapat dibuka
- Tidak ada gambar rusak
- Tidak ada placeholder yang tertinggal
- Countdown menuju tanggal yang benar
- Tata acara cocok dengan susunan final
- Nama dan jabatan petugas sudah benar
- Lirik lagu sudah mendapatkan izin
- Tampilan bekerja pada Android dan iPhone
- Tidak ada horizontal scrolling
- QR dapat dipindai dengan kamera dari jarak 20–30 cm
- Tidak ada tautan yang masih mengarah ke `localhost`

## Mengunggah ke GitHub Pages

### Memasang Git

1. Instal Git dari https://git-scm.com/download/win.
2. Buat akun GitHub bila belum memiliki.
3. Buat repository baru, misalnya:

```text
natal-muda-mudi
```

Repository dapat dibuat sebagai Public.

### Mengunggah project

Buka folder project dan jalankan terminal di VS Code dengan perintah:

```powershell
cd C:\xampp\htdocs\NATAL_GBI2026
git init
git add .
git commit -m "Website Natal Muda-Mudi GBI Pinang Sori"
git branch -M main
git remote add origin https://github.com/NAMA-PENGGUNA/natal-muda-mudi.git
git push -u origin main
```

Ganti `NAMA-PENGGUNA` dengan nama akun GitHub.

Jika repository sudah mempunyai remote, periksa dengan:

```powershell
git remote -v
```

Untuk pembaruan berikutnya:

```powershell
git add .
git commit -m "Perbarui konten Natal"
git push
```

### Mengaktifkan GitHub Pages

1. Buka repository di GitHub.
2. Masuk ke **Settings**.
3. Pilih **Pages** pada menu sebelah kiri.
4. Pada bagian **Build and deployment**, pilih:

```text
Source: Deploy from a branch
Branch: main
Folder: / (root)
```

5. Tekan **Save**.
6. Tunggu beberapa menit.
7. Alamat website biasanya:

```text
https://NAMA-PENGGUNA.github.io/natal-muda-mudi/
```

### Pembaruan konten

Setelah mengubah file, unggah kembali melalui:

```powershell
git add .
git commit -m "Perbarui website"
git push
```

GitHub Pages biasanya memerlukan beberapa menit untuk memperbarui website.

## Mengunggah ke Netlify

Netlify merupakan alternatif yang memberikan proses unggah lebih sederhana.

### Menggunakan unggahan manual

1. Buka https://app.netlify.com.
2. Login atau buat akun.
3. Pilih **Add new site**.
4. Pilih **Deploy manually** atau **Deploy manually/drop**.
5. Pilih seluruh folder project `NATAL_GBI2026` atau hanya isi foldernya.
6. Tunggu proses deploy selesai.
7. Netlify memberikan URL acak, contohnya:

```text
https://natal-gbi-pinangsori.netlify.app
```

### Mengubah nama situs Netlify

1. Buka dashboard project.
2. Pilih **Domain management**.
3. Pilih **Change site name**.
4. Masukkan nama yang tersedia.

Contoh alamat akhir:

```text
https://natal-gbi-pinangsori.netlify.app
```

### Menggunakan GitHub dan Netlify

Cara ini memudahkan pembaruan otomatis:

1. Unggah project ke GitHub.
2. Login ke Netlify.
3. Pilih **Add new site**.
4. Pilih **Import from Git**.
5. Sambungkan repository GitHub.
6. Pengaturan build dapat dikosongkan untuk website statis.
7. Pilih **Deploy site**.

Setiap kali ada `git push`, Netlify dapat melakukan deploy ulang secara otomatis.

## Memperbarui Website yang Sudah Online

Panduan ini untuk memperbarui website yang sudah memiliki alamat publik. Jangan membuat website atau situs hosting baru jika alamat lama masih akan digunakan.

### 1. Perbarui dan uji file lokal

1. Buka folder project `NATAL_GBI2026` di VS Code.
2. Ubah file yang diperlukan, lalu simpan.
3. Jalankan Apache dari XAMPP dan buka `http://localhost/NATAL_GBI2026/`.
4. Periksa halaman, tautan, gambar, dan tampilan ponsel sebelum menerbitkan pembaruan.

### 2. Terbitkan pembaruan

#### Jika website menggunakan GitHub Pages

Buka terminal VS Code di folder project dan periksa remote:

```powershell
git remote -v
```

Jika repository sudah terhubung, terbitkan perubahan dengan:

```powershell
git status
git add .
git commit -m "Perbarui website Natal"
git push
```

Jika `git remote -v` tidak menampilkan remote, hubungkan repository terlebih dahulu. Ganti URL contoh dengan URL repository milik Anda:

```powershell
git remote add origin https://github.com/NAMA-PENGGUNA/nama-repository.git
git push -u origin main
```

Tunggu proses GitHub Pages selesai, lalu buka kembali URL publik yang sama.

#### Jika Netlify terhubung ke GitHub

1. Ikuti langkah GitHub di atas untuk mengirim perubahan dengan `git push`.
2. Buka dashboard Netlify dan pilih situs yang sudah ada.
3. Buka **Deploys** untuk melihat status deploy terbaru.
4. Setelah status deploy berhasil, periksa URL situs yang sama.

#### Jika Netlify diperbarui secara manual

1. Buka dashboard Netlify dan pilih situs yang sudah ada.
2. Buka **Deploys**.
3. Unggah ulang folder project yang berisi `index.html` di tingkat teratas melalui area deploy manual.
4. Tunggu deploy selesai, lalu periksa URL situs tersebut.

### 3. Periksa URL dan lanjutkan ke QR

Pastikan website dapat dibuka melalui alamat publik `https://...`, bukan `localhost`. Jika alamat publik tidak berubah, QR lama tetap menuju website yang sudah diperbarui; tidak perlu membuat QR baru. Jika alamat publik berubah, buat QR baru atau gunakan URL redirect tetap.

Setelah pembaruan berhasil, lanjutkan ke [panduan membuat QR Code](#membuat-qr-code).

## Membuat QR Code

### Persiapan URL

Gunakan URL publik yang sudah dapat dibuka, bukan alamat `localhost`.

QR Code adalah barcode yang dapat dipindai kamera ponsel untuk membuka URL website.

Contoh URL Netlify:

```text
https://natal-gbi-pinangsori.netlify.app
```

Contoh URL GitHub Pages:

```text
https://nama-pengguna.github.io/natal-muda-mudi/
```

Pastikan URL dialihkan ke halaman utama `index.html` dan dapat dibuka tanpa login.

### Membuat QR melalui situs online

1. Buka pembuat QR Code, misalnya:
   - https://www.qr-code-generator.com
   - https://www.qrcode-monkey.com
2. Pilih tipe **URL** atau **Website**.
3. Masukkan URL publik website.
4. Pilih format warna yang memiliki kontras tinggi.
5. Disarankan menggunakan:
   - Background putih
   - QR warna hijau gelap atau hitam
6. Unduh QR dalam format PNG atau SVG.
7. Untuk cetak undangan, gunakan PNG minimal 1000 × 1000 piksel atau SVG.

### Membuat QR dengan QR Code Monkey

1. Buka https://www.qrcode-monkey.com.
2. Pilih isi URL.
3. Masukkan URL website.
4. Pada bagian warna, gunakan warna gelap.
5. Jangan menambahkan logo terlalu besar di tengah QR.
6. Pilih resolusi minimal 2000 piksel.
7. Tekan **Create QR Code**.
8. Tekan **Download PNG**.

## Menguji dan Mencetak QR Code

1. Pindai QR menggunakan kamera Android.
2. Pindai menggunakan kamera iPhone.
3. Pastikan QR membuka URL yang benar.
4. Pastikan tidak muncul pesan login GitHub atau Netlify.
5. Cetak versi percobaan pada kertas putih.
6. Pindai kembali sebelum dicetak massal.
7. Jaga area putih di sekitar QR minimal sekitar 10% dari ukuran QR.
8. Jangan melipat atau menutup bagian QR pada undangan.

## Mengubah URL Tanpa Menambah QR Baru

QR mengarah ke URL yang tertanam saat QR dibuat. Jika ingin URL lama otomatis mengarah ke URL baru:

- Gunakan URL yang tidak akan berubah
- Gunakan custom domain
- Gunakan layanan short link
- Gunakan URL redirect permanen

Contoh URL shortener:

```text
https://go.nama-gereja.org/natal
```

QR harus mengarah ke alamat shortener agar alamat tujuan dapat diganti pada masa mendatang.

## Melakukan Perubahan Setelah Hosting

Ikuti [Tutorial Memperbarui Website yang Sudah Online](#memperbarui-website-yang-sudah-online). Setelah deploy selesai, jika URL tidak berubah, QR Code lama tetap dapat digunakan. Untuk membuat atau menguji QR, ikuti [panduan membuat QR Code](#membuat-qr-code).

## Troubleshooting

### Website tidak terbuka di XAMPP

- Pastikan Apache sudah aktif
- Pastikan folder berada di `C:\xampp\htdocs`
- Pastikan nama folder tepat
- Coba buka `http://localhost/NATAL_GBI2026/index.html`

### Gambar tidak muncul

- Periksa ejaan nama file
- Periksa huruf besar dan huruf kecil
- Pastikan file benar-benar berada pada folder tujuan
- Gunakan path relatif `../assets/images/nama-foto.jpg` pada halaman dalam folder `pages/`

### CSS tidak berubah

- Tekan `Ctrl + F5`
- Periksa apakah file CSS benar-benar tersimpan
- Periksa path stylesheet pada bagian `<head>`

### Halaman GitHub Pages hanya menampilkan README

- Pastikan `index.html` berada di root repository
- Pastikan GitHub Pages memakai branch `main`
- Pastikan folder deployment adalah `/ (root)`
- Tunggu beberapa menit lalu segarkan halaman

### QR tidak terbaca

- Gunakan kontras tinggi
- Jangan memperkecil QR terlalu kecil
- Jangan menambahkan logo besar di tengah
- Jangan mencetak QR dengan resolusi rendah
- Tes pada pencahayaan yang cukup

## Penyimpanan Data

Website ini tidak memerlukan database. Semua informasi dapat disimpan langsung pada file HTML atau JavaScript.

Jika konten akan sering diperbarui oleh banyak orang, pertimbangkan:

- Admin sederhana
- CMS statis
- JSON sebagai penyimpanan data
- Headless CMS

Fitur tersebut dapat ditambahkan setelah kebutuhan final panitia ditentukan.

## Status Pengembangan

Tahap berikutnya yang dapat dilanjutkan:

- Penyelesaian halaman Lagu Pujian
- Penyelesaian halaman Petugas
- Penyelesaian halaman Firman Tuhan
- Penyelesaian halaman Galeri
- Penambahan foto kegiatan
- Pengisian tanggal dan waktu final
- Pengisian nama panitia final
- Pengujian QR pada perangkat asli
