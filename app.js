// ==========================================================================
// ⚡ PREMIUM APP WORKFLOW MANAGER - JAVASCRIPT
// Handles Dynamic State, LocalStorage Database, Smart Fetch, and Touch UI
// Language: Thai (Menus, Prompts, Toasts, Logic)
// ==========================================================================

// --- 📦 DEFAULT DATABASE INIT SAMPLES ---

const DEFAULT_ACCOUNTS = [
    // Netflix
    { id: 1, app: 'Netflix', email: 'netflix-premium-pro@gmail.com', pass: 'Nfx998877', screen: 'จอ 1', pin: '1010', status: 'ว่าง' },
    { id: 2, app: 'Netflix', email: 'netflix-premium-pro@gmail.com', pass: 'Nfx998877', screen: 'จอ 2', pin: '2020', status: 'ว่าง' },
    { id: 3, app: 'Netflix', email: 'netflix-premium-pro@gmail.com', pass: 'Nfx998877', screen: 'จอ 3', pin: '3030', status: 'ใช้แล้ว' },
    { id: 4, app: 'Netflix', email: 'netflix-family4k@gmail.com', pass: 'Family1234', screen: 'จอ 1', pin: '5566', status: 'ว่าง' },
    { id: 5, app: 'Netflix', email: 'netflix-family4k@gmail.com', pass: 'Family1234', screen: 'จอ 2', pin: '8899', status: 'ใช้แล้ว' },
    { id: 6, app: 'Netflix', email: 'baju123@thxmail.net', pass: 'xxccvv', screen: 'จอ 1', pin: '-', status: 'ว่าง' },
    { id: 7, app: 'Netflix', email: 'baju123@thxmail.net', pass: 'xxccvv', screen: 'จอ 2', pin: '-', status: 'ว่าง' },
    { id: 8, app: 'Netflix', email: 'baju123@thxmail.net', pass: 'xxccvv', screen: 'จอ 3', pin: '-', status: 'ว่าง' },
    { id: 9, app: 'Netflix', email: 'baju123@thxmail.net', pass: 'xxccvv', screen: 'จอ 4', pin: '-', status: 'ว่าง' },
    { id: 10, app: 'Netflix', email: 'baju123@thxmail.net', pass: 'xxccvv', screen: 'จอ 5', pin: '-', status: 'ว่าง' },
    { id: 11, app: 'Netflix', email: 'baju123@thxmail.net', pass: 'xxccvv', screen: 'จอ 6', pin: '-', status: 'ว่าง' },
    { id: 12, app: 'Netflix', email: 'baju123@thxmail.net', pass: 'xxccvv', screen: 'จอ 7', pin: '-', status: 'ว่าง' },
    
    // Viu
    { id: 13, app: 'Viu', email: 'viu-premium-free@gmail.com', pass: 'ViuFree2026', screen: 'จอเดี่ยว', pin: '-', status: 'ว่าง' },
    { id: 14, app: 'Viu', email: 'viu-premium-free@gmail.com', pass: 'ViuFree2026', screen: 'จอเดี่ยว', pin: '-', status: 'ใช้แล้ว' },
    { id: 15, app: 'Viu', email: 'viu-superstar@gmail.com', pass: 'ViuStar99', screen: 'จอเดี่ยว', pin: '-', status: 'ว่าง' },
    
    // Disney
    { id: 16, app: 'Disney', email: 'disney-family-plus@gmail.com', pass: 'Mickey2026', screen: 'จอ 3', pin: '1414', status: 'ว่าง' },
    { id: 17, app: 'Disney', email: 'disney-family-plus@gmail.com', pass: 'Mickey2026', screen: 'จอ 4', pin: '8989', status: 'ใช้แล้ว' },
    
    // HBO
    { id: 18, app: 'HBO', email: 'hbo-go-account@gmail.com', pass: 'MovieStar99', screen: 'จอเดี่ยว', pin: '-', status: 'ว่าง', package: 'HBO GO (Full HD)' },
    { id: 19, app: 'HBO', email: '0623183870@wshu.net', pass: 'hbomax4585', screen: 'จอ 1', pin: '4585', status: 'ว่าง', package: 'HBO MAX (4K)' },
    { id: 20, app: 'HBO', email: '0623183870@wshu.net', pass: 'hbomax4585', screen: 'จอ 2', pin: '4586', status: 'ว่าง', package: 'HBO MAX (4K)' },
    { id: 21, app: 'HBO', email: '0623183870@wshu.net', pass: 'hbomax4585', screen: 'จอ 3', pin: '4587', status: 'ว่าง', package: 'HBO MAX (4K)' },
    { id: 22, app: 'HBO', email: '0623183870@wshu.net', pass: 'hbomax4585', screen: 'จอ 4', pin: '4588', status: 'ว่าง', package: 'HBO MAX (4K)' },
    
    // iQIYI
    { id: 20, app: 'iQIYI', email: 'dianadarmawati6234@gmail.com', pass: 'kisses60s', screen: 'จอ 1', pin: '-', status: 'ว่าง' },
    { id: 21, app: 'iQIYI', email: 'dianadarmawati6234@gmail.com', pass: 'kisses60s', screen: 'จอ 2', pin: '-', status: 'ว่าง' },
    { id: 22, app: 'iQIYI', email: 'dianadarmawati6234@gmail.com', pass: 'kisses60s', screen: 'จอ 3', pin: '-', status: 'ว่าง' },
    { id: 23, app: 'iQIYI', email: 'dianadarmawati6234@gmail.com', pass: 'kisses60s', screen: 'จอ 4', pin: '-', status: 'ว่าง' },
    { id: 24, app: 'iQIYI', email: 'musonefcindyadhi@gmail.com', pass: 'kisses60s', screen: 'จอ 1', pin: '-', status: 'ว่าง' },
    { id: 25, app: 'iQIYI', email: 'musonefcindyadhi@gmail.com', pass: 'kisses60s', screen: 'จอ 2', pin: '-', status: 'ว่าง' },
    { id: 26, app: 'iQIYI', email: 'musonefcindyadhi@gmail.com', pass: 'kisses60s', screen: 'จอ 3', pin: '-', status: 'ว่าง' },
    { id: 27, app: 'iQIYI', email: 'musonefcindyadhi@gmail.com', pass: 'kisses60s', screen: 'จอ 4', pin: '-', status: 'ว่าง' },
    
    // WeTV
    { id: 28, app: 'WeTV', email: 'wetv-thai-drama@gmail.com', pass: 'TencentDrama', screen: 'จอเดี่ยว', pin: '-', status: 'ว่าง' },
    
    // Amazon Prime
    { id: 29, app: 'Amazon Prime', email: 'mikalinafero.syana@gmail.com', pass: 'tehpahits85', screen: 'จอ 1', pin: '-', status: 'ว่าง' },
    { id: 30, app: 'Amazon Prime', email: 'mikalinafero.syana@gmail.com', pass: 'tehpahits85', screen: 'จอ 2', pin: '-', status: 'ว่าง' },
    { id: 31, app: 'Amazon Prime', email: 'mikalinafero.syana@gmail.com', pass: 'tehpahits85', screen: 'จอ 3', pin: '-', status: 'ว่าง' },
    { id: 32, app: 'Amazon Prime', email: 'mikalinafero.syana@gmail.com', pass: 'tehpahits85', screen: 'จอ 4', pin: '-', status: 'ว่าง' },
    { id: 33, app: 'Amazon Prime', email: 'deniska.miskayanas@gmail.com', pass: 'tehpahits85', screen: 'จอ 1', pin: '-', status: 'ว่าง' },
    { id: 34, app: 'Amazon Prime', email: 'deniska.miskayanas@gmail.com', pass: 'tehpahits85', screen: 'จอ 2', pin: '-', status: 'ว่าง' },
    { id: 35, app: 'Amazon Prime', email: 'deniska.miskayanas@gmail.com', pass: 'tehpahits85', screen: 'จอ 3', pin: '-', status: 'ว่าง' },
    { id: 36, app: 'Amazon Prime', email: 'deniska.miskayanas@gmail.com', pass: 'tehpahits85', screen: 'จอ 4', pin: '-', status: 'ว่าง' }
];

const DEFAULT_PRICES = [
    {
        app: 'Netflix',
        type: 'stock',
        icon: 'fa-brands fa-netflix',
        color: '#e50914',
        packages: [
            { name: '7 วัน (ดูในทีวีไม่ได้)', price: '39' },
            { name: '7 วัน (ดูทีวีได้)', price: '55' },
            { name: 'รายเดือน (ดูในทีวีไม่ได้)', price: '110' },
            { name: 'รายเดือน (ดูทีวีได้)', price: '170' }
        ],
        script: `ราคาเน็ตฟิกซ์🩷🩷\n\n7 วัน 39฿ ดูในทีวีไม่ได้\n7 วัน 55฿ ดูทีวีได้\nรายเดือน 110฿ ดูในทีวีไม่ได้\nรายเดือน 170฿ ดูทีวีได้\n\nรับแบบไหนแจ้งได้เลยน้า❤️❤️`
    },
    {
        app: 'Viu',
        type: 'stock',
        icon: 'fa-solid fa-play',
        color: '#ffc800',
        packages: [
            { name: 'Viu Premium 30 วัน', price: '39' },
            { name: 'Viu Premium 365 วัน', price: '299' }
        ],
        script: `🎬 *Viu Premium (ซีรีส์เกาหลีพากย์ไทย)*\n───────────────────\n✅ Premium 30 วัน ➔ 39.-\n✅ Premium 365 วัน ➔ 299.-\n───────────────────\n💎 ไร้โฆษณาคั่น / คมชัด Full HD / พากย์ไทยเพียบ!\n📲 สนใจรับกี่วัน แจ้งยอดชำระเงินมาได้เลยจ้า`
    },
    {
        app: 'Disney',
        type: 'stock',
        icon: 'fa-solid fa-cloud',
        color: '#0063e5',
        packages: [
            { name: 'แชร์จอ Premium 30 วัน', price: '99' },
            { name: 'แชร์จอ Premium 365 วัน', price: '799' }
        ],
        script: `🏰 *Disney+ Hotstar Premium*\n───────────────────\n✅ แชร์จอ 30 วัน ➔ 99.-\n✅ แชร์จอ 365 วัน ➔ 799.-\n───────────────────\n🍿 รองรับภาพ Dolby Vision / คมชัด 4K / เสียงแน่น!\n📲 สนใจสมัคร แจ้งความต้องการสั่งซื้อได้เลยครับ`
    },
    {
        app: 'HBO',
        type: 'stock',
        icon: 'fa-solid fa-film',
        color: '#9933ff',
        packages: [
            { name: 'HBO GO (Full HD)', price: '119' },
            { name: 'HBO MAX (4K)', price: '149' },
            { name: 'Premium 365 วัน', price: '999' }
        ],
        script: `🎬 *HBO GO & MAX Premium*\n───────────────────\n✅ HBO GO (Full HD) ➔ 119.-\n✅ HBO MAX (4K) ➔ 149.-\n✅ Premium 365 วัน ➔ 999.-\n───────────────────\n🍿 ดูพากย์ไทย หนังดีซี ซีรีส์ฟอร์มยักษ์ คมชัดสูงสุดตามแพ็กเกจ!\n📲 สนใจแจ้งรับรหัสผ่านแชทนี้ได้ทันที`
    },
    {
        app: 'iQIYI',
        type: 'stock',
        icon: 'fa-solid fa-circle-play',
        color: '#00ff66',
        packages: [
            { name: 'แบบหาร 4 30 วัน (มีจอชนบ้างต้องรอ)', price: '25' },
            { name: 'แบบหาร 2 30 วัน (จอไม่ชนดูได้ตลอด)', price: '50' },
            { name: 'ส่วนตัว 30 วัน (ใช้คนเดียวเข้าหลายเครื่องได้)', price: '90' }
        ],
        script: `🎀 *ราคา IQIYI 30 วัน* 🎀\n───────────────────\n✅ แบบหาร 4 30 วัน ➔ 25.- (มีจอชนบ้างต้องรอ)\n✅ แบบหาร 2 30 วัน ➔ 50.- (ดูได้ตลอดเวลา)\n✅ ส่วนตัว 30 วัน ➔ 90.- (ใช้งานคนเดียวเข้าหลายเครื่องได้)\n───────────────────\n⚠️ แอพนี้ดูได้พร้อมกันแค่ 2 เครื่อง เช่นแบบหาร 4 คน ถ้า 2 คนดูอยู่เราจะดูไม่ได้คับ\n───────────────────\nรับแบบไหนแจ้งได้เลยน้า 🥰🥰`
    },
    {
        app: 'WeTV',
        type: 'stock',
        icon: 'fa-solid fa-tv',
        color: '#ff3300',
        packages: [
            { name: 'แบบหาร 4 30 วัน (มีจอชนบ้างต้องรอ)', price: '25' },
            { name: 'แบบหาร 2 30 วัน (จอไม่ชนดูได้ตลอด)', price: '50' },
            { name: 'ส่วนตัว 30 วัน (ใช้คนเดียวเข้าหลายเครื่องได้)', price: '90' },
            { name: 'แบบหาร 4 90 วัน', price: '60' }
        ],
        script: `🍅 *WeTV VIP (ซีรีส์จีนยอดฮิต)*\n───────────────────\n✅ แบบหาร 4 30 วัน ➔ 25.- (มีจอชนบ้างต้องรอ)\n✅ แบบหาร 2 30 วัน ➔ 50.- (จอไม่ชนดูได้ตลอด)\n✅ ส่วนตัว 30 วัน ➔ 90.- (ใช้คนเดียวเข้าหลายเครื่องได้)\n✅ แบบหาร 4 90 วัน ➔ 60.-\n───────────────────\n💎 ปลดล็อกทุกตอน ดูซีรีส์ VIP คมชัด ไร้โฆษณา!\n📲 สนใจรับแพ็กเกจไหน แจ้งยอดชำระเงินเข้ามาได้เลยครับ`
    },
    {
        app: 'Amazon Prime',
        type: 'stock',
        icon: 'fa-brands fa-amazon',
        color: '#00a8e1',
        packages: [
            { name: 'แบบมีจอชนบ้าง 30 วัน (จอส่วนตัว)', price: '50' },
            { name: 'แบบจอไม่ชนดูได้ตลอด 30 วัน (จอส่วนตัว)', price: '75' }
        ],
        script: `⭐ *ราคา prime 30 วัน ✅จอส่วนตัว*\n───────────────────\n✅ แบบมีจอชนบ้าง ➔ 50.-\n✅ แบบจอไม่ชนดูได้ตลอด ➔ 75.-\n───────────────────\n⚠️ *จอชนคือดูไม่ได้มีคนอื่นดูอยู่*\n───────────────────\nสนใจแบบไหนแจ้งได้เลยค้าบ 🥰`
    },
    {
        app: 'Canva',
        type: 'web',
        icon: 'fa-solid fa-palette',
        color: '#00c4cc',
        packages: [
            { name: 'Pro 30 วัน (เข้าทีม)', price: '49' },
            { name: 'Pro 365 วัน (รับประกัน)', price: '299' }
        ],
        script: `🎨 *Canva Pro ปลดล็อกทุกไอเดียสร้างสรรค์*\n───────────────────\n✅ Pro 30 วัน ➔ 49.-\n✅ Pro 365 วัน ➔ 299.-\n───────────────────\n✨ ปลดล็อกเทมเพลต รูปภาพ ฟอนต์ และฟีเจอร์ AI ครบครัน!\n📨 วิธีสมัคร: เพียงแจ้ง "อีเมล" ที่ต้องการใช้งานให้กับแอดมิน เพื่อส่งคำเชิญเข้าร่วมทีม Pro!`
    },
    {
        app: 'Capcut',
        type: 'web',
        icon: 'fa-solid fa-scissors',
        color: '#ffffff',
        packages: [
            { name: 'Pro 30 วัน (เข้าบ้าน)', price: '69' },
            { name: 'Pro 365 วัน (สุดคุ้ม)', price: '499' }
        ],
        script: `✂️ *CapCut Pro ปลดล็อกเครื่องมือตัดต่อระดับเทพ*\n───────────────────\n✅ Pro 30 วัน ➔ 69.-\n✅ Pro 365 วัน ➔ 499.-\n───────────────────\n⚡ ใช้งานเอฟเฟกต์ ฟิลเตอร์ ฟอนต์พรีเมียม และคลาวด์อัปเกรด!\n📨 วิธีสมัคร: แจ้ง "อีเมล" บัญชี CapCut ของคุณ แอดมินจะเชิญเข้ากลุ่ม Pro ทันที`
    },
    {
        app: 'Youku',
        type: 'stock',
        icon: 'fa-solid fa-video',
        color: '#0084ff',
        packages: [
            { name: '30 วัน (หาร 5)', price: '39' }
        ],
        script: `💎 *Youku VIP ซีรีส์จีนพากย์ไทย*\n───────────────────\n✅ 30 วัน (หาร 5) ➔ 39.-\n───────────────────\n🍿 ดูซีรีส์จีนสุดฮิต VIP ไร้โฆษณา คมชัดสูงสุด!\n📲 สนใจแจ้งรับรหัสผ่านแชทนี้ได้ทันที`
    },
    {
        app: 'Bilibili',
        type: 'web',
        icon: 'fa-solid fa-circle-play',
        color: '#ff6699',
        packages: [
            { name: 'Premium 30 วัน (โค้ดอัปเดต)', price: '39' }
        ],
        script: `📺 *Bilibili Premium (อนิเมะลิขสิทธิ์)*\n───────────────────\n✅ Premium 30 วัน ➔ 39.-\n───────────────────\n🍿 คมชัดระดับ 1080P/4K ไม่มีโฆษณา และอนิเมะพิเศษมากมาย!\n📨 ทางร้านจะส่ง "ลิงก์หรือโค้ดเปิดใช้งาน" ไปอัปเกรดบัญชีด้วยตนเองได้ทันที`
    },
    {
        app: 'ONE D',
        type: 'web',
        icon: 'fa-solid fa-star',
        color: '#e50914',
        packages: [
            { name: 'จอชนบ้าง', price: '39' },
            { name: 'ไม่ชน', price: '60' }
        ],
        script: `🔴 *ONE D Premium (ดูช่อง ONE31 / ซีรีส์เด่น)*\n───────────────────\n✅ จอชนบ้าง ➔ 39.-\n✅ ไม่ชน ➔ 60.-\n───────────────────\n⚡ ละครดี ซีรีส์เด่น คมชัดสูง ไร้โฆษณาคั่น!\n📲 สนใจรับแบบไหน แจ้งแอดมินได้เลยครับ`
    }
];

const DEFAULT_FAQS = [
    {
        id: 1,
        question: 'จอหาร 4 มีจอชนแปลว่าอะไร?',
        answer: `จอหาร 4 คือ บัญชีจะถูกแบ่งให้ผู้ใช้อื่นร่วมแชร์กันอีก 3 คน รวมเป็น 4 คนใน 1 บัญชี

คำว่า "จอชน" หมายความว่า มีคนเข้าดูเกินโควต้าพร้อมกัน (Netflix Premium ดูได้พร้อมกันสูงสุด 4 อุปกรณ์) หากมีสมาชิกเข้าดูพร้อมกันครบแล้ว คนที่ 5 จะเข้าดูไม่ได้ชั่วคราวและขึ้นเตือน

วิธีแก้เบื้องต้น: แนะนำให้หลีกเลี่ยงช่วงเวลาคนเข้าดูเยอะ หรือเว้นระยะเวลา 5-10 นาทีแล้วลองกดเข้าดูใหม่อีกครั้งครับ`
    },
    {
        id: 2,
        question: 'ทำไม Netflix ถึงดูทีวีไม่ได้? (แก้อย่างไร)',
        answer: `เนื่องจาก Netflix มีระบบป้องกัน "การแชร์รหัสนอกครัวเรือน" บนอุปกรณ์ทีวี (TV/Android Box) หากตรวจพบว่าทีวีไม่ได้อยู่บ้านเดียวกับเจ้าของบัญชี จะไม่สามารถกดรับชมได้และขึ้นหน้าจอเตือน

วิธีแก้สำหรับร้านค้า:
1. สำหรับแพ็กเกจทีวี: แอดมินสามารถกดรับลิงก์ขอรหัสแก้ข้ามครัวเรือนชั่วคราวเพื่อส่งให้ลูกค้ากดปลดล็อกได้ตลอด
2. สำหรับแพ็กเกจมือถือ: รองรับการดูผ่าน มือถือ/แท็บเล็ต/ไอแพด/โน้ตบุ๊ก เท่านั้น ไม่สามารถดูกับทีวีหรือต่อขึ้นจอใหญ่ได้ครับ`
    },
    {
        id: 3,
        question: 'ทำไม Canva ถึงใช้ไม่ได้ / หลุดโปร?',
        answer: `หากพบว่า Canva หลุดโปร (กลับมาเป็นเวอร์ชันฟรี) อาจเกิดจาก:
1. หมดรอบเวลาประกันตามอายุการสมัคร
2. ทีม Canva ที่เข้าร่วมก่อนหน้ามีปัญหาหรือถูกยุบ

วิธีแก้ไขด่วน:
แจ้งอีเมลที่ใช้งาน Canva ให้แอดมินทราบ แอดมินจะกดส่งลิงก์คำเชิญเข้าร่วมทีม Canva Pro กลุ่มใหม่ให้ทันทีทางอีเมล ข้อมูลงานเก่าจะไม่หาย เพียงแค่ย้ายทีมก็ใช้งาน Pro ต่อได้เลยครับ`
    },
    {
        id: 4,
        question: 'ข้อตกลงและกติกาการใช้งานบัญชีหาร',
        answer: `🚨 *ข้อตกลงและกฎกติกาสำหรับการใช้งานจอหาร* 🚨
1. ห้ามเปลี่ยนรหัสผ่าน (Password) บัญชีเด็ดขาด
2. ห้ามเปลี่ยนภาษาหน้าหลัก หรือเข้าไปยุ่งกับจอของผู้อื่น
3. ให้ใช้งานเฉพาะหมายเลขจอและโปรไฟล์ของตนเองเท่านั้น
4. จำกัดการล็อคอินเพียง 1 อุปกรณ์ต่อ 1 จอเท่านั้น
❌ หากฝ่าฝืนและสร้างความเดือดร้อนให้จอร่วม ระบบจะตัดสิทธิ์และริบประกันทันทีครับ`
    }
];

