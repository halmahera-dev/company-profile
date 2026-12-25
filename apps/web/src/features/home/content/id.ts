import type { en, IntroPart } from "./en";

const intro: IntroPart[] = [
  { text: "Kami menggarap setiap detail untuk " },
  { icon: "person", besideIcon: "orang", text: " yang memakainya" },
  { text: ", membuatnya " },
  { icon: "bolt", besideIcon: "cepat", text: "" },
  { text: ", dan mengarahkannya ke " },
  { icon: "star", besideIcon: "satu", text: " angka" },
  { text: " yang paling penting bagi bisnis Anda." },
];

export const id: typeof en = {
  opening: {
    headline: "Kami membuat software yang nyaman dipakai.",
    intro,
    seeUseCases: "Lihat contoh kasus",
  },
  story: {
    label: "Pembuka, lalu empat hal yang menjadi fokus kami",
    title: "Kami fokus pada empat hal.",
    stopsLabel: "Empat hal",
    things: {
      design: {
        name: "Desain",
        body: "Kami memperhatikan setiap detail karena orang bisa merasakannya.",
        note: "",
      },
      software: {
        name: "Software",
        body: "Kami membangunnya dengan teliti dan membuat semuanya berjalan cepat.",
        note: "",
      },
      business: {
        name: "Bisnis",
        body: "Kami mengarahkan setiap layar ke angka yang paling penting bagi Anda.",
        note: "Angka-angka ini hanya contoh.",
      },
      intelligence: {
        name: "Kecerdasan",
        body: "Kami menyediakan AI terdepan dengan biaya yang jauh lebih rendah.",
        note: "",
      },
    },
    engine: {
      label:
        "Mesin software yang terbuka menjadi lima bagian: antarmuka, logika, cache, antrean, dan basis data.",
      floors: [
        { name: "Basis data", detail: "Menyimpan setiap pesanan dengan aman." },
        { name: "Antrean", detail: "Mengerjakan tugas lambat di belakang layar." },
        { name: "Cache", detail: "Mengingat jawaban terbaru." },
        { name: "Logika", detail: "Menentukan langkah selanjutnya." },
        { name: "Antarmuka", detail: "Langsung menanggapi sentuhan Anda." },
      ],
    },
    windowPicture: {
      source: "/home/id/freight-window.webp",
      alt: "Pengiriman dari Jakarta ke Rotterdam, ditampilkan sebagai satu garis perjalanan",
    },
    panelPicture: {
      source: "/home/id/freight-panel.webp",
      alt: "Truk sudah sampai di pelabuhan, dengan catatan bahwa kontainer datang sehari lebih awal",
    },
    metrics: [
      { value: "9.200", label: "orang berkunjung" },
      { value: "1.150", label: "memesan pertama kali" },
      { value: "96%", label: "menerima tepat waktu" },
    ],
    starMetric: { name: "Angka terpenting", value: "1.284", label: "pesanan ulang per minggu" },
  },
  useCases: {
    title: "Lihat apa yang bisa kami buat untuk Anda.",
    readMore: "Baca contoh kasus",
    industries: "Industri",
  },
  ending: {
    title: "Ceritakan untuk siapa Anda membuat produk.",
    body: "Orang yang Anda temui adalah orang yang mengerjakannya. Kami berlima, satu orang untuk setiap bagian pekerjaan.",
    crew: {
      product: "Produk dan bisnis",
      design: "Desain dan kode",
      research: "Riset",
      software: "AI dan software",
      data: "Data",
    },
  },
};
