import type { UseCaseId } from "./use-cases";

import { FarmsExample } from "./farms-example";
import { ClaimsExample, ContainerExample, VisitExample } from "./industry-examples";
import { ReportsExample } from "./reports-example";

export interface Story {
  beforeExample: string[];
  Example: React.ComponentType;
  afterExample: string[];
  toStart: string;
  /** The text refers to a source by its place in this list, from [1]. */
  sources: { text: string; link: string }[];
}

export const stories: Record<UseCaseId, Story> = {
  government: {
    beforeExample: [
      "People in Indonesia can tell the government about a problem from their phone. They can report a broken road or a dark street without visiting an office. One service for this is SP4N-LAPOR!, which connects 718 ministries, local governments and state companies. By September 2026, it had received more than 1.1 million reports [1]. Each report helps the government to see what needs to be fixed.",
      "Although it is now easy to send a report, it is still slow to handle one. A 2026 study of SP4N-LAPOR! says that officers still sort reports by hand, and that some reports are incomplete or go to the wrong office [2]. People also write in their own words, so two reports about the same problem can look like two different problems. The main difficulty is that a person must read and compare every report, which takes time and care.",
      "To show this difficulty more clearly, here is an example we made. A road near a school is broken, and 100 people report it in one week. Three of their reports are below. None of them gives the name of the road, and only two of them mention the school. An officer who reads them one by one has 100 reports to answer. For the people who repair roads, there is only one job.",
    ],
    Example: ReportsExample,
    afterExample: [
      "To save the officer this work, reports must be sorted before anyone reads them. Bangkok already does part of this. Its service, Traffy Fondue, uses AI to read each report and send it to the right office. It has handled more than 1.33 million reports, and the average time to solve a problem fell from about a month to two working days [2]. The same study suggests that SP4N-LAPOR! should also find reports that repeat each other, and that a person should check the important ones. However, the study is a plan and not a working system, so this step is still open.",
      "Because this step is still open, we would build a system that groups the reports first. AI reads each report, puts reports about the same problem together, and suggests which office should handle them. Your officer checks the group and confirms it before anything is sent. This gives the officer less to sort, but the decision stays with them. Public Works then gets one report and not 100, and everyone who reported the road can follow the repair.",
    ],
    toStart:
      "To start, we need one month of old reports with the names removed, and a list of which office handles what.",
    sources: [
      {
        text: "InfoPublik, “Kanal SP4N-LAPOR! Sarana Informasi untuk Perbaikan Kebijakan dan Layanan Publik”, 29 September 2026.",
        link: "https://infopublik.id/kategori/nasional-politik-hukum/991459/kanal-sp4n-lapor-sarana-informasi-untuk-perbaikan-kebijakan-dan-layanan-publik",
      },
      {
        text: "M. H. Anwar, S. Ratnawati and D. Rahmawati, “Pengembangan Artificial Intelligence pada Website SP4N LAPOR dalam Mempermudah Pengaduan”, JoGaPA, vol. 3, no. 3, June 2026.",
        link: "https://journal.ppmi.web.id/index.php/jogapa/article/download/3907/2575",
      },
    ],
  },
  hospitals: {
    beforeExample: [
      "Most hospitals in Indonesia treat patients who are covered by BPJS Kesehatan, the national health insurance. The hospital gives the care first and then sends a claim to be paid. BPJS checks each claim, and it sends a claim back when something in it is missing or wrong. The hospital must correct the claim and send it again, so the money arrives later.",
      "Although the care was given, the claim can still come back because of the record. A study of a public hospital in Klaten looked at 361 claims from late 2024, and 75 of them were put on hold. In 46 of those 75, the reason was an incomplete medical summary [1]. A missing test result or a wrong code can also stop a claim. The main difficulty is that the hospital often learns about the gap after the patient has gone home, when the doctor is already busy with other patients.",
      "To show this difficulty more clearly, here is an example we made. A hospital has 19 records to send today, and 18 of them are complete. Record 2043 has no signature from the doctor. If nobody sees this today, the claim can come back later, and someone must find the record and the doctor again. If someone sees it now, it takes one signature.",
    ],
    Example: ClaimsExample,
    afterExample: [
      "To stop this from happening, a record must be checked before it leaves the hospital. The study in Klaten suggests the same thing, and it says that the check should happen before the patient goes home [1]. The government is also changing how claims are sent. By May 2026, about 2,400 hospitals had sent electronic records to SATUSEHAT, the national health data platform. Since August 2026, hospitals have been testing claims that use these records and not scanned documents, and the government plans to require this in 2027 if hospitals are ready [2]. However, an electronic record can still be incomplete, so the hospital must still find what is missing.",
      "Because the gap must be found early, we would build a check between your hospital system and SATUSEHAT. You keep the system that you already use. The check looks at each record, shows your team what is missing, and tells them who needs to fix it. The doctor reads the record and signs it, and then the system checks it again. SATUSEHAT gets only complete records, and your team knows about a problem on the same day.",
    ],
    toStart:
      "To start, we need a test login for your hospital system and a few returned claims with the patients’ names removed.",
    sources: [
      {
        text: "A. Jayanti, D. Y. Waskito and S. Sugiarsi, “Analisis Kelengkapan Rekam Medis Dengan Kelayakan Klaim BPJS Pasien Rawat Inap”, J-REMI, vol. 6, no. 4, September 2025.",
        link: "https://publikasi.polije.ac.id/j-remi/article/download/6198/3160/37644",
      },
      {
        text: "Liputan6, “Mulai Agustus 2026, Rumah Sakit Didorong Terapkan Klaim Elektronik JKN untuk Cegah Fraud”, 31 July 2026.",
        link: "https://www.liputan6.com/health/read/8258928/mulai-agustus-2026-rumah-sakit-didorong-terapkan-klaim-elektronik-jkn-untuk-cegah-fraud",
      },
    ],
  },
  freight: {
    beforeExample: [
      "A company that sends goods by sea gives its container to a freight company and then waits. It plans its trucks, its warehouse and its own customers around the day when the ship arrives. For this reason, the arrival day is often more important to the customer than the place where the ship is now.",
      "Although every ship has a schedule, many ships do not keep it. In September 2026, only 50.6% of container ships around the world arrived on time, and the late ones were 6.65 days late on average [1]. The news about a delay also moves slowly. In a 2026 survey by Descartes, a logistics software company, 37% of logistics companies said that they phone the carrier to ask about a shipment, and 41% use spreadsheets and emails [2]. The main difficulty is that the new date reaches your team first, and each customer must call to hear it.",
      "To show this difficulty more clearly, here is an example we made. A container leaves Singapore and should arrive in Jakarta on Thursday. The ship is one day late, so the customs check and the arrival both move to Friday. Your team knows this, but the customer has already booked a truck for Thursday. One late ship can carry containers for many customers, and each of them asks the same question.",
    ],
    Example: ContainerExample,
    afterExample: [
      "To answer this question before the customer asks it, the new date must be easy to share. Indonesia already works on part of this. The National Logistics Ecosystem, a project that Indonesian Customs started, includes a national system to track goods from the arrival of a ship to its departure. In October 2024, Customs wrote that the platform was still being tested, and that some companies could not connect their systems to it [3]. A national system like this can show where the goods are. However, your customer also needs to know what a delay changes for their own container, and that message still comes from you.",
      "Because that message comes from you, we would build one page for each shipment. Your team adds a delay once, and every later stop on the route changes with it. Your customer opens the page and sees the new arrival day and what happens next, in plain words. Your team decides what the customer sees. The customer can then move the truck to Friday without calling you.",
    ],
    toStart: "To start, we need one route and the messages your customers send you about it.",
    sources: [
      {
        text: "Sea-Intelligence, “Global Schedule Reliability Records a Marginal Gain in September”, 28 October 2026.",
        link: "https://www.sea-intelligence.com/press-room/415-global-schedule-reliability-records-a-marginal-gain-in-september",
      },
      {
        text: "M. Lloyd, “A Decade of Data Shows Why the Transportation Visibility Bar Keeps Rising”, Logistics Viewpoints, 1 December 2026.",
        link: "https://logisticsviewpoints.com/2026/12/01/a-decade-of-data-shows-why-the-transportation-visibility-bar-keeps-rising/",
      },
      {
        text: "Indonesian Customs Administration, “National Logistics Ecosystem: Indonesia’s holistic approach to trade facilitation”, WCO News, no. 105, 31 October 2024.",
        link: "https://mag.wcoomd.org/magazine/wco-news-105-issue-3-2024/national-logistics-ecosystem-indonesia/",
      },
    ],
  },
  distributors: {
    beforeExample: [
      "Many people in Indonesia buy rice, soap and snacks from a small shop near their home. In early 2025, small shops and markets made 67% of the sales of everyday goods in the country [1]. Distributors bring the goods to these shops, and they often let a shop pay later. This helps the shop to keep its shelves full, and it helps the distributor to sell more.",
      "Although selling on credit brings more orders, the money can come back slowly. A study of a distributor in Padang shows how slowly. Its customers had to pay within 14 days, but in 2019 they took about 71 days on average. At the end of that year, 18% of the money they owed had not been paid [2]. The main difficulty is that the salesperson meets the shop, but the list of unpaid invoices is in the office.",
      "To show this difficulty more clearly, here is an example we made. A salesperson visits Toko Melati, the sixth of 14 shops that day. The shop wants 20 more sacks of rice, and there are 48 sacks in stock. The last invoice is 14 days late. If the salesperson does not know this, the shop gets more rice and owes even more. If they know it, they can ask for the payment while they are still in the shop.",
    ],
    Example: VisitExample,
    afterExample: [
      "To prevent this, some distributors stop new orders from a shop that has not paid. The distributor in Padang already had this rule. Its office blocked new invoices for a customer who still owed money, and opened them again after the payment. However, the sales team first collected the payments and then gave a report to the office, and the office typed it into the accounting program [2]. The amount that customers owed still grew from 2.5 billion rupiah in 2016 to 4.6 billion in 2019, while sales also grew. A rule in the office is not enough when the order is made at the shop.",
      "Because the order is made at the shop, we would give the salesperson and the office the same record. At the shop, your salesperson checks the stock and the unpaid invoice, collects the payment, and then sends the order. The office sees the same numbers at the same time, so nobody types a report again. The system starts from your stock list and your unpaid invoices. Your salesperson still decides how to talk to the shop, but they know who owes you before more stock goes out.",
    ],
    toStart:
      "To start, we need your stock list, your unpaid invoices, and a day on the road with one salesperson.",
    sources: [
      {
        text: "Databoks, “Indonesia’s FMCG Product Sales Channel Landscape in Early 2025”, with data from Kantar, 23 June 2025.",
        link: "https://databoks.katadata.co.id/en/consumer-durables-apparel/statistics/685967c3bb3c7/indonesias-fmcg-product-sales-channel-landscape-in-early-2025",
      },
      {
        text: "Yunus and R. S. Wijaya, “Analisis Efektivitas Pengelolaan dan Sistem Pengendalian Piutang Pada PT. Gunung Naga Distribusi”, Jurnal Ekonomi dan Bisnis Dharma Andalas, vol. 23, no. 2, July 2021.",
        link: "https://jurnal.unidha.ac.id/index.php/JEBD/article/download/268/182",
      },
    ],
  },
  exporters: {
    beforeExample: [
      "Indonesia is the third-largest coffee producer in the world, and most of its coffee comes from small farms. Between 1.7 and 1.9 million people grow it, and most of them have less than one hectare [1]. Much of this coffee passes through local collectors and traders before it reaches an exporter. One bag can therefore hold coffee from many farms.",
      "Although this way of buying has worked for a long time, buyers in Europe now need to know more. A new European law requires coffee to come from land where no forest was cut after 2020. It applies to large and medium-sized companies from 30 December 2026, and to smaller ones from 30 June 2027 [2]. The buyer must have the location of every farm behind the coffee, and coffee without these locations cannot be sold there [1]. The main difficulty is that the coffee is mixed on the way, and the names of the farms can get lost.",
      "To show this difficulty more clearly, here is an example we made. Coffee batch 0412 comes from 24 farms, and four collectors bought it. Your buyer asks where the coffee was grown. If each collector has a paper notebook, someone must call all four of them and compare their notes. If each purchase was saved with its farm, the answer is already there.",
    ],
    Example: FarmsExample,
    afterExample: [
      "To answer the buyer, the location must be saved when the coffee is bought. The government already registers small farms and their locations. However, by December 2024 only 10,985 coffee farmers had this registration, which is less than 1% of them. Large exporters did not wait, and they built their own systems to map their farms. The same report says that smaller exporters may be less ready, even when they know their farmers well [1]. For them, this step is still open.",
      "Because this step is still open, we would build a simple log for your collectors. They save each purchase on their phones, with or without a signal, and each purchase keeps the location of its farm. When you make a batch, the system knows which farms are in it. You check the batch and send the farm locations with the coffee. Your buyer can then open all 24 locations. This does not prove that no forest was cut, but it gives your buyer the places that they need to check.",
    ],
    toStart:
      "To start, we need one collector’s purchase notes and a morning at the place where they buy.",
    sources: [
      {
        text: "European Forest Institute, “Preparedness check for the coffee and cocoa sectors in Indonesia”, November 2026.",
        link: "https://efi.int/sites/default/files/2026-11/preparedness-check-indonesia-coffee-and-cacao_final_layout_20261111.pdf",
      },
      {
        text: "European Commission, “Regulation on Deforestation-free Products”, read on 25 December 2026.",
        link: "https://environment.ec.europa.eu/topics/forests/deforestation/regulation-deforestation-free-products_en",
      },
    ],
  },
};
