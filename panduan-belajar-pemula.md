# 🗺️ PETA JALAN BELAJAR: WEB DEVELOPMENT DARI NOL

Maaf ya, panduan sebelumnya kosong karena saya baru saja menyiapkannya khusus untukmu! 

Dokumen ini adalah **kompas** harianmu. Simpan file ini dan buka di editor VS Code kamu untuk dibaca sambil belajar.

---

## 🎨 Fase 1: HTML & CSS (Kerangka & Dekorasi)
*Estimasi waktu: 3 - 5 Hari*

Jangan habiskan waktu berminggu-minggu menghafal semua tag CSS. Cukup pahami konsep dasarnya saja.

### 🎯 Yang Wajib Dipahami:
1.  **Tag HTML Dasar**: 
    *   `<div>` (kotak wadah/container)
    *   `<h1>` sampai `<h6>` (untuk judul)
    *   `<p>` (untuk teks/paragraf)
    *   `<button>` (untuk tombol klik)
2.  **CSS Selector & Styling**: Cara memilih tag (lewat kelas `.nama-class`) lalu memberinya warna (`color`, `background-color`) dan ukuran (`font-size`, `width`, `height`).
3.  **Box Model**: Memahami perbedaan **Padding** (jarak di dalam kotak) dan **Margin** (jarak di luar kotak).
4.  **Flexbox (SANGAT PENTING!)**: Cara menyusun kotak-kotak agar rapi berjajar ke samping (`flex-direction: row`) atau ke bawah (`flex-direction: column`).

> 💡 **Praktek Terbaik:** Buka file `00-dasar-html-css.html` di editor VS Code kamu. Coba ubah warna background, ubah padding tombol, lalu lihat apa yang berubah di browser.

---

## ⚡ Fase 2: JavaScript Dasar (Interaktivitas)
*Estimasi waktu: 1 Minggu*

JavaScript membuat halaman web yang "mati" menjadi "hidup" dan bisa berpikir/bereaksi terhadap tindakan pengguna.

### 🎯 Yang Wajib Dipahami:
1.  **Variabel (`let` & `const`)**: Tempat menyimpan data/informasi di memori komputer.
2.  **Fungsi (Function)**: Kumpulan baris perintah yang dibungkus agar bisa dipanggil berulang kali untuk melakukan tugas tertentu.
3.  **Event Listener (`click`)**: Sensor untuk mendeteksi interaksi pengguna (seperti mendeteksi saat tombol diklik).
4.  **DOM Manipulation**: Cara JavaScript mengubah isi HTML secara langsung (seperti mengubah teks skor saat tombol ditekan).

> 💡 **Praktek Terbaik:** Mainkan file `01-dasar-js.html`. Coba tambahkan variabel baru, ubah fungsi `updateTampilan` untuk menampilkan teks yang berbeda.

---

## 🚀 Fase 3: Modern JS / ES6 (Bahan Bakar React)
*Estimasi waktu: 2 - 3 Hari*

React menggunakan gaya penulisan JavaScript modern. Kamu harus tahu ini agar tidak bingung saat membaca kode React.

### 🎯 Yang Wajib Dipahami:
1.  **Arrow Function**: Cara singkat menulis fungsi: `const namaFungsi = () => {}`.
2.  **Template Literals**: Menggabungkan string dan variabel dengan backtick `` `Halo ${nama}` `` (bukan pakai tanda tambah `+` lagi).
3.  **Destructuring**: Mengambil data dari objek/array dengan cepat: `const { nama, peran } = props`.
4.  **Array Map (`.map()`)**: Mengubah daftar data (array) menjadi elemen HTML (sangat sering dipakai di React untuk menampilkan daftar produk, chat, dll).

---

## ⚛️ Fase 4: React JS (Dunia Komponen)
*Fokus Utama Kita*

Setelah kamu paham dasar-dasar di atas, barulah masuk ke React. Di sini, kita tidak lagi membuat satu file HTML panjang, melainkan memotong-motong halaman web menjadi modul-modul kecil.

### 🎯 Yang Wajib Dipahami:
1.  **Component**: Memecah UI menjadi bagian-bagian kecil (seperti file `KartuProfil.jsx` yang kita buat).
2.  **Props**: Cara mengirimkan data dari luar ke dalam komponen (seperti mengirim `nama="Yunique"` ke `KartuProfil`).
3.  **State (`useState`)**: Ingatan lokal komponen. Ketika State berubah, React otomatis menggambar ulang tampilan layar secara instan.

---

## 🛠️ METODE BELAJAR TERCEPAT: "T-M-H"

Jika kamu hanya membaca teori atau menonton tutorial video, kamu akan cepat lupa. Gunakan metode ini setiap hari di VS Code:

### 1. Tiru (Copy)
Jalankan kode contoh yang berfungsi. Tulis ulang sendiri kodenya di editormu (jangan di-*copy-paste*). Ini membangun memori otot jari-jarimu agar terbiasa mengetik tanda kurung `{}` atau `()`.

### 2. Modifikasi (Modify)
Tanyakan pada dirimu: *"Bagaimana kalau warna tombol ini saya ganti?"*, *"Bagaimana kalau skors-nya bertambah +5 bukan +1?"*. Lakukan perubahan kecil itu dan rasakan efeknya.

### 3. Hancurkan (Break & Debug)
**Inilah rahasia para programmer hebat:** Sengaja buat kodemu rusak! Hapus tanda kurung tutup `}`, atau salahkan nama variabel. Baca pesan error merah yang muncul di terminal atau browser. Saat kamu belajar cara memperbaiki kerusakan, di situlah pemahamanmu meningkat drastis!

---

*Panduan ini dibuat penuh semangat untuk menemani perjalanan belajarmu. Kamu pasti bisa!* 💪
