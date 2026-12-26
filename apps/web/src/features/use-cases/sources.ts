import type { Localized } from "@/i18n/locales";

import type { UseCaseId } from "./use-cases";

interface Source {
  text: Localized<string>;
  link: string;
}

/** A story refers to a source by its place in this list, from [1]. Both languages keep the original titles. */
export const sources: Record<UseCaseId, Source[]> = {
  government: [
    {
      text: {
        en: "InfoPublik, “Kanal SP4N-LAPOR! Sarana Informasi untuk Perbaikan Kebijakan dan Layanan Publik”, 29 September 2026.",
        id: "InfoPublik, “Kanal SP4N-LAPOR! Sarana Informasi untuk Perbaikan Kebijakan dan Layanan Publik”, 29 September 2026.",
      },
      link: "https://infopublik.id/kategori/nasional-politik-hukum/991459/kanal-sp4n-lapor-sarana-informasi-untuk-perbaikan-kebijakan-dan-layanan-publik",
    },
    {
      text: {
        en: "M. H. Anwar, S. Ratnawati and D. Rahmawati, “Pengembangan Artificial Intelligence pada Website SP4N LAPOR dalam Mempermudah Pengaduan”, JoGaPA, vol. 3, no. 3, June 2026.",
        id: "M. H. Anwar, S. Ratnawati dan D. Rahmawati, “Pengembangan Artificial Intelligence pada Website SP4N LAPOR dalam Mempermudah Pengaduan”, JoGaPA, vol. 3, no. 3, Juni 2026.",
      },
      link: "https://journal.ppmi.web.id/index.php/jogapa/article/download/3907/2575",
    },
  ],
  hospitals: [
    {
      text: {
        en: "A. Jayanti, D. Y. Waskito and S. Sugiarsi, “Analisis Kelengkapan Rekam Medis Dengan Kelayakan Klaim BPJS Pasien Rawat Inap”, J-REMI, vol. 6, no. 4, September 2025.",
        id: "A. Jayanti, D. Y. Waskito dan S. Sugiarsi, “Analisis Kelengkapan Rekam Medis Dengan Kelayakan Klaim BPJS Pasien Rawat Inap”, J-REMI, vol. 6, no. 4, September 2025.",
      },
      link: "https://publikasi.polije.ac.id/j-remi/article/download/6198/3160/37644",
    },
    {
      text: {
        en: "Liputan6, “Mulai Agustus 2026, Rumah Sakit Didorong Terapkan Klaim Elektronik JKN untuk Cegah Fraud”, 31 July 2026.",
        id: "Liputan6, “Mulai Agustus 2026, Rumah Sakit Didorong Terapkan Klaim Elektronik JKN untuk Cegah Fraud”, 31 Juli 2026.",
      },
      link: "https://www.liputan6.com/health/read/8258928/mulai-agustus-2026-rumah-sakit-didorong-terapkan-klaim-elektronik-jkn-untuk-cegah-fraud",
    },
  ],
  freight: [
    {
      text: {
        en: "Sea-Intelligence, “Global Schedule Reliability Records a Marginal Gain in September”, 28 October 2026.",
        id: "Sea-Intelligence, “Global Schedule Reliability Records a Marginal Gain in September”, 28 Oktober 2026.",
      },
      link: "https://www.sea-intelligence.com/press-room/415-global-schedule-reliability-records-a-marginal-gain-in-september",
    },
    {
      text: {
        en: "M. Lloyd, “A Decade of Data Shows Why the Transportation Visibility Bar Keeps Rising”, Logistics Viewpoints, 1 December 2026.",
        id: "M. Lloyd, “A Decade of Data Shows Why the Transportation Visibility Bar Keeps Rising”, Logistics Viewpoints, 1 Desember 2026.",
      },
      link: "https://logisticsviewpoints.com/2026/12/01/a-decade-of-data-shows-why-the-transportation-visibility-bar-keeps-rising/",
    },
    {
      text: {
        en: "Indonesian Customs Administration, “National Logistics Ecosystem: Indonesia’s holistic approach to trade facilitation”, WCO News, no. 105, 31 October 2024.",
        id: "Direktorat Jenderal Bea dan Cukai, “National Logistics Ecosystem: Indonesia’s holistic approach to trade facilitation”, WCO News, no. 105, 31 Oktober 2024.",
      },
      link: "https://mag.wcoomd.org/magazine/wco-news-105-issue-3-2024/national-logistics-ecosystem-indonesia/",
    },
  ],
  distributors: [
    {
      text: {
        en: "Databoks, “Indonesia’s FMCG Product Sales Channel Landscape in Early 2025”, with data from Kantar, 23 June 2025.",
        id: "Databoks, “Indonesia’s FMCG Product Sales Channel Landscape in Early 2025”, dengan data dari Kantar, 23 Juni 2025.",
      },
      link: "https://databoks.katadata.co.id/en/consumer-durables-apparel/statistics/685967c3bb3c7/indonesias-fmcg-product-sales-channel-landscape-in-early-2025",
    },
    {
      text: {
        en: "Yunus and R. S. Wijaya, “Analisis Efektivitas Pengelolaan dan Sistem Pengendalian Piutang Pada PT. Gunung Naga Distribusi”, Jurnal Ekonomi dan Bisnis Dharma Andalas, vol. 23, no. 2, July 2021.",
        id: "Yunus dan R. S. Wijaya, “Analisis Efektivitas Pengelolaan dan Sistem Pengendalian Piutang Pada PT. Gunung Naga Distribusi”, Jurnal Ekonomi dan Bisnis Dharma Andalas, vol. 23, no. 2, Juli 2021.",
      },
      link: "https://jurnal.unidha.ac.id/index.php/JEBD/article/download/268/182",
    },
  ],
  exporters: [
    {
      text: {
        en: "European Forest Institute, “Preparedness check for the coffee and cocoa sectors in Indonesia”, November 2026.",
        id: "European Forest Institute, “Preparedness check for the coffee and cocoa sectors in Indonesia”, November 2026.",
      },
      link: "https://efi.int/sites/default/files/2026-11/preparedness-check-indonesia-coffee-and-cacao_final_layout_20261111.pdf",
    },
    {
      text: {
        en: "European Commission, “Regulation on Deforestation-free Products”, read on 25 December 2026.",
        id: "Komisi Eropa, “Regulation on Deforestation-free Products”, dibaca pada 25 Desember 2026.",
      },
      link: "https://environment.ec.europa.eu/topics/forests/deforestation/regulation-deforestation-free-products_en",
    },
  ],
};
