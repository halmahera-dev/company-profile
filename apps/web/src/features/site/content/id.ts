import type { en } from "./en";

export const id: typeof en = {
  title: "Halmahera · Software yang nyaman dipakai",
  description:
    "Halmahera adalah studio software di Indonesia. Kami menggarap setiap detail untuk pemakainya, membuatnya cepat, dan mengarahkannya ke satu angka yang paling penting bagi bisnis Anda.",
  shareImage: {
    source: "/share/id.png",
    line: "Studio software di Indonesia.",
    alt: "Halmahera. Kami membuat software yang nyaman dipakai. Planet di dalam cincin orbit, dengan latar gelap.",
  },
  menu: "Menu",
  mainMenu: "Utama",
  footer: "Bagian bawah halaman",
  services: {
    label: "Layanan",
    links: [
      { stop: "design", label: "Desain", description: "Detail yang bisa dirasakan." },
      { stop: "software", label: "Software", description: "Cepat dan dibuat dengan teliti." },
      { stop: "business", label: "Bisnis", description: "Setiap layar menuju satu angka." },
      {
        stop: "intelligence",
        label: "Kecerdasan",
        description: "AI terdepan dengan biaya jauh lebih rendah.",
      },
    ],
  },
  useCases: {
    label: "Contoh kasus",
    heading: "Menurut industri",
    all: "Semua contoh kasus",
  },
  about: "Tentang kami",
  theme: {
    label: "Tema",
    choices: { system: "Tema sistem", light: "Tema terang", dark: "Tema gelap" },
  },
};
