import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const publicFolder = path.resolve(import.meta.dirname, "../public");
const interFont = path.resolve(
  import.meta.dirname,
  "../../../packages/ui/node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2",
);

/**
 * The words in the Indonesian pictures.
 * "area" is a box around the English words, in pixels of the picture: left, top, right, bottom.
 */
const windowWords = [
  { area: [140, 138, 310, 182], from: "Get a quote", to: "Minta penawaran", align: "center" },
  { area: [84, 226, 190, 266], from: "Quotes", to: "Penawaran" },
  { area: [84, 290, 215, 330], from: "Bookings", to: "Pesanan" },
  { area: [84, 354, 215, 394], from: "Schedule", to: "Jadwal" },
  { area: [36, 440, 196, 480], from: "On the move", to: "Dalam perjalanan" },
  { area: [84, 566, 226, 608], from: "Singapore", to: "Singapura" },
  { area: [316, 566, 414, 606], from: "28 Dec", to: "28 Des", align: "right" },
  { area: [36, 716, 206, 756], from: "Address book", to: "Buku alamat" },
  { area: [84, 778, 210, 822], from: "Shippers", to: "Pengirim" },
  { area: [84, 842, 246, 886], from: "Consignees", to: "Penerima" },
  { area: [84, 906, 270, 950], from: "Pickup places", to: "Tempat jemput" },
  { area: [482, 44, 606, 86], from: "Bookings", to: "Pesanan" },
  {
    area: [648, 44, 924, 86],
    from: "Jakarta to Rotterdam",
    to: "Jakarta ke Rotterdam",
    weight: 550,
  },
  { area: [498, 138, 562, 178], from: "Ship", to: "Kapal", weight: 510, align: "center" },
  { area: [610, 138, 690, 178], from: "Truck", to: "Truk", align: "center" },
  { area: [734, 138, 848, 178], from: "Charges", to: "Biaya", align: "center" },
  {
    area: [2210, 136, 2512, 178],
    from: "Updated 5 minutes ago",
    to: "Diperbarui 5 menit lalu",
    align: "right",
  },
  {
    area: [570, 338, 1040, 400],
    from: "Jakarta to Rotterdam",
    to: "Jakarta ke Rotterdam",
    weight: 590,
  },
  {
    area: [570, 412, 1212, 456],
    from: "Arrives on 24 January. Everything is on time.",
    to: "Tiba 24 Januari. Semua tepat waktu.",
    weight: 460,
  },
  { area: [612, 488, 792, 528], from: "Full container", to: "1 kontainer" },
  { area: [1060, 488, 1330, 528], from: "Leaves 27 December", to: "Berangkat 27 Desember" },
  { area: [570, 636, 704, 678], from: "Picked up", to: "Dijemput" },
  { area: [570, 676, 776, 714], from: "Cikarang, 23 Dec", to: "Cikarang, 23 Des" },
  { area: [962, 636, 1062, 678], from: "At port", to: "Di pelabuhan", weight: 550 },
  { area: [962, 676, 1136, 714], from: "Jakarta, today", to: "Jakarta, hari ini" },
  { area: [1354, 636, 1456, 674], from: "Leaves", to: "Berangkat", weight: 460 },
  { area: [1354, 676, 1542, 714], from: "Jakarta, 27 Dec", to: "Jakarta, 27 Des" },
  { area: [1746, 636, 1930, 678], from: "Changes ship", to: "Ganti kapal", weight: 460 },
  { area: [1746, 676, 1968, 714], from: "Singapore, 30 Dec", to: "Singapura, 30 Des" },
  { area: [2138, 636, 2240, 674], from: "Arrives", to: "Tiba", weight: 460 },
  { area: [570, 796, 670, 842], from: "Cargo", to: "Muatan", weight: 550 },
  { area: [570, 870, 658, 908], from: "Inside", to: "Isi" },
  {
    area: [850, 870, 1216, 910],
    from: "Wooden furniture, 240 boxes",
    to: "Furnitur kayu, 240 kotak",
  },
  { area: [570, 938, 702, 976], from: "Container", to: "Kontainer" },
  { area: [570, 1006, 670, 1048], from: "Weight", to: "Berat" },
  { area: [850, 1006, 990, 1048], from: "12,400 kg", to: "12.400 kg" },
  { area: [570, 1196, 684, 1242], from: "People", to: "Kontak", weight: 550 },
  { area: [570, 1270, 678, 1316], from: "Shipper", to: "Pengirim" },
];

