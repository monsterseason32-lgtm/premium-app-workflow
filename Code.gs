/**
 * ⚡ Premium App Workflow Manager - Google Sheets Cloud Database Backend
 * 
 * วิธีใช้งาน:
 * 1. คัดลอกโค้ดทั้งหมดนี้ไปวางใน Extensions > Apps Script (ส่วนขยาย > แอพสคริปต์) ของ Google Sheets
 * 2. บันทึกโครงการ และกดเรียกใช้ฟังก์ชัน setupDatabase() หนึ่งครั้ง หรือกดเรียกใช้งานผ่านเมนู "🚀 Premium OA System" บนแถบเมนูในชีต
 * 3. Deploy เป็น Web App โดยตั้งค่า "Execute as: Me" และ "Who has access: Anyone"
 */

const SHEET_NAME_ACCOUNTS = "ACCOUNTS";
const SHEET_NAME_PRICES = "PRICES";
const SHEET_NAME_FAQS = "FAQS";
const SHEET_NAME_WEB_LINKS = "WEB_LINKS";

// ──────────────────────────────────────────────
// 📂 1. ฟังชั่นจัดตั้งโครงร่างและเติมข้อมูลเริ่มต้นอัตโนมัติ (AUTO SETUP & INITIALIZER)
// ──────────────────────────────────────────────

/**
 * เพิ่มเมนูช่วยเหลือพิเศษบนแถบเครื่องมือของ Google Sheets เมื่อเปิดชีตขึ้นมา
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu("🚀 Premium OA System")
    .addItem("⚙️ ตั้งค่าโครงสร้างฐานข้อมูลเริ่มต้น", "setupDatabase")
    .addToUi();
}

/**
 * ฟังก์ชันสร้างชีต 4 แท็บ กำหนดหัวตาราง จัดแต่งรูปแบบแถบสี พร้อมกรอกข้อมูลตั้งต้นให้ครบถ้วน
 */
function setupDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 💾 1. จัดทำแท็บคลังบัญชีพร้อมจัดส่ง (ACCOUNTS)
  const accountsSheet = getOrCreateSheet(ss, SHEET_NAME_ACCOUNTS, ["id", "app", "email", "pass", "screen", "pin", "status", "package", "expiry", "line_chat_url", "account_expiry"]);
  accountsSheet.clear();
  accountsSheet.appendRow(["id", "app", "email", "pass", "screen", "pin", "status", "package", "expiry", "line_chat_url", "account_expiry"]);
  formatHeaderRow(accountsSheet, 11);
  
  const defaultAccounts = [
    // Netflix
    [1, "Netflix", "netflix-premium-pro@gmail.com", "Nfx998877", "จอ 1", "1010", "ว่าง", ""],
    [2, "Netflix", "netflix-premium-pro@gmail.com", "Nfx998877", "จอ 2", "2020", "ว่าง", ""],
    [3, "Netflix", "netflix-premium-pro@gmail.com", "Nfx998877", "จอ 3", "3030", "ใช้แล้ว", ""],
    [4, "Netflix", "netflix-family4k@gmail.com", "Family1234", "จอ 1", "5566", "ว่าง", ""],
    [5, "Netflix", "netflix-family4k@gmail.com", "Family1234", "จอ 2", "8899", "ใช้แล้ว", ""],
    [6, "Netflix", "baju123@thxmail.net", "xxccvv", "จอ 1", "-", "ว่าง", ""],
    [7, "Netflix", "baju123@thxmail.net", "xxccvv", "จอ 2", "-", "ว่าง", ""],
    [8, "Netflix", "baju123@thxmail.net", "xxccvv", "จอ 3", "-", "ว่าง", ""],
    [9, "Netflix", "baju123@thxmail.net", "xxccvv", "จอ 4", "-", "ว่าง", ""],
    [10, "Netflix", "baju123@thxmail.net", "xxccvv", "จอ 5", "-", "ว่าง", ""],
    [11, "Netflix", "baju123@thxmail.net", "xxccvv", "จอ 6", "-", "ว่าง", ""],
    [12, "Netflix", "baju123@thxmail.net", "xxccvv", "จอ 7", "-", "ว่าง", ""],
    
    // Viu
    [13, "Viu", "viu-premium-free@gmail.com", "ViuFree2026", "จอเดี่ยว", "-", "ว่าง", ""],
    [14, "Viu", "viu-premium-free@gmail.com", "ViuFree2026", "จอเดี่ยว", "-", "ใช้แล้ว", ""],
    [15, "Viu", "viu-superstar@gmail.com", "ViuStar99", "จอเดี่ยว", "-", "ว่าง", ""],
    
    // Disney
    [16, "Disney", "disney-family-plus@gmail.com", "Mickey2026", "จอ 3", "1414", "ว่าง", ""],
    [17, "Disney", "disney-family-plus@gmail.com", "Mickey2026", "จอ 4", "8989", "ใช้แล้ว", ""],
    
    // HBO
    [18, "HBO", "hbo-go-account@gmail.com", "MovieStar99", "จอเดี่ยว", "-", "ว่าง", "HBO GO (Full HD)"],
    [19, "HBO", "0623183870@wshu.net", "hbomax4585", "จอ 1", "4585", "ว่าง", "HBO MAX (4K)"],
    [20, "HBO", "0623183870@wshu.net", "hbomax4585", "จอ 2", "4586", "ว่าง", "HBO MAX (4K)"],
    [21, "HBO", "0623183870@wshu.net", "hbomax4585", "จอ 3", "4587", "ว่าง", "HBO MAX (4K)"],
    [22, "HBO", "0623183870@wshu.net", "hbomax4585", "จอ 4", "4588", "ว่าง", "HBO MAX (4K)"],
    
    // iQIYI Account 1: dianadarmawati6234@gmail.com
    [23, "iQIYI", "dianadarmawati6234@gmail.com", "kisses60s", "จอ 1", "-", "ว่าง", ""],
    [24, "iQIYI", "dianadarmawati6234@gmail.com", "kisses60s", "จอ 2", "-", "ว่าง", ""],
    [25, "iQIYI", "dianadarmawati6234@gmail.com", "kisses60s", "จอ 3", "-", "ว่าง", ""],
    [26, "iQIYI", "dianadarmawati6234@gmail.com", "kisses60s", "จอ 4", "-", "ว่าง", ""],
    // iQIYI Account 2: musonefcindyadhi@gmail.com
    [27, "iQIYI", "musonefcindyadhi@gmail.com", "kisses60s", "จอ 1", "-", "ว่าง", ""],
    [28, "iQIYI", "musonefcindyadhi@gmail.com", "kisses60s", "จอ 2", "-", "ว่าง", ""],
    [29, "iQIYI", "musonefcindyadhi@gmail.com", "kisses60s", "จอ 3", "-", "ว่าง", ""],
    [30, "iQIYI", "musonefcindyadhi@gmail.com", "kisses60s", "จอ 4", "-", "ว่าง", ""],
    
    // WeTV
    [31, "WeTV", "wetv-thai-drama@gmail.com", "TencentDrama", "จอเดี่ยว", "-", "ว่าง", ""],
    
    // Amazon Prime
    [32, "Amazon Prime", "mikalinafero.syana@gmail.com", "tehpahits85", "จอ 1", "-", "ว่าง", ""],
    [33, "Amazon Prime", "mikalinafero.syana@gmail.com", "tehpahits85", "จอ 2", "-", "ว่าง", ""],
    [34, "Amazon Prime", "mikalinafero.syana@gmail.com", "tehpahits85", "จอ 3", "-", "ว่าง", ""],
    [35, "Amazon Prime", "mikalinafero.syana@gmail.com", "tehpahits85", "จอ 4", "-", "ว่าง", ""],
    [36, "Amazon Prime", "deniska.miskayanas@gmail.com", "tehpahits85", "จอ 1", "-", "ว่าง", ""],
    [37, "Amazon Prime", "deniska.miskayanas@gmail.com", "tehpahits85", "จอ 2", "-", "ว่าง", ""],
    [38, "Amazon Prime", "deniska.miskayanas@gmail.com", "tehpahits85", "จอ 3", "-", "ว่าง", ""],
    [39, "Amazon Prime", "deniska.miskayanas@gmail.com", "tehpahits85", "จอ 4", "-", "ว่าง", ""]
  ];
  defaultAccounts.forEach(row => accountsSheet.appendRow(row));
  
  // 💾 2. จัดทำแท็บตารางราคาขายและสคริปต์ส่งงาน (PRICES)
  const pricesSheet = getOrCreateSheet(ss, SHEET_NAME_PRICES, ["app", "type", "icon", "color", "pkg1_name", "pkg1_price", "pkg2_name", "pkg2_price", "pkg3_name", "pkg3_price", "pkg4_name", "pkg4_price", "script"]);
  pricesSheet.clear();
  pricesSheet.appendRow(["app", "type", "icon", "color", "pkg1_name", "pkg1_price", "pkg2_name", "pkg2_price", "pkg3_name", "pkg3_price", "pkg4_name", "pkg4_price", "script"]);
  formatHeaderRow(pricesSheet, 13);
  
  const defaultPrices = [
    [
      "Netflix", 
      "stock", 
      "fa-brands fa-netflix", 
      "#e50914", 
      "7 วัน (ดูในทีวีไม่ได้)", "39", 
      "7 วัน (ดูทีวีได้)", "55", 
      "รายเดือน (ดูในทีวีไม่ได้)", "110", 
      "รายเดือน (ดูทีวีได้)", "170", 
      "ราคาเน็ตฟิกซ์🩷🩷\n\n7 วัน 39฿ ดูในทีวีไม่ได้\n7 วัน 55฿ ดูทีวีได้\nรายเดือน 110฿ ดูในทีวีไม่ได้\nรายเดือน 170฿ ดูทีวีได้\n\nรับแบบไหนแจ้งได้เลยน้า❤️❤️"
    ],
    [
      "Viu", 
      "stock", 
      "fa-solid fa-play", 
      "#ffc800", 
      "Viu Premium 30 วัน", "39", 
      "Viu Premium 365 วัน", "299", 
      "", "",
      "", "",
      "🎬 *Viu Premium (ซีรีส์เกาหลีพากย์ไทย)*\n───────────────────\n✅ Premium 30 วัน ➔ 39.-\n✅ Premium 365 วัน ➔ 299.-\n───────────────────\n💎 ไร้โฆษณาคั่น / คมชัด Full HD / พากย์ไทยเพียบ!\n📲 สนใจรับกี่วัน แจ้งยอดชำระเงินมาได้เลยจ้า"
    ],
    [
      "Disney", 
      "stock", 
      "fa-solid fa-cloud", 
      "#0063e5", 
      "แชร์จอ Premium 30 วัน", "99", 
      "แชร์จอ Premium 365 วัน", "799", 
      "", "",
      "", "",
      "🏰 *Disney+ Hotstar Premium*\n───────────────────\n✅ แชร์จอ 30 วัน ➔ 99.-\n✅ แชร์จอ 365 วัน ➔ 799.-\n───────────────────\n🍿 รองรับภาพ Dolby Vision / คมชัด 4K / เสียงแน่น!\n📲 สนใจสมัคร แจ้งความต้องการสั่งซื้อได้เลยครับ"
    ],
    [
      "HBO",
      "stock",
      "fa-solid fa-film",
      "#9933ff",
      "HBO GO (Full HD)", "119",
      "HBO MAX (4K)", "149",
      "Premium 365 วัน", "999",
      "", "",
      "🎬 *HBO GO & MAX Premium*\n───────────────────\n✅ HBO GO (Full HD) ➔ 119.-\n✅ HBO MAX (4K) ➔ 149.-\n✅ Premium 365 วัน ➔ 999.-\n───────────────────\n🍿 ดูพากย์ไทย หนังดีซี ซีรีส์ฟอร์มยักษ์ คมชัดสูงสุดตามแพ็กเกจ!\n📲 สนใจแจ้งรับรหัสผ่านแชทนี้ได้ทันที"
    ],
    [
      "iQIYI",
      "stock",
      "fa-solid fa-circle-play",
      "#00ff66",
      "แบบหาร 4 30 วัน (มีจอชนบ้างต้องรอ)", "25",
      "แบบหาร 2 30 วัน (จอไม่ชนดูได้ตลอด)", "50",
      "ส่วนตัว 30 วัน (ใช้คนเดียวเข้าหลายเครื่องได้)", "90",
      "", "",
      "🎀 *ราคา IQIYI 30 วัน* 🎀\n───────────────────\n✅ แบบหาร 4 30 วัน ➔ 25.- (มีจอชนบ้างต้องรอ)\n✅ แบบหาร 2 30 วัน ➔ 50.- (ดูได้ตลอดเวลา)\n✅ ส่วนตัว 30 วัน ➔ 90.- (ใช้งานคนเดียวเข้าหลายเครื่องได้)\n───────────────────\n⚠️ แอพนี้ดูได้พร้อมกันแค่ 2 เครื่อง เช่นแบบหาร 4 คน ถ้า 2 คนดูอยู่เราจะดูไม่ได้คับ\n───────────────────\nรับแบบไหนแจ้งได้เลยน้า 🥰🥰"
    ],
    [
      "WeTV",
      "stock",
      "fa-solid fa-tv",
      "#ff3300",
      "แบบหาร 4 30 วัน (มีจอชนบ้างต้องรอ)", "25",
      "แบบหาร 2 30 วัน (จอไม่ชนดูได้ตลอด)", "50",
      "ส่วนตัว 30 วัน (ใช้คนเดียวเข้าหลายเครื่องได้)", "90",
      "แบบหาร 4 90 วัน", "60",
      "🍅 *WeTV VIP (ซีรีส์จีนยอดฮิต)*\n───────────────────\n✅ แบบหาร 4 30 วัน ➔ 25.- (มีจอชนบ้างต้องรอ)\n✅ แบบหาร 2 30 วัน ➔ 50.- (จอไม่ชนดูได้ตลอด)\n✅ ส่วนตัว 30 วัน ➔ 90.- (ใช้คนเดียวเข้าหลายเครื่องได้)\n✅ แบบหาร 4 90 วัน ➔ 60.-\n───────────────────\n💎 ปลดล็อกทุกตอน ดูซีรีส์ VIP คมชัด ไร้โฆษณา!\n📲 สนใจรับแพ็กเกจไหน แจ้งยอดชำระเงินเข้ามาได้เลยครับ"
    ],
    [
      "Amazon Prime",
      "stock",
      "fa-brands fa-amazon",
      "#00a8e1",
      "แบบมีจอชนบ้าง 30 วัน (จอส่วนตัว)", "50",
      "แบบจอไม่ชนดูได้ตลอด 30 วัน (จอส่วนตัว)", "75",
      "", "",
      "", "",
      "⭐ *ราคา prime 30 วัน ✅จอส่วนตัว*\n───────────────────\n✅ แบบมีจอชนบ้าง ➔ 50.-\n✅ แบบจอไม่ชนดูได้ตลอด ➔ 75.-\n───────────────────\n⚠️ *จอชนคือดูไม่ได้มีคนอื่นดูอยู่*\n───────────────────\nสนใจแบบไหนแจ้งได้เลยค้าบ 🥰"
    ],
    [
      "Canva", 
      "web", 
      "fa-solid fa-palette", 
      "#00c4cc", 
      "Pro 30 วัน (เข้าทีม)", "49", 
      "Pro 365 วัน (รับประกัน)", "299", 
      "", "",
      "", "",
      "🎨 *Canva Pro ปลดล็อกทุกไอเดียสร้างสรรค์*\n───────────────────\n✅ Pro 30 วัน ➔ 49.-\n✅ Pro 365 วัน ➔ 299.-\n───────────────────\n✨ ปลดล็อกเทมเพลต รูปภาพ ฟอนต์ และฟีเจอร์ AI ครบครัน!\n📨 วิธีสมัคร: เพียงแจ้ง \"อีเมล\" ที่ต้องการใช้งานให้กับแอดมิน เพื่อส่งคำเชิญเข้าร่วมทีม Pro!"
    ],
    [
      "Capcut", 
      "web", 
      "fa-solid fa-scissors", 
      "#ffffff", 
      "Pro 30 วัน (เข้าบ้าน)", "69", 
      "Pro 365 วัน (สุดคุ้ม)", "499", 
      "", "",
      "", "",
      "✂️ *CapCut Pro ปลดล็อกเครื่องมือตัดต่อระดับเทพ*\n───────────────────\n✅ Pro 30 วัน ➔ 69.-\n✅ Pro 365 วัน ➔ 499.-\n───────────────────\n⚡ ใช้งานเอฟเฟกต์ ฟิลเตอร์ ฟอนต์พรีเมียม และคลาวด์อัปเกรด!\n📨 วิธีสมัคร: แจ้ง \"อีเมล\" บัญชี CapCut ของคุณ แอดมินจะเชิญเข้ากลุ่ม Pro ทันที"
    ],
    [
      "Youku", 
      "stock", 
      "fa-solid fa-video", 
      "#0084ff", 
      "30 วัน (หาร 5)", "39", 
      "", "",
      "", "",
      "", "",
      "💎 *Youku VIP ซีรีส์จีนพากย์ไทย*\n───────────────────\n✅ 30 วัน (หาร 5) ➔ 39.-\n───────────────────\n🍿 ดูซีรีส์จีนสุดฮิต VIP ไร้โฆษณา คมชัดสูงสุด!\n📲 สนใจแจ้งรับรหัสผ่านแชทนี้ได้ทันที"
    ],
    [
      "Bilibili", 
      "web", 
      "fa-solid fa-circle-play", 
      "#ff6699", 
      "Premium 30 วัน (โค้ดอัปเดต)", "39", 
      "", "",
      "", "",
      "", "",
      "📺 *Bilibili Premium (อนิเมะลิขสิทธิ์)*\n───────────────────\n✅ Premium 30 วัน ➔ 39.-\n───────────────────\n🍿 คมชัดระดับ 1080P/4K ไม่มีโฆษณา และอนิเมะพิเศษมากมาย!\n📨 ทางร้านจะส่ง \"ลิงก์หรือโค้ดเปิดใช้งาน\" ไปอัปเกรดบัญชีด้วยตนเองได้ทันที"
    ],
    [
      "ONE D", 
      "web", 
      "fa-solid fa-star", 
      "#e50914", 
      "จอชนบ้าง", "39", 
      "ไม่ชน", "60", 
      "", "", 
      "", "",
      "🔴 *ONE D Premium (ดูช่อง ONE31 / ซีรีส์เด่น)*\n───────────────────\n✅ จอชนบ้าง ➔ 39.-\n✅ ไม่ชน ➔ 60.-\n───────────────────\n⚡ ละครดี ซีรีส์เด่น คมชัดสูง ไร้โฆษณาคั่น!\n📲 สนใจรับแบบไหน แจ้งแอดมินได้เลยครับ"
    ]
  ];
  defaultPrices.forEach(row => pricesSheet.appendRow(row));
  
  // 💾 3. จัดทำแท็บสคริปต์คำตอบเงื่อนไขการใช้งาน (FAQS)
  const faqsSheet = getOrCreateSheet(ss, SHEET_NAME_FAQS, ["id", "question", "answer"]);
  faqsSheet.clear();
  faqsSheet.appendRow(["id", "question", "answer"]);
  formatHeaderRow(faqsSheet, 3);
  
  const defaultFaqs = [
    [1, "Netflix จอหาร 4 จอชนคืออะไร?", "จอหาร 4 คือ บัญชีจะถูกแบ่งโปรไฟล์ออกเป็น 4 จอสำหรับลูกค้า 4 ท่าน ซึ่งหากลูกค้าพยายามล็อกอินหรือใช้งานพร้อมกันหลายเครื่องในจอเดียวกัน อาจเกิดหน้าจอขึ้นเตือน 'จำนวนหน้าจอชนขีดจำกัด' แนะนำให้รอสักครู่แล้วเปิดรับชมใหม่อีกครั้งครับ"],
    [2, "ลืมรหัส PIN ล็อกโปรไฟล์ ต้องทำอย่างไร?", "หากลูกค้าลืมรหัส PIN ล็อกโปรไฟล์ สามารถติดต่อแอดมินเพื่อรีเซ็ตรหัส PIN ใหม่ให้ได้ตลอด 24 ชั่วโมงครับ โดยแจ้งอีเมลและชื่อโปรไฟล์เข้ามาได้เลยครับ"],
    [3, "Canva ขึ้นให้จ่ายเงินทั้งที่เป็น Canva Pro?", "กรณี Canva ขึ้นแจ้งเตือนชำระเงิน ให้เช็คที่หน้า 'สลับทีม' (Switch Team) ในเมนูตั้งค่าของ Canva แล้วเลือกสลับไปที่ทีมที่ทางร้านส่งสิทธิ์อัปเกรดให้ครับ สิทธิ์ใช้งาน Pro จะเปิดใช้งานได้ตามปกติครับ"]
  ];
  defaultFaqs.forEach(row => faqsSheet.appendRow(row));
  
  // 💾 4. จัดทำแท็บลิงก์สั่งซื้อสั่งเว็บภายนอก (WEB_LINKS)
  const webLinksSheet = getOrCreateSheet(ss, SHEET_NAME_WEB_LINKS, ["app", "url"]);
  webLinksSheet.clear();
  webLinksSheet.appendRow(["app", "url"]);
  formatHeaderRow(webLinksSheet, 2);
  
  const defaultWebLinks = [
    ["Canva", "https://partner.canva.com/c/321852/647168/10068"],
    ["Capcut", "https://www.capcut.com/pro-shop-partner"],
    ["Youku", "https://www.youku.com/vip-store-resell"],
    ["Bilibili", "https://www.bilibili.com/premium-resell"],
    ["ONE D", "https://www.oned.net/package-resell"]
  ];
  defaultWebLinks.forEach(row => webLinksSheet.appendRow(row));
  
  // แจ้งเตือนข้อความเตือนภัยและยืนยันในแผ่นงานชีต
  try {
    SpreadsheetApp.getUi().alert("🎉 ตั้งค่าฐานข้อมูลเริ่มต้นสำเร็จเรียบร้อยแล้ว!\n\nชีต ACCOUNTS, PRICES, FAQS และ WEB_LINKS ถูกจัดสร้าง มีโครงสร้างหัวคอลัมน์ และแต่งสีด้วยธีม Navy Dark สวยงาม พร้อมลุยงานต่อได้ทันทีครับ ⚡");
  } catch(e) {
    Logger.log("Setup Complete! Sheets configured successfully.");
  }
}