const DEFAULT_WEB_LINKS = {
    'Canva': 'https://partner.canva.com/store-order',
    'Capcut': 'https://www.capcut.com/pro-shop-portal',
    'Youku': 'https://www.youku.com/vip-store-reseller',
    'Bilibili': 'https://www.bilibili.com/premium-reseller-portal',
    'ONE D': 'https://www.oned.net/package-reseller-portal'
};

// --- 💻 DYNAMIC SYSTEM STATE ---

let state = {
    currentTab: 'price',       // 'price' | 'orders' | 'stock' | 'settings'
    orderType: 'stock',        // 'stock' | 'web'
    selectedApp: 'Netflix',    // Selected app name in Order Action Center
    selectedStockApp: 'Netflix', // Selected app name in Stock Management
    selectedOrderPackageFilter: '',   // Selected package filter in Order Action Center
    selectedStockPackageFilter: '',   // Selected package filter in Stock Management
    activeFilter: 'all',       // 'all' | 'stock' | 'web'
    sheetUrl: '',              // Google Sheets API Web App URL
    
    // Databases loaded from LocalStorage or Default
    accounts: [],
    prices: [],
    faqs: [],
    webLinks: {}
};

// --- 🚀 LIFE-CYCLE ACTIONS ---

window.addEventListener('DOMContentLoaded', () => {
    initDatabase();
    renderAll();
});

// Initialize database with localStorage persistence and load cloud data if available
function initDatabase() {
    if (!localStorage.getItem('premium_workflow_accounts')) {
        localStorage.setItem('premium_workflow_accounts', JSON.stringify(DEFAULT_ACCOUNTS));
    }
    if (!localStorage.getItem('premium_workflow_prices')) {
        localStorage.setItem('premium_workflow_prices', JSON.stringify(DEFAULT_PRICES));
    }
    if (!localStorage.getItem('premium_workflow_faqs')) {
        localStorage.setItem('premium_workflow_faqs', JSON.stringify(DEFAULT_FAQS));
    }
    if (!localStorage.getItem('premium_workflow_web_links')) {
        localStorage.setItem('premium_workflow_web_links', JSON.stringify(DEFAULT_WEB_LINKS));
    }
    if (localStorage.getItem('premium_workflow_theme')) {
        document.body.setAttribute('data-theme', localStorage.getItem('premium_workflow_theme'));
    }

    state.accounts = JSON.parse(localStorage.getItem('premium_workflow_accounts'));
    state.prices = JSON.parse(localStorage.getItem('premium_workflow_prices'));
    state.faqs = JSON.parse(localStorage.getItem('premium_workflow_faqs'));
    state.webLinks = JSON.parse(localStorage.getItem('premium_workflow_web_links'));
    
    // 🎀 Auto-migrate active iQIYI, Amazon Prime, and Netflix prices to their new structures
    let pricesChanged = false;
    if (state.prices && Array.isArray(state.prices)) {
        state.prices.forEach((p, idx) => {
            if (p.app === 'iQIYI' && (!p.packages || p.packages.length !== 3 || p.packages[0].price !== '25')) {
                const defaultIqiyiPrice = DEFAULT_PRICES.find(dp => dp.app === 'iQIYI');
                if (defaultIqiyiPrice) {
                    state.prices[idx] = JSON.parse(JSON.stringify(defaultIqiyiPrice));
                    pricesChanged = true;
                }
            }
            if (p.app === 'Amazon Prime' && (!p.packages || p.packages.length !== 2 || p.packages[0].price !== '50')) {
                const defaultPrimePrice = DEFAULT_PRICES.find(dp => dp.app === 'Amazon Prime');
                if (defaultPrimePrice) {
                    state.prices[idx] = JSON.parse(JSON.stringify(defaultPrimePrice));
                    pricesChanged = true;
                }
            }
            if (p.app === 'Netflix' && (!p.script || p.script.includes('🍿'))) {
                const defaultNetflixPrice = DEFAULT_PRICES.find(dp => dp.app === 'Netflix');
                if (defaultNetflixPrice) {
                    state.prices[idx] = JSON.parse(JSON.stringify(defaultNetflixPrice));
                    pricesChanged = true;
                }
            }
            if (p.app === 'Youku' && p.type !== 'stock') {
                const defaultYoukuPrice = DEFAULT_PRICES.find(dp => dp.app === 'Youku');
                if (defaultYoukuPrice) {
                    state.prices[idx] = JSON.parse(JSON.stringify(defaultYoukuPrice));
                    pricesChanged = true;
                }
            }
        });
        if (pricesChanged) {
            localStorage.setItem('premium_workflow_prices', JSON.stringify(state.prices));
        }
    }
    
    // 🎀 Auto-migrate active iQIYI, Amazon Prime, and Netflix stock accounts with new customer logins
    let accountsAdded = false;
    if (state.accounts && Array.isArray(state.accounts)) {
        DEFAULT_ACCOUNTS.forEach(defaultAcc => {
            if (defaultAcc.app === 'iQIYI' && (defaultAcc.email.includes('dianadarmawati') || defaultAcc.email.includes('musonef'))) {
                const exists = state.accounts.some(acc => acc.app === 'iQIYI' && acc.email === defaultAcc.email && acc.screen === defaultAcc.screen);
                if (!exists) {
                    const maxId = state.accounts.reduce((max, acc) => acc.id > max ? acc.id : max, 0);
                    const newAcc = { ...defaultAcc, id: maxId + 1 };
                    state.accounts.push(newAcc);
                    accountsAdded = true;
                }
            }
            if (defaultAcc.app === 'Amazon Prime' && (defaultAcc.email.includes('mikalinafero') || defaultAcc.email.includes('deniska'))) {
                const exists = state.accounts.some(acc => acc.app === 'Amazon Prime' && acc.email === defaultAcc.email && acc.screen === defaultAcc.screen);
                if (!exists) {
                    const maxId = state.accounts.reduce((max, acc) => acc.id > max ? acc.id : max, 0);
                    const newAcc = { ...defaultAcc, id: maxId + 1 };
                    state.accounts.push(newAcc);
                    accountsAdded = true;
                }
            }
            if (defaultAcc.app === 'Netflix' && defaultAcc.email.includes('baju123')) {
                const exists = state.accounts.some(acc => acc.app === 'Netflix' && acc.email === defaultAcc.email && acc.screen === defaultAcc.screen);
                if (!exists) {
                    const maxId = state.accounts.reduce((max, acc) => acc.id > max ? acc.id : max, 0);
                    const newAcc = { ...defaultAcc, id: maxId + 1 };
                    state.accounts.push(newAcc);
                    accountsAdded = true;
                }
            }
        });
        if (accountsAdded) {
            localStorage.setItem('premium_workflow_accounts', JSON.stringify(state.accounts));
        }
    }
    
    // Set your newly deployed Web App URL as the out-of-the-box default!
    if (!localStorage.getItem('premium_workflow_sheet_url')) {
        localStorage.setItem('premium_workflow_sheet_url', 'https://script.google.com/macros/s/AKfycby8ubSAk1LJ_GjLYOJnNBDgBJ1BzbQFS89IXgvL3kfYXM0Edy045EyKK6Ad9CxA-MBShw/exec');
    }
    state.sheetUrl = localStorage.getItem('premium_workflow_sheet_url');
    
    // Automatically toggle correct theme icon on start
    updateThemeIcon();
    
    // If Google Sheet API is configured, pull the latest data from the cloud
    if (state.sheetUrl) {
        fetchCloudData();
    } else {
        const statusBar = document.getElementById('cloud-sync-status-bar');
        if (statusBar) statusBar.classList.add('collapse-bar');
    }
}

