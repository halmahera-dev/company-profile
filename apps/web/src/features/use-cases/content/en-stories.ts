import type { UseCaseId } from "../use-cases";

export interface StoryText {
  beforeExample: string[];
  afterExample: string[];
  toStart: string;
}

export const enStories: Record<UseCaseId, StoryText> = {
  government: {
    beforeExample: [
      "People in Indonesia can tell the government about a problem from their phone. They can report a broken road or a dark street without visiting an office. One service for this is SP4N-LAPOR!, which connects 718 ministries, local governments and state companies. By September 2026, it had received more than 1.1 million reports [1]. Each report helps the government to see what needs to be fixed.",
      "Although it is now easy to send a report, it is still slow to handle one. A 2026 study of SP4N-LAPOR! says that officers still sort reports by hand, and that some reports are incomplete or go to the wrong office [2]. People also write in their own words, so two reports about the same problem can look like two different problems. The main difficulty is that a person must read and compare every report, which takes time and care.",
      "To show this difficulty more clearly, here is an example we made. A road near a school is broken, and 100 people report it in one week. Three of their reports are below. None of them gives the name of the road, and only two of them mention the school. An officer who reads them one by one has 100 reports to answer. For the people who repair roads, there is only one job.",
    ],
    afterExample: [
      "To save the officer this work, reports must be sorted before anyone reads them. Bangkok already does part of this. Its service, Traffy Fondue, uses AI to read each report and send it to the right office. It has handled more than 1.33 million reports, and the average time to solve a problem fell from about a month to two working days [2]. The same study suggests that SP4N-LAPOR! should also find reports that repeat each other, and that a person should check the important ones. However, the study is a plan and not a working system, so this step is still open.",
      "Because this step is still open, we would build a system that groups the reports first. AI reads each report, puts reports about the same problem together, and suggests which office should handle them. Your officer checks the group and confirms it before anything is sent. This gives the officer less to sort, but the decision stays with them. Public Works then gets one report and not 100, and everyone who reported the road can follow the repair.",
    ],
    toStart:
      "To start, we need one month of old reports with the names removed, and a list of which office handles what.",
  },
  hospitals: {
    beforeExample: [
      "Most hospitals in Indonesia treat patients who are covered by BPJS Kesehatan, the national health insurance. The hospital gives the care first and then sends a claim to be paid. BPJS checks each claim, and it sends a claim back when something in it is missing or wrong. The hospital must correct the claim and send it again, so the money arrives later.",
      "Although the care was given, the claim can still come back because of the record. A study of a public hospital in Klaten looked at 361 claims from late 2024, and 75 of them were put on hold. In 46 of those 75, the reason was an incomplete medical summary [1]. A missing test result or a wrong code can also stop a claim. The main difficulty is that the hospital often learns about the gap after the patient has gone home, when the doctor is already busy with other patients.",
      "To show this difficulty more clearly, here is an example we made. A hospital has 19 records to send today, and 18 of them are complete. Record 2043 has no signature from the doctor. If nobody sees this today, the claim can come back later, and someone must find the record and the doctor again. If someone sees it now, it takes one signature.",
    ],
    afterExample: [
      "To stop this from happening, a record must be checked before it leaves the hospital. The study in Klaten suggests the same thing, and it says that the check should happen before the patient goes home [1]. The government is also changing how claims are sent. By May 2026, about 2,400 hospitals had sent electronic records to SATUSEHAT, the national health data platform. Since August 2026, hospitals have been testing claims that use these records and not scanned documents, and the government plans to require this in 2027 if hospitals are ready [2]. However, an electronic record can still be incomplete, so the hospital must still find what is missing.",
      "Because the gap must be found early, we would build a check between your hospital system and SATUSEHAT. You keep the system that you already use. The check looks at each record, shows your team what is missing, and tells them who needs to fix it. The doctor reads the record and signs it, and then the system checks it again. SATUSEHAT gets only complete records, and your team knows about a problem on the same day.",
    ],
    toStart:
      "To start, we need a test login for your hospital system and a few returned claims with the patients’ names removed.",
  },
  freight: {
    beforeExample: [
      "A company that sends goods by sea gives its container to a freight company and then waits. It plans its trucks, its warehouse and its own customers around the day when the ship arrives. For this reason, the arrival day is often more important to the customer than the place where the ship is now.",
      "Although every ship has a schedule, many ships do not keep it. In September 2026, only 50.6% of container ships around the world arrived on time, and the late ones were 6.65 days late on average [1]. The news about a delay also moves slowly. In a 2026 survey by Descartes, a logistics software company, 37% of logistics companies said that they phone the carrier to ask about a shipment, and 41% use spreadsheets and emails [2]. The main difficulty is that the new date reaches your team first, and each customer must call to hear it.",
      "To show this difficulty more clearly, here is an example we made. A container leaves Singapore and should arrive in Jakarta on Thursday. The ship is one day late, so the customs check and the arrival both move to Friday. Your team knows this, but the customer has already booked a truck for Thursday. One late ship can carry containers for many customers, and each of them asks the same question.",
    ],
    afterExample: [
      "To answer this question before the customer asks it, the new date must be easy to share. Indonesia already works on part of this. The National Logistics Ecosystem, a project that Indonesian Customs started, includes a national system to track goods from the arrival of a ship to its departure. In October 2024, Customs wrote that the platform was still being tested, and that some companies could not connect their systems to it [3]. A national system like this can show where the goods are. However, your customer also needs to know what a delay changes for their own container, and that message still comes from you.",
      "Because that message comes from you, we would build one page for each shipment. Your team adds a delay once, and every later stop on the route changes with it. Your customer opens the page and sees the new arrival day and what happens next, in plain words. Your team decides what the customer sees. The customer can then move the truck to Friday without calling you.",
    ],
    toStart: "To start, we need one route and the messages your customers send you about it.",
  },
  distributors: {
    beforeExample: [
      "Many people in Indonesia buy rice, soap and snacks from a small shop near their home. In early 2025, small shops and markets made 67% of the sales of everyday goods in the country [1]. Distributors bring the goods to these shops, and they often let a shop pay later. This helps the shop to keep its shelves full, and it helps the distributor to sell more.",
      "Although selling on credit brings more orders, the money can come back slowly. A study of a distributor in Padang shows how slowly. Its customers had to pay within 14 days, but in 2019 they took about 71 days on average. At the end of that year, 18% of the money they owed had not been paid [2]. The main difficulty is that the salesperson meets the shop, but the list of unpaid invoices is in the office.",
      "To show this difficulty more clearly, here is an example we made. A salesperson visits Toko Melati, the sixth of 14 shops that day. The shop wants 20 more sacks of rice, and there are 48 sacks in stock. The last invoice is 14 days late. If the salesperson does not know this, the shop gets more rice and owes even more. If they know it, they can ask for the payment while they are still in the shop.",
    ],
    afterExample: [
      "To prevent this, some distributors stop new orders from a shop that has not paid. The distributor in Padang already had this rule. Its office blocked new invoices for a customer who still owed money, and opened them again after the payment. However, the sales team first collected the payments and then gave a report to the office, and the office typed it into the accounting program [2]. The amount that customers owed still grew from 2.5 billion rupiah in 2016 to 4.6 billion in 2019, while sales also grew. A rule in the office is not enough when the order is made at the shop.",
      "Because the order is made at the shop, we would give the salesperson and the office the same record. At the shop, your salesperson checks the stock and the unpaid invoice, collects the payment, and then sends the order. The office sees the same numbers at the same time, so nobody types a report again. The system starts from your stock list and your unpaid invoices. Your salesperson still decides how to talk to the shop, but they know who owes you before more stock goes out.",
    ],
    toStart:
      "To start, we need your stock list, your unpaid invoices, and a day on the road with one salesperson.",
  },
  exporters: {
    beforeExample: [
      "Indonesia is the third-largest coffee producer in the world, and most of its coffee comes from small farms. Between 1.7 and 1.9 million people grow it, and most of them have less than one hectare [1]. Much of this coffee passes through local collectors and traders before it reaches an exporter. One bag can therefore hold coffee from many farms.",
      "Although this way of buying has worked for a long time, buyers in Europe now need to know more. A new European law requires coffee to come from land where no forest was cut after 2020. It applies to large and medium-sized companies from 30 December 2026, and to smaller ones from 30 June 2027 [2]. The buyer must have the location of every farm behind the coffee, and coffee without these locations cannot be sold there [1]. The main difficulty is that the coffee is mixed on the way, and the names of the farms can get lost.",
      "To show this difficulty more clearly, here is an example we made. Coffee batch 0412 comes from 24 farms, and four collectors bought it. Your buyer asks where the coffee was grown. If each collector has a paper notebook, someone must call all four of them and compare their notes. If each purchase was saved with its farm, the answer is already there.",
    ],
    afterExample: [
      "To answer the buyer, the location must be saved when the coffee is bought. The government already registers small farms and their locations. However, by December 2024 only 10,985 coffee farmers had this registration, which is less than 1% of them. Large exporters did not wait, and they built their own systems to map their farms. The same report says that smaller exporters may be less ready, even when they know their farmers well [1]. For them, this step is still open.",
      "Because this step is still open, we would build a simple log for your collectors. They save each purchase on their phones, with or without a signal, and each purchase keeps the location of its farm. When you make a batch, the system knows which farms are in it. You check the batch and send the farm locations with the coffee. Your buyer can then open all 24 locations. This does not prove that no forest was cut, but it gives your buyer the places that they need to check.",
    ],
    toStart:
      "To start, we need one collector’s purchase notes and a morning at the place where they buy.",
  },
};