// ──────────────────────────────────────────────
// 🌐 2. API ENTRY POINTS (GET / POST)
// ──────────────────────────────────────────────

function doGet(e) {
  try {
    const action = e.parameter.action;
    
    if (action === "test") {
      return jsonResponse({ status: "success", message: "เชื่อมต่อกับ Google Sheets สำเร็จ! ⚡" });
    }
    
    return jsonResponse(getAllData());
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    if (!lock.tryLock(10000)) {
      return jsonResponse({ status: "error", message: "ระบบคิวเต็ม โปรดลองอีกครั้งในภายหลัง" });
    }
    
    if (!e.postData || !e.postData.contents) {
      return jsonResponse({ status: "error", message: "ไม่พบ Request Body" });
    }
    
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action;
    
    let result = { status: "error", message: "ไม่พบคู่มือคำสั่งในระบบ" };
    
    switch (action) {
      case "smart_fetch":
        result = handleSmartFetch(payload.app, payload.package);
        break;
      case "add_account":
        result = handleAddAccount(payload.account);
        break;
      case "add_accounts_bulk":
        result = handleAddAccountsBulk(payload.accounts);
        break;
      case "toggle_account":
        result = handleToggleAccount(payload.id);
        break;
      case "update_account_package":
        result = handleUpdateAccountPackage(payload.id, payload.package);
        break;
      case "update_account_screen":
        result = handleUpdateAccountScreen(payload.id, payload.screen);
        break;
      case "update_account_expiry":
        result = handleUpdateAccountExpiry(payload.id, payload.expiry, payload.line_chat_url);
        break;
      case "update_master_expiry":
        result = handleUpdateMasterAccountExpiry(payload.email, payload.account_expiry);
        break;
      case "delete_account":
        result = handleDeleteAccount(payload.id);
        break;
      case "delete_accounts_by_email":
        result = handleDeleteAccountsByEmail(payload.email);
        break;
      case "save_prices":
        result = handleSavePrices(payload.prices);
        break;
      case "save_web_links":
        result = handleSaveWebLinks(payload.webLinks);
        break;
      case "reset_defaults":
        result = handleResetDefaults(payload.accounts, payload.prices, payload.faqs, payload.webLinks);
        break;
    }
    
    return jsonResponse(result);
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

// ──────────────────────────────────────────────
// 🛠️ 3. CORE CRUD HANDLERS
// ──────────────────────────────────────────────

function getAllData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  const accountsSheet = getOrCreateSheet(ss, SHEET_NAME_ACCOUNTS, ["id", "app", "email", "pass", "screen", "pin", "status", "package", "expiry", "line_chat_url", "account_expiry"]);
  
  // Auto-migrate: check if columns exist in the header row
  const headers = accountsSheet.getDataRange().getValues()[0];
  if (headers.indexOf("expiry") === -1) {
    accountsSheet.getRange(1, headers.length + 1).setValue("expiry");
  }
  const updatedHeaders = accountsSheet.getDataRange().getValues()[0];
  if (updatedHeaders.indexOf("line_chat_url") === -1) {
    accountsSheet.getRange(1, updatedHeaders.length + 1).setValue("line_chat_url");
  }
  const updatedHeaders2 = accountsSheet.getDataRange().getValues()[0];
  if (updatedHeaders2.indexOf("account_expiry") === -1) {
    accountsSheet.getRange(1, updatedHeaders2.length + 1).setValue("account_expiry");
  }
  
  const accountsData = sheetToObjects(accountsSheet);
  
  const pricesSheet = getOrCreateSheet(ss, SHEET_NAME_PRICES, ["app", "type", "icon", "color", "pkg1_name", "pkg1_price", "pkg2_name", "pkg2_price", "pkg3_name", "pkg3_price", "pkg4_name", "pkg4_price", "script"]);
  const pricesRaw = sheetToObjects(pricesSheet);
  const pricesData = pricesRaw.map(p => {
    const packages = [];
    if (p.pkg1_name) packages.push({ name: p.pkg1_name, price: p.pkg1_price || "0" });
    if (p.pkg2_name) packages.push({ name: p.pkg2_name, price: p.pkg2_price || "0" });
    if (p.pkg3_name) packages.push({ name: p.pkg3_name, price: p.pkg3_price || "0" });
    if (p.pkg4_name) packages.push({ name: p.pkg4_name, price: p.pkg4_price || "0" });
    return {
      app: p.app,
      type: p.type || "stock",
      icon: p.icon || "fa-solid fa-box",
      color: p.color || "#ffffff",
      packages: packages,
      script: p.script || ""
    };
  });
  
  const faqsSheet = getOrCreateSheet(ss, SHEET_NAME_FAQS, ["id", "question", "answer"]);
  const faqsData = sheetToObjects(faqsSheet);
  
  const webLinksSheet = getOrCreateSheet(ss, SHEET_NAME_WEB_LINKS, ["app", "url"]);
  const webLinksRaw = sheetToObjects(webLinksSheet);
  const webLinksData = {};
  webLinksRaw.forEach(item => {
    webLinksData[item.app] = item.url;
  });
  
  return {
    status: "success",
    accounts: accountsData.map(acc => ({ ...acc, id: Number(acc.id) })),
    prices: pricesData,
    faqs: faqsData.map(faq => ({ ...faq, id: Number(faq.id) })),
    webLinks: webLinksData
  };
}

function handleSmartFetch(appName, packageName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางคลังสินค้า" };
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  
  const idCol = headers.indexOf("id");
  const appCol = headers.indexOf("app");
  const emailCol = headers.indexOf("email");
  const passCol = headers.indexOf("pass");
  const screenCol = headers.indexOf("screen");
  const pinCol = headers.indexOf("pin");
  const statusCol = headers.indexOf("status");
  const packageCol = headers.indexOf("package");
  
  let foundRowIndex = -1;
  let targetAccount = null;
  
  for (let i = 1; i < data.length; i++) {
    const matchApp = data[i][appCol] === appName;
    const matchStatus = data[i][statusCol] === "ว่าง";
    const matchPackage = !packageName || packageName === "" || String(data[i][packageCol]).trim() === String(packageName).trim();
    
    if (matchApp && matchStatus && matchPackage) {
      foundRowIndex = i + 1;
      targetAccount = {
        id: Number(data[i][idCol]),
        app: data[i][appCol],
        email: data[i][emailCol],
        pass: data[i][passCol],
        screen: data[i][screenCol],
        pin: data[i][pinCol],
        status: "ใช้แล้ว",
        package: packageCol !== -1 ? data[i][packageCol] : ""
      };
      break;
    }
  }
  
  if (foundRowIndex === -1) {
    return { status: "empty", message: "สินค้าในคลังหมดชั่วคราว" };
  }
  
  sheet.getRange(foundRowIndex, statusCol + 1).setValue("ใช้แล้ว");
  
  return {
    status: "success",
    account: targetAccount
  };
}

function handleAddAccount(acc) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางบัญชี" };
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const packageColIndex = headers.indexOf("package");
  
  let maxId = 0;
  for (let i = 1; i < data.length; i++) {
    const idVal = Number(data[i][0]);
    if (!isNaN(idVal) && idVal > maxId) maxId = idVal;
  }
  
  const idCol = headers.indexOf("id");
  const appCol = headers.indexOf("app");
  const emailCol = headers.indexOf("email");
  const passCol = headers.indexOf("pass");
  const screenCol = headers.indexOf("screen");
  const pinCol = headers.indexOf("pin");
  const statusCol = headers.indexOf("status");
  const packageCol = headers.indexOf("package");
  const expiryCol = headers.indexOf("expiry");
  const urlCol = headers.indexOf("line_chat_url");
  const accExpiryCol = headers.indexOf("account_expiry");
  
  const newRow = new Array(headers.length);
  for (let col = 0; col < headers.length; col++) {
    newRow[col] = "";
  }
  
  if (idCol !== -1) newRow[idCol] = maxId + 1;
  if (appCol !== -1) newRow[appCol] = acc.app;
  if (emailCol !== -1) newRow[emailCol] = acc.email;
  if (passCol !== -1) newRow[passCol] = acc.pass;
  if (screenCol !== -1) newRow[screenCol] = acc.screen;
  if (pinCol !== -1) newRow[pinCol] = acc.pin;
  if (statusCol !== -1) newRow[statusCol] = "ว่าง";
  if (packageCol !== -1) newRow[packageCol] = acc.package || "";
  if (expiryCol !== -1) newRow[expiryCol] = acc.expiry || "";
  if (urlCol !== -1) newRow[urlCol] = acc.line_chat_url || "";
  if (accExpiryCol !== -1) newRow[accExpiryCol] = acc.account_expiry || "";
  
  sheet.appendRow(newRow);
  return { status: "success", newId: maxId + 1 };
}

