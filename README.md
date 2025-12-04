🗂️ MyToba Adventure
📌 Nama Produk

MyToba Adventure

📖 Deskripsi Produk

MyToba Adventure adalah aplikasi mobile berbasis React Native + Expo Router yang dirancang untuk membantu wisatawan menjelajahi destinasi terbaik di kawasan Danau Toba, Sumatera Utara.

Aplikasi ini menyajikan pengalaman eksplorasi wisata yang:

🗺️ Interaktif

⭐ Personalisasi (favorit destinasi)

👤 Aman dengan autentikasi Firebase

📱 Berdesain modern dan responsif untuk iOS & Android

Fitur ini membuat MyToba Adventure cocok digunakan oleh wisatawan, pelajar, maupun peneliti yang ingin mendapatkan informasi wisata secara cepat dan praktis.

✨ Fitur Utama
🗺️ 1. Peta Wisata Interaktif

Menampilkan titik destinasi wisata di Danau Toba

Bisa diklik untuk melihat detail tempat

Dilengkapi tombol "Simpan" & "Jelajahi"

"Jelajahi" terhubung langsung ke Google Maps Navigation

⭐ 2. Simpan Destinasi Favorit

Disimpan berdasarkan akun pengguna

Data realtime menggunakan Firebase

Dapat dihapus kapan saja

👤 3. Login & Register (Firebase Auth)

Email + Password

Redirect otomatis ke beranda ketika login berhasil

🏔️ 4. Beranda Modern

Banner hero

Quick info panel

Menu utama

Destinasi populer + tombol "See All"

🧑‍💼 5. Profil Pengguna

Menampilkan email & avatar

Informasi aplikasi

Tombol logout

🛠️ Komponen Pembangun Produk
1. Framework & Library
Komponen	Keterangan
React Native (Expo)	Kerangka utama aplikasi
Expo Router	Navigasi modern berbasis file
TypeScript	Bahasa utama
Firebase Authentication	Login/Register
Firebase Realtime Database	Menyimpan favorit
react-native-safe-area-context	Handling notch & safe area
react-native-gesture-handler	Swipe gesture (hapus favorit)
🔌 Struktur Folder (Ringkas)
app/
 |-- (auth)/
 │     ├── login.tsx
 │     ├── register.tsx
 │     └── _layout.tsx
 |-- (tabs)/
 │     ├── index.tsx
 │     ├── map.tsx
 │     ├── saved.tsx
 │     ├── profile.tsx
 │     └── _layout.tsx
 |-- _layout.tsx
 |-- index.tsx
 |-- modal.tsx
components/
 │── MapWebView.tsx
constants/
 │── touristSpots.ts
services/
 │── databaseService.ts
config/
 │── firebase.ts
assets/
 │── images/
 │── icons/
 |-- screenshots/

🗄️ Sumber Data
1. Data Statis (Local)

File constants/touristSpots.ts

Contoh:

{
    id: 'huta-1',
    name: 'Huta Siallagan',
    shortDesc: 'Huta Siallagan adalah sebuah desa adat kuno Batak Toba yang bersejarah di Pulau Samosir, Sumatera Utara, terkenal dengan peninggalan budaya megalitik berupa "Batu Parsidangan" atau kursi dan meja batu kuno',
    coords: { lat: 2.679030780188835 , lng: 98.83626529458512 }
},

2. Firebase Realtime Database

Digunakan untuk menyimpan data favorit.

Struktur:

saved/
   └── userId/
         └── firebaseAutoKey/
                spotId:
                name:
                shortDesc:
                coords:
                savedAt:

📸 Tangkapan Layar Komponen Penting

Tersimpan pada folder:
assets/screenshots/

👨‍💻 Pengembang

Nama: Aditya Suryo Abimanyu
Aplikasi: MyToba Adventure
