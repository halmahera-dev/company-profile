import akmalPhoto from "../../../public/members/akmal.webp";
import ariqPhoto from "../../../public/members/ariq.webp";
import falifPhoto from "../../../public/members/falif.webp";
import nadyaPhoto from "../../../public/members/nadya.webp";
import zakiPhoto from "../../../public/members/zaki.webp";

export const awards = {
  lidm: { place: { en: "1st Place", id: "Juara 1" }, event: "LIDM 2024" },
  llama: { place: { en: "3rd Place", id: "Juara 3" }, event: "Meta Llama Hackathon 2024" },
  gemastik: { place: { en: "3rd Place", id: "Juara 3" }, event: "Gemastik 2024" },
} as const;

export const members = [
  {
    name: "Nadya",
    title: { en: "Product & Business Lead", id: "Pemimpin Produk dan Bisnis" },
    photo: nadyaPhoto,
    bio: "Turns a vague problem into a product someone will pay for. Owns the pitch, the plan, and the numbers.",
    awards: [awards.lidm, awards.llama],
  },
  {
    name: "Ariq",
    title: { en: "Product Design Engineer", id: "Desainer dan Engineer Produk" },
    photo: ariqPhoto,
    bio: "Designs the screens and writes the code for them.",
    awards: [awards.lidm, awards.llama],
  },
  {
    name: "Zaki",
    title: { en: "Research Lead", id: "Pemimpin Riset" },
    photo: zakiPhoto,
    bio: "Reads the papers, then checks that the model does what we said.",
    awards: [awards.gemastik],
  },
  {
    name: "Akmal",
    title: { en: "AI & Software Engineer", id: "Engineer AI dan Software" },
    photo: akmalPhoto,
    bio: "Builds the AI pipelines and the backend under them. Happiest when a demo runs on the first try.",
    awards: [awards.gemastik],
  },
  {
    name: "Falif",
    title: { en: "Data Engineer", id: "Engineer Data" },
    photo: falifPhoto,
    bio: "Cleans, moves, and shapes the data every model depends on. Makes messy sources usable.",
    awards: [awards.gemastik],
  },
];