function handleAddAccountsBulk(accountsList) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางบัญชี" };
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  
  let maxId = 0;
  for (let i = 1; i < data.length; i++) {
    const idVal = Number(data[i][0]);
    if (!isNaN(idVal) && idVal > maxId) maxId = idVal;
  }
  
  const startId = maxId + 1;
  const newIds = [];
  
  const idCol = headers.indexOf("id");
  const appCol = headers.indexOf("app");
  const emailCol = headers.indexOf("email");
  const passCol = headers.indexOf("pass");
  const screenCol = headers.indexOf("screen");
  const pinCol = headers.indexOf("pin");
  const statusCol = headers.indexOf("status");
  const packageCol = headers.indexOf("package");
  const expiryCol = headers.indexOf("expiry");
  const urlCol = headers.indexOf("line_chat_url");
  const accExpiryCol = headers.indexOf("account_expiry");
  
  accountsList.forEach((acc, index) => {
    const newId = startId + index;
    const newRow = new Array(headers.length);
    for (let col = 0; col < headers.length; col++) {
      newRow[col] = "";
    }
    
    if (idCol !== -1) newRow[idCol] = newId;
    if (appCol !== -1) newRow[appCol] = acc.app;
    if (emailCol !== -1) newRow[emailCol] = acc.email;
    if (passCol !== -1) newRow[passCol] = acc.pass;
    if (screenCol !== -1) newRow[screenCol] = acc.screen;
    if (pinCol !== -1) newRow[pinCol] = acc.pin;
    if (statusCol !== -1) newRow[statusCol] = "ว่าง";
    if (packageCol !== -1) newRow[packageCol] = acc.package || "";
    if (expiryCol !== -1) newRow[expiryCol] = acc.expiry || "";
    if (urlCol !== -1) newRow[urlCol] = acc.line_chat_url || "";
    if (accExpiryCol !== -1) newRow[accExpiryCol] = acc.account_expiry || "";
    
    sheet.appendRow(newRow);
    newIds.push(newId);
  });
  
  return { status: "success", newIds: newIds };
}

