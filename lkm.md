# Lembar Kerja Mahasiswa
## ES6 dan DOM Manipulation

---

### 1. Apa perbedaan hasil antara `var` dan `const` saat nilainya diubah?

`var` nilainya bisa diubah kapan saja, sedangkan `const` nilainya terkunci setelah pertama kali diisi. Kalau kita paksa ubah nilai `const`, browser langsung lempar error. Makanya `const` lebih aman dipakai supaya nilai variabel tidak berubah secara tidak sengaja.

---

### 2. Mengapa penggunaan `${}` lebih mudah dibanding tanda `+`?

Dengan `${}` (template literal), kita bisa langsung sisipkan variabel di dalam teks tanpa perlu memotong-motong string pakai tanda `+`. Hasilnya kode lebih bersih, lebih mudah dibaca, dan lebih sedikit risiko salah ketik tanda kutip atau spasi.

---

### 3. Apa yang terjadi pada elemen HTML saat `judul.classList.toggle` dijalankan?

`toggle` bekerja seperti saklar lampu — kalau class `pulas` belum ada, dia akan ditambahkan (teks jadi biru & tebal). Kalau class `pulas` sudah ada, dia akan dihapus (teks kembali normal). Makanya setiap kali tombol diklik, tampilan teksnya berganti-ganti.

---

### 4. Sebutkan satu kegunaan .map() jika diaplikasikan pada daftar produk toko online!

Misalnya kita punya array harga produk, kita bisa pakai `.map()` untuk menampilkan semua harga setelah diskon 10% tanpa mengubah data aslinya. Contoh: `harga.map(h => h * 0.9)` akan menghasilkan array harga baru yang sudah didiskon.