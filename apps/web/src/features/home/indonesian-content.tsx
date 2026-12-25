import { buttonVariants } from "@halmahera/ui/components/button";

import { HomeShell } from "@/features/home/home-shell";
import { languages } from "@/features/home/language";
import { bookingLink } from "@/features/home/links";

const services = [
  { name: "Desain", body: "Kami memperhatikan setiap detail, karena orang bisa merasakannya." },
  { name: "Software", body: "Kami membangunnya dengan rapi dan membuatnya cepat." },
  { name: "Bisnis", body: "Setiap layar mengarah ke angka yang paling penting bagi Anda." },
  { name: "Kecerdasan", body: "AI terdepan dengan biaya yang jauh lebih kecil." },
];

export function IndonesianContent() {
  return (
    <HomeShell currentPage={languages.id.href}>
      <section
        lang={languages.id.code}
        id="contact"
        className="home-column grid gap-16 pt-32 pb-12 lg:pt-44"
      >
        <div className="grid max-w-2xl justify-items-start gap-6">
          <h1 className="home-display">Kami membuat software yang nyaman dipakai.</h1>
          <p className="type-lead text-muted-foreground">
            Halaman lain masih dalam bahasa Inggris. Anda bisa langsung berbicara dengan kami dalam
            bahasa Indonesia.
          </p>
          <a href={bookingLink} className={buttonVariants({ size: "lg" })}>
            Jadwalkan diskusi
          </a>
        </div>
        <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {services.map(function renderService(service) {
            return (
              <li key={service.name} className="grid gap-1 border-t pt-4">
                <h2 className="type-title">{service.name}</h2>
                <p className="text-muted-foreground">{service.body}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </HomeShell>
  );
}
