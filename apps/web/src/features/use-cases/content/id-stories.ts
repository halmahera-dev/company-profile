import type { UseCaseId } from "../use-cases";
import type { StoryText } from "./en-stories";

export const idStories: Record<UseCaseId, StoryText> = {
  government: {
    beforeExample: [
      "Di Indonesia, warga bisa melaporkan masalah kepada pemerintah lewat ponsel. Mereka bisa melaporkan jalan rusak atau lampu jalan yang mati tanpa datang ke kantor. Salah satu layanannya adalah SP4N-LAPOR!, yang menghubungkan 718 kementerian, pemerintah daerah, dan BUMN. Sampai September 2026, layanan ini sudah menerima lebih dari 1,1 juta laporan [1]. Setiap laporan membantu pemerintah melihat apa yang perlu diperbaiki.",
      "Mengirim laporan sekarang mudah, tetapi mengurusnya masih lambat. Sebuah studi tahun 2026 tentang SP4N-LAPOR! menyebutkan bahwa petugas masih memilah laporan secara manual. Sebagian laporan juga tidak lengkap atau masuk ke instansi yang salah [2]. Selain itu, setiap orang menulis dengan kata-katanya sendiri. Dua laporan tentang masalah yang sama bisa terlihat seperti dua masalah berbeda. Kesulitan utamanya, petugas harus membaca dan membandingkan semua laporan, dan itu butuh waktu serta ketelitian.",
      "Supaya lebih jelas, berikut contoh yang kami buat. Sebuah jalan dekat sekolah rusak, dan 100 orang melaporkannya dalam satu minggu. Tiga dari laporan itu ada di bawah ini. Tidak satu pun menyebut nama jalannya, dan hanya dua yang menyebut sekolah. Petugas yang membacanya satu per satu harus menjawab 100 laporan. Bagi tim yang memperbaiki jalan, pekerjaannya hanya satu.",
    ],
    afterExample: [
      "Agar petugas tidak perlu mengerjakan semua itu, laporan harus dipilah sebelum dibaca. Bangkok sudah melakukan sebagiannya. Layanannya, Traffy Fondue, memakai AI untuk membaca setiap laporan dan mengirimnya ke instansi yang tepat. Layanan ini sudah mengurus lebih dari 1,33 juta laporan. Rata-rata waktu penyelesaian masalah turun dari sekitar satu bulan menjadi dua hari kerja [2]. Studi yang sama menyarankan agar SP4N-LAPOR! juga menemukan laporan ganda, dan agar laporan penting diperiksa oleh manusia. Namun, studi itu baru berupa rencana, bukan sistem yang sudah berjalan. Jadi, langkah ini masih perlu dikerjakan.",
      "Karena itu, kami akan membuat sistem yang mengelompokkan laporan lebih dulu. AI membaca setiap laporan, menyatukan laporan tentang masalah yang sama, dan menyarankan instansi yang sebaiknya mengerjakannya. Petugas Anda memeriksa kelompok itu dan menyetujuinya sebelum apa pun dikirim. Pekerjaan memilah jadi berkurang, tetapi keputusan tetap di tangan petugas. Dinas PU lalu menerima satu laporan, bukan 100, dan semua pelapor bisa memantau perbaikannya.",
    ],
    toStart:
      "Untuk mulai, kami membutuhkan laporan lama selama satu bulan yang nama pelapornya sudah dihapus, serta daftar tugas setiap instansi.",
  },
  hospitals: {
    beforeExample: [
      "Sebagian besar rumah sakit di Indonesia merawat pasien yang dijamin BPJS Kesehatan. Rumah sakit merawat pasien lebih dulu, lalu mengirim klaim untuk dibayar. BPJS memeriksa setiap klaim dan mengembalikannya jika ada yang kurang atau salah. Rumah sakit harus memperbaiki klaim itu dan mengirimnya lagi, sehingga pembayarannya cair lebih lambat.",
      "Meskipun pasien sudah dirawat, klaim tetap bisa dikembalikan karena rekam medisnya. Sebuah studi di rumah sakit umum di Klaten memeriksa 361 klaim dari akhir 2024, dan 75 di antaranya tertunda. Pada 46 dari 75 klaim itu, penyebabnya adalah resume medis yang tidak lengkap [1]. Hasil pemeriksaan yang hilang atau kode yang salah juga bisa menahan klaim. Kesulitan utamanya, rumah sakit sering baru tahu setelah pasien pulang, saat dokter sudah sibuk dengan pasien lain.",
      "Supaya lebih jelas, berikut contoh yang kami buat. Sebuah rumah sakit punya 19 rekam medis yang harus dikirim hari ini, dan 18 di antaranya lengkap. Rekam medis 2043 belum ditandatangani dokter. Jika tidak ada yang mengetahuinya hari ini, klaimnya bisa dikembalikan nanti. Lalu seseorang harus mencari rekam medis dan dokternya lagi. Jika ada yang mengetahuinya sekarang, cukup satu tanda tangan.",
    ],
    afterExample: [
      "Agar ini tidak terjadi, rekam medis harus diperiksa sebelum keluar dari rumah sakit. Studi di Klaten menyarankan hal yang sama, yaitu memeriksanya sebelum pasien pulang [1]. Pemerintah juga sedang mengubah cara klaim dikirim. Sampai Mei 2026, sekitar 2.400 rumah sakit sudah mengirim rekam medis elektronik ke SATUSEHAT, platform data kesehatan nasional. Sejak Agustus 2026, rumah sakit menguji klaim yang memakai rekam medis elektronik ini, bukan dokumen hasil pindai. Pemerintah berencana mewajibkannya pada 2027 jika rumah sakit sudah siap [2]. Namun, rekam medis elektronik pun bisa tidak lengkap, jadi rumah sakit tetap harus menemukan apa yang kurang.",
      "Karena kekurangannya harus ditemukan lebih awal, kami akan menambahkan pemeriksaan di antara sistem rumah sakit Anda dan SATUSEHAT. Anda tetap memakai sistem yang ada sekarang. Pemeriksaan ini membaca setiap rekam medis, menunjukkan apa yang kurang, dan memberi tahu siapa yang perlu melengkapinya. Dokter membaca rekam medis dan menandatanganinya, lalu sistem memeriksanya lagi. SATUSEHAT hanya menerima rekam medis yang lengkap, dan tim Anda tahu ada masalah pada hari yang sama.",
    ],
    toStart:
      "Untuk mulai, kami membutuhkan akun uji coba di sistem rumah sakit Anda dan beberapa klaim yang dikembalikan, dengan nama pasien yang sudah dihapus.",
  },
  freight: {
    beforeExample: [
      "Perusahaan yang mengirim barang lewat laut menyerahkan kontainernya kepada perusahaan logistik, lalu menunggu. Jadwal truk, gudang, dan pelanggannya bergantung pada hari kapal tiba. Karena itu, bagi pelanggan, hari tiba sering lebih penting daripada posisi kapal saat ini.",
      "Setiap kapal punya jadwal, tetapi banyak kapal tidak menepatinya. Pada September 2026, hanya 50,6% kapal kontainer di seluruh dunia yang tiba tepat waktu. Kapal yang terlambat rata-rata mundur 6,65 hari [1]. Kabar keterlambatan juga datang lambat. Dalam survei 2026 oleh Descartes, perusahaan software logistik, 37% perusahaan logistik mengatakan mereka menelepon perusahaan pelayaran untuk menanyakan kiriman, dan 41% memakai spreadsheet dan email [2]. Kesulitan utamanya, tanggal baru sampai ke tim Anda lebih dulu, dan setiap pelanggan harus menelepon untuk mengetahuinya.",
      "Supaya lebih jelas, berikut contoh yang kami buat. Sebuah kontainer berangkat dari Singapura dan seharusnya tiba di Jakarta hari Kamis. Kapalnya terlambat satu hari, jadi pemeriksaan bea cukai dan kedatangannya mundur ke hari Jumat. Tim Anda tahu soal ini, tetapi pelanggan sudah memesan truk untuk hari Kamis. Satu kapal yang terlambat bisa membawa kontainer milik banyak pelanggan, dan semuanya menanyakan hal yang sama.",
    ],
    afterExample: [
      "Untuk menjawab pertanyaan ini sebelum pelanggan bertanya, tanggal baru harus mudah dibagikan. Indonesia sudah mengerjakan sebagiannya. National Logistics Ecosystem, proyek yang dimulai oleh Bea Cukai, mencakup sistem nasional untuk melacak barang sejak kapal tiba sampai berangkat lagi. Pada Oktober 2024, Bea Cukai menulis bahwa platform itu masih diuji, dan beberapa perusahaan belum bisa menghubungkan sistemnya [3]. Sistem nasional seperti ini bisa menunjukkan posisi barang. Namun, pelanggan Anda juga perlu tahu pengaruh keterlambatan pada kontainernya sendiri, dan kabar itu tetap datang dari Anda.",
      "Karena kabar itu datang dari Anda, kami akan membuat satu halaman untuk setiap pengiriman. Tim Anda mencatat keterlambatan sekali, dan semua jadwal berikutnya di rute itu ikut berubah. Pelanggan membuka halaman itu, lalu melihat hari tiba yang baru dan langkah selanjutnya dengan bahasa yang jelas. Tim Anda yang menentukan apa yang dilihat pelanggan. Pelanggan lalu bisa menggeser jadwal truk ke hari Jumat tanpa menelepon Anda.",
    ],
    toStart:
      "Untuk mulai, kami membutuhkan satu rute dan pesan-pesan pelanggan Anda tentang rute itu.",
  },
  distributors: {
    beforeExample: [
      "Banyak orang Indonesia membeli beras, sabun, dan camilan di warung atau toko kecil dekat rumah. Pada awal 2025, toko kecil dan pasar menyumbang 67% penjualan barang kebutuhan sehari-hari di negara ini [1]. Distributor mengantar barang ke toko-toko itu, dan sering mengizinkan toko membayar belakangan. Dengan begitu, rak toko tetap penuh dan distributor bisa menjual lebih banyak.",
      "Penjualan dengan tempo mendatangkan lebih banyak pesanan, tetapi uangnya bisa lama kembali. Sebuah studi tentang distributor di Padang menunjukkan seberapa lama. Pelanggannya harus membayar dalam 14 hari, tetapi pada 2019 mereka rata-rata baru membayar setelah sekitar 71 hari. Pada akhir tahun itu, 18% dari utang mereka belum dibayar [2]. Kesulitan utamanya, yang bertemu dengan toko adalah tenaga penjual, sedangkan daftar tagihan yang belum dibayar ada di kantor.",
      "Supaya lebih jelas, berikut contoh yang kami buat. Seorang tenaga penjual mengunjungi Toko Melati, toko keenam dari 14 toko hari itu. Toko itu ingin memesan 20 karung beras lagi, dan stok yang tersedia ada 48 karung. Tagihan terakhirnya sudah terlambat 14 hari. Jika tenaga penjual tidak tahu, toko mendapat beras lagi dan utangnya bertambah. Jika tahu, dia bisa meminta pembayaran selagi masih di toko.",
    ],
    afterExample: [
      "Untuk mencegahnya, beberapa distributor menghentikan pesanan baru dari toko yang belum membayar. Distributor di Padang itu sudah punya aturan ini. Kantornya menahan tagihan baru untuk pelanggan yang masih berutang, lalu mengizinkannya lagi setelah pelanggan membayar. Namun, tim penjualan mengumpulkan pembayaran lebih dulu, baru menyerahkan laporan ke kantor. Kantor lalu mengetiknya ke program akuntansi [2]. Utang pelanggan tetap naik dari Rp2,5 miliar pada 2016 menjadi Rp4,6 miliar pada 2019, sementara penjualan juga naik. Aturan di kantor tidak cukup jika pesanan dibuat di toko.",
      "Karena pesanan dibuat di toko, kami akan memberi tenaga penjual dan kantor satu catatan yang sama. Di toko, tenaga penjual memeriksa stok dan tagihan yang belum dibayar, menagih pembayaran, lalu mengirim pesanan. Kantor melihat angka yang sama pada waktu yang sama, jadi tidak ada yang mengetik ulang laporan. Sistem ini mulai dari daftar stok dan tagihan Anda yang belum dibayar. Tenaga penjual tetap menentukan cara berbicara dengan pemilik toko, tetapi dia tahu siapa yang masih berutang sebelum barang dikirim lagi.",
    ],
    toStart:
      "Untuk mulai, kami membutuhkan daftar stok, daftar tagihan yang belum dibayar, dan satu hari ikut berkeliling bersama seorang tenaga penjual.",
  },
  exporters: {
    beforeExample: [
      "Indonesia adalah produsen kopi terbesar ketiga di dunia, dan sebagian besar kopinya berasal dari kebun kecil. Antara 1,7 dan 1,9 juta orang menanamnya, dan sebagian besar punya lahan kurang dari satu hektare [1]. Banyak kopi ini melewati pengepul dan pedagang setempat sebelum sampai ke eksportir. Karena itu, satu karung bisa berisi kopi dari banyak kebun.",
      "Cara membeli seperti ini sudah lama berjalan, tetapi pembeli di Eropa sekarang perlu tahu lebih banyak. Aturan baru Uni Eropa mewajibkan kopi berasal dari lahan yang hutannya tidak ditebang setelah 2020. Aturan ini berlaku untuk perusahaan besar dan menengah mulai 30 Desember 2026, dan untuk perusahaan yang lebih kecil mulai 30 Juni 2027 [2]. Pembeli harus punya lokasi setiap kebun asal kopi, dan kopi tanpa lokasi itu tidak boleh dijual di sana [1]. Kesulitan utamanya, kopi tercampur di perjalanan, dan nama kebunnya bisa hilang.",
      "Supaya lebih jelas, berikut contoh yang kami buat. Lot kopi 0412 berasal dari 24 kebun dan dibeli oleh empat pengepul. Pembeli Anda bertanya di mana kopi itu ditanam. Jika setiap pengepul memakai buku catatan, seseorang harus menelepon keempatnya dan mencocokkan catatan mereka. Jika setiap pembelian disimpan bersama nama kebunnya, jawabannya sudah ada.",
    ],
    afterExample: [
      "Untuk menjawab pembeli, lokasi harus disimpan saat kopi dibeli. Pemerintah sudah mendaftarkan kebun kecil dan lokasinya. Namun, sampai Desember 2024 baru 10.985 petani kopi yang terdaftar, atau kurang dari 1% dari semuanya. Eksportir besar tidak menunggu dan membuat sistem sendiri untuk memetakan kebun mereka. Laporan yang sama menyebutkan bahwa eksportir yang lebih kecil mungkin belum sesiap itu, meskipun mereka mengenal petaninya dengan baik [1]. Bagi mereka, langkah ini masih perlu dikerjakan.",
      "Karena itu, kami akan membuat buku catatan digital yang sederhana untuk pengepul Anda. Mereka mencatat setiap pembelian di ponsel, dengan atau tanpa sinyal, dan setiap pembelian menyimpan lokasi kebunnya. Saat Anda membuat lot, sistem tahu kebun mana saja yang ada di dalamnya. Anda memeriksa lot itu dan mengirim lokasi kebun bersama kopinya. Pembeli lalu bisa melihat ke-24 lokasinya. Ini tidak membuktikan bahwa tidak ada hutan yang ditebang, tetapi pembeli jadi tahu tempat mana yang perlu diperiksa.",
    ],
    toStart:
      "Untuk mulai, kami membutuhkan catatan pembelian satu pengepul dan satu pagi di tempat mereka membeli kopi.",
  },
};