function handleToggleAccount(id) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางสต๊อก" };
  
  const data = sheet.getDataRange().getValues();
  const idColIndex = 0;
  const statusColIndex = 6;
  
  for (let i = 1; i < data.length; i++) {
    if (Number(data[i][idColIndex]) === Number(id)) {
      const nextStatus = data[i][statusColIndex] === "ว่าง" ? "ใช้แล้ว" : "ว่าง";
      sheet.getRange(i + 1, statusColIndex + 1).setValue(nextStatus);
      return { status: "success", newStatus: nextStatus };
    }
  }
  return { status: "error", message: "ไม่พบบัญชีในรหัสที่ระบุ" };
}

function handleDeleteAccount(id) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตาราง" };
  
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (Number(data[i][0]) === Number(id)) {
      sheet.deleteRow(i + 1);
      return { status: "success" };
    }
  }
  return { status: "error", message: "ไม่พบไอเทมที่ต้องการลบ" };
}

function handleDeleteAccountsByEmail(email) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตาราง" };
  
  const data = sheet.getDataRange().getValues();
  let deletedCount = 0;
  
  // Iterate backwards to safely delete rows without affecting subsequent indices
  for (let i = data.length - 1; i >= 1; i--) {
    if (String(data[i][2]).trim().toLowerCase() === String(email).trim().toLowerCase()) {
      sheet.deleteRow(i + 1);
      deletedCount++;
    }
  }
  
  if (deletedCount > 0) {
    return { status: "success", count: deletedCount };
  }
  return { status: "error", message: "ไม่พบบัญชีที่ใช้อีเมลนี้" };
}