// Fetch fresh data from Google Sheet Database
async function fetchCloudData() {
    if (!state.sheetUrl) {
        const bar = document.getElementById('cloud-sync-status-bar');
        if (bar) bar.classList.add('collapse-bar');
        return;
    }
    
    updateSheetSyncStatusBadge('loading');
    
    // Update Cloud Sync Status Bar in DOM
    const statusBar = document.getElementById('cloud-sync-status-bar');
    const barIcon = document.getElementById('cloud-bar-icon');
    const barText = document.getElementById('cloud-bar-text');
    const barBadge = document.getElementById('cloud-bar-badge');
    
    if (statusBar) {
        statusBar.className = 'cloud-sync-bar loading';
        if (barIcon) barIcon.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;
        if (barText) barText.innerText = 'กำลังเชื่อมต่อและดึงข้อมูลสดล่าสุดจาก Google Sheets...';
        if (barBadge) {
            barBadge.innerText = 'ดึงข้อมูลสด';
        }
    }
    
    try {
        const response = await fetch(`${state.sheetUrl}?action=get_all&t=${Date.now()}`);
        if (!response.ok) throw new Error('การตอบรับเครือข่ายไม่สมบูรณ์');
        
        const data = await response.json();
        if (data.status === 'success') {
            state.accounts = data.accounts;
            state.prices = data.prices;
            state.faqs = data.faqs;
            state.webLinks = data.webLinks;
            
            // Sync cloud state to local storage cache for offline capability
            localStorage.setItem('premium_workflow_accounts', JSON.stringify(state.accounts));
            localStorage.setItem('premium_workflow_prices', JSON.stringify(state.prices));
            localStorage.setItem('premium_workflow_faqs', JSON.stringify(state.faqs));
            localStorage.setItem('premium_workflow_web_links', JSON.stringify(state.webLinks));
            
            updateSheetSyncStatusBadge('success');
            renderAll();
            
            // Show premium success indicator
            if (statusBar) {
                statusBar.className = 'cloud-sync-bar success';
                if (barIcon) barIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
                if (barText) barText.innerText = 'ซิงก์ข้อมูล Google Sheets สำเร็จ! แสดงข้อมูลล่าสุดเป็นปัจจุบันแล้ว 🟢';
                if (barBadge) {
                    barBadge.innerText = 'สดเรียลไทม์';
                }
                
                // Auto collapse bar after 2.5 seconds with smooth slide-up
                setTimeout(() => {
                    statusBar.classList.add('collapse-bar');
                }, 2500);
            }
        } else {
            throw new Error(data.message || 'เกิดข้อผิดพลาดไม่ทราบสาเหตุ');
        }
    } catch (error) {
        console.error('Cloud Sync Connection Failed:', error);
        updateSheetSyncStatusBadge('error');
        showToast('⚠️ เชื่อมต่อคลาวด์ไม่สำเร็จ! ใช้ฐานข้อมูลในเครื่องแทน', 'web');
        
        // Show premium error indicator
        if (statusBar) {
            statusBar.className = 'cloud-sync-bar error';
            if (barIcon) barIcon.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>`;
            if (barText) barText.innerText = 'เชื่อมต่อ Google Sheets ไม่สำเร็จ! แสดงข้อมูลออฟไลน์จาก Local Storage 💾';
            if (barBadge) {
                barBadge.innerText = 'ออฟไลน์';
            }
            
            // Auto collapse bar after 4.5 seconds to let the user see the warning
            setTimeout(() => {
                statusBar.classList.add('collapse-bar');
            }, 4500);
        }
    }
}

// Update settings page database sync status badge
function updateSheetSyncStatusBadge(status) {
    const badge = document.getElementById('sheet-sync-status-badge');
    if (!badge) return;
    
    if (status === 'success' || (!status && state.sheetUrl)) {
        badge.className = 'status-badge avail';
        badge.style.background = 'rgba(16, 185, 129, 0.1)';
        badge.style.color = '#10b981';
        badge.innerHTML = `<i class="fa-solid fa-cloud-arrow-down"></i> ซิงก์คลาวด์เรียบร้อย 🟢`;
    } else if (status === 'loading') {
        badge.className = 'status-badge used';
        badge.style.background = 'rgba(234, 179, 8, 0.1)';
        badge.style.color = '#eab308';
        badge.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> กำลังดึงข้อมูลคลาวด์...`;
    } else if (status === 'error') {
        badge.className = 'status-badge used';
        badge.style.background = 'rgba(239, 68, 68, 0.1)';
        badge.style.color = '#ef4444';
        badge.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ซิงก์ล้มเหลว (ใช้ Local) ⚠️`;
    } else {
        badge.className = 'status-badge used';
        badge.style.background = 'rgba(255, 255, 255, 0.05)';
        badge.style.color = 'var(--text-muted)';
        badge.innerHTML = `<i class="fa-solid fa-database"></i> ใช้งาน Local Storage 💾`;
    }
}

// Test URL connection without saving
async function testSheetConnection() {
    const urlInput = document.getElementById('settings-sheet-url');
    if (!urlInput) return;
    
    const testUrl = urlInput.value.trim();
    if (!testUrl) {
        showToast('❌ โปรดระบุลิงก์เชื่อมต่อเพื่อทดสอบ!', 'web');
        return;
    }
    
    showToast('🔌 กำลังส่งสัญญาณทดสอบ...', 'web');
    try {
        const response = await fetch(`${testUrl}?action=test&t=${Date.now()}`);
        if (!response.ok) throw new Error('HTTP Connection failure');
        
        const data = await response.json();
        if (data.status === 'success') {
            showToast('🟢 สำเร็จ! ลิงก์เชื่อมต่อสามารถเข้าถึงและทำงานได้ถูกต้อง', 'stock');
        } else {
            throw new Error(data.message || 'Invalid status');
        }
    } catch (error) {
        console.error('Test Connection Error:', error);
        showToast('❌ ทดสอบล้มเหลว! ลิงก์เข้าถึงไม่ได้ หรือไม่รองรับ CORS', 'web');
    }
}

// Save Sheet URL configuration and initiate sync
function saveSheetConnectionConfig() {
    const urlInput = document.getElementById('settings-sheet-url');
    if (!urlInput) return;
    
    const nextUrl = urlInput.value.trim();
    localStorage.setItem('premium_workflow_sheet_url', nextUrl);
    state.sheetUrl = nextUrl;
    
    if (nextUrl) {
        showToast('💾 บันทึกและทดลองเชื่อมโยงข้อมูลคลาวด์...', 'stock');
        fetchCloudData();
    } else {
        updateSheetSyncStatusBadge('local');
        showToast('💾 บันทึกและสลับกลับมาใช้ Local Storage ภายในเครื่อง', 'stock');
        renderAll();
    }
}

// Populate Google Sheet with local default templates for fast onboarding
async function exportDataToGoogleSheets() {
    if (!state.sheetUrl) {
        showToast('❌ โปรดบันทึกและเชื่อมต่อ API ก่อนกดส่งออกข้อมูล!', 'web');
        return;
    }
    
    if (confirm('คำเตือน: การกระทำนี้จะล้างข้อมูลเดิมใน Google Sheets ทั้งหมด และเขียนแทนที่ด้วยข้อมูลเริ่มต้นของระบบแดชบอร์ด คุณต้องการดำเนินการต่อใช่หรือไม่?')) {
        showToast('📤 กำลังส่งข้อมูลเริ่มต้นขึ้นระบบคลาวด์...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    action: 'reset_defaults',
                    accounts: DEFAULT_ACCOUNTS,
                    prices: DEFAULT_PRICES,
                    faqs: DEFAULT_FAQS,
                    webLinks: DEFAULT_WEB_LINKS
                })
            });
            const data = await response.json();
            if (data.status === 'success') {
                showToast('🚀 ส่งออกข้อมูลเริ่มต้นและจัดรูปแบบตารางคลาวด์สำเร็จ!', 'stock');
                fetchCloudData(); // Pull fresh data to sync state
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Export Default Data Error:', error);
            showToast('❌ ส่งออกข้อมูลไม่สำเร็จ! ตรวจสอบสิทธิ์การแชร์สคริปต์ใน Google Sheets', 'web');
        }
    }
}

// Reset entire database to default (supports cloud reset)
async function resetDatabaseToDefault() {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการรีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้น? ข้อมูลการเปลี่ยนแปลงทั้งหมดจะสูญหาย')) {
        if (state.sheetUrl) {
            await exportDataToGoogleSheets();
        } else {
            localStorage.removeItem('premium_workflow_accounts');
            localStorage.removeItem('premium_workflow_prices');
            localStorage.removeItem('premium_workflow_faqs');
            localStorage.removeItem('premium_workflow_web_links');
            
            initDatabase();
            
            // Reset state values to match default category
            state.orderType = 'stock';
            state.selectedApp = 'Netflix';
            state.activeFilter = 'all';
            
            renderAll();
            showToast('🔄 รีเซ็ตฐานข้อมูลจำลองเรียบร้อย!', 'stock');
        }
    }
}

// Save state data to LocalStorage
function saveAccounts() {
    localStorage.setItem('premium_workflow_accounts', JSON.stringify(state.accounts));
}
function savePrices() {
    localStorage.setItem('premium_workflow_prices', JSON.stringify(state.prices));
}
function saveWebLinks() {
    localStorage.setItem('premium_workflow_web_links', JSON.stringify(state.webLinks));
}

// --- 🎨 GENERAL RENDERING ROUTINE ---

function renderAll() {
    updateStatsSummary();
    renderPriceCategoryPills();
    renderPriceCards();
    renderFaqGrid();
    renderOrderAppSelector();
    renderOrderDetailWorkspace();
    renderStockAppSelector();
    renderStockDetailWorkspace();
    renderSettingsForms();
}

// Update Dashboard Statistics counts
function updateStatsSummary() {
    const availableStockCount = state.accounts.filter(acc => acc.status === 'ว่าง').length;
    const webOrderAppsCount = state.prices.filter(p => p.type === 'web').length;
    
    const stockEl = document.getElementById('stat-stock-count');
    const webEl = document.getElementById('stat-web-count');
    
    if (stockEl) stockEl.innerText = `${availableStockCount} รหัสว่าง`;
    if (webEl) webEl.innerText = `${webOrderAppsCount} แอพกดเว็บ`;
}

// Render dynamic App Category Filter Pills
function renderPriceCategoryPills() {
    const filterContainer = document.getElementById('app-filter-pills');
    if (!filterContainer) return;
    
    const filters = [
        { key: 'all', text: 'ทั้งหมด (All)' },
        { key: 'stock', text: 'สต๊อกพร้อมส่ง 🟢' },
        { key: 'web', text: 'สั่งซื้อผ่านเว็บ 🟣' }
    ];
    
    filterContainer.innerHTML = filters.map(f => `
        <button class="filter-pill ${state.activeFilter === f.key ? 'active' : ''}" 
                onclick="setPriceFilter('${f.key}')">
            ${f.text}
        </button>
    `).join('');
}

// Set price filter selection
function setPriceFilter(filterKey) {
    state.activeFilter = filterKey;
    renderPriceCategoryPills();
    renderPriceCards();
}

// Render pricing lists of all apps
function renderPriceCards() {
    const container = document.getElementById('price-cards-container');
    if (!container) return;
    
    const filteredPrices = state.prices.filter(p => {
        if (state.activeFilter === 'all') return true;
        return p.type === state.activeFilter;
    });
    
    if (filteredPrices.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <i class="fa-solid fa-box-open" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>ไม่พบรายการสินค้าในหมวดหมู่นี้</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredPrices.map(p => {
        const typeBadge = p.type === 'stock' 
            ? '<span class="type-tag stock">ในคลังพร้อมส่ง</span>' 
            : '<span class="type-tag web">สั่งซื้อผ่านเว็บ</span>';
            
        const pIdx = state.prices.findIndex(priceItem => priceItem.app === p.app);
        const packageItemsHtml = p.packages.map(pkg => `
            <div class="price-item">
                <span class="package-name">${pkg.name}</span>
                <span class="package-price">${pkg.price} บาท</span>
            </div>
        `).join('');
        
        const packageEditHtml = p.packages.map((pkg, pkgIdx) => `
            <div style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem; align-items: center;">
                <input type="text" id="edit-pkg-name-${pIdx}-${pkgIdx}" value="${pkg.name}" class="form-control" style="flex: 2; padding: 0.4rem; font-size: 0.85rem;" placeholder="ชื่อแพ็กเกจ">
                <input type="number" id="edit-pkg-price-${pIdx}-${pkgIdx}" value="${pkg.price}" class="form-control" style="flex: 1; padding: 0.4rem; font-size: 0.85rem; text-align: center;" placeholder="ราคา">
                <span style="font-size: 0.8rem; color: var(--text-muted);">บาท</span>
            </div>
        `).join('');
        
        // Ensure the appName doesn't have spaces for ID usages
        const safeAppId = String(p.app).replace(/\s+/g, '-');
        
        return `
            <div class="price-card" style="border-top: 4px solid ${p.color}; position: relative;">
                <div class="price-card-header" style="justify-content: space-between;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div class="app-badge" style="color: ${p.color}">
                            <i class="${p.icon}"></i>
                            <span>${p.app}</span>
                        </div>
                        ${typeBadge}
                    </div>
                    <button onclick="toggleCardEdit('${safeAppId}')" style="background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.2rem; transition: color 0.2s;" title="แก้ไขโพยราคา & สคริปต์">
                        <i class="fa-solid fa-pen-to-square hover-color-primary"></i>
                    </button>
                </div>
                
                <!-- View Mode -->
                <div id="view-mode-${safeAppId}" style="display: flex; flex-direction: column; flex-grow: 1;">
                    <div style="margin-bottom: 1.5rem; flex-grow: 1;">
                        ${packageItemsHtml}
                    </div>
                    <button class="btn-copy-script" onclick="copyToClipboard(\`${escapeScriptString(p.script)}\`, 'คัดลอกโพยราคา ${p.app} เรียบร้อย!')">
                        <i class="fa-solid fa-copy"></i> คัดลอกโพยราคา & สคริปต์
                    </button>
                </div>
                
                <!-- Edit Mode -->
                <div id="edit-mode-${safeAppId}" style="display: none; flex-direction: column; flex-grow: 1;">
                    <div style="margin-bottom: 1rem; flex-grow: 1;">
                        <label style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.25rem; display: block;">แพ็กเกจ & ราคา</label>
                        ${packageEditHtml}
                        <label style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.25rem; margin-top: 0.75rem; display: block;">สคริปต์ส่งงาน</label>
                        <textarea id="edit-script-${pIdx}" class="form-control" style="width: 100%; height: 120px; font-size: 0.85rem; padding: 0.5rem; resize: vertical;">${p.script}</textarea>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button onclick="saveInlineCardEdit('${p.app}', ${pIdx})" style="flex: 1; background: var(--stock-primary); color: #fff; border: none; padding: 0.6rem; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 0.9rem;">
                            <i class="fa-solid fa-floppy-disk"></i> บันทึก
                        </button>
                        <button onclick="toggleCardEdit('${safeAppId}')" style="background: rgba(255,255,255,0.1); color: #fff; border: none; padding: 0.6rem 1rem; border-radius: 8px; cursor: pointer; font-size: 0.9rem;">
                            ยกเลิก
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Escape backticks and template string characters to prevent execution bugs
function escapeScriptString(str) {
    if (!str) return '';
    return str
        .replace(/\\/g, '\\\\')
        .replace(/`/g, '\\`')
        .replace(/\$/g, '\\$');
}

// Render FAQ Accordion Cards
function renderFaqGrid() {
    const container = document.getElementById('faq-container');
    if (!container) return;
    
    container.innerHTML = state.faqs.map(faq => `
        <div class="faq-card">
            <div>
                <h4 class="faq-question">
                    <i class="fa-solid fa-circle-question"></i>
                    <span>${faq.question}</span>
                </h4>
                <pre class="faq-answer">${faq.answer}</pre>
            </div>
            <button class="btn-faq-copy" onclick="copyToClipboard(\`${escapeScriptString(faq.answer)}\`, 'คัดลอกสคริปต์คำตอบเรียบร้อย!')">
                <i class="fa-solid fa-copy"></i> คัดลอกสคริปต์คำตอบด่วน
            </button>
        </div>
    `).join('');
}

// --- 📦 ORDER ACTION CENTER LOGIC (STOCK vs WEB) ---

// Switch Order main tabs: Stock vs Web
function switchOrderType(type) {
    state.orderType = type;
    
    // Toggle active state for tab buttons
    document.getElementById('tab-stock').classList.toggle('active', type === 'stock');
    document.getElementById('tab-web').classList.toggle('active', type === 'web');
    
    // Set default selected App name based on category
    const listTitle = document.getElementById('order-app-list-title');
    if (type === 'stock') {
        state.selectedApp = 'Netflix';
        if (listTitle) listTitle.innerText = 'คลังสินค้าในสต๊อก 🟢';
    } else {
        state.selectedApp = 'Canva';
        if (listTitle) listTitle.innerText = 'บริการกดสั่งซื้อผ่านเว็บ 🟣';
    }
    
    renderOrderAppSelector();
    renderOrderDetailWorkspace();
}

// Render left app list selector sidebar
function renderOrderAppSelector() {
    const listContainer = document.getElementById('order-app-list');
    if (!listContainer) return;
    
    // Filter apps listed by Stock vs Web type
    const appLists = state.prices.filter(p => p.type === state.orderType);
    if (appLists.length > 0 && !appLists.some(p => p.app === state.selectedApp)) {
        state.selectedApp = appLists[0].app;
    }
    
    let html = '';
    appLists.forEach(p => {
        let suffixCount = '';
        let availCount = 0;
        if (state.orderType === 'stock') {
            availCount = state.accounts.filter(acc => acc.app === p.app && acc.status === 'ว่าง').length;
            suffixCount = `<span class="badge-count stock">${availCount}</span>`;
        } else {
            suffixCount = `<span class="badge-count web"><i class="fa-solid fa-link"></i></span>`;
        }
        
        const isActive = state.selectedApp === p.app;
        
        html += `
            <div style="margin-bottom: 0.25rem;">
                <button class="app-selector-btn ${isActive ? 'active ' + state.orderType : ''}" 
                        onclick="selectOrderApp('${p.app}')">
                    <span><i class="${p.icon}" style="margin-right: 0.5rem; color: ${isActive ? '' : p.color};"></i> ${p.app}</span>
                    ${suffixCount}
                </button>
        `;
        
        if (isActive && state.orderType === 'stock' && p.packages && p.packages.length > 0) {
            html += `
                <div class="sidebar-sub-menu" style="margin-left: 1rem; display: flex; flex-direction: column; gap: 0.25rem; margin-top: 0.25rem; margin-bottom: 0.5rem; padding-left: 0.5rem; border-left: 1px dashed var(--border-color);">
                    <button class="app-selector-sub-btn ${state.selectedOrderPackageFilter === '' ? 'active' : ''}" 
                            onclick="selectOrderPackage('${p.app}', '')"
                            style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0.75rem; border-radius: 8px; font-size: 0.8rem; background: ${state.selectedOrderPackageFilter === '' ? 'rgba(16, 185, 129, 0.1)' : 'transparent'}; border: none; color: ${state.selectedOrderPackageFilter === '' ? 'var(--stock-primary)' : 'var(--text-muted)'}; cursor: pointer; text-align: left; width: 100%; transition: all 0.2s;">
                        <span>ทั้งหมด</span>
                        <span style="font-size: 0.75rem; opacity: 0.7;">(${availCount} จอ)</span>
                    </button>
            `;
            
            p.packages.forEach(pkg => {
                const pkgAvailCount = state.accounts.filter(acc => acc.app === p.app && acc.status === 'ว่าง' && String(acc.package || 'ทั่วไป').trim() === String(pkg.name).trim()).length;
                const isSubActive = state.selectedOrderPackageFilter === pkg.name;
                
                html += `
                    <button class="app-selector-sub-btn ${isSubActive ? 'active' : ''}" 
                            onclick="selectOrderPackage('${p.app}', '${pkg.name}')"
                            style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0.75rem; border-radius: 8px; font-size: 0.8rem; background: ${isSubActive ? 'rgba(16, 185, 129, 0.1)' : 'transparent'}; border: none; color: ${isSubActive ? 'var(--stock-primary)' : 'var(--text-muted)'}; font-weight: ${isSubActive ? '600' : '500'}; cursor: pointer; text-align: left; width: 100%; transition: all 0.2s;">
                        <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 140px;" title="${pkg.name}">${pkg.name}</span>
                        <span style="font-size: 0.75rem; opacity: 0.7;">(${pkgAvailCount} จอ)</span>
                    </button>
                `;
            });
            
            html += `</div>`;
        }
        
        html += `</div>`;
    });
    
    listContainer.innerHTML = html;
}

// Select an app from the list
function selectOrderApp(appName) {
    state.selectedApp = appName;
    state.selectedOrderPackageFilter = ''; // Reset when app changes
    renderOrderAppSelector();
    renderOrderDetailWorkspace();
}

// Select a specific package under an app
function selectOrderPackage(appName, packageName) {
    state.selectedApp = appName;
    state.selectedOrderPackageFilter = packageName;
    renderOrderAppSelector();
    renderOrderDetailWorkspace();
}

// Render dynamic workspace detail on the right
function renderOrderDetailWorkspace() {
    const container = document.getElementById('order-detail-panel');
    if (!container) return;
    
    const appInfo = state.prices.find(p => p.app === state.selectedApp);
    if (!appInfo) return;
    
    if (state.orderType === 'stock') {
        // STOCK DETAILS SCREEN HTML
        const appAccounts = state.accounts.filter(acc => acc.app === state.selectedApp);
        const availCount = appAccounts.filter(acc => acc.status === 'ว่าง').length;
        
        let filteredAppAccounts = appAccounts;
        if (state.selectedOrderPackageFilter) {
            filteredAppAccounts = appAccounts.filter(acc => String(acc.package || 'ทั่วไป').trim() === String(state.selectedOrderPackageFilter).trim());
        }
        
        let accountRowsHtml = filteredAppAccounts.map((acc, index) => {
            const isAvail = acc.status === 'ว่าง';
            const badgeClass = isAvail ? 'avail' : 'used';
            const rowClass = isAvail ? '' : 'row-used';
            const packageBadge = buildPackageSelectHtml(acc, appInfo);
            const expiryColHtml = buildExpiryColHtml(acc);
            
            const masterExpiry = acc.account_expiry || acc.accountExpiry || '';
            let masterExpiryHtml = '';
            if (masterExpiry) {
                const date = new Date(masterExpiry);
                if (!isNaN(date.getTime())) {
                    const day = date.getDate();
                    const thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
                    const month = thaiMonths[date.getMonth()];
                    const year = date.getFullYear() + 543;
                    
                    const now = new Date();
                    const diffTime = date.getTime() - now.getTime();
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    let color = '#38bdf8';
                    if (diffDays <= 0) {
                        color = '#ef4444';
                    } else if (diffDays <= 3) {
                        color = '#f59e0b';
                    }
                    masterExpiryHtml = `
                        <div style="font-size: 0.75rem; color: ${color}; margin-top: 0.15rem; display: flex; align-items: center; gap: 0.25rem;">
                            <i class="fa-regular fa-calendar-days" style="opacity: 0.8;"></i>
                            <span onclick="editAccountExpiryDate('${acc.email}')" style="cursor: pointer; text-decoration: underline; text-decoration-style: dashed;" title="คลิกเพื่อแก้ไขวันหมดอายุบัญชีหลัก">
                                บัญชีหลักหมดอายุ: ${day} ${month} ${year}
                            </span>
                        </div>
                    `;
                }
            } else {
                masterExpiryHtml = `
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.15rem; display: flex; align-items: center; gap: 0.25rem;">
                        <i class="fa-regular fa-calendar-days" style="opacity: 0.5;"></i>
                        <span onclick="editAccountExpiryDate('${acc.email}')" style="cursor: pointer; text-decoration: underline; text-decoration-style: dashed;" title="คลิกเพื่อตั้งค่าวันหมดอายุบัญชีหลัก">
                            ตั้งวันหมดอายุบัญชีหลัก
                        </span>
                    </div>
                `;
            }
            
            return `
                <tr class="${rowClass} account-row" data-email="${String(acc.email || '').toLowerCase()}" data-line-url="${(acc.line_chat_url || '').toLowerCase()}">
                    <td>${index + 1}</td>
                    <td>
                        <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
                            <div class="account-info">
                                <span class="account-credentials" style="display: flex; align-items: center; flex-wrap: wrap;">
                                    ${acc.email}
                                    <button onclick="deleteAccountsByEmail('${acc.email}')" title="ลบอีเมลนี้ทุกแพ็กเกจ/ทุกจอ" style="background: none; border: none; color: #ef4444; cursor: pointer; margin-left: 0.5rem; font-size: 0.75rem; padding: 0.1rem 0.3rem; border-radius: 4px; border: 1px solid rgba(239,68,68,0.3); transition: all 0.2s;">
                                        <i class="fa-solid fa-trash"></i> ลบทั้งเมล
                                    </button>
                                </span>
                                <span class="account-meta"><i class="fa-solid fa-key"></i> รหัสผ่าน: ${acc.pass}</span>
                                ${masterExpiryHtml}
                            </div>
                            <div style="display: flex; gap: 0.25rem;">
                                <button class="btn-copy-account-info" onclick="copyAccountInfo('${acc.email}', '${acc.pass}', '${acc.app}', '${acc.screen}', '${acc.pin}')" title="คัดลอกรหัสผ่านพร้อมระบุจอแยก" style="background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; font-size: 0.9rem; transition: all 0.2s; outline: none;" onmouseover="this.style.color='var(--primary-color)'" onmouseout="this.style.color='var(--text-muted)'">
                                    <i class="fa-regular fa-copy"></i>
                                </button>
                                <button onclick="copyCustomerDeliveryMessage(${acc.id})" title="คัดลอกข้อความส่งมอบลูกค้า (มีลายเซ็น/กฎร้าน)" style="background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; font-size: 0.9rem; transition: all 0.2s; outline: none;" onmouseover="this.style.color='#10b981'" onmouseout="this.style.color='var(--text-muted)'">
                                    <i class="fa-regular fa-paper-plane"></i>
                                </button>
                            </div>
                        </div>
                    </td>
                    <td>${packageBadge}</td>
                    <td><span onclick="updateAccountScreen(${acc.id})" style="cursor: pointer; text-decoration: underline; text-decoration-style: dashed; text-underline-offset: 4px;" title="คลิกเพื่อแก้ไขจอ">${acc.screen}</span></td>
                    <td>${acc.pin !== '-' ? `<span style="background: rgba(255,255,255,0.05); padding: 0.2rem 0.5rem; border-radius: 6px;">${acc.pin}</span>` : '-'}</td>
                    <td>
                        <span class="status-badge ${badgeClass}" onclick="toggleAccountStatus(${acc.id})" style="cursor: pointer;" title="คลิกเพื่อเปลี่ยนสถานะ">
                            <i class="${isAvail ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-minus'}"></i>
                            ${acc.status}
                        </span>
                    </td>
                    <td class="no-strike">${expiryColHtml}</td>
                    <td style="text-align: right;">
                        <button class="table-action-btn" onclick="deleteAccount(${acc.id})" title="ลบออกจากสต๊อก">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
        
        if (filteredAppAccounts.length === 0) {
            accountRowsHtml = `
                <tr>
                    <td colspan="8" style="text-align: center; padding: 3rem; color: var(--text-muted);">
                        <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; margin-bottom: 1rem; opacity: 0.4;"></i>
                        <p>ไม่มีรายการบัญชีในสต๊อกของแพ็กเกจนี้ในขณะนี้ โปรดเลือกหรือเพิ่มสินค้าด้านล่าง</p>
                    </td>
                </tr>
            `;
        }
        
        const availAccounts = appAccounts.filter(a => a.status === 'ว่าง');
        const packageAvailMap = {};
        availAccounts.forEach(acc => {
            const pkg = acc.package || 'ทั่วไป';
            packageAvailMap[pkg] = (packageAvailMap[pkg] || 0) + 1;
        });
        
        let fetchPackageOptionsHtml = `<option value="" ${state.selectedOrderPackageFilter === '' ? 'selected' : ''}>ทุกแพ็กเกจ (ว่างทั้งหมด ${availAccounts.length} จอ)</option>`;
        Object.keys(packageAvailMap).forEach(pkg => {
            const isSelected = state.selectedOrderPackageFilter === pkg;
            fetchPackageOptionsHtml += `<option value="${pkg}" ${isSelected ? 'selected' : ''}>${pkg} (ว่าง ${packageAvailMap[pkg]} จอ)</option>`;
        });

        container.innerHTML = `
            <!-- Top Dashboard Title -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
                <h2 style="font-size: 1.3rem; display: flex; align-items: center; gap: 0.75rem;">
                    <i class="${appInfo.icon}" style="color: ${appInfo.color}"></i>
                    <span>จัดการคลังสินค้า ${appInfo.app}</span>
                </h2>
                <span class="type-tag stock" style="font-size: 0.85rem;">สินค้าในสต๊อก (${availCount} รหัสที่ว่าง)</span>
            </div>

            <!-- Smart Fetch Action Panel -->
            <div class="fetch-action-box" style="border-left: 5px solid ${appInfo.color}; display: flex; flex-direction: column; gap: 1rem; align-items: stretch;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; flex-wrap: wrap;">
                    <div class="fetch-text">
                        <h3>ดึงรหัสส่งงานอัจฉริยะ (Smart Fetch) ⚡</h3>
                        <p>ระบบจะดึงรหัสที่ "ว่าง" ตามแพ็กเกจที่เลือก แสดง คัดลอกลงคลิปบอร์ด และเปลี่ยนเป็น "ใช้แล้ว" ทันที</p>
                    </div>
                    <button class="btn-smart-fetch" onclick="smartFetchAccountSubmitFromOrder('${state.selectedApp}')" style="background: linear-gradient(135deg, ${darkenColor(appInfo.color)} 0%, ${appInfo.color} 100%);">
                        <i class="fa-solid fa-bolt"></i> ดึงรหัสที่ว่างอยู่
                    </button>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; background: rgba(0,0,0,0.15); padding: 0.75rem 1rem; border-radius: 8px;">
                    <label style="font-weight: 600; font-size: 0.9rem; color: var(--text-main); margin-bottom: 0;">เลือกประเภทแพ็กเกจ:</label>
                    <select id="fetch-package-select" class="form-control" style="max-width: 320px; background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.15); margin: 0; min-height: 38px;">
                        ${fetchPackageOptionsHtml}
                    </select>
                </div>
            </div>

            <!-- Fetched Display alert (Initial hidden, JS will display it) -->
            <div id="fetched-alert-box" style="display: none;"></div>

            <!-- Stock Table List -->
            <div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">
                    <h3 style="font-size: 1rem; font-weight: 600; margin: 0;"><i class="fa-solid fa-list"></i> รายชื่อบัญชีทั้งหมดในระบบ</h3>
                    <div style="position: relative; width: 100%; max-width: 300px;">
                        <i class="fa-solid fa-search" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-muted);"></i>
                        <input type="text" id="order-email-search" class="form-control" placeholder="ค้นหาด้วยอีเมล หรือ ลิงก์ LINE..." onkeyup="filterOrderTableByEmail()" style="padding-left: 35px; margin: 0; background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.1);">
                    </div>
                </div>
                <div class="table-responsive">
                    <table class="stock-table" id="order-stock-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">#</th>
                                <th>อีเมล / รหัสผ่าน</th>
                                <th>แพ็กเกจ</th>
                                <th>โปรไฟล์ / จอ</th>
                                <th>PIN รหัสจอ</th>
                                <th>สถานะ (คลิกเพื่อเปลี่ยน)</th>
                                <th>วันหมดอายุ / สนทนา</th>
                                <th style="text-align: right; width: 80px;">จัดการ</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${accountRowsHtml}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Add Stock Forms -->
            <div class="add-stock-section">
                <h4><i class="fa-solid fa-square-plus" style="color: var(--stock-primary);"></i> เพิ่มบัญชีใหม่เข้าระบบคลัง</h4>
                <form id="add-stock-form" onsubmit="addNewStockSubmit(event)">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                        <div class="form-group" style="margin-bottom: 0;">
                            <label>อีเมลบัญชี / เบอร์โทรศัพท์</label>
                            <input type="text" class="form-control" id="form-email" placeholder="example@gmail.com หรือ 0812345678" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label>รหัสผ่าน (Password)</label>
                            <input type="text" class="form-control" id="form-pass" placeholder="รหัสเข้าแอพ" required>
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; margin-top: 1rem;">
                        <div class="form-group" style="margin-bottom: 0;">
                            <label>แพ็กเกจ / ประเภทบัญชี</label>
                            <select id="form-package" class="form-control" onchange="checkCustomPackage('order')">
                                <!-- Dynamically populated -->
                            </select>
                        </div>
                        <div class="form-group" id="form-package-custom-group" style="display: none; margin-bottom: 0;">
                            <label>ระบุประเภทบัญชีเอง (Custom)</label>
                            <input type="text" id="form-package-custom" class="form-control" placeholder="ระบุประเภทบัญชีเอง..." oninput="applyPlatformRules('order')">
                        </div>
                    </div>
                    
                    <div id="form-platform-guideline" style="display: none; padding: 0.75rem 1rem; background: rgba(0, 196, 204, 0.1); border-left: 4px solid #00c4cc; border-radius: 4px; margin-bottom: 1rem; font-size: 0.85rem; color: var(--text-main);">
                        <!-- Dynamic Guidelines -->
                    </div>
                    
                    <div style="margin-bottom: 1rem; margin-top: 1rem;">
                        <label style="display: inline-flex; align-items: center; gap: 0.5rem; cursor: pointer; user-select: none;">
                            <input type="checkbox" id="form-is-multi" onchange="toggleMultiScreenView('order')" style="width: 16px; height: 16px; accent-color: var(--stock-primary);">
                            <span style="font-size: 0.9rem; font-weight: 600;">เพิ่มหลายจอพร้อมกัน (เช่น บัญชี Netflix)</span>
                        </label>
                    </div>

                    <div id="form-single-fields" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                        <div class="form-group" style="margin-bottom: 0;">
                            <label>โปรไฟล์ / จอ (เช่น จอ 1, จอเดี่ยว)</label>
                            <input type="text" class="form-control" id="form-screen" placeholder="จอ 1 หรือ จอเดี่ยว" value="จอเดี่ยว" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label>PIN รหัสล็อกหน้าจอ (ถ้ามี)</label>
                            <input type="text" class="form-control" id="form-pin" placeholder="ใส่ตัวเลข 4 หลัก หรือ -" value="-">
                        </div>
                    </div>

                    <div id="form-multi-fields" style="display: none; margin-bottom: 1rem; background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border-color); border-radius: 8px; padding: 1rem;">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label>จำนวนจอ (1 - 10)</label>
                                <input type="number" id="form-multi-count" class="form-control" min="1" max="10" value="4" oninput="generateMultiScreenRows('order')">
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label>คำนำหน้าชื่อจอ</label>
                                <input type="text" id="form-multi-prefix" class="form-control" value="จอ " placeholder="เช่น จอ" oninput="generateMultiScreenRows('order')">
                            </div>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label style="margin-bottom: 0.5rem; display: block; font-weight: 500;">รายละเอียดของแต่ละจอ</label>
                            <div id="form-multi-rows" style="display: flex; flex-direction: column; gap: 0.75rem;">
                                <!-- Will generate screen inputs dynamically -->
                            </div>
                        </div>
                    </div>

                    <div style="display: flex; justify-content: flex-end; margin-top: 1rem;">
                        <button type="submit" class="btn-add-stock">
                            <i class="fa-solid fa-plus"></i> เพิ่มเข้าสต๊อก
                        </button>
                    </div>
                </form>
            </div>
        `;
        populateAppPackages('order');
    } else {
        // WEB ORDER DETAILS SCREEN HTML
        const webUrl = state.webLinks[state.selectedApp] || 'https://www.google.com';
        
        container.innerHTML = `
            <!-- Top Dashboard Title -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
                <h2 style="font-size: 1.3rem; display: flex; align-items: center; gap: 0.75rem;">
                    <i class="${appInfo.icon}" style="color: ${appInfo.color}"></i>
                    <span>จัดการรายการกดซื้อผ่านเว็บ ${appInfo.app}</span>
                </h2>
                <span class="type-tag web" style="font-size: 0.85rem;">กดซื้อผ่านเว็บ</span>
            </div>

            <!-- Web Order Quick Warning Notification -->
            <div class="web-order-alert">
                <div class="web-order-alert-icon">
                    <i class="fa-solid fa-circle-info"></i>
                </div>
                <div class="web-order-alert-body">
                    <h3>คำแนะนำ: รายการนี้ไม่ต้องใช้บัญชีในสต๊อกของร้าน</h3>
                    <p>แอปพลิเคชันกลุ่มนี้เป็นการสมัครโดยใช้อีเมลของลูกค้าโดยตรง ซึ่งแอดมินจะต้องเข้าไปทำรายการสั่งซื้อที่เว็บไซต์ร้านค้าหลักภายนอกเพื่ออัปเกรดบัญชี</p>
                </div>
            </div>

            <!-- Fast Copy Customer Info Helper -->
            <div style="background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); padding: 1.5rem; border-radius: 16px;">
                <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 1rem;"><i class="fa-solid fa-keyboard" style="color: var(--web-primary);"></i> ตัวคัดลอกข้อมูลลูกค้าด่วน (แอดมินช่วยวางคีย์บอร์ด)</h3>
                <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 1.25rem;">พิมพ์ข้อมูลลูกค้าไว้ด้านล่างเพื่อความสะดวกในการคลิก Copy ไปกรอกบนหน้าเว็บร้านค้าทันทีโดยไม่ต้องจำ</p>
                
                <div class="form-grid" style="margin-bottom: 0px;">
                    <div class="form-group">
                        <label>อีเมลลูกค้า (Customer Email)</label>
                        <div style="display: flex; gap: 0.5rem;">
                            <input type="text" class="form-control" id="helper-cust-email" placeholder="คัดลอกจากแชท LINE มาวางที่นี่..." style="flex-grow: 1;">
                            <button class="btn-add-stock" onclick="copyHelperText('helper-cust-email', 'อีเมลลูกค้า')" style="margin: 0; min-height: 44px; background: var(--web-gradient); color: white;">
                                <i class="fa-solid fa-copy"></i>
                            </button>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>เบอร์โทรศัพท์ลูกค้า (ถ้าต้องใช้)</label>
                        <div style="display: flex; gap: 0.5rem;">
                            <input type="text" class="form-control" id="helper-cust-phone" placeholder="คัดลอกมาวางที่นี่..." style="flex-grow: 1;">
                            <button class="btn-add-stock" onclick="copyHelperText('helper-cust-phone', 'เบอร์โทรลูกค้า')" style="margin: 0; min-height: 44px; background: var(--web-gradient); color: white;">
                                <i class="fa-solid fa-copy"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Workflow Steps Guide -->
            <div>
                <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 0.75rem;"><i class="fa-solid fa-arrows-spin"></i> ลำดับขั้นตอนการทำงาน (Workflow Steps)</h3>
                <div class="steps-list">
                    <div class="step-item">
                        <div class="step-num">1</div>
                        <div class="step-content">
                            <h4 class="step-title">คัดลอกอีเมลหรือเบอร์โทรศัพท์ของลูกค้า</h4>
                            <p class="step-desc">ก๊อปปี้อีเมล/ข้อมูลการจัดส่งจากหน้าแชท LINE OA ของลูกค้าที่ชำระเงินเรียบร้อยแล้ว</p>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-num">2</div>
                        <div class="step-content">
                            <h4 class="step-title">กดปุ่มสีม่วงขนาดใหญ่ด้านล่างเพื่อเปิดเว็บร้านค้า</h4>
                            <p class="step-desc">ระบบจะทำการเปิดเว็บตัวแทนจำหน่าย/เว็บหลักขึ้นมาในแท็บใหม่เพื่อดำเนินการสั่งซื้อทันที</p>
                        </div>
                    </div>
                    <div class="step-item">
                        <div class="step-num">3</div>
                        <div class="step-content">
                            <h4 class="step-title">สั่งซื้อบนเว็บ และคัดลอกสคริปต์ส่งงาน</h4>
                            <p class="step-desc">เมื่อกดซื้อบนเว็บเสร็จแล้ว ให้คัดลอกสคริปต์ยืนยันจากโพยราคาด้านล่างส่งให้ลูกค้าใน LINE OA</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Large Action Web Link Button -->
            <div style="text-align: center; padding: 1rem 0;">
                <a href="${webUrl}" target="_blank" class="btn-external-order" style="background: linear-gradient(135deg, ${darkenColor(appInfo.color)} 0%, ${appInfo.color} 100%);">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดเว็บสั่งซื้อด่วน ${appInfo.app}
                </a>
                <p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.75rem; word-break: break-all;">
                    <i class="fa-solid fa-link"></i> ลิงก์ร้านค้าปัจจุบัน: ${webUrl} <br>
                    <span style="font-size: 0.75rem;">*(สามารถเข้าไปแก้ไขลิงก์นี้ได้ตลอดเวลาที่เมนู "ตั้งค่าระบบ")*</span>
                </p>
            </div>
        `;
    }
}

// Quick copy helper tool function
function copyHelperText(inputId, label) {
    const inputVal = document.getElementById(inputId).value.trim();
    if (!inputVal) {
        showToast(`❌ โปรดพิมพ์ข้อมูล ${label} ก่อนกดคัดลอก!`, 'web');
        return;
    }
    navigator.clipboard.writeText(inputVal).then(() => {
        showToast(`📋 คัดลอก ${label}: "${inputVal}" แล้ว!`, 'web');
    }).catch(err => {
        console.error('Copy failure: ', err);
    });
}

// Convert bright hex/rgb colors to darker tone for background gradients
function darkenColor(hex) {
    if (!hex || hex === '#ffffff') return '#312e81'; // Fallback to deep purple
    return hex;
}

// --- ⚡ SMART FETCH SYSTEM (STOCK TAB ACTION) ---

// --- ⚡ SMART FETCH SYSTEM (STOCK TAB ACTION) ---

async function smartFetchAccount(appName, packageName) {
    if (state.sheetUrl) {
        showToast(`⚡ กำลังดึงรหัส ${appName} (${packageName || 'ทุกแพ็กเกจ'}) จาก Google Sheets...`, 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'smart_fetch', app: appName, package: packageName || '' })
            });
            const data = await response.json();
            
            if (data.status === 'success') {
                const acc = data.account;
                // Sync status locally
                const idx = state.accounts.findIndex(a => a.id === acc.id);
                if (idx !== -1) {
                    state.accounts[idx].status = 'ใช้แล้ว';
                    state.accounts[idx].package = acc.package || state.accounts[idx].package || '';
                } else {
                    state.accounts.push(acc);
                }
                saveAccounts();
                displayDeliveryMessage(acc);
            } else if (data.status === 'empty') {
                displayOutOfStock(appName, packageName);
            } else {
                throw new Error(data.message || 'Unknown response status');
            }
        } catch (error) {
            console.error('Cloud smart fetch failed, falling back to local:', error);
            showToast('⚠️ ดึงข้อมูลคลาวด์ล้มเหลว! สลับมาดึงจากข้อมูลในเครื่อง...', 'web');
            smartFetchAccountLocal(appName, packageName);
        }
    } else {
        smartFetchAccountLocal(appName, packageName);
    }
}

// Local smart fetch fallback
function smartFetchAccountLocal(appName, packageName) {
    const targetAccountIndex = state.accounts.findIndex(acc => 
        acc.app === appName && 
        acc.status === 'ว่าง' && 
        (!packageName || packageName === '' || String(acc.package || 'ทั่วไป').trim() === String(packageName).trim())
    );
    
    if (targetAccountIndex === -1) {
        displayOutOfStock(appName, packageName);
        return;
    }
    
    const acc = state.accounts[targetAccountIndex];
    state.accounts[targetAccountIndex].status = 'ใช้แล้ว';
    saveAccounts();
    displayDeliveryMessage(acc);
}

// Build beautiful delivery presentation
function displayDeliveryMessage(acc) {
    const alertBox = document.getElementById('fetched-alert-box');
    if (!alertBox) return;
    
    let deliveryMsg = `✨ *รหัสส่งงานพรีเมียม ${acc.app}* ✨\n───────────────────\n`;
    if (acc.package && acc.package !== '' && acc.package !== 'ทั่วไป') {
        deliveryMsg += `📦 *แพ็กเกจ / ประเภท*: ${acc.package}\n`;
    }
    deliveryMsg += `📨 *อีเมลใช้งาน*: ${acc.email}\n🔑 *รหัสผ่าน*: ${acc.pass}\n`;
    if (acc.screen && acc.screen !== '-') {
        deliveryMsg += `📺 *โปรไฟล์ / จอ*: ${acc.screen}\n`;
    }
    if (acc.pin && acc.pin !== '-') {
        deliveryMsg += `🔒 *รหัสล็อกโปรไฟล์ PIN*: ${acc.pin}\n`;
    }
    deliveryMsg += `───────────────────\n⚠️ *ข้อตกลง*: ห้ามแก้ไขรหัสผ่านหรือแชร์รหัสนอกเหนือที่แจ้ง หากฝ่าฝืนสิทธิ์รับประกันจะสิ้นสุดลงทันทีครับ ขอให้สนุกกับการรับชมครับ!`;
    
    navigator.clipboard.writeText(deliveryMsg).then(() => {
        alertBox.style.display = 'block';
        alertBox.className = 'fetched-credentials-alert';
        alertBox.style.background = 'rgba(16, 185, 129, 0.08)';
        alertBox.style.borderColor = 'rgba(16, 185, 129, 0.3)';
        
        alertBox.innerHTML = `
            <div class="fetched-header">
                <div class="fetched-title">
                    <i class="fa-solid fa-circle-check"></i>
                    <span>ดึงข้อมูลรหัสสำเร็จ และคัดลอกลงคลิปบอร์ดแล้ว!</span>
                </div>
            </div>
            <pre class="fetched-body" id="fetched-text-block">${deliveryMsg}</pre>
            <div class="fetched-actions-row">
                <button class="btn-fetched-copy" onclick="copyToClipboard(\`${escapeScriptString(deliveryMsg)}\`, 'คัดลอกข้อมูลส่งงานเรียบร้อย!')">
                    <i class="fa-solid fa-copy"></i> คัดลอกรหัสจัดส่งอีกครั้ง
                </button>
                <button class="btn-fetched-dismiss" onclick="dismissFetchedAlert()">
                    <i class="fa-solid fa-xmark"></i> ปิดหน้านี้
                </button>
            </div>
        `;
        
        updateStatsSummary();
        renderOrderAppSelector();
        renderOrderDetailWorkspace();
        
        showToast(`⚡ ดึงรหัส ${acc.app} สำเร็จ & คัดลอกแล้ว!`, 'stock');
    }).catch(err => {
        console.error('Clipboard auto copy error: ', err);
    });
}

// Display out of stock presentation
function displayOutOfStock(appName, packageName) {
    const alertBox = document.getElementById('fetched-alert-box');
    if (!alertBox) return;
    
    alertBox.style.display = 'block';
    alertBox.className = 'fetched-credentials-alert';
    alertBox.style.background = 'rgba(239, 68, 68, 0.08)';
    alertBox.style.borderColor = 'rgba(239, 68, 68, 0.3)';
    alertBox.innerHTML = `
        <div class="fetched-header">
            <div class="fetched-title" style="color: #ef4444;">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <span>สินค้าหมดสต๊อก! (Out of Stock)</span>
            </div>
        </div>
        <p style="font-size: 0.85rem; color: var(--text-main); margin-bottom: 0.5rem;">
            ไม่พบรหัสบัญชีของ <strong>${appName}</strong> ${packageName ? `แพ็กเกจ <strong>${packageName}</strong>` : ''} ที่มีสถานะ "ว่าง" ในระบบคลังสินค้าขณะนี้!
        </p>
        <p style="font-size: 0.8rem; color: var(--text-muted);">
            💡 วิธีแก้: โปรดแอดบัญชีเข้าระบบสต๊อกด้านล่าง หรือเปลี่ยนสถานะบัญชีเก่าให้เป็น "ว่าง" เพื่อดึงข้อมูลอีกครั้งครับ
        </p>
    `;
    showToast(`❌ สินค้า ${appName} ${packageName ? `(${packageName})` : ''} ในสต๊อกหมดเกลี้ยง!`, 'stock');
}

// Dismiss active fetched display alert box
function dismissFetchedAlert() {
    const alertBox = document.getElementById('fetched-alert-box');
    if (alertBox) {
        alertBox.style.display = 'none';
    }
}

// Add Account Stock submit form (hybrid)
async function addNewStockSubmit(event) {
    event.preventDefault();
    
    const email = document.getElementById('form-email').value.trim();
    const pass = document.getElementById('form-pass').value.trim();
    
    if (!email || !pass) {
        showToast('❌ โปรดกรอกข้อมูลให้ครบถ้วน!', 'stock');
        return;
    }
    
    // Check for duplicate email within the same app
    const isDuplicate = state.accounts.some(acc => acc.app === state.selectedApp && String(acc.email || '').toLowerCase() === String(email || '').toLowerCase());
    if (isDuplicate) {
        if (!confirm(`⚠️ พบอีเมล "${email}" ในระบบของแอป ${state.selectedApp} แล้ว\nคุณแน่ใจหรือไม่ว่าต้องการเพิ่มซ้ำ?`)) {
            return;
        }
    }
    
    const packageDropdown = document.getElementById('form-package');
    let packageVal = '';
    if (packageDropdown) {
        if (packageDropdown.value === '__custom__') {
            packageVal = document.getElementById('form-package-custom')?.value.trim() || '';
        } else {
            packageVal = packageDropdown.value;
        }
    }
    
    const isMulti = document.getElementById('form-is-multi')?.checked;
    let accountsToAdd = [];
    
    if (isMulti) {
        const rows = document.querySelectorAll('#form-multi-rows .multi-screen-row');
        rows.forEach(row => {
            const screenName = row.querySelector('.multi-screen-name').value.trim();
            const pinVal = row.querySelector('.multi-screen-pin').value.trim();
            if (screenName) {
                accountsToAdd.push({
                    screen: screenName,
                    pin: pinVal || '-'
                });
            }
        });
        
        if (accountsToAdd.length === 0) {
            showToast('⚠️ กรุณาระบุข้อมูลจออย่างน้อย 1 จอ', 'stock');
            return;
        }
    } else {
        const screen = document.getElementById('form-screen').value.trim();
        const pin = document.getElementById('form-pin').value.trim();
        if (!screen) {
            showToast('⚠️ กรุณากรอกข้อมูลชื่อจอ', 'stock');
            return;
        }
        accountsToAdd.push({
            screen: screen,
            pin: pin || '-'
        });
    }
    
    let maxId = state.accounts.reduce((max, acc) => acc.id > max ? acc.id : max, 0);
    const newAccounts = accountsToAdd.map((s, idx) => ({
        id: maxId + 1 + idx,
        app: state.selectedApp,
        email: email,
        pass: pass,
        screen: s.screen,
        pin: s.pin,
        status: 'ว่าง',
        package: packageVal
    }));
    
    if (state.sheetUrl) {
        showToast('☁️ กำลังเพิ่มบัญชีเข้า Google Sheets...', 'web');
        try {
            let data;
            try {
                const response = await fetch(state.sheetUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'add_accounts_bulk',
                        accounts: newAccounts.map(a => ({ app: a.app, email: a.email, pass: a.pass, screen: a.screen, pin: a.pin, package: a.package }))
                    })
                });
                data = await response.json();
            } catch (err) {
                throw err;
            }
            
            if (data && data.status === 'success') {
                newAccounts.forEach((acc, idx) => {
                    acc.id = data.newIds[idx];
                });
            } else {
                // Fallback to sequential
                showToast('💡 กำลังเพิ่มทีละจอเข้า Google Sheets...', 'web');
                for (let i = 0; i < newAccounts.length; i++) {
                    const acc = newAccounts[i];
                    showToast(`☁️ กำลังเพิ่มจอ ${i + 1}/${newAccounts.length}...`, 'web');
                    const singleResp = await fetch(state.sheetUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify({
                            action: 'add_account',
                            account: { app: acc.app, email: acc.email, pass: acc.pass, screen: acc.screen, pin: acc.pin, package: acc.package }
                        })
                    });
                    const singleData = await singleResp.json();
                    if (singleData.status === 'success') {
                        acc.id = singleData.newId;
                    } else {
                        throw new Error(singleData.message || 'Single add failed');
                    }
                }
            }
            
            state.accounts.push(...newAccounts);
            saveAccounts();
            resetAddStockForm();
            
            updateStatsSummary();
            renderOrderAppSelector();
            renderOrderDetailWorkspace();
            showToast(`🟢 เพิ่มบัญชี ${state.selectedApp} (${newAccounts.length} จอ) เข้า Sheets สำเร็จ!`, 'stock');
        } catch (error) {
            console.error('Cloud add stock failed, fallback to local:', error);
            showToast('⚠️ เพิ่มลงคลาวด์ไม่สำเร็จ! จะทำการบันทึกลงเครื่องแทน', 'web');
            addNewStockLocalBulk(newAccounts);
        }
    } else {
        addNewStockLocalBulk(newAccounts);
    }
}

// Add stock entry locally (bulk helper)
function addNewStockLocalBulk(newAccounts) {
    state.accounts.push(...newAccounts);
    saveAccounts();
    resetAddStockForm();
    
    updateStatsSummary();
    renderOrderAppSelector();
    renderOrderDetailWorkspace();
    showToast(`🟢 เพิ่มบัญชี ${state.selectedApp} (${newAccounts.length} จอ) เข้าสต๊อกเรียบร้อย!`, 'stock');
}

function resetAddStockForm() {
    const form = document.getElementById('add-stock-form');
    if (form) form.reset();
    
    const screenInput = document.getElementById('form-screen');
    const pinInput = document.getElementById('form-pin');
    if (screenInput) screenInput.value = 'จอเดี่ยว';
    if (pinInput) pinInput.value = '-';
    
    const isMultiCheck = document.getElementById('form-is-multi');
    if (isMultiCheck) {
        isMultiCheck.checked = false;
        toggleMultiScreenView('order');
    }
}

// Toggle manual state of accounts status
async function toggleAccountStatus(accountId) {
    if (state.sheetUrl) {
        showToast('☁️ กำลังเปลี่ยนสถานะบัญชีบนคลาวด์...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'toggle_account', id: accountId })
            });
            const data = await response.json();
            if (data.status === 'success') {
                const targetIdx = state.accounts.findIndex(acc => acc.id === accountId);
                if (targetIdx !== -1) {
                    state.accounts[targetIdx].status = data.newStatus;
                    saveAccounts();
                    
                    updateStatsSummary();
                    renderOrderAppSelector();
                    renderOrderDetailWorkspace();
                    renderStockAppSelector();
                    renderStockDetailWorkspace();
                    showToast(`🔄 สลับสถานะเป็น "${data.newStatus}" เรียบร้อย`, 'stock');
                }
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Cloud toggle status failed, fallback to local:', error);
            showToast('⚠️ สลับสถานะบนคลาวด์ไม่สำเร็จ! จะทำการสลับในเครื่องแทน', 'web');
            toggleAccountStatusLocal(accountId);
        }
    } else {
        toggleAccountStatusLocal(accountId);
    }
}

// Toggle account status locally
function toggleAccountStatusLocal(accountId) {
    const targetIdx = state.accounts.findIndex(acc => acc.id === accountId);
    if (targetIdx === -1) return;
    
    const currentStatus = state.accounts[targetIdx].status;
    const nextStatus = currentStatus === 'ว่าง' ? 'ใช้แล้ว' : 'ว่าง';
    
    state.accounts[targetIdx].status = nextStatus;
    saveAccounts();
    
    updateStatsSummary();
    renderOrderAppSelector();
    renderOrderDetailWorkspace();
    renderStockAppSelector();
    renderStockDetailWorkspace();
    showToast(`🔄 เปลี่ยนสถานะเป็น "${nextStatus}" เรียบร้อย`, 'stock');
}

// Change account package (inline selection)
async function updateAccountPackage(accountId, selectElement) {
    const originalValue = selectElement.getAttribute('data-original-val') || '';
    let packageVal = selectElement.value;
    
    if (packageVal === '__custom__') {
        const customPrompt = prompt('ระบุประเภทแพ็กเกจเอง (Custom Package):', originalValue);
        if (customPrompt === null) {
            // Cancelled
            selectElement.value = originalValue;
            return;
        }
        packageVal = customPrompt.trim();
        if (packageVal === '') {
            selectElement.value = originalValue;
            return;
        }
    }
    
    if (state.sheetUrl) {
        showToast('☁️ กำลังบันทึกข้อมูลแพ็กเกจไปยัง Google Sheets...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'update_account_package', id: accountId, package: packageVal })
            });
            const data = await response.json();
            if (data.status === 'success') {
                updateAccountPackageLocal(accountId, packageVal);
                showToast(`📦 อัปเดตแพ็กเกจเป็น "${packageVal || 'ทั่วไป'}" สำเร็จ!`, 'stock');
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Cloud update package failed, fallback to local:', error);
            showToast('⚠️ อัปเดตแพ็กเกจบนคลาวด์ไม่สำเร็จ! สลับแก้ไขในเครื่องแทน', 'web');
            updateAccountPackageLocal(accountId, packageVal);
        }
    } else {
        updateAccountPackageLocal(accountId, packageVal);
    }
}

function updateAccountPackageLocal(accountId, packageVal) {
    const targetIdx = state.accounts.findIndex(acc => acc.id === accountId);
    if (targetIdx !== -1) {
        state.accounts[targetIdx].package = packageVal;
        saveAccounts();
        
        updateStatsSummary();
        renderOrderAppSelector();
        renderOrderDetailWorkspace();
        renderStockAppSelector();
        renderStockDetailWorkspace();
    }
}

async function updateAccountScreen(accountId) {
    const acc = state.accounts.find(a => a.id === accountId);
    if (!acc) return;
    
    const newScreen = prompt('ระบุชื่อโปรไฟล์/จอใหม่:', acc.screen);
    if (newScreen === null) return;
    
    const screenVal = newScreen.trim() || '-';
    
    if (state.sheetUrl) {
        showToast('☁️ กำลังบันทึกชื่อจอไปยัง Google Sheets...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'update_account_screen', id: accountId, screen: screenVal })
            });
            const data = await response.json();
            if (data.status === 'success') {
                updateAccountScreenLocal(accountId, screenVal);
                showToast(`📺 เปลี่ยนชื่อจอเป็น "${screenVal}" สำเร็จ!`, 'stock');
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Cloud update screen failed, fallback to local:', error);
            showToast('⚠️ อัปเดตคลาวด์ไม่สำเร็จ! สลับแก้ไขในเครื่องแทน', 'web');
            updateAccountScreenLocal(accountId, screenVal);
        }
    } else {
        updateAccountScreenLocal(accountId, screenVal);
        showToast(`📺 เปลี่ยนชื่อจอเป็น "${screenVal}" สำเร็จ!`, 'stock');
    }
}

function updateAccountScreenLocal(accountId, screenVal) {
    const targetIdx = state.accounts.findIndex(acc => acc.id === accountId);
    if (targetIdx !== -1) {
        state.accounts[targetIdx].screen = screenVal;
        saveAccounts();
        
        updateStatsSummary();
        renderOrderAppSelector();
        renderOrderDetailWorkspace();
        renderStockAppSelector();
        renderStockDetailWorkspace();
    }
}

// Delete accounts by email
async function deleteAccountsByEmail(email) {
    if (!confirm(`คุณต้องการลบทุกจอของอีเมล ${email} ออกจากระบบทั้งหมดใช่หรือไม่?\n\n⚠️ การกระทำนี้ไม่สามารถย้อนกลับได้!`)) return;
    
    if (state.sheetUrl) {
        showToast('☁️ กำลังลบข้อมูลบัญชีทั้งหมดจาก Google Sheets...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'delete_accounts_by_email', email: email })
            });
            const data = await response.json();
            if (data.status === 'success') {
                const initialCount = state.accounts.length;
                state.accounts = state.accounts.filter(acc => String(acc.email).toLowerCase() !== String(email).toLowerCase());
                const deletedCount = initialCount - state.accounts.length;
                saveAccounts();
                
                updateStatsSummary();
                renderOrderAppSelector();
                renderOrderDetailWorkspace();
                showToast(`🗑️ ลบ ${deletedCount} บัญชีออกจาก Google Sheets เรียบร้อย`, 'stock');
            } else {
                throw new Error(data.message || 'Unknown status');
            }
        } catch (error) {
            console.error('Cloud delete accounts by email failed, fallback to local:', error);
            showToast('⚠️ ลบข้อมูลคลาวด์ไม่สำเร็จ! จะลบในเครื่องแทน', 'web');
            deleteAccountsByEmailLocal(email);
        }
    } else {
        deleteAccountsByEmailLocal(email);
    }
}

function deleteAccountsByEmailLocal(email) {
    const initialCount = state.accounts.length;
    state.accounts = state.accounts.filter(acc => String(acc.email).toLowerCase() !== String(email).toLowerCase());
    const deletedCount = initialCount - state.accounts.length;
    
    saveAccounts();
    updateStatsSummary();
    renderOrderAppSelector();
    renderOrderDetailWorkspace();
    showToast(`🗑️ ลบ ${deletedCount} บัญชีออกจากระบบแล้ว`, 'stock');
}

// Delete Account stock entry
async function deleteAccount(accountId) {
    if (!confirm('คุณต้องการลบบัญชีนี้ออกจากคลังสินค้าใช่หรือไม่?')) return;
    
    if (state.sheetUrl) {
        showToast('☁️ กำลังลบบัญชีออกจาก Google Sheets...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'delete_account', id: accountId })
            });
            const data = await response.json();
            if (data.status === 'success') {
                state.accounts = state.accounts.filter(acc => acc.id !== accountId);
                saveAccounts();
                
                updateStatsSummary();
                renderOrderAppSelector();
                renderOrderDetailWorkspace();
                showToast('🗑️ ลบบัญชีออกจาก Google Sheets เรียบร้อย', 'stock');
            } else {
                throw new Error(data.message || 'Unknown status');
            }
        } catch (error) {
            console.error('Cloud delete account failed, fallback to local:', error);
            showToast('⚠️ ลบข้อมูลคลาวด์ไม่สำเร็จ! จะลบในเครื่องแทน', 'web');
            deleteAccountLocal(accountId);
        }
    } else {
        deleteAccountLocal(accountId);
    }
}

// Delete account locally
function deleteAccountLocal(accountId) {
    state.accounts = state.accounts.filter(acc => acc.id !== accountId);
    saveAccounts();
    
    updateStatsSummary();
    renderOrderAppSelector();
    renderOrderDetailWorkspace();
    showToast('🗑️ ลบบัญชีออกจากคลังแล้ว', 'stock');
}

// --- ⚙️ SYSTEM SETTINGS RENDERING & EVENTS ---

// --- ⚙️ SYSTEM SETTINGS RENDERING & EVENTS ---

function renderSettingsForms() {
    // 1. Render Web Order Links Config Form fields
    const webLinksContainer = document.getElementById('settings-web-links-container');
    if (webLinksContainer) {
        const webApps = state.prices.filter(p => p.type === 'web');
        
        webLinksContainer.innerHTML = webApps.map(p => {
            const currentVal = state.webLinks[p.app] || '';
            return `
                <div class="form-group">
                    <label style="display: flex; align-items: center; gap: 0.4rem;">
                        <i class="${p.icon}" style="color: ${p.color}"></i> <span>ลิงก์ร้านค้า ${p.app}</span>
                    </label>
                    <input type="url" class="form-control config-web-link" data-app="${p.app}" value="${currentVal}" placeholder="https://...">
                </div>
            `;
        }).join('') + `
            <div style="grid-column: 1/-1; display: flex; justify-content: flex-end; margin-top: 0.5rem;">
                <button class="btn-settings-save" onclick="saveWebLinksConfig()">
                    <i class="fa-solid fa-floppy-disk"></i> บันทึกข้อมูลลิงก์สั่งซื้อ
                </button>
            </div>
        `;
    }
    
    // 2. Render Price Edit Config Form fields
    const pricesContainer = document.getElementById('settings-prices-container');
    if (pricesContainer) {
        pricesContainer.innerHTML = state.prices.map((p, pIdx) => {
            const packageInputsHtml = p.packages.map((pkg, pkgIdx) => `
                <div style="display: flex; gap: 0.35rem; align-items: center; margin-bottom: 0.5rem; width: 100%;">
                    <input type="text" class="form-control config-pkg-name" data-p-idx="${pIdx}" data-pkg-idx="${pkgIdx}" value="${pkg.name}" placeholder="ชื่อแพ็กเกจ" style="flex: 25; min-width: 0; width: 100%; padding: 0.75rem 0.5rem;">
                    <input type="number" class="form-control config-pkg-price" data-p-idx="${pIdx}" data-pkg-idx="${pkgIdx}" value="${pkg.price}" placeholder="ราคา" style="flex: 12; min-width: 0; width: 100%; padding: 0.75rem 0.25rem; text-align: center;">
                    <span style="font-size: 0.75rem; color: var(--text-muted); flex-shrink: 0; width: 22px; text-align: right;">บาท</span>
                </div>
            `).join('');
            
            return `
                <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); padding: 1.25rem; border-radius: 14px;">
                    <h4 style="font-size: 0.95rem; font-weight: 600; margin-bottom: 0.85rem; display: flex; align-items: center; justify-content: space-between; color: ${p.color}">
                        <span><i class="${p.icon}"></i> ${p.app}</span>
                        <select class="config-platform-type" data-p-idx="${pIdx}" style="background: rgba(0,0,0,0.2); font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 6px; border: 1px solid var(--border-color); color: var(--text-main); cursor: pointer; outline: none;">
                            <option value="stock" ${p.type === 'stock' ? 'selected' : ''}>📦 สต๊อกบัญชี</option>
                            <option value="web" ${p.type === 'web' ? 'selected' : ''}>🌐 ซื้อผ่านเว็บ</option>
                        </select>
                    </h4>
                    <div>
                        ${packageInputsHtml}
                    </div>
                </div>
            `;
        }).join('') + `
            <div style="grid-column: 1/-1; display: flex; justify-content: flex-end; margin-top: 0.5rem;">
                <button class="btn-settings-save" onclick="savePricesConfig()" style="background: var(--web-gradient); box-shadow: 0 4px 15px var(--web-glow);">
                    <i class="fa-solid fa-floppy-disk"></i> บันทึกตารางราคาทั้งหมด
                </button>
            </div>
        `;
    }
    
    // 3. Set Google Sheets URL field value and update connection badge
    const sheetUrlInput = document.getElementById('settings-sheet-url');
    if (sheetUrlInput) {
        sheetUrlInput.value = state.sheetUrl || '';
    }
    updateSheetSyncStatusBadge();
}

// Action to save config URLs of web order links (hybrid)
async function saveWebLinksConfig() {
    const inputs = document.querySelectorAll('.config-web-link');
    inputs.forEach(input => {
        const appName = input.getAttribute('data-app');
        state.webLinks[appName] = input.value.trim();
    });
    
    if (state.sheetUrl) {
        showToast('☁️ กำลังอัปเดตลิงก์ร้านค้าไปยัง Google Sheets...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'save_web_links', webLinks: state.webLinks })
            });
            const data = await response.json();
            if (data.status === 'success') {
                saveWebLinks();
                renderOrderDetailWorkspace();
                showToast('💾 บันทึกการเชื่อมลิงก์สั่งซื้อเว็บและซิงก์ Sheets สำเร็จ!', 'web');
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Cloud save web links failed, fallback to local:', error);
            showToast('⚠️ อัปเดตขึ้นคลาวด์ล้มเหลว! บันทึกและสลับไปใช้ในเครื่องแทน', 'web');
            saveWebLinks();
            renderOrderDetailWorkspace();
        }
    } else {
        saveWebLinks();
        renderOrderDetailWorkspace();
        showToast('💾 บันทึกการเชื่อมลิงก์สั่งซื้อเว็บสำเร็จ!', 'web');
    }
}

// Action to save updated prices in settings (hybrid)
async function savePricesConfig() {
    const nameInputs = document.querySelectorAll('.config-pkg-name');
    nameInputs.forEach(input => {
        const pIdx = parseInt(input.getAttribute('data-p-idx'));
        const pkgIdx = parseInt(input.getAttribute('data-pkg-idx'));
        state.prices[pIdx].packages[pkgIdx].name = input.value.trim();
    });
    
    const priceInputs = document.querySelectorAll('.config-pkg-price');
    priceInputs.forEach(input => {
        const pIdx = parseInt(input.getAttribute('data-p-idx'));
        const pkgIdx = parseInt(input.getAttribute('data-pkg-idx'));
        state.prices[pIdx].packages[pkgIdx].price = input.value.trim();
    });
    
    // Read platform types
    const typeDropdowns = document.querySelectorAll('.config-platform-type');
    typeDropdowns.forEach(select => {
        const pIdx = parseInt(select.getAttribute('data-p-idx'));
        state.prices[pIdx].type = select.value;
    });
    
    if (state.sheetUrl) {
        showToast('☁️ กำลังซิงก์ตารางราคาขึ้น Google Sheets...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'save_prices', prices: state.prices })
            });
            const data = await response.json();
            if (data.status === 'success') {
                savePrices();
                renderAll();
                showToast('💾 บันทึกตารางราคาและซิงก์ Google Sheets สำเร็จ!', 'stock');
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Cloud save prices failed, fallback to local:', error);
            showToast('⚠️ อัปเดตราคาขึ้นคลาวด์ไม่สำเร็จ! ทำการบันทึกลงเครื่องแทน', 'web');
            savePrices();
            renderAll();
        }
    } else {
        savePrices();
        renderAll();
        showToast('💾 บันทึกรายการราคาแนะนำทั้งหมดแล้ว!', 'stock');
    }
}

// --- 🌐 GENERAL COPIER UTILITY & TOASTS ---

function copyToClipboard(textToCopy, successMsg = 'คัดลอกข้อมูลสำเร็จ!') {
    if (!textToCopy) return;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        // Find if it belongs to a stock app or web app to decide toast color coding
        const isWebToast = textToCopy.includes('Canva') || textToCopy.includes('CapCut') || textToCopy.includes('Youku') || textToCopy.includes('Bilibili');
        showToast(successMsg, isWebToast ? 'web' : 'stock');
    }).catch(err => {
        console.error('คัดลอกล้มเหลว: ', err);
    });
}

function copyAccountInfo(email, pass, appName = '', screenName = '', pinCode = '') {
    if (!email || !pass) return;
    
    const displayAppName = appName ? ` ${appName}` : '';
    let combinedText = `✨ *ข้อมูลบัญชีพรีเมียม${displayAppName}* ✨\n━━━━━━━━━━━━━━━━━━━━\n📧 *อีเมล / Email*: ${email}\n🔑 *รหัสผ่าน / Password*: ${pass}`;
    
    const normalizedApp = (appName || '').toLowerCase();
    const isSharedProfileApp = normalizedApp.includes('netflix') || 
                               normalizedApp.includes('disney') || 
                               normalizedApp.includes('prime') || 
                               normalizedApp.includes('hbo');
                               
    if (isSharedProfileApp && screenName && screenName !== '-') {
        combinedText += `\n🖥️ *โปรไฟล์ / Profile*: ${screenName}`;
        if (pinCode && pinCode !== '-') {
            combinedText += `\n📌 *รหัสพิน / PIN*: ${pinCode}`;
        }
    }
    
    combinedText += `\n━━━━━━━━━━━━━━━━━━━━`;
    
    if (isSharedProfileApp) {
        combinedText += `\n⚠️ *ข้อควรระวัง*: โปรดใช้งานเฉพาะจอที่กำหนด และห้ามแก้ไขข้อมูลบัญชีเด็ดขาด!`;
    }
    
    navigator.clipboard.writeText(combinedText).then(() => {
        showToast('📋 คัดลอกรหัสจัดส่งเรียบร้อย!', 'stock');
    }).catch(err => {
        console.error('คัดลอกล้มเหลว: ', err);
    });
}

function copyCustomerDeliveryMessage(accId) {
    const acc = state.accounts.find(a => a.id === accId);
    if (!acc) return;
    
    const displayAppName = acc.app || '';
    const formattedDate = formatThaiDate(acc.expiry);
    
    let msg = `🎬 *ส่งมอบไอดีพรีเมียม [${displayAppName}]* 🎬\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `📨 *อีเมล / Email*: \`${acc.email}\`\n`;
    msg += `🔑 *รหัสผ่าน / Password*: \`${acc.pass}\`\n`;
    
    const normalizedApp = (acc.app || '').toLowerCase();
    const isSharedProfileApp = normalizedApp.includes('netflix') || 
                               normalizedApp.includes('disney') || 
                               normalizedApp.includes('prime') || 
                               normalizedApp.includes('hbo') ||
                               normalizedApp.includes('iqiyi') ||
                               normalizedApp.includes('bilibili');
                               
    if (isSharedProfileApp && acc.screen && acc.screen !== '-') {
        msg += `🖥️ *จอ / Profile*: *${acc.screen}*\n`;
        if (acc.pin && acc.pin !== '-') {
            msg += `🔒 *รหัสพิน / PIN*: *${acc.pin}*\n`;
        }
    }
    
    if (acc.expiry) {
        msg += `📅 *หมดอายุวันที่*: *${formattedDate}*\n`;
    }
    
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    
    // Add App Script Rules if available
    const appPriceInfo = state.prices.find(p => p.app === acc.app);
    if (appPriceInfo && appPriceInfo.script && appPriceInfo.script.trim()) {
        msg += `${appPriceInfo.script.trim()}\n`;
    } else {
        if (isSharedProfileApp) {
            msg += `🔴 *กฎการใช้งาน*: ล็อกอิน 1 อุปกรณ์ ห้ามดูพร้อมกัน ห้ามแชร์ต่อ หรือแก้ไขข้อมูลในบัญชีเด็ดขาด\n`;
        } else {
            msg += `🔴 *กฎการใช้งาน*: ห้ามแก้ไขข้อมูล หรือแชร์สิทธิ์การใช้งานบัญชีเด็ดขาด\n`;
        }
    }
    
    navigator.clipboard.writeText(msg).then(() => {
        showToast(`📋 คัดลอกข้อความส่งงาน ${displayAppName} เรียบร้อย!`, 'stock');
    }).catch(err => {
        console.error('คัดลอกล้มเหลว: ', err);
    });
}

// Toast Display Controller
function showToast(message, type = 'stock') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    // Create new element
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'web' ? 'toast-web' : ''}`;
    
    const iconClass = type === 'stock' ? 'fa-solid fa-circle-check' : 'fa-solid fa-wand-magic-sparkles';
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="${iconClass}"></i>
        </div>
        <div class="toast-message">${message}</div>
    `;
    
    container.appendChild(toast);
    
    // Auto dismiss after 3 seconds with smooth exit animation
    setTimeout(() => {
        toast.classList.add('toast-out');
        // Remove from DOM when fade ends
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 2800);
}

// --- 🧭 NAVIGATION PAGINATION CONTROL ---

function switchPage(pageId) {
    state.currentTab = pageId;
    
    // 1. Sidebar desktop navigation active switches
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
        const id = link.getAttribute('id');
        link.classList.toggle('active', id === `nav-${pageId}`);
    });
    
    // 2. Bottom mobile navigation active switches
    document.querySelectorAll('.bottom-nav-item').forEach(link => {
        const id = link.getAttribute('id');
        link.classList.toggle('active', id === `bottom-nav-${pageId}`);
    });
    
    // 3. Display target page view, hide others
    document.querySelectorAll('.page-view').forEach(view => {
        const id = view.getAttribute('id');
        view.classList.toggle('active', id === `page-${pageId}`);
    });
    
    // 4. Update Header titles beautifully in Thai
    const headerTitle = document.getElementById('page-title-text');
    const headerSubtitle = document.getElementById('page-subtitle-text');
    
    if (pageId === 'price') {
        headerTitle.innerText = 'โพยราคา & สคริปต์สำเร็จรูป';
        headerSubtitle.innerText = 'ข้อมูลโพยราคาแอพพรีเมียมและคำตอบเงื่อนไขยอดฮิตสำหรับแอดมิน';
        renderPriceCards();
    } else if (pageId === 'orders') {
        headerTitle.innerText = 'ศูนย์จัดการคำสั่งซื้อ (Order Action Center)';
        headerSubtitle.innerText = 'ดึงรหัสถัดไปในสต๊อกพร้อมส่ง หรือเปิดสั่งซื้อเว็บสำหรับแอปพลิเคชันพรีเมียม';
        switchOrderType(state.orderType);
    } else if (pageId === 'stock') {
        headerTitle.innerText = 'จัดการสต็อค (Stock Management)';
        headerSubtitle.innerText = 'เพิ่มและลบรายการบัญชีสต็อคในระบบ พร้อมการซิงก์กลับไปยัง Google Sheets';
        renderStockDetailWorkspace();
    } else if (pageId === 'settings') {
        headerTitle.innerText = 'ตั้งค่าร้านค้า & ข้อมูลราคา';
        headerSubtitle.innerText = 'แก้ไขลิงก์เว็บซื้อ หรือราคาขายของแต่ละแพ็คเกจได้อย่างยืดหยุ่น';
        renderSettingsForms();
    }
}

// --- 🌓 DARK / LIGHT THEME TOGGLING ---

function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.body.setAttribute('data-theme', targetTheme);
    localStorage.setItem('premium_workflow_theme', targetTheme);
    
    updateThemeIcon();
    showToast(`🌓 สลับเป็นโหมด ${targetTheme === 'light' ? 'สว่าง (Light)' : 'มืด (Dark)'} สำเร็จ`, 'web');
}

function updateThemeIcon() {
    const themeIcon = document.getElementById('theme-icon');
    if (!themeIcon) return;
    
    const currentTheme = document.body.getAttribute('data-theme');
    if (currentTheme === 'light') {
        themeIcon.className = 'fa-solid fa-moon';
    } else {
        themeIcon.className = 'fa-solid fa-sun';
    }
}

// --- 📦 STOCK MANAGEMENT FUNCTIONS ---

function renderStockAppSelector() {
    const filterList = document.getElementById('stock-app-filter-list');
    if (!filterList) return;
    
    // Only apps with type "stock"
    const stockApps = state.prices.filter(p => p.type === 'stock');
    if (stockApps.length > 0 && !stockApps.some(app => app.app === state.selectedStockApp)) {
        state.selectedStockApp = stockApps[0].app;
    }
    
    let html = '';
    stockApps.forEach(app => {
        const isSelected = app.app === state.selectedStockApp;
        const availCount = state.accounts.filter(acc => acc.app === app.app && acc.status === 'ว่าง').length;
        
        html += `
            <button class="filter-pill ${isSelected ? 'active' : ''}" onclick="selectStockApp('${app.app}')" style="display: flex; align-items: center; gap: 0.5rem; ${isSelected ? `background: ${app.color}22; border-color: ${app.color}; color: ${app.color};` : ''}">
                <i class="${app.icon}" style="color: ${isSelected ? app.color : 'inherit'}"></i> 
                ${app.app}
                <span style="background: ${isSelected ? app.color : 'rgba(255,255,255,0.1)'}; color: ${isSelected ? '#fff' : 'inherit'}; padding: 0.1rem 0.5rem; border-radius: 20px; font-size: 0.75rem; margin-left: 0.25rem;">${availCount}</span>
            </button>
        `;
    });
    
    filterList.innerHTML = html;
}

function selectStockApp(appName) {
    state.selectedStockApp = appName;
    state.selectedStockPackageFilter = '';
    renderStockAppSelector();
    renderStockDetailWorkspace();
}

function renderStockDetailWorkspace() {
    const titleEl = document.getElementById('current-stock-app-title');
    const listContainer = document.getElementById('stock-list-container');
    if (!titleEl || !listContainer) return;
    
    const appInfo = state.prices.find(p => p.app === state.selectedStockApp);
    if (!appInfo) return;
    
    titleEl.innerText = appInfo.app;
    titleEl.style.color = appInfo.color;
    
    populateAppPackages('stock');
    
    const accounts = state.accounts.filter(a => a.app === state.selectedStockApp);
    
    if (accounts.length === 0) {
        listContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--text-muted); background: var(--bg-card); border-radius: 12px; border: 1px dashed var(--border-color);">
                <i class="fa-solid fa-folder-open" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>ยังไม่มีรายการบัญชีสต็อคสำหรับ ${appInfo.app}</p>
            </div>
        `;
        return;
    }
    
    // Packages filter bar
    const uniquePackages = [...new Set(accounts.map(acc => acc.package || 'ทั่วไป').filter(p => p.trim() !== ''))];
    let packageFilterHtml = '';
    
    if (uniquePackages.length > 1 || (uniquePackages.length === 1 && uniquePackages[0] !== 'ทั่วไป')) {
        packageFilterHtml = `
            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; background: rgba(255,255,255,0.02); padding: 0.5rem 0.75rem; border-radius: 8px; border: 1px solid var(--border-color);">
                <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 500;"><i class="fa-solid fa-filter"></i> กรองแพ็กเกจ:</span>
                <button class="filter-pill ${!state.selectedStockPackageFilter ? 'active' : ''}" onclick="filterStockByPackage('')" style="font-size: 0.75rem; padding: 0.2rem 0.6rem; border: none; cursor: pointer;">
                    ทั้งหมด (${accounts.length})
                </button>
                ${uniquePackages.map(pkg => {
                    const isActive = state.selectedStockPackageFilter === pkg;
                    const count = accounts.filter(acc => (acc.package || 'ทั่วไป') === pkg).length;
                    return `
                        <button class="filter-pill ${isActive ? 'active' : ''}" onclick="filterStockByPackage('${pkg}')" style="font-size: 0.75rem; padding: 0.2rem 0.6rem; border: none; cursor: pointer;">
                            ${pkg} (${count})
                        </button>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    let filteredAccounts = accounts;
    if (state.selectedStockPackageFilter) {
        filteredAccounts = accounts.filter(acc => (acc.package || 'ทั่วไป') === state.selectedStockPackageFilter);
    }
    
    if (filteredAccounts.length === 0) {
        listContainer.innerHTML = packageFilterHtml + `
            <div style="text-align: center; padding: 2rem; color: var(--text-muted); background: var(--bg-card); border-radius: 12px; border: 1px dashed var(--border-color);">
                <i class="fa-solid fa-folder-open" style="font-size: 2rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>ไม่พบรายการบัญชีสต็อคสำหรับตัวเลือกนี้</p>
            </div>
        `;
        return;
    }
    
    const groupedAccounts = {};
    filteredAccounts.forEach(acc => {
        if (!groupedAccounts[acc.email]) {
            groupedAccounts[acc.email] = [];
        }
        groupedAccounts[acc.email].push(acc);
    });

    let listHtml = '';
    Object.keys(groupedAccounts).forEach(email => {
        const screens = groupedAccounts[email];
        const pass = screens[0].pass;
        const masterExpiry = screens[0].account_expiry || screens[0].accountExpiry || '';
        
        let masterExpiryText = 'ตั้งค่าวันหมดอายุบัญชีหลัก';
        let masterExpiryStyle = 'color: #38bdf8; background: rgba(56, 189, 248, 0.1); border: 1px dashed rgba(56, 189, 248, 0.3);';
        if (masterExpiry) {
            const date = new Date(masterExpiry);
            if (!isNaN(date.getTime())) {
                const day = date.getDate();
                const thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
                const month = thaiMonths[date.getMonth()];
                const year = date.getFullYear() + 543;
                const hours = String(date.getHours()).padStart(2, '0');
                const minutes = String(date.getMinutes()).padStart(2, '0');
                
                const now = new Date();
                const diffTime = date.getTime() - now.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                let daysLabel = '';
                if (diffDays > 0) {
                    daysLabel = ` (เหลือ ${diffDays} วัน)`;
                    masterExpiryStyle = 'color: #38bdf8; background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.2);';
                } else if (diffDays === 0) {
                    daysLabel = ` (หมดวันนี้)`;
                    masterExpiryStyle = 'color: #f59e0b; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.2);';
                } else {
                    daysLabel = ` (หมดอายุแล้ว)`;
                    masterExpiryStyle = 'color: #ef4444; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2);';
                }
                
                masterExpiryText = `หมดอายุบัญชีหลัก: ${day} ${month} ${year} (${hours}:${minutes} น.)${daysLabel}`;
            }
        }
        
        let screensHtml = `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 1rem; padding: 1.25rem;">` + screens.map(acc => {
            const isAvail = acc.status === 'ว่าง';
            const statusColor = isAvail ? '#10b981' : '#6b7280';
            const packageBadge = buildPackageSelectHtml(acc, appInfo);
            const expiryColHtml = buildExpiryColHtml(acc);
            return `
                <div style="background: ${isAvail ? 'rgba(16, 185, 129, 0.03)' : 'rgba(255,255,255,0.01)'}; border: 1px solid ${isAvail ? 'rgba(16, 185, 129, 0.25)' : 'var(--border-color)'}; border-radius: 12px; padding: 1rem; display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem; transition: all 0.2s; position: relative; box-shadow: ${isAvail ? '0 4px 12px rgba(16, 185, 129, 0.03)' : 'none'};">
                    <!-- Top info row (Icon & Screen Name) -->
                    <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem;">
                        <div style="display: flex; align-items: center; gap: 0.6rem;">
                            <div style="width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: ${isAvail ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.04)'}; flex-shrink: 0;">
                                <i class="${isAvail ? 'fa-solid fa-desktop' : 'fa-solid fa-user-lock'}" style="font-size: 1.1rem; color: ${isAvail ? '#10b981' : 'var(--text-muted)'};"></i>
                            </div>
                            <div>
                                <div onclick="updateAccountScreen(${acc.id})" style="font-weight: 700; color: var(--text-main); font-size: 0.9rem; cursor: pointer; text-decoration: underline; text-decoration-style: dashed; text-underline-offset: 4px;" title="คลิกเพื่อแก้ไขจอ">${acc.screen}</div>
                                <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.15rem;">
                                    PIN: <span style="font-weight: 600; color: var(--text-main);">${acc.pin}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div style="display: flex; gap: 0.4rem; align-items: center;">
                            <button onclick="copyCustomerDeliveryMessage(${acc.id})" style="background: none; border: none; color: var(--stock-primary); opacity: 0.5; cursor: pointer; transition: all 0.2s; font-size: 0.85rem;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.5" title="คัดลอกข้อความส่งมอบลูกค้า (มีลายเซ็น/กฎร้าน)">
                                <i class="fa-regular fa-paper-plane"></i>
                            </button>
                            <button onclick="deleteStock(${acc.id})" style="background: none; border: none; color: #ef4444; opacity: 0.4; cursor: pointer; transition: all 0.2s; font-size: 0.85rem;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.4" title="ลบจอนี้">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Package Selector inside card -->
                    <div style="font-size: 0.8rem;">
                        <div style="font-size: 0.7rem; color: var(--text-muted); margin-bottom: 0.2rem;">แพ็กเกจ/ประเภท</div>
                        ${packageBadge}
                    </div>
                    
                    <!-- Expiry info inside card -->
                    <div style="font-size: 0.75rem; border-top: 1px dashed rgba(255,255,255,0.05); padding-top: 0.5rem; flex-grow: 1;">
                        <div style="font-size: 0.7rem; color: var(--text-muted); margin-bottom: 0.25rem;">สถานะการขาย/วันหมดอายุ</div>
                        ${expiryColHtml}
                    </div>
                    
                    <!-- Status Action Button at the bottom -->
                    <button onclick="toggleAccountStatus(${acc.id})" style="width: 100%; border: 1px solid ${isAvail ? 'rgba(16,185,129,0.3)' : 'var(--border-color)'}; background: ${isAvail ? 'rgba(16,185,129,0.08)' : 'rgba(255,255,255,0.03)'}; color: ${isAvail ? '#10b981' : 'var(--text-muted)'}; padding: 0.4rem; border-radius: 8px; font-weight: 600; font-size: 0.8rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.35rem; transition: all 0.2s;" onmouseover="this.style.filter='brightness(1.15)'" onmouseout="this.style.filter='none'">
                        <i class="fa-solid fa-circle-dot" style="font-size: 0.45rem;"></i>
                        <span>${acc.status}</span>
                    </button>
                </div>
            `;
        }).join('') + `</div>`;

        listHtml += `
            <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 12px; margin-bottom: 1rem; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                <div style="padding: 1rem 1.25rem; background: rgba(255,255,255,0.03); border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div>
                            <div style="font-weight: 600; color: var(--text-main); font-size: 1.05rem; display: flex; align-items: center; gap: 0.5rem;">
                                <i class="fa-regular fa-envelope" style="color: ${appInfo.color}"></i> ${email} 
                            </div>
                            <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.35rem; display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                                <span><i class="fa-solid fa-key" style="opacity: 0.7;"></i> ${pass}</span>
                                <span style="opacity: 0.3;">|</span>
                                <span onclick="editAccountExpiryDate('${email}')" style="cursor: pointer; display: inline-flex; align-items: center; gap: 0.25rem; padding: 0.15rem 0.5rem; border-radius: 6px; font-weight: 500; font-size: 0.8rem; transition: all 0.2s; ${masterExpiryStyle}" title="คลิกเพื่อตั้งค่า/แก้ไขวันหมดอายุของบัญชีหลัก">
                                    <i class="fa-regular fa-calendar-days"></i> 
                                    ${masterExpiryText}
                                </span>
                            </div>
                        </div>
                        <button class="btn-copy-account-info" onclick="copyAccountInfo('${email}', '${pass}', '${appInfo.app}')" title="คัดลอกอีเมลและรหัสผ่านคู่กัน" style="background: rgba(255,255,255,0.05); border: 1px solid var(--border-color); color: var(--text-muted); cursor: pointer; padding: 0.4rem; border-radius: 6px; font-size: 0.85rem; display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; transition: all 0.2s; outline: none;">
                            <i class="fa-regular fa-copy"></i>
                        </button>
                    </div>
                    <div style="background: rgba(255,255,255,0.05); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; color: var(--text-muted); font-weight: 500;">
                        ${screens.length} จอ
                    </div>
                </div>
                <div style="padding: 0;">
                    ${screensHtml}
                </div>
            </div>
        `;
    });
    
    listContainer.innerHTML = packageFilterHtml + listHtml;
}

