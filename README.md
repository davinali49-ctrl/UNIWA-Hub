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

## Relasi Data

| Relasi | Keterangan |
| --- | --- |
| `Mahasiswa` 1 — N `User` | Satu mahasiswa memiliki satu akun |
| `MataKuliah` 1 — N `Pertemuan` | One-to-many |
| `Mahasiswa` N — N `MataKuliah` | Many-to-many melalui koleksi `KRS` |

Constraint unik yang dijaga di level database:

- `Mahasiswa.nim`
- `MataKuliah.kodeMK`
- `Pertemuan(mataKuliahId, nomorPertemuan)` — nomor pertemuan tidak boleh sama dalam satu mata kuliah
- `KRS(mahasiswaId, mataKuliahId)` — mahasiswa tidak bisa mendaftar dua kali pada mata kuliah yang sama

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Backend | Node.js, Express 5, MongoDB, Mongoose, JWT, bcryptjs |
| Frontend | React 19, Vite, React Router |

## Struktur Repo

```
Backend/            API Express + MongoDB
Frontend/react/     Aplikasi React (versi aktif)
Frontend/           Versi statis awal HTML/CSS/JS (arsip praktikum)
Lab/                Latihan login session (arsip praktikum)
```

> `Frontend/` dan `Lab/` adalah arsip tugas minggu-minggu awal. Aplikasi yang aktif dijalankan dari `Frontend/react/`.

## Menjalankan Aplikasi

### 1. Backend

```bash
cd Backend
npm install
```

Salin `.env.example` menjadi `.env`, lalu isi nilainya:

```bash
cp .env.example .env
```

Jalankan seed untuk membuat akun admin dan mahasiswa demo (opsional):

```bash
npm run seed
```

Jalankan server:

```bash
npm run dev
```

API berjalan di `http://localhost:5000`.

### 2. Frontend

```bash
cd Frontend/react
npm install
npm run dev
```

Aplikasi berjalan di `http://localhost:5173`.

## Environment Variables

Buat file `Backend/.env`. **Jangan commit file ini.** Gunakan `Backend/.env.example` sebagai template.

| Variabel | Keterangan |
| --- | --- |
| `PORT` | Port API (default `5000`) |
| `MONGO_URI` | Connection string MongoDB |
| `JWT_SECRET` | Secret untuk menandatangani JWT |
| `JWT_EXPIRES_IN` | Masa berlaku token (default `1d`) |
| `FRONTEND_URL` | Origin frontend untuk CORS (default `http://localhost:5173`) |
| `ADMIN_EMAIL` | Email akun admin |
| `ADMIN_PASSWORD` | Password akun admin |
| `DEMO_MAHASISWA_NIM` | NIM mahasiswa demo |
| `DEMO_MAHASISWA_NAMA` | Nama mahasiswa demo |
| `DEMO_MAHASISWA_PRODI` | Program studi mahasiswa demo |
| `DEMO_MAHASISWA_EMAIL` | Email akun mahasiswa demo |
| `DEMO_MAHASISWA_PASSWORD` | Password akun mahasiswa demo |

## Ringkasan API

Semua route di bawah `/api`. Route admin memerlukan login admin, route mahasiswa memerlukan login mahasiswa.

### Auth
| Method | Endpoint | Akses |
| --- | --- | --- |
| POST | `/auth/register` | Publik |
| POST | `/auth/login` | Publik |
| POST | `/auth/logout` | Publik |
| GET | `/auth/me` | Login |

### Mahasiswa
| Method | Endpoint | Akses |
| --- | --- | --- |
| GET | `/mahasiswa` | Admin |
| GET | `/mahasiswa/:id` | Admin |
| POST | `/mahasiswa` | Admin |
| PUT | `/mahasiswa/:id` | Admin |
| DELETE | `/mahasiswa/:id` | Admin |

### Mata Kuliah
| Method | Endpoint | Akses |
| --- | --- | --- |
| GET | `/mata-kuliah` | Admin |
| GET | `/mata-kuliah/:id` | Admin |
| POST | `/mata-kuliah` | Admin |
| PUT | `/mata-kuliah/:id` | Admin |
| DELETE | `/mata-kuliah/:id` | Admin |

### Pertemuan
| Method | Endpoint | Akses |
| --- | --- | --- |
| GET | `/pertemuan` | Admin |
| GET | `/pertemuan/mata-kuliah/:mataKuliahId` | Admin |
| POST | `/pertemuan` | Admin |
| PUT | `/pertemuan/:id` | Admin |
| DELETE | `/pertemuan/:id` | Admin |

### KRS
| Method | Endpoint | Akses |
| --- | --- | --- |
| GET | `/krs` | Admin |
| GET | `/krs/mahasiswa/:mahasiswaId` | Admin |
| POST | `/krs` | Admin |
| DELETE | `/krs/:id` | Admin |

### Dashboard Mahasiswa
| Method | Endpoint | Akses |
| --- | --- | --- |
| GET | `/mahasiswa-dashboard/dashboard` | Mahasiswa |
| GET | `/mahasiswa-dashboard/mata-kuliah/:mataKuliahId/pertemuan` | Mahasiswa |

## Catatan Keamanan

- File `.env` dan seluruh variannya sudah di-ignore oleh Git.
- Jangan pernah commit `MONGO_URI`, `JWT_SECRET`, password admin, atau password mahasiswa.
- Jika secret pernah ikut ter-commit atau ter-push, segera ganti nilai `JWT_SECRET`, password database, dan password admin.
- Data mahasiswa pada demo sebaiknya menggunakan data fiktif.

## Lisensi

Proyek ini dibuat untuk keperluan pembelajaran. Silakan gunakan sebagai referensi belajar.
