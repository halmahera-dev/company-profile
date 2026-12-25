import type { en } from "./en";

export const id: typeof en = {
  title: "Halmahera · Software yang nyaman dipakai",
  description:
    "Halmahera adalah studio software di Indonesia. Kami menggarap setiap detail untuk pemakainya, membuatnya cepat, dan mengarahkannya ke satu angka yang menentukan bisnis Anda.",
  shareImage: {
    source: "/share/en.png",
    alt: "Halmahera. Planet di dalam cincin orbit, dengan latar gelap.",
  },
  menu: "Menu",
  mainMenu: "Utama",
  footer: "Kaki halaman",
  services: {
    label: "Layanan",
    links: [
      { stop: "design", label: "Desain", description: "Detail yang bisa dirasakan." },
      { stop: "software", label: "Software", description: "Cepat dan dibuat dengan teliti." },
      { stop: "business", label: "Bisnis", description: "Setiap layar menuju satu angka." },
      {
        stop: "intelligence",
        label: "Kecerdasan",
        description: "AI terdepan dengan biaya jauh lebih kecil.",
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