async function addNewStock() {
    const email = document.getElementById('add-stock-email').value.trim();
    const pass = document.getElementById('add-stock-pass').value.trim();
    
    if (!email || !pass) {
        showToast('⚠️ กรุณากรอกข้อมูล อีเมล และรหัสผ่าน ให้ครบถ้วน', 'web');
        return;
    }
    
    // Check for duplicate email within the same app
    const isDuplicate = state.accounts.some(acc => acc.app === state.selectedStockApp && String(acc.email || '').toLowerCase() === String(email || '').toLowerCase());
    if (isDuplicate) {
        if (!confirm(`⚠️ พบอีเมล "${email}" ในระบบของแอป ${state.selectedStockApp} แล้ว\nคุณแน่ใจหรือไม่ว่าต้องการเพิ่มซ้ำ?`)) {
            return;
        }
    }
    
    const packageDropdown = document.getElementById('add-stock-package');
    let packageVal = '';
    if (packageDropdown) {
        if (packageDropdown.value === '__custom__') {
            packageVal = document.getElementById('add-stock-package-custom')?.value.trim() || '';
        } else {
            packageVal = packageDropdown.value;
        }
    }
    
    const accountExpiryInput = document.getElementById('add-stock-account-expiry');
    let accountExpiryVal = '';
    if (accountExpiryInput && accountExpiryInput.value) {
        accountExpiryVal = new Date(accountExpiryInput.value).toISOString();
    }
    
    const isMulti = document.getElementById('add-stock-is-multi')?.checked;
    let accountsToAdd = [];
    
    if (isMulti) {
        const rows = document.querySelectorAll('#add-stock-multi-rows .multi-screen-row');
        rows.forEach(row => {
            const screenName = row.querySelector('.multi-screen-name').value.trim();
            const pinVal = row.querySelector('.multi-screen-pin').value.trim();
            if (screenName) {
                accountsToAdd.push({
                    screen: screenName,
                    pin: pinVal || '-'
                });
            }
        });
        
        if (accountsToAdd.length === 0) {
            showToast('⚠️ กรุณาระบุข้อมูลจออย่างน้อย 1 จอ', 'web');
            return;
        }
    } else {
        const screen = document.getElementById('add-stock-screen').value.trim();
        const pin = document.getElementById('add-stock-pin').value.trim();
        if (!screen) {
            showToast('⚠️ กรุณากรอกข้อมูลชื่อจอ', 'web');
            return;
        }
        accountsToAdd.push({
            screen: screen,
            pin: pin || '-'
        });
    }
    
    let maxId = state.accounts.reduce((max, acc) => acc.id > max ? acc.id : max, 0);
    const newAccounts = accountsToAdd.map((s, idx) => ({
        id: maxId + 1 + idx,
        app: state.selectedStockApp,
        email: email,
        pass: pass,
        screen: s.screen,
        pin: s.pin,
        status: 'ว่าง',
        package: packageVal,
        account_expiry: accountExpiryVal
    }));
    
    // Clear form
    document.getElementById('add-stock-email').value = '';
    document.getElementById('add-stock-pass').value = '';
    if (accountExpiryInput) accountExpiryInput.value = '';
    const rawTextarea = document.getElementById('add-stock-raw-text');
    if (rawTextarea) rawTextarea.value = '';
    const parserStatus = document.getElementById('parser-status');
    if (parserStatus) parserStatus.innerText = '';
    const singleScreenInput = document.getElementById('add-stock-screen');
    if (singleScreenInput) singleScreenInput.value = 'จอเดี่ยว';
    const singlePinInput = document.getElementById('add-stock-pin');
    if (singlePinInput) singlePinInput.value = '-';
    
    const isMultiCheck = document.getElementById('add-stock-is-multi');
    if (isMultiCheck) {
        isMultiCheck.checked = false;
        toggleMultiScreenView('stock');
    }
    
    // Add locally first (optimistic)
    state.accounts.push(...newAccounts);
    localStorage.setItem('premium_workflow_accounts', JSON.stringify(state.accounts));
    renderAll();
    
    // Sync to cloud
    if (state.sheetUrl) {
        showToast('☁️ กำลังซิงก์สต็อคใหม่ขึ้น Google Sheets...', 'stock');
        try {
            let data;
            try {
                const response = await fetch(state.sheetUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({
                        action: 'add_accounts_bulk',
                        accounts: newAccounts.map(a => ({ app: a.app, email: a.email, pass: a.pass, screen: a.screen, pin: a.pin, package: a.package, account_expiry: a.account_expiry }))
                    })
                });
                data = await response.json();
            } catch (err) {
                throw err;
            }
            
            if (data && data.status === 'success') {
                newAccounts.forEach((acc, idx) => {
                    const sheetId = data.newIds[idx];
                    const found = state.accounts.find(a => a.app === acc.app && a.email === acc.email && a.screen === acc.screen && a.pass === acc.pass);
                    if (found) found.id = sheetId;
                });
                localStorage.setItem('premium_workflow_accounts', JSON.stringify(state.accounts));
                showToast(`✅ เพิ่มสต็อค ${state.selectedStockApp} (${newAccounts.length} จอ) ขึ้นคลาวด์สำเร็จ!`, 'stock');
            } else {
                // Fallback to sequential
                showToast('💡 กำลังเพิ่มทีละจอเข้า Google Sheets...', 'stock');
                for (let i = 0; i < newAccounts.length; i++) {
                    const acc = newAccounts[i];
                    showToast(`☁️ กำลังเพิ่มจอ ${i + 1}/${newAccounts.length}...`, 'stock');
                    const singleResp = await fetch(state.sheetUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify({
                            action: 'add_account',
                            account: { app: acc.app, email: acc.email, pass: acc.pass, screen: acc.screen, pin: acc.pin, package: acc.package, account_expiry: acc.account_expiry }
                        })
                    });
                    const singleData = await singleResp.json();
                    if (singleData.status === 'success') {
                        const found = state.accounts.find(a => a.app === acc.app && a.email === acc.email && a.screen === acc.screen && a.pass === acc.pass);
                        if (found) found.id = singleData.newId;
                    } else {
                        throw new Error(singleData.message || 'Single add failed');
                    }
                }
                localStorage.setItem('premium_workflow_accounts', JSON.stringify(state.accounts));
                showToast(`✅ เพิ่มสต็อค ${state.selectedStockApp} (${newAccounts.length} จอ) ขึ้นคลาวด์สำเร็จ!`, 'stock');
            }
            
            renderAll();
        } catch (error) {
            console.error('Cloud Sync add_account bulk error:', error);
            showToast('⚠️ เพิ่มสต็อคสำเร็จแต่ซิงก์คลาวด์ล้มเหลว', 'web');
        }
    } else {
        showToast(`✅ เพิ่มสต็อค ${state.selectedStockApp} (${newAccounts.length} จอ) ลงในเครื่องสำเร็จ!`, 'stock');
    }
}

