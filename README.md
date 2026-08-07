# StoraVest Website

Landing page React + Vite untuk produk monitoring lumbung berbasis AI dan IoT.

## Jalankan secara lokal

Persyaratan: Node.js 22 dan npm.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Halaman login tersedia di
`http://localhost:3000/login`.

Sebelum deploy, pastikan build produksi berhasil:

```bash
npm run build
```

Hasil build berada di folder `dist`.

## Deploy ke Cloudflare Pages

Jalur termudah adalah menghubungkan repository GitHub atau GitLab. Setiap push
ke branch produksi akan otomatis membuat deployment baru.

### 1. Push proyek ke GitHub atau GitLab

Buat repository kosong di GitHub/GitLab. Jika folder proyek ini belum menjadi
repository Git tersendiri, jalankan dari folder proyek:

```bash
git init
git add .
git commit -m "Initial StoraVest deployment"
git branch -M main
git remote add origin URL_REPOSITORY_KAMU
git push -u origin main
```

Ganti `URL_REPOSITORY_KAMU` dengan URL repository, misalnya
`https://github.com/username/storavest.git`.

Jika repository dan remote sudah tersedia, cukup:

```bash
git add .
git commit -m "Update website"
git push
```

### 2. Buat proyek Cloudflare Pages

1. Masuk ke [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Buka **Workers & Pages**.
3. Pilih **Create application** → **Pages** → **Connect to Git**.
4. Hubungkan GitHub/GitLab dan izinkan Cloudflare membaca repository.
5. Pilih repository StoraVest lalu tekan **Begin setup**.

### 3. Isi konfigurasi build

Gunakan nilai berikut:

| Pengaturan | Nilai |
| --- | --- |
| Project name | `storavest` atau nama lain yang tersedia |
| Production branch | `main` |
| Framework preset | `Vite` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Kosongkan jika `package.json` ada di root repository |

Environment variable tidak diperlukan. Jika build mengeluhkan versi Node.js,
tambahkan environment variable berikut di pengaturan build:

| Variable | Value |
| --- | --- |
| `NODE_VERSION` | `22` |

Klik **Save and Deploy**. Cloudflare akan memasang dependency, menjalankan
build, lalu memberikan URL publik seperti:

```text
https://storavest.pages.dev
```

Status dan URL produksi dapat dilihat di **Workers & Pages → StoraVest →
Deployments**.

### 4. Verifikasi deployment

Buka dan periksa:

- `https://NAMA_PROYEK.pages.dev/`
- `https://NAMA_PROYEK.pages.dev/login`
- video Hero dapat diputar;
- animasi scroll berjalan di desktop dan mobile;
- navbar, tema gelap, serta accordion FAQ bekerja.

Cloudflare Pages otomatis menangani fallback SPA selama proyek tidak memiliki
file `404.html` di root output. Karena itu URL `/login` dapat dibuka atau
di-refresh langsung tanpa konfigurasi redirect tambahan.

## Memperbarui website

Setelah Git integration aktif, deployment berikutnya hanya memerlukan push:

```bash
git add .
git commit -m "Update landing page"
git push
```

Cloudflare otomatis membangun versi baru. Branch selain `main` akan mendapat
preview URL tersendiri dan tidak mengganti website produksi.

## Menggunakan domain sendiri (opsional)

1. Buka **Workers & Pages → StoraVest → Custom domains**.
2. Pilih **Set up a domain**.
3. Masukkan domain, misalnya `storavest.id` atau `www.storavest.id`.
4. Ikuti pemeriksaan DNS hingga status domain menjadi **Active**.

Untuk apex domain seperti `storavest.id`, domain harus menjadi zone pada akun
Cloudflare dan nameserver diarahkan ke Cloudflare. Untuk subdomain pada DNS
eksternal, buat CNAME menuju `NAMA_PROYEK.pages.dev` setelah domain lebih dulu
ditambahkan melalui menu **Custom domains**.

## Jika deployment gagal

### Build gagal

Pastikan konfigurasi persis seperti berikut:

```text
Build command: npm run build
Build output directory: dist
NODE_VERSION: 22
```

Jalankan `npm run build` secara lokal. Error lokal yang sama perlu diperbaiki
sebelum push ulang.

### Website menampilkan 404

- Pastikan output directory adalah `dist`, bukan `/dist` atau `public`.
- Pastikan log build menghasilkan `dist/index.html`.
- Jangan menambahkan `404.html` jika ingin mempertahankan fallback SPA.

### Domain sendiri belum aktif

Tunggu propagasi DNS, lalu periksa kembali status di **Custom domains**. Jangan
hanya membuat CNAME secara manual; domain harus didaftarkan ke proyek Pages
melalui dashboard terlebih dahulu.

## Referensi resmi

- [Deploy Vite ke Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-a-vite3-project/)
- [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [SPA routing dan serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Build image dan versi Node.js](https://developers.cloudflare.com/pages/configuration/build-image/)