function handleSavePrices(pricesList) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_PRICES);
  if (!sheet) return { status: "error", message: "ไม่พบตารางราคาแนะนำ" };
  
  sheet.clear();
  sheet.appendRow(["app", "type", "icon", "color", "pkg1_name", "pkg1_price", "pkg2_name", "pkg2_price", "pkg3_name", "pkg3_price", "pkg4_name", "pkg4_price", "script"]);
  formatHeaderRow(sheet, 13);
  
  pricesList.forEach(p => {
    const pkg1 = p.packages[0] || { name: "", price: "" };
    const pkg2 = p.packages[1] || { name: "", price: "" };
    const pkg3 = p.packages[2] || { name: "", price: "" };
    const pkg4 = p.packages[3] || { name: "", price: "" };
    
    sheet.appendRow([
      p.app,
      p.type,
      p.icon,
      p.color,
      pkg1.name,
      pkg1.price,
      pkg2.name,
      pkg2.price,
      pkg3.name,
      pkg3.price,
      pkg4.name,
      pkg4.price,
      p.script
    ]);
  });
  
  return { status: "success" };
}

function handleSaveWebLinks(webLinksMap) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_WEB_LINKS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางลิงก์เว็บสั่งซื้อ" };
  
  sheet.clear();
  sheet.appendRow(["app", "url"]);
  formatHeaderRow(sheet, 2);
  
  Object.keys(webLinksMap).forEach(app => {
    sheet.appendRow([app, webLinksMap[app]]);
  });
  
  return { status: "success" };
}