// Helper functions for multi-screen addition UI
function toggleMultiScreenView(type) {
    const isMain = type === 'stock';
    const isMultiCheck = document.getElementById(isMain ? 'add-stock-is-multi' : 'form-is-multi');
    const singleFields = document.getElementById(isMain ? 'add-stock-single-fields' : 'form-single-fields');
    const multiFields = document.getElementById(isMain ? 'add-stock-multi-fields' : 'form-multi-fields');
    
    if (!isMultiCheck) return;
    
    const isMulti = isMultiCheck.checked;
    
    if (isMulti) {
        if (singleFields) singleFields.style.display = 'none';
        if (multiFields) multiFields.style.display = 'block';
        
        // Remove required attribute from single screen field so form validation doesn't fail
        const singleScreenInput = document.getElementById(isMain ? 'add-stock-screen' : 'form-screen');
        if (singleScreenInput) {
            singleScreenInput.removeAttribute('required');
        }
        
        generateMultiScreenRows(type);
    } else {
        if (singleFields) {
            if (isMain) {
                singleFields.style.display = 'grid';
            } else {
                singleFields.style.display = 'grid';
            }
        }
        if (multiFields) multiFields.style.display = 'none';
        
        // Restore required attribute
        const singleScreenInput = document.getElementById(isMain ? 'add-stock-screen' : 'form-screen');
        if (singleScreenInput) {
            singleScreenInput.setAttribute('required', 'required');
        }
    }
}

