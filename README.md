# UNIWA Hub

Aplikasi web full-stack untuk mengelola informasi akademik: data mahasiswa, mata kuliah, pertemuan, dan Kartu Rencana Studi (KRS). Aplikasi memakai autentikasi JWT berbasis cookie dan membedakan dua peran pengguna: **admin** dan **mahasiswa**.

Repo ini merupakan hasil Praktikum Pemrograman Web.

## Fitur

### Admin
- Login sebagai admin
- CRUD data mahasiswa
- CRUD mata kuliah
- CRUD pertemuan pada setiap mata kuliah
- Kelola KRS: daftarkan dan batalkan mahasiswa pada mata kuliah
- Melihat ringkasan jumlah data pada dashboard

### Mahasiswa
- Registrasi akun menggunakan NIM yang sudah terdaftar
- Login sebagai mahasiswa
- Melihat mata kuliah yang diambil (KRS)
- Melihat daftar pertemuan untuk mata kuliah yang diambil
- Mendapat `403` jika mencoba membuka pertemuan mata kuliah yang belum diambil