function handleResetDefaults(accounts, prices, faqs, webLinks) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Accounts
  const accSheet = getOrCreateSheet(ss, SHEET_NAME_ACCOUNTS, ["id", "app", "email", "pass", "screen", "pin", "status", "package", "expiry", "line_chat_url", "account_expiry"]);
  accSheet.clear();
  accSheet.appendRow(["id", "app", "email", "pass", "screen", "pin", "status", "package", "expiry", "line_chat_url", "account_expiry"]);
  formatHeaderRow(accSheet, 11);
  accounts.forEach(a => accSheet.appendRow([a.id, a.app, a.email, a.pass, a.screen, a.pin, a.status, a.package || "", a.expiry || "", a.line_chat_url || "", a.account_expiry || ""]));
  
  // Prices
  const prSheet = getOrCreateSheet(ss, SHEET_NAME_PRICES, ["app", "type", "icon", "color", "pkg1_name", "pkg1_price", "pkg2_name", "pkg2_price", "pkg3_name", "pkg3_price", "pkg4_name", "pkg4_price", "script"]);
  prSheet.clear();
  prSheet.appendRow(["app", "type", "icon", "color", "pkg1_name", "pkg1_price", "pkg2_name", "pkg2_price", "pkg3_name", "pkg3_price", "pkg4_name", "pkg4_price", "script"]);
  formatHeaderRow(prSheet, 13);
  prices.forEach(p => {
    const pkg1 = p.packages[0] || { name: "", price: "" };
    const pkg2 = p.packages[1] || { name: "", price: "" };
    const pkg3 = p.packages[2] || { name: "", price: "" };
    const pkg4 = p.packages[3] || { name: "", price: "" };
    prSheet.appendRow([p.app, p.type, p.icon, p.color, pkg1.name, pkg1.price, pkg2.name, pkg2.price, pkg3.name, pkg3.price, pkg4.name, pkg4.price, p.script]);
  });
  
  // FAQs
  const faqSheet = getOrCreateSheet(ss, SHEET_NAME_FAQS, ["id", "question", "answer"]);
  faqSheet.clear();
  faqSheet.appendRow(["id", "question", "answer"]);
  formatHeaderRow(faqSheet, 3);
  faqs.forEach(f => faqSheet.appendRow([f.id, f.question, f.answer]));
  
  // Web Links
  const wlSheet = getOrCreateSheet(ss, SHEET_NAME_WEB_LINKS, ["app", "url"]);
  wlSheet.clear();
  wlSheet.appendRow(["app", "url"]);
  formatHeaderRow(wlSheet, 2);
  Object.keys(webLinks).forEach(app => wlSheet.appendRow([app, webLinks[app]]));
  
  return { status: "success" };
}