function generateMultiScreenRows(type) {
    const isMain = type === 'stock';
    const countInput = document.getElementById(isMain ? 'add-stock-multi-count' : 'form-multi-count');
    const prefixInput = document.getElementById(isMain ? 'add-stock-multi-prefix' : 'form-multi-prefix');
    const container = document.getElementById(isMain ? 'add-stock-multi-rows' : 'form-multi-rows');
    
    if (!countInput || !container) return;
    
    let count = parseInt(countInput.value) || 0;
    if (count < 1) count = 1;
    if (count > 20) count = 20; // limit to 20 screens to prevent crashes
    
    const prefix = prefixInput ? prefixInput.value : 'จอ ';
    
    let html = '';
    for (let i = 1; i <= count; i++) {
        // Read existing inputs to keep typed values
        const existingNames = container.querySelectorAll('.multi-screen-name');
        const existingPins = container.querySelectorAll('.multi-screen-pin');
        
        let nameVal = prefix + i;
        let pinVal = '-';
        
        if (existingNames && existingNames[i - 1]) {
            nameVal = existingNames[i - 1].value;
        }
        if (existingPins && existingPins[i - 1]) {
            pinVal = existingPins[i - 1].value;
        }
        
        html += `
            <div class="multi-screen-row" style="display: flex; align-items: center; gap: 0.75rem;">
                <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 500; min-width: 45px; display: inline-block;">จอ #${i}:</span>
                <input type="text" class="form-control multi-screen-name" placeholder="ชื่อจอ" value="${nameVal}" style="flex: 2;" required>
                <input type="text" class="form-control multi-screen-pin" placeholder="PIN" value="${pinVal}" style="flex: 1;">
            </div>
        `;
    }
    
    container.innerHTML = html;
}