/** The dark window picture also shows the panel. The light one does not. */
const darkWindowPanelWords = [
  { area: [1586, 874, 1664, 912], from: "Truck", to: "Truk", weight: 510, align: "center" },
  { area: [1698, 874, 1800, 916], from: "Activity", to: "Aktivitas" },
  { area: [1836, 874, 1930, 912], from: "Photos", to: "Foto" },
  {
    area: [1578, 960, 1990, 1012],
    from: "Budi reached the port",
    to: "Budi sudah di pelabuhan",
    weight: 590,
  },
  { area: [1578, 1022, 1650, 1058], from: "Plate", to: "Pelat" },
  { area: [1824, 1022, 1952, 1058], from: "Container", to: "Kontainer" },
  { area: [2150, 1022, 2248, 1058], from: "Arrived", to: "Tiba", align: "right" },
  { area: [2252, 1022, 2320, 1058], from: "9:40", to: "9.40" },
  { area: [1610, 1126, 1794, 1166], from: "Good to know", to: "Perlu diketahui", weight: 550 },
  {
    area: [1610, 1174, 2240, 1216],
    from: "Your container is a day early. It is ready to load.",
    to: "Kontainer Anda datang sehari lebih awal dan siap dimuat.",
  },
  {
    area: [2098, 1298, 2242, 1340],
    from: "All activity",
    to: "Semua aktivitas",
    align: "right",
    weight: 460,
  },
  {
    area: [2300, 1298, 2452, 1340],
    from: "See photos",
    to: "Lihat foto",
    align: "center",
    weight: 510,
  },
];

const panelWords = [
  { area: [42, 30, 120, 66], from: "Truck", to: "Truk", align: "center", weight: 460 },
  { area: [156, 30, 256, 68], from: "Activity", to: "Aktivitas" },
  { area: [292, 30, 386, 66], from: "Photos", to: "Foto" },
  {
    area: [34, 116, 446, 170],
    from: "Budi reached the port",
    to: "Budi sudah di pelabuhan",
    weight: 590,
  },
  { area: [34, 180, 106, 212], from: "Plate", to: "Pelat" },
  { area: [280, 180, 410, 212], from: "Container", to: "Kontainer" },
  { area: [606, 180, 706, 212], from: "Arrived", to: "Tiba", align: "right" },
  { area: [708, 180, 776, 212], from: "9:40", to: "9.40" },
  { area: [66, 284, 250, 320], from: "Good to know", to: "Perlu diketahui", weight: 550 },
  {
    area: [66, 332, 694, 372],
    from: "Your container is a day early. It is ready to load.",
    to: "Kontainer Anda datang sehari lebih awal dan siap dimuat.",
  },
  {
    area: [552, 456, 696, 496],
    from: "All activity",
    to: "Semua aktivitas",
    align: "right",
    weight: 460,
  },
  {
    area: [754, 456, 908, 496],
    from: "See photos",
    to: "Lihat foto",
    align: "center",
    weight: 510,
  },
];