// ──────────────────────────────────────────────
// 🛠️ 4. HELPER UTILITIES
// ──────────────────────────────────────────────

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    formatHeaderRow(sheet, headers.length);
  }
  return sheet;
}

function formatHeaderRow(sheet, numCols) {
  sheet.getRange(1, 1, 1, numCols)
    .setBackground("#1e293b")
    .setFontColor("#ffffff")
    .setFontWeight("bold")
    .setHorizontalAlignment("center");
}

function sheetToObjects(sheet) {
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  const headers = data[0];
  const objects = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const obj = {};
    headers.forEach((header, index) => {
      obj[header] = row[index];
    });
    objects.push(obj);
  }
  return objects;
}

function handleUpdateAccountScreen(id, newScreen) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางสต๊อก" };
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idColIndex = headers.indexOf("id");
  const screenColIndex = headers.indexOf("screen");
  
  if (screenColIndex === -1) {
    return { status: "error", message: "ไม่พบคอลัมน์ screen ในตาราง" };
  }
  
  for (let i = 1; i < data.length; i++) {
    if (Number(data[i][idColIndex]) === Number(id)) {
      sheet.getRange(i + 1, screenColIndex + 1).setValue(newScreen || "-");
      return { status: "success", newScreen: newScreen };
    }
  }
  return { status: "error", message: "ไม่พบบัญชีในรหัสที่ระบุ" };
}

function handleUpdateAccountPackage(id, newPackage) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางสต๊อก" };
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idColIndex = headers.indexOf("id");
  const packageColIndex = headers.indexOf("package");
  
  if (packageColIndex === -1) {
    return { status: "error", message: "ไม่พบคอลัมน์ package ในตาราง" };
  }
  
  for (let i = 1; i < data.length; i++) {
    if (Number(data[i][idColIndex]) === Number(id)) {
      sheet.getRange(i + 1, packageColIndex + 1).setValue(newPackage || "");
      return { status: "success", newPackage: newPackage };
    }
  }
  return { status: "error", message: "ไม่พบบัญชีในรหัสที่ระบุ" };
}

function handleUpdateAccountExpiry(id, expiry, lineChatUrl) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางสต๊อก" };
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const idColIndex = headers.indexOf("id");
  const expiryColIndex = headers.indexOf("expiry");
  const urlColIndex = headers.indexOf("line_chat_url");
  
  if (expiryColIndex === -1 || urlColIndex === -1) {
    return { status: "error", message: "ไม่พบคอลัมน์ expiry หรือ line_chat_url ในตาราง" };
  }
  
  for (let i = 1; i < data.length; i++) {
    if (Number(data[i][idColIndex]) === Number(id)) {
      sheet.getRange(i + 1, expiryColIndex + 1).setValue(expiry || "");
      sheet.getRange(i + 1, urlColIndex + 1).setValue(lineChatUrl || "");
      return { status: "success", expiry: expiry, line_chat_url: lineChatUrl };
    }
  }
  return { status: "error", message: "ไม่พบบัญชีในรหัสที่ระบุ" };
}

function handleUpdateMasterAccountExpiry(email, accountExpiry) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME_ACCOUNTS);
  if (!sheet) return { status: "error", message: "ไม่พบตารางสต๊อก" };
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const emailColIndex = headers.indexOf("email");
  const accExpiryColIndex = headers.indexOf("account_expiry");
  
  if (accExpiryColIndex === -1) {
    return { status: "error", message: "ไม่พบคอลัมน์ account_expiry ในตาราง" };
  }
  
  let updatedCount = 0;
  for (let i = 1; i < data.length; i++) {
    if (data[i][emailColIndex].toString().toLowerCase() === email.toString().toLowerCase()) {
      sheet.getRange(i + 1, accExpiryColIndex + 1).setValue(accountExpiry || "");
      updatedCount++;
    }
  }
  return { status: "success", email: email, account_expiry: accountExpiry, updatedCount: updatedCount };
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