async function deleteStock(id) {
    if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการลบรายการสต็อคนี้?')) return;
    
    // Optimistic local update
    state.accounts = state.accounts.filter(a => a.id !== id);
    localStorage.setItem('premium_workflow_accounts', JSON.stringify(state.accounts));
    
    renderAll();
    
    // Sync to cloud
    if (state.sheetUrl) {
        showToast('☁️ กำลังลบข้อมูลออกจาก Google Sheets...', 'stock');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'delete_account', id: id })
            });
            const data = await response.json();
            if (data.status === 'success') {
                showToast('🗑️ ลบสต็อคออกจากคลาวด์สำเร็จ!', 'web');
            } else {
                throw new Error(data.message);
            }
        } catch (error) {
            console.error('Cloud Sync delete_account error:', error);
            showToast('⚠️ ลบสต็อคสำเร็จแต่ซิงก์คลาวด์ล้มเหลว', 'web');
        }
    } else {
        showToast('🗑️ ลบสต็อคในเครื่องสำเร็จ!', 'web');
    }
}

// --- 🏷️ ACCOUNT PACKAGE / TYPE HELPERS ---

function buildPackageSelectHtml(acc, appInfo) {
    const appPackages = appInfo && appInfo.packages ? appInfo.packages.map(p => p.name) : [];
    
    // Ensure the account's package is in the list
    const currentPkg = acc.package || 'ทั่วไป';
    let options = ['ทั่วไป'];
    appPackages.forEach(p => {
        if (p && !options.includes(p)) {
            options.push(p);
        }
    });
    if (currentPkg && !options.includes(currentPkg)) {
        options.push(currentPkg);
    }
    
    let selectHtml = `<select class="inline-package-select" onchange="updateAccountPackage(${acc.id}, this)" data-original-val="${currentPkg}" style="background: rgba(255,255,255,0.05); font-size: 0.8rem; padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid var(--border-color); color: var(--text-muted); cursor: pointer; max-width: 140px; text-overflow: ellipsis; white-space: nowrap; outline: none; transition: all 0.2s;">`;
    options.forEach(opt => {
        const isSelected = opt === currentPkg;
        selectHtml += `<option value="${opt}" ${isSelected ? 'selected' : ''}>${opt}</option>`;
    });
    selectHtml += `<option value="__custom__" style="color: var(--stock-primary);">➕ ระบุเอง...</option>`;
    selectHtml += `</select>`;
    return selectHtml;
}

function smartFetchAccountSubmitFromOrder(appName) {
    const selectEl = document.getElementById('fetch-package-select');
    const packageName = selectEl ? selectEl.value : '';
    smartFetchAccount(appName, packageName);
}

function populateAppPackages(type) {
    const isMain = type === 'stock';
    const appName = isMain ? state.selectedStockApp : state.selectedApp;
    const dropdown = document.getElementById(isMain ? 'add-stock-package' : 'form-package');
    const customGroup = document.getElementById(isMain ? 'add-stock-package-custom-group' : 'form-package-custom-group');
    const customInput = document.getElementById(isMain ? 'add-stock-package-custom' : 'form-package-custom');
    
    if (!dropdown) return;
    
    // Hide custom input initially
    if (customGroup) customGroup.style.display = 'none';
    if (customInput) customInput.value = '';
    
    // Find app packages from state.prices
    const appPrice = state.prices.find(p => p.app === appName);
    
    // Active filter value to pre-select
    const activeFilterPkg = isMain ? state.selectedStockPackageFilter : state.selectedOrderPackageFilter;
    
    let html = '';
    if (appPrice && appPrice.packages && appPrice.packages.length > 0) {
        // filter out packages that have empty names
        const validPackages = appPrice.packages.filter(pkg => pkg.name && pkg.name.trim() !== '');
        
        validPackages.forEach((pkg, index) => {
            const isSelected = activeFilterPkg 
                ? (String(pkg.name).trim() === String(activeFilterPkg).trim())
                : (index === 0);
            html += `<option value="${pkg.name}" ${isSelected ? 'selected' : ''}>${pkg.name}</option>`;
        });
    }
    
    // Add "ระบุเอง" option
    const isCustomSelected = activeFilterPkg && appPrice && appPrice.packages && !appPrice.packages.some(pkg => String(pkg.name).trim() === String(activeFilterPkg).trim());
    html += `<option value="__custom__" ${isCustomSelected ? 'selected' : ''}>➕ ระบุประเภทบัญชีเอง...</option>`;
    
    dropdown.innerHTML = html;
    
    // If custom is pre-selected, show custom input and populate it
    if (isCustomSelected) {
        if (customGroup) customGroup.style.display = 'block';
        if (customInput) customInput.value = activeFilterPkg;
    }
    
    applyPlatformRules(type);
}

function checkCustomPackage(type) {
    const isMain = type === 'stock';
    const dropdown = document.getElementById(isMain ? 'add-stock-package' : 'form-package');
    const customGroup = document.getElementById(isMain ? 'add-stock-package-custom-group' : 'form-package-custom-group');
    
    if (!dropdown || !customGroup) return;
    
    if (dropdown.value === '__custom__') {
        customGroup.style.display = 'block';
    } else {
        customGroup.style.display = 'none';
    }
    
    applyPlatformRules(type);
}

function filterStockByPackage(pkg) {
    state.selectedStockPackageFilter = pkg;
    renderStockDetailWorkspace();
}

// ==========================================
// ⏳ ACCOUNT EXPIRATION & LINE CHAT LOGIC
// ==========================================

function formatThaiDate(dateStr) {
    if (!dateStr) return '';
    try {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return '';
        const thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
        const day = date.getDate();
        const month = thaiMonths[date.getMonth()];
        const year = date.getFullYear() + 543;
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${day} ${month} ${year} (${hours}:${minutes} น.)`;
    } catch (e) {
        return dateStr;
    }
}

function buildExpiryColHtml(acc) {
    const expiry = acc.expiry || '';
    const lineChatUrl = acc.line_chat_url || acc.lineChatUrl || '';
    
    let countdownHtml = '';
    const formattedDate = formatThaiDate(expiry);
    
    if (expiry) {
        const now = new Date();
        const expDate = new Date(expiry);
        const diffMs = expDate - now;
        
        if (diffMs > 0) {
            const diffMins = Math.floor(diffMs / (60 * 1000));
            const diffHours = Math.floor(diffMs / (60 * 60 * 1000));
            const diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));
            
            if (diffDays > 0) {
                countdownHtml = `<span style="background: rgba(16, 185, 129, 0.1); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.2); padding: 0.25rem 0.5rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600;" title="${formattedDate}"><i class="fa-solid fa-hourglass-start"></i> อีก ${diffDays} วัน</span>`;
            } else if (diffHours > 0) {
                countdownHtml = `<span style="background: rgba(245, 158, 11, 0.1); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.2); padding: 0.25rem 0.5rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600;" title="${formattedDate}"><i class="fa-solid fa-hourglass-half"></i> อีก ${diffHours} ชม.</span>`;
            } else {
                countdownHtml = `<span style="background: rgba(245, 158, 11, 0.1); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.2); padding: 0.25rem 0.5rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600;" title="${formattedDate}"><i class="fa-solid fa-hourglass-half"></i> อีก ${diffMins} น.</span>`;
            }
        } else {
            countdownHtml = `<span style="background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.2); padding: 0.25rem 0.5rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600;" title="${formattedDate}"><i class="fa-solid fa-clock"></i> หมดอายุแล้ว!</span>`;
        }
    } else {
        countdownHtml = `<button onclick="openExpiryModal(${acc.id})" style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); color: var(--text-muted); padding: 0.25rem 0.5rem; border-radius: 6px; font-size: 0.75rem; cursor: pointer; transition: all 0.2s;"><i class="fa-solid fa-plus"></i> ตั้งเวลา</button>`;
    }
    
    let lineChatHtml = '';
    if (lineChatUrl) {
        lineChatHtml = `<a href="${lineChatUrl}" target="_blank" style="display: inline-flex; align-items: center; justify-content: center; background: #06c755; color: white; width: 24px; height: 24px; border-radius: 50%; font-size: 0.8rem; text-decoration: none; transition: all 0.2s;" title="เปิดแชท LINE (LINE Chat Link)" onmouseover="this.style.opacity=0.8" onmouseout="this.style.opacity=1"><i class="fa-brands fa-line"></i></a>`;
    }
    
    return `
        <div style="display: flex; flex-direction: column; gap: 0.25rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                ${countdownHtml}
                ${lineChatHtml}
                ${expiry ? `<button onclick="openExpiryModal(${acc.id})" style="background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; font-size: 0.85rem;" title="แก้ไขวันหมดอายุและลิงก์"><i class="fa-solid fa-pen-to-square"></i></button>` : ''}
            </div>
            ${expiry ? `<span style="font-size: 0.7rem; color: var(--text-muted); display: block; white-space: nowrap; margin-top: 0.1rem;">${formattedDate}</span>` : ''}
        </div>
    `;
}

function populateExpirySelectors() {
    const daySel = document.getElementById('expiry-day');
    const monthSel = document.getElementById('expiry-month');
    const yearSel = document.getElementById('expiry-year');
    const hourSel = document.getElementById('expiry-hour');
    const minuteSel = document.getElementById('expiry-minute');
    
    if (!daySel || !monthSel || !yearSel || !hourSel || !minuteSel) return;
    
    // Day 1-31
    daySel.innerHTML = Array.from({length: 31}, (_, i) => `<option value="${i+1}">${i+1}</option>`).join('');
    
    // Month (Thai)
    const thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
    monthSel.innerHTML = thaiMonths.map((m, i) => `<option value="${i}">${m}</option>`).join('');
    
    // Year (Buddhist Era)
    const currentYear = new Date().getFullYear();
    yearSel.innerHTML = Array.from({length: 11}, (_, i) => {
        const yr = currentYear + i;
        return `<option value="${yr}">${yr + 543}</option>`;
    }).join('');
    
    // Hour 00-23
    hourSel.innerHTML = Array.from({length: 24}, (_, i) => {
        const h = String(i).padStart(2, '0');
        return `<option value="${i}">${h}</option>`;
    }).join('');
    
    // Minute 00-59
    minuteSel.innerHTML = Array.from({length: 60}, (_, i) => {
        const m = String(i).padStart(2, '0');
        return `<option value="${i}">${m}</option>`;
    }).join('');
}

function openExpiryModal(accountId) {
    const acc = state.accounts.find(a => a.id === accountId);
    if (!acc) return;
    
    document.getElementById('expiry-modal-acc-id').value = accountId;
    
    populateExpirySelectors();
    
    const expiry = acc.expiry || '';
    let targetDate = new Date();
    if (expiry) {
        const parsed = new Date(expiry);
        if (!isNaN(parsed.getTime())) {
            targetDate = parsed;
        }
    }
    
    // Set dropdown selections
    document.getElementById('expiry-day').value = targetDate.getDate();
    document.getElementById('expiry-month').value = targetDate.getMonth();
    document.getElementById('expiry-year').value = targetDate.getFullYear();
    document.getElementById('expiry-hour').value = targetDate.getHours();
    document.getElementById('expiry-minute').value = targetDate.getMinutes();
    
    const urlInput = document.getElementById('expiry-modal-line-url');
    urlInput.value = acc.line_chat_url || acc.lineChatUrl || '';
    
    const modal = document.getElementById('expiry-modal');
    modal.style.display = 'flex';
}

function closeExpiryModal() {
    const modal = document.getElementById('expiry-modal');
    modal.style.display = 'none';
}

function setPresetExpiry(days) {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    
    const daySel = document.getElementById('expiry-day');
    const monthSel = document.getElementById('expiry-month');
    const yearSel = document.getElementById('expiry-year');
    const hourSel = document.getElementById('expiry-hour');
    const minuteSel = document.getElementById('expiry-minute');
    
    if (daySel && monthSel && yearSel && hourSel && minuteSel) {
        daySel.value = futureDate.getDate();
        monthSel.value = futureDate.getMonth();
        yearSel.value = futureDate.getFullYear();
        hourSel.value = futureDate.getHours();
        minuteSel.value = futureDate.getMinutes();
    }
}

async function saveExpiryModalSubmit() {
    const accountId = Number(document.getElementById('expiry-modal-acc-id').value);
    
    const day = Number(document.getElementById('expiry-day').value);
    const month = Number(document.getElementById('expiry-month').value);
    const year = Number(document.getElementById('expiry-year').value);
    const hour = Number(document.getElementById('expiry-hour').value);
    const minute = Number(document.getElementById('expiry-minute').value);
    
    const expiryDate = new Date(year, month, day, hour, minute);
    const expiryStr = expiryDate.toISOString();
    const urlVal = document.getElementById('expiry-modal-line-url').value.trim();
    
    await updateAccountExpiry(accountId, expiryStr, urlVal);
    
    if (expiryStr) {
        const acc = state.accounts.find(a => a.id === accountId);
        if (acc && acc.status !== 'ใช้แล้ว') {
            await toggleAccountStatus(accountId);
        }
    }
    
    closeExpiryModal();
}

async function clearExpiryInfo() {
    if (!confirm('ต้องการล้างข้อมูลวันหมดอายุและลิงก์ LINE Chat ของบัญชีนี้ใช่หรือไม่?')) return;
    const accountId = Number(document.getElementById('expiry-modal-acc-id').value);
    await updateAccountExpiry(accountId, '', '');
    closeExpiryModal();
}

async function updateAccountExpiry(accountId, expiry, lineChatUrl) {
    if (state.sheetUrl) {
        showToast('☁️ กำลังบันทึกข้อมูลวันหมดอายุไปยัง Google Sheets...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'update_account_expiry', id: accountId, expiry: expiry, line_chat_url: lineChatUrl })
            });
            const data = await response.json();
            if (data.status === 'success') {
                updateAccountExpiryLocal(accountId, expiry, lineChatUrl);
                showToast('📅 อัปเดตวันหมดอายุและลิงก์ LINE Chat สำเร็จ!', 'stock');
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Cloud update expiry failed, fallback to local:', error);
            showToast('⚠️ อัปเดตคลาวด์ไม่สำเร็จ! สลับบันทึกในเครื่องแทน', 'web');
            updateAccountExpiryLocal(accountId, expiry, lineChatUrl);
        }
    } else {
        updateAccountExpiryLocal(accountId, expiry, lineChatUrl);
    }
}

function updateAccountExpiryLocal(accountId, expiry, lineChatUrl) {
    const targetIdx = state.accounts.findIndex(acc => acc.id === accountId);
    if (targetIdx !== -1) {
        state.accounts[targetIdx].expiry = expiry;
        state.accounts[targetIdx].line_chat_url = lineChatUrl;
        state.accounts[targetIdx].lineChatUrl = lineChatUrl;
        saveAccounts();
        
        updateStatsSummary();
        renderOrderAppSelector();
        renderOrderDetailWorkspace();
        renderStockAppSelector();
        renderStockDetailWorkspace();
    }
}

// Auto-tick countdowns every 60 seconds to keep remaining time updated
setInterval(() => {
    const pageOrders = document.getElementById('page-orders');
    const pageStock = document.getElementById('page-stock');
    if (pageOrders && pageOrders.classList.contains('active')) {
        renderOrderDetailWorkspace();
    }
    if (pageStock && pageStock.classList.contains('active')) {
        renderStockDetailWorkspace();
    }
}, 60000);