/** Runs in the browser. It finds the English words by their pixels, and writes in the same place, size and color. */
async function replaceWords({ picture, words }) {
  const pixelRatio = 2;
  const image = new Image();
  image.src = picture;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0);

  function measure(text, weight, size) {
    context.font = `${weight} ${size}px Inter`;
    context.letterSpacing = `${size > 15 ? -0.015 * size : 0}px`;
    const {
      actualBoundingBoxLeft: left,
      actualBoundingBoxRight,
      actualBoundingBoxDescent,
    } = context.measureText(text);
    return { left, width: left + actualBoundingBoxRight, descent: actualBoundingBoxDescent };
  }

  /** Inter changes its shapes with its size, so the size is found in steps. */
  function findSize(text, weight, width) {
    let size = 13;
    for (let step = 0; step < 6; step++) size *= width / measure(text, weight, size).width;
    return size;
  }

  function findInk([left, top, right, bottom]) {
    const width = right - left;
    const { data } = context.getImageData(left, top, width, bottom - top);
    const paper = data.slice(0, 3);
    const box = { left: right, top: bottom, right: left, bottom: top };
    let ink = { distance: 0, color: paper };
    for (let at = 0; at < data.length; at += 4) {
      const color = data.slice(at, at + 3);
      const distance = color.reduce((sum, value, index) => sum + Math.abs(value - paper[index]), 0);
      if (distance > ink.distance) ink = { distance, color };
      if (distance < 60) continue;
      const x = left + ((at / 4) % width);
      const y = top + Math.floor(at / 4 / width);
      box.left = Math.min(box.left, x);
      box.right = Math.max(box.right, x + 1);
      box.top = Math.min(box.top, y);
      box.bottom = Math.max(box.bottom, y + 1);
    }
    return { box, paper, color: ink.color };
  }

  for (const { area, from, to, weight = 400, align = "left" } of words) {
    const { box, paper, color } = findInk(area);
    context.fillStyle = `rgb(${paper.join()})`;
    context.fillRect(area[0], area[1], area[2] - area[0], area[3] - area[1]);

    context.save();
    context.scale(pixelRatio, pixelRatio);
    const oldWidth = (box.right - box.left) / pixelRatio;
    const size = findSize(from, weight, oldWidth);
    const baseline = box.bottom / pixelRatio - measure(from, weight, size).descent;
    const drawn = measure(to, weight, size);
    const free = oldWidth - drawn.width;
    const shift = { left: 0, center: free / 2, right: free }[align];
    context.fillStyle = `rgb(${color.join()})`;
    context.fillText(to, box.left / pixelRatio + shift + drawn.left, baseline);
    context.restore();
  }
  return canvas.toDataURL("image/webp", 0.92);
}

async function translatePicture(page, name, words) {
  const source = await readFile(path.join(publicFolder, "home", name));
  const picture = `data:image/webp;base64,${source.toString("base64")}`;
  const result = await page.evaluate(replaceWords, { picture, words });
  const file = path.join(publicFolder, "home/id", name);
  await writeFile(file, Buffer.from(result.split(",")[1], "base64"));
}

async function saveShareCard(page, locale) {
  const file = path.join(publicFolder, "share", `${locale}.png`);
  await page.locator(`[data-share=${locale}]`).screenshot({ path: file });
}

/** Run from apps/web while the site runs: node scripts/build-pictures.mjs http://localhost:3001 */
async function buildPictures(siteUrl) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1260 } });

  await page.goto(new URL("/og-source", siteUrl).href, { waitUntil: "networkidle" });
  await saveShareCard(page, "en");
  await saveShareCard(page, "id");

  const font = `data:font/woff2;base64,${(await readFile(interFont)).toString("base64")}`;
  await page.goto("about:blank");
  await page.evaluate(async function loadInter(source) {
    const face = new FontFace("Inter", `url(${source})`, { weight: "100 900" });
    document.fonts.add(await face.load());
  }, font);
  await translatePicture(page, "freight-window.webp", [...windowWords, ...darkWindowPanelWords]);
  await translatePicture(page, "freight-window-light.webp", windowWords);
  await translatePicture(page, "freight-panel.webp", panelWords);
  await translatePicture(page, "freight-panel-light.webp", panelWords);
  await browser.close();
}

await buildPictures(process.argv[2]);