function applyPlatformRules(type) {
    const isMain = type === 'stock';
    const appName = isMain ? state.selectedStockApp : state.selectedApp;
    const dropdown = document.getElementById(isMain ? 'add-stock-package' : 'form-package');
    if (!dropdown) return;
    
    let packageVal = dropdown.value;
    if (packageVal === '__custom__') {
        packageVal = (document.getElementById(isMain ? 'add-stock-package-custom' : 'form-package-custom')?.value || '').trim();
    }
    
    const appUpper = String(appName || '').toUpperCase();
    const pkgLower = String(packageVal || '').toLowerCase().replace(/\s+/g, '');
    
    let isMulti = false;
    let screenCount = 1;
    let customNames = [];
    let guidelineHtml = '';
    
    if (appUpper === 'IQIYI') {
        guidelineHtml = '💡 <b>แนวทางของร้าน:</b> ถ้าลูกค้าสั่งส่วนตัว ให้สั่งในกลุ่ม (หาร 4 ได้ 8 จอ, หาร 2 ได้ 5 จอ)';
        if (pkgLower.includes('หาร4')) {
            isMulti = true;
            screenCount = 8;
            for (let i = 1; i <= 8; i++) customNames.push(`จอ ${i}`);
        } else if (pkgLower.includes('หาร2')) {
            isMulti = true;
            screenCount = 5;
            for (let i = 1; i <= 5; i++) customNames.push(`จอ ${i}`);
        }
    } else if (appUpper === 'WETV') {
        guidelineHtml = '💡 <b>แนวทางของร้าน:</b> ถ้าลูกค้าสั่งส่วนตัว ให้สั่งในกลุ่ม (หาร 4 ได้ 5 จอ, หาร 2 ได้ 2 จอ)';
        if (pkgLower.includes('หาร4')) {
            isMulti = true;
            screenCount = 5;
            for (let i = 1; i <= 5; i++) customNames.push(`จอ ${i}`);
        } else if (pkgLower.includes('หาร2')) {
            isMulti = true;
            screenCount = 2;
            for (let i = 1; i <= 2; i++) customNames.push(`จอ ${i}`);
        }
    } else if (appUpper === 'VIU') {
        guidelineHtml = '💡 <b>แนวทางของร้าน:</b> กดเว็บแบบหาร 4 | ถ้าลูกค้าสั่งส่วนตัว ให้กดในเว็บ';
        if (pkgLower.includes('หาร4')) {
            isMulti = true;
            screenCount = 4;
            for (let i = 1; i <= 4; i++) customNames.push(`จอ ${i}`);
        }
    } else if (appUpper.includes('DISNEY')) {
        guidelineHtml = '💡 <b>แนวทางของร้าน:</b> สั่งในกลุ่ม (ต.ย. ไอโฟน30/5) | สั่งแต่แบบหาร 5 ทั้งแพ็ก 7 วันและ 30 วัน';
        isMulti = true;
        screenCount = 5;
        for (let i = 1; i <= 5; i++) customNames.push(`จอ ${i}`);
    } else if (appUpper.includes('AMAZON') || appUpper.includes('PRIME')) {
        guidelineHtml = '💡 <b>แนวทางของร้าน:</b> จอส่วนตัว (แพ็กหาร 5 ส่งได้ 5 จอ, แพ็กหาร 3 ส่งได้ 3 จอ)';
        if (pkgLower.includes('หาร5')) {
            isMulti = true;
            screenCount = 5;
            for (let i = 1; i <= 5; i++) customNames.push(`จอ ${i}`);
        } else if (pkgLower.includes('หาร3')) {
            isMulti = true;
            screenCount = 3;
            for (let i = 1; i <= 3; i++) customNames.push(`จอ ${i}`);
        }
    } else if (appUpper.includes('HBO')) {
        guidelineHtml = '💡 <b>แนวทางของร้าน:</b> ส่งได้ 5 จอ';
        isMulti = true;
        screenCount = 5;
        for (let i = 1; i <= 5; i++) customNames.push(`จอ ${i}`);
    } else if (appUpper.includes('NETFLIX')) {
        guidelineHtml = '💡 <b>แนวทางของร้าน:</b> ทีวีใช้จอเลข 4-5 | มือถือใช้จอเลข 1-3';
        isMulti = true;
        screenCount = 5;
        customNames = [
            "จอ 1 (Mobile)",
            "จอ 2 (Mobile)",
            "จอ 3 (Mobile)",
            "จอ 4 (TV)",
            "จอ 5 (TV)"
        ];
    }
    
    const guidelineBox = document.getElementById(isMain ? 'add-stock-platform-guideline' : 'form-platform-guideline');
    if (guidelineBox) {
        if (guidelineHtml) {
            guidelineBox.innerHTML = guidelineHtml;
            guidelineBox.style.display = 'block';
        } else {
            guidelineBox.style.display = 'none';
        }
    }
    
    const checkbox = document.getElementById(isMain ? 'add-stock-is-multi' : 'form-is-multi');
    const countInput = document.getElementById(isMain ? 'add-stock-multi-count' : 'form-multi-count');
    const prefixInput = document.getElementById(isMain ? 'add-stock-multi-prefix' : 'form-multi-prefix');
    const container = document.getElementById(isMain ? 'add-stock-multi-rows' : 'form-multi-rows');
    const singleFields = document.getElementById(isMain ? 'add-stock-single-fields' : 'form-single-fields');
    const multiFields = document.getElementById(isMain ? 'add-stock-multi-fields' : 'form-multi-fields');
    const singleScreenInput = document.getElementById(isMain ? 'add-stock-screen' : 'form-screen');
    
    if (isMulti) {
        if (checkbox) checkbox.checked = true;
        if (countInput) countInput.value = screenCount;
        if (prefixInput) prefixInput.value = 'จอ ';
        if (singleFields) singleFields.style.display = 'none';
        if (multiFields) multiFields.style.display = 'block';
        if (singleScreenInput) singleScreenInput.removeAttribute('required');
        
        let html = '';
        for (let i = 1; i <= screenCount; i++) {
            const nameVal = customNames[i - 1] || `จอ ${i}`;
            html += `
                <div class="multi-screen-row" style="display: flex; align-items: center; gap: 0.75rem;">
                    <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 500; min-width: 45px; display: inline-block;">จอ #${i}:</span>
                    <input type="text" class="form-control multi-screen-name" placeholder="ชื่อจอ" value="${nameVal}" style="flex: 2;" required>
                    <input type="text" class="form-control multi-screen-pin" placeholder="PIN" value="-" style="flex: 1;">
                </div>
            `;
        }
        if (container) container.innerHTML = html;
    } else {
        if (checkbox) checkbox.checked = false;
        if (singleFields) singleFields.style.display = 'grid';
        if (multiFields) multiFields.style.display = 'none';
        if (singleScreenInput) {
            singleScreenInput.setAttribute('required', 'required');
            singleScreenInput.value = 'จอเดี่ยว';
        }
    }
}

function filterOrderTableByEmail() {
    const searchInput = document.getElementById('order-email-search');
    if (!searchInput) return;
    
    const filter = searchInput.value.toLowerCase();
    const rows = document.querySelectorAll('#order-stock-table tbody .account-row');
    
    rows.forEach(row => {
        const email = row.getAttribute('data-email') || '';
        const lineUrl = row.getAttribute('data-line-url') || '';
        if (email.includes(filter) || lineUrl.includes(filter)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function toggleCardEdit(safeAppId) {
    const viewMode = document.getElementById(`view-mode-${safeAppId}`);
    const editMode = document.getElementById(`edit-mode-${safeAppId}`);
    
    if (viewMode && editMode) {
        if (viewMode.style.display === 'none') {
            viewMode.style.display = 'flex';
            editMode.style.display = 'none';
        } else {
            viewMode.style.display = 'none';
            editMode.style.display = 'flex';
        }
    }
}

async function saveInlineCardEdit(appName, pIdx) {
    const appData = state.prices[pIdx];
    
    // Update packages
    appData.packages.forEach((pkg, pkgIdx) => {
        const nameInput = document.getElementById(`edit-pkg-name-${pIdx}-${pkgIdx}`);
        const priceInput = document.getElementById(`edit-pkg-price-${pIdx}-${pkgIdx}`);
        if (nameInput) pkg.name = nameInput.value.trim();
        if (priceInput) pkg.price = priceInput.value.trim();
    });
    
    // Update script
    const scriptInput = document.getElementById(`edit-script-${pIdx}`);
    if (scriptInput) {
        appData.script = scriptInput.value;
    }
    
    // Save to Google Sheets
    if (state.sheetUrl) {
        showToast(`☁️ กำลังบันทึกข้อมูล ${appName} ขึ้นคลาวด์...`, 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'save_prices', prices: state.prices })
            });
            const data = await response.json();
            if (data.status === 'success') {
                savePrices();
                renderPriceCards();
                
                // If the user happens to be editing in the settings tab, update it there too
                const pricesContainer = document.getElementById('settings-prices-container');
                if (pricesContainer && pricesContainer.innerHTML !== '') {
                    renderSettingsForms();
                }
                
                showToast(`💾 บันทึกโพยราคา ${appName} สำเร็จ!`, 'stock');
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Failed to sync inline edit to cloud:', error);
            showToast(`⚠️ บันทึกลงคลาวด์ล้มเหลว บันทึกเฉพาะในเครื่อง!`, 'web');
            savePrices();
            renderPriceCards();
        }
    } else {
        savePrices();
        renderPriceCards();
        showToast(`💾 บันทึกโพยราคา ${appName} ลงเครื่องสำเร็จ!`, 'stock');
    }
}

// ──────────────────────────────────────────────
// 📅 MASTER ACCOUNT EXPIRY CONTROLLER FUNCTIONS
// ──────────────────────────────────────────────

function populateMasterExpirySelectors() {
    const daySel = document.getElementById('master-expiry-day');
    const monthSel = document.getElementById('master-expiry-month');
    const yearSel = document.getElementById('master-expiry-year');
    const hourSel = document.getElementById('master-expiry-hour');
    const minuteSel = document.getElementById('master-expiry-minute');
    
    if (!daySel || !monthSel || !yearSel || !hourSel || !minuteSel) return;
    
    // Day 1-31
    daySel.innerHTML = Array.from({length: 31}, (_, i) => `<option value="${i+1}">${i+1}</option>`).join('');
    
    // Month (Thai)
    const thaiMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
    monthSel.innerHTML = thaiMonths.map((m, i) => `<option value="${i}">${m}</option>`).join('');
    
    // Year (Buddhist Era)
    const currentYear = new Date().getFullYear();
    yearSel.innerHTML = Array.from({length: 11}, (_, i) => {
        const yr = currentYear + i;
        return `<option value="${yr}">${yr + 543}</option>`;
    }).join('');
    
    // Hour 00-23
    hourSel.innerHTML = Array.from({length: 24}, (_, i) => {
        const h = String(i).padStart(2, '0');
        return `<option value="${i}">${h}</option>`;
    }).join('');
    
    // Minute 00-59
    minuteSel.innerHTML = Array.from({length: 60}, (_, i) => {
        const m = String(i).padStart(2, '0');
        return `<option value="${i}">${m}</option>`;
    }).join('');
}

function editAccountExpiryDate(email) {
    if (!email) return;
    
    // Find the first account matching this email to pre-fill existing value if any
    const match = state.accounts.find(a => String(a.email || '').toLowerCase() === String(email || '').toLowerCase());
    if (!match) return;
    
    document.getElementById('account-expiry-modal-email').value = email;
    document.getElementById('account-expiry-modal-display-email').innerText = email;
    
    populateMasterExpirySelectors();
    
    // Grab master expiry date from account_expiry or accountExpiry
    const expiry = match.account_expiry || match.accountExpiry || '';
    let targetDate = new Date();
    if (expiry) {
        const parsed = new Date(expiry);
        if (!isNaN(parsed.getTime())) {
            targetDate = parsed;
        }
    }
    
    // Set dropdown selections
    document.getElementById('master-expiry-day').value = targetDate.getDate();
    document.getElementById('master-expiry-month').value = targetDate.getMonth();
    document.getElementById('master-expiry-year').value = targetDate.getFullYear();
    document.getElementById('master-expiry-hour').value = targetDate.getHours();
    document.getElementById('master-expiry-minute').value = targetDate.getMinutes();
    
    const modal = document.getElementById('account-expiry-modal');
    modal.style.display = 'flex';
}

function closeAccountExpiryModal() {
    const modal = document.getElementById('account-expiry-modal');
    modal.style.display = 'none';
}

function setMasterPresetExpiry(days) {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    
    const daySel = document.getElementById('master-expiry-day');
    const monthSel = document.getElementById('master-expiry-month');
    const yearSel = document.getElementById('master-expiry-year');
    const hourSel = document.getElementById('master-expiry-hour');
    const minuteSel = document.getElementById('master-expiry-minute');
    
    if (daySel && monthSel && yearSel && hourSel && minuteSel) {
        daySel.value = futureDate.getDate();
        monthSel.value = futureDate.getMonth();
        yearSel.value = futureDate.getFullYear();
        hourSel.value = futureDate.getHours();
        minuteSel.value = futureDate.getMinutes();
    }
}

async function saveMasterExpiryModalSubmit() {
    const email = document.getElementById('account-expiry-modal-email').value;
    if (!email) return;
    
    const day = Number(document.getElementById('master-expiry-day').value);
    const month = Number(document.getElementById('master-expiry-month').value);
    const year = Number(document.getElementById('master-expiry-year').value);
    const hour = Number(document.getElementById('master-expiry-hour').value);
    const minute = Number(document.getElementById('master-expiry-minute').value);
    
    const expiryDate = new Date(year, month, day, hour, minute);
    const expiryStr = expiryDate.toISOString();
    
    await updateMasterAccountExpiry(email, expiryStr);
    closeAccountExpiryModal();
}

async function clearMasterExpiryInfo() {
    if (!confirm('ต้องการล้างข้อมูลวันหมดอายุของบัญชีหลักนี้ใช่หรือไม่?')) return;
    const email = document.getElementById('account-expiry-modal-email').value;
    if (!email) return;
    await updateMasterAccountExpiry(email, '');
    closeAccountExpiryModal();
}

async function updateMasterAccountExpiry(email, expiryStr) {
    if (state.sheetUrl) {
        showToast('☁️ กำลังบันทึกวันหมดอายุบัญชีหลักไปยัง Google Sheets...', 'web');
        try {
            const response = await fetch(state.sheetUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'update_master_expiry', email: email, account_expiry: expiryStr })
            });
            const data = await response.json();
            if (data.status === 'success') {
                updateMasterAccountExpiryLocal(email, expiryStr);
                showToast('📅 อัปเดตวันหมดอายุบัญชีหลักสำเร็จ!', 'stock');
            } else {
                throw new Error(data.message || 'Unknown response');
            }
        } catch (error) {
            console.error('Cloud update master expiry failed, fallback to local:', error);
            showToast('⚠️ อัปเดตวันหมดอายุคลาวด์ไม่สำเร็จ! สลับบันทึกในเครื่องแทน', 'web');
            updateMasterAccountExpiryLocal(email, expiryStr);
        }
    } else {
        updateMasterAccountExpiryLocal(email, expiryStr);
    }
}

function updateMasterAccountExpiryLocal(email, expiryStr) {
    let updated = false;
    state.accounts.forEach((acc, idx) => {
        if (String(acc.email || '').toLowerCase() === String(email || '').toLowerCase()) {
            state.accounts[idx].account_expiry = expiryStr;
            state.accounts[idx].accountExpiry = expiryStr;
            updated = true;
        }
    });
    if (updated) {
        saveAccounts();
        renderAll();
    }
}

// ──────────────────────────────────────────────
// 🧠 SMART TEXT MESSAGE PARSER FOR SUPPLIER CODES
// ──────────────────────────────────────────────

function parseRawSupplierText() {
    const rawText = document.getElementById('add-stock-raw-text').value;
    if (!rawText.trim()) {
        document.getElementById('parser-status').innerText = '';
        return;
    }
    
    const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    
    let foundEmailOrPhone = '';
    let foundPassword = '';
    let foundExpiryDate = null;
    let foundApp = '';
    
    const lowerText = rawText.toLowerCase();
    
    // Custom platform mappings and aliases
    const appAliases = {
        'netflix': 'Netflix',
        'disney': 'Disney+ Hotstar',
        'hotstar': 'Disney+ Hotstar',
        'iqiyi': 'IQIYI',
        'bilibili': 'BiliBili',
        'bibibili': 'BiliBili',
        'prime': 'Prime Video',
        'hbo': 'HBO GO',
        'youtube': 'YouTube Premium',
        'spotify': 'Spotify'
    };
    
    for (const key in appAliases) {
        if (lowerText.includes(key)) {
            const exists = state.prices.some(p => p.app.toLowerCase() === appAliases[key].toLowerCase());
            if (exists) {
                foundApp = state.prices.find(p => p.app.toLowerCase() === appAliases[key].toLowerCase()).app;
                break;
            }
        }
    }
    
    if (!foundApp) {
        for (const p of state.prices) {
            if (lowerText.includes(p.app.toLowerCase())) {
                foundApp = p.app;
                break;
            }
        }
    }
    
    if (foundApp && foundApp !== state.selectedStockApp) {
        selectStockApp(foundApp);
    }
    
    // Regular expressions
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const phoneRegex = /\b0\d{9}\b|\b0[689]\d{8}\b/;
    
    // Step 1: Find email or phone number
    let credentialLineIndex = -1;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.includes('กฎ') || line.includes('ห้าม') || line.includes('ล็อกอิน') || line.includes('เข้าสู่ระบบ')) {
            continue;
        }
        
        const emailMatch = line.match(emailRegex);
        if (emailMatch) {
            foundEmailOrPhone = emailMatch[0];
            credentialLineIndex = i;
            break;
        }
        
        const phoneMatch = line.match(phoneRegex);
        if (phoneMatch) {
            foundEmailOrPhone = phoneMatch[0];
            credentialLineIndex = i;
            break;
        }
    }
    
    // Step 2: Parse Password
    if (credentialLineIndex !== -1 && credentialLineIndex + 1 < lines.length) {
        const nextLine = lines[credentialLineIndex + 1];
        const lowerNext = nextLine.toLowerCase();
        if (!lowerNext.includes('exp') && 
            !lowerNext.includes('หมดอายุ') && 
            !lowerNext.includes('กฎ') && 
            !lowerNext.includes('ห้าม') &&
            nextLine.length < 50) {
            foundPassword = nextLine;
        }
    }
    
    if (!foundPassword) {
        for (const line of lines) {
            const lowerLine = line.toLowerCase();
            if (lowerLine.includes('pass') || line.includes('รหัส') || line.includes('พาส')) {
                const parts = line.split(/[:=\s]+/);
                for (let k = 1; k < parts.length; k++) {
                    const p = parts[k].trim();
                    if (p && p.length >= 4 && !p.includes('กฎ') && !p.includes('ห้าม') && !p.toLowerCase().includes('exp') && !p.includes('หมดอายุ')) {
                        foundPassword = p;
                        break;
                    }
                }
            }
        }
    }
    
    // Step 3: Parse Expiry Date
    for (const line of lines) {
        const lowerLine = line.toLowerCase();
        if (lowerLine.includes('exp') || lowerLine.includes('หมดอายุ')) {
            const ddmmMatch = lowerLine.match(/(?:exp|หมดอายุ)[:\-\s]*(\d{2})(\d{2})/);
            if (ddmmMatch) {
                const day = parseInt(ddmmMatch[1], 10);
                const month = parseInt(ddmmMatch[2], 10) - 1;
                if (day >= 1 && day <= 31 && month >= 0 && month <= 11) {
                    const now = new Date();
                    let year = now.getFullYear();
                    let expDate = new Date(year, month, day, 23, 59, 59);
                    if (expDate.getTime() < now.getTime() - (6 * 30 * 24 * 60 * 60 * 1000)) {
                        expDate.setFullYear(year + 1);
                    }
                    foundExpiryDate = expDate;
                    break;
                }
            }
            
            const dateMatch = lowerLine.match(/(?:exp|หมดอายุ)[:\-\s]*(\d{1,2})[/\-\.](\d{1,2})(?:[/\-\.](\d{2,4}))?/);
            if (dateMatch) {
                const day = parseInt(dateMatch[1], 10);
                const month = parseInt(dateMatch[2], 10) - 1;
                let year = dateMatch[3] ? parseInt(dateMatch[3], 10) : new Date().getFullYear();
                if (year > 2400) {
                    year -= 543;
                } else if (year < 100) {
                    year += 2000;
                }
                
                if (day >= 1 && day <= 31 && month >= 0 && month <= 11) {
                    foundExpiryDate = new Date(year, month, day, 23, 59, 59);
                    break;
                }
            }
        }
    }
    
    let parsedCount = 0;
    if (foundEmailOrPhone) {
        document.getElementById('add-stock-email').value = foundEmailOrPhone;
        parsedCount++;
    }
    if (foundPassword) {
        document.getElementById('add-stock-pass').value = foundPassword;
        parsedCount++;
    }
    if (foundExpiryDate) {
        const yyyy = foundExpiryDate.getFullYear();
        const mm = String(foundExpiryDate.getMonth() + 1).padStart(2, '0');
        const dd = String(foundExpiryDate.getDate()).padStart(2, '0');
        const hh = String(foundExpiryDate.getHours()).padStart(2, '0');
        const min = String(foundExpiryDate.getMinutes()).padStart(2, '0');
        
        document.getElementById('add-stock-account-expiry').value = `${yyyy}-${mm}-${dd}T${hh}:${min}`;
        parsedCount++;
    }
    
    if (parsedCount > 0 || foundApp) {
        let statusMsgs = [];
        if (foundApp) statusMsgs.push(`แพลตฟอร์ม (${foundApp})`);
        if (foundEmailOrPhone) statusMsgs.push('อีเมล/เบอร์');
        if (foundPassword) statusMsgs.push('รหัสผ่าน');
        if (foundExpiryDate) statusMsgs.push('วันหมดอายุบัญชีหลัก');
        document.getElementById('parser-status').innerText = `✨ ดึงข้อมูลสำเร็จ: ${statusMsgs.join(', ')}`;
    } else {
        document.getElementById('parser-status').innerText = '🔍 ไม่พบข้อมูลบัญชีที่วิเคราะห์ได้';
    }
}
