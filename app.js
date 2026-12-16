/* ESSENGE site — language switching, channel hub, small UI behaviour */
(function () {
  "use strict";

  window.I18N = window.I18N || {};

  var LANGUAGES = [
    { code: "en",   flag: "🇺🇸", native: "English",         label: "EN",    html: "en", flagImg: "assets/flags/us.png" },
    { code: "ko",   flag: "🇰🇷", native: "한국어",          label: "KR",    html: "ko", flagImg: "assets/flags/kr.png" },
    { code: "zhCN", flag: "🇨🇳", native: "简体中文",        label: "简体",  html: "zh-Hans", flagImg: "assets/flags/cn.png" },
    { code: "zhTW", flag: "🇹🇼", native: "繁體中文",        label: "繁體",  html: "zh-Hant", flagImg: "assets/flags/tw.png" },
    { code: "ja",   flag: "🇯🇵", native: "日本語",          label: "日本語", html: "ja", flagImg: "assets/flags/jp.png" },
    { code: "th",   flag: "🇹🇭", native: "ภาษาไทย",         label: "TH",    html: "th", flagImg: "assets/flags/th.png" },
    { code: "vi",   flag: "🇻🇳", native: "Tiếng Việt",      label: "VI",    html: "vi", flagImg: "assets/flags/vn.png" },
    { code: "ms",   flag: "🇲🇾", native: "Bahasa Melayu",   label: "MS",    html: "ms", flagImg: "assets/flags/my.png" },
    { code: "es",   flag: "🇲🇽", native: "Español",         label: "ES",    html: "es", flagImg: "assets/flags/mx.png" },
    { code: "pt",   flag: "🇧🇷", native: "Português",       label: "PT",    html: "pt", flagImg: "assets/flags/br.png" }
  ];

  /* Channel hub — five tiers. Add an item and it appears on the page.
     nameKey overrides name (localised), typeKey is the small line under the name,
     descKey is the description, url null = card shown without a link (with a
     "coming soon" badge). flag = PNG under assets/flags/. */
  var CHANNEL_TIERS = [
    {
      id: "domestic",
      titleKey: "cht.domestic", descKey: "chd.domestic",
      items: [
        { name: "Coupang",          flag: "kr", store: true, typeKey: "ctype.store", descKey: "chn.d.coupang", url: null },
        { name: "NAVER SmartStore", flag: "kr", store: true, typeKey: "ctype.store", descKey: "chn.d.naver",   url: null },
        { name: "Auction",          flag: "kr", store: true, typeKey: "ctype.store", descKey: "chn.d.auction", url: null },
        { name: "Gmarket",          flag: "kr", store: true, typeKey: "ctype.store", descKey: "chn.d.gmarket", url: null }
      ]
    },
    {
      id: "global", featured: true,
      titleKey: "cht.global", descKey: "chd.global",
      items: [
        { name: "Amazon US", sub: "B0HVHVDQDZ", flag: "us", store: true, typeKey: "ctype.store", descKey: "ch5d", url: "https://www.amazon.com/dp/B0HVHVDQDZ" },
        { nameKey: "country.sg", sub: "Shopee · essenge.sg", flag: "sg", store: true, typeKey: "ctype.store", descKey: "chn.d.shopee", url: "https://shopee.sg/essenge.sg" },
        { nameKey: "country.tw", sub: "Shopee · essengewl", flag: "tw", store: true, typeKey: "ctype.store", descKey: "chn.d.shopee", url: "https://shopee.tw/essengewl" },
        { nameKey: "country.my", sub: "Shopee · essengera", flag: "my", store: true, typeKey: "ctype.store", descKey: "chn.d.shopee", url: "https://shopee.com.my/essengera" },
        { nameKey: "country.th", sub: "Shopee · essengedl", flag: "th", store: true, typeKey: "ctype.store", descKey: "chn.d.shopee", url: "https://shopee.co.th/essengedl" },
        { nameKey: "country.vn", sub: "Shopee · essengeuy", flag: "vn", store: true, typeKey: "ctype.store", descKey: "chn.d.shopee", url: "https://shopee.vn/essengeuy" },
        { nameKey: "country.ph", sub: "Shopee · essengekm", flag: "ph", store: true, typeKey: "ctype.store", descKey: "chn.d.shopee", url: "https://shopee.ph/essengekm" },
        { nameKey: "country.mx", sub: "Shopee · essengefi", flag: "mx", store: true, typeKey: "ctype.store", descKey: "chn.d.shopee", url: "https://shopee.com.mx/essengefi" },
        { nameKey: "country.br", sub: "Shopee · essengend", flag: "br", store: true, typeKey: "ctype.store", descKey: "chn.d.shopee", url: "https://shopee.com.br/essengend" }
      ]
    },
    {
      id: "media",
      titleKey: "cht.media", descKey: "chd.media",
      items: [
        { name: "ESSENGE TV", ico: "▶", typeKey: "ctype.brand", descKey: "ch1d", url: "https://www.youtube.com/@essenge" },
        { name: "Instagram",  ico: "◎", typeKey: "ctype.brand", descKey: "chn.d.instagram", url: null },
        { name: "Naver Blog", ico: "✎", typeKey: "ctype.blog",  descKey: "ch10d", url: "https://blog.naver.com/hwans77" }
      ]
    },
    {
      id: "digital",
      titleKey: "cht.digital", descKey: "chd.digital",
      items: [
        { name: "Postype", ico: "✎", typeKey: "ctype.platform", descKey: "ch7d", url: "https://www.postype.com/@essengeprofessional" },
        { name: "Kmong", ico: "✎", typeKey: "ctype.platform", descKey: "ch8d", url: "https://kmong.com/@에센지" },
        { name: "Soomgo", ico: "✎", typeKey: "ctype.platform", descKey: "ch9d", url: "https://soomgo.com/profile/users/12171736" },
        { name: "Gumroad", ico: "✎", typeKey: "ctype.platform", descKey: "chn.d.gumroad", url: "https://essengeprofessional.gumroad.com" }
      ]
    },
    {
      id: "partner",
      titleKey: "cht.partner", descKey: "chd.partner",
      items: [
        { name: "Chora Orvyn", ico: "♪", typeKey: "ctype.artist", descKey: "ch4d", url: "https://www.youtube.com/@ChoraOrvyn" },
        { name: "세종대왕 리얼 인사이트", ico: "▶", typeKey: "ctype.history", descKey: "ch3d", url: "https://www.youtube.com/channel/UCbyClanm6_6sacBmiX1NKmw" },
        { name: "깊은밤 이야기 속으로", ico: "▶", typeKey: "ctype.story", descKey: "ch2d", url: "https://www.youtube.com/@DeepNightNarrates_77" }
      ]
    }
  ];

  /* Line-up — four product categories, eight products. Tab keys and card text
     live in i18n-lineup.js (merged over the base dictionaries at start-up).
     Products without a real photo use a typographic monogram card, never a
     generated product image. */
  var LINEUP_CATS = [
    { id: "all",     tabKey: "lp.tab.all" },
    { id: "healing", tabKey: "lp.tab.healing", nameKey: "lp.c1.name", kickerKey: "lp.c1.kicker", descKey: "lp.c1.desc" },
    { id: "choco",   tabKey: "lp.tab.choco",   nameKey: "lp.c2.name", kickerKey: "lp.c2.kicker", descKey: "lp.c2.desc" },
    { id: "multi",   tabKey: "lp.tab.multi",   nameKey: "lp.c3.name", kickerKey: "lp.c3.kicker", descKey: "lp.c3.desc" },
    { id: "care",    tabKey: "lp.tab.care",    nameKey: "lp.c4.name", kickerKey: "lp.c4.kicker", descKey: "lp.c4.desc" }
  ];

  var LINEUP = [
    { cat: "healing", img: "assets/lineup/power-p.webp",              nameKey: "lp.p1.name", descKey: "lp.p1.desc", specKey: "lp.p1.spec" },
    { cat: "healing", img: "assets/lineup/soft-s.webp",               nameKey: "lp.p2.name", descKey: "lp.p2.desc", specKey: "lp.p2.spec" },
    { cat: "healing", img: "assets/lineup/recovery-r.webp",           nameKey: "lp.p3.name", descKey: "lp.p3.desc", specKey: "lp.p3.spec" },
    { cat: "choco",   img: "assets/lineup/chocolate-healing-perm.webp", nameKey: "lp.p4.name", descKey: "lp.p4.desc", specKey: "lp.p4.spec" },
    { cat: "multi",   img: "assets/lineup/g8-multi-perm.webp",        nameKey: "lp.p5.name", descKey: "lp.p5.desc", specKey: "lp.p5.spec" },
    { cat: "multi",   mono: "G7",                                     nameKey: "lp.p6.name", descKey: "lp.p6.desc", specKey: "lp.p6.spec" },
    { cat: "care",    img: "assets/lineup/silk-mask-s1.webp",         nameKey: "lp.p7.name", descKey: "lp.p7.desc", specKey: "lp.p7.spec" },
    { cat: "care",    mono: "HB",                                     nameKey: "lp.p8.name", descKey: "lp.p8.desc", specKey: "lp.p8.spec" }
  ];

  var lpState = { tab: "all" };

  /* Gallery — detail pages, classic pages, brand & catalog visuals.
     thumb/full live under assets/gallery/{thumb,full}/<key>.webp */
  var GALLERY = {
    detail: [
      { id: "ko", label: "한국어", items: [
        { f: "detail-ko-1", lang: "KR", cap: "더 이상 씻어내지 마세요 — 10초 헤어살롱 케어" },
        { f: "detail-ko-2", lang: "KR", cap: "20년 미용실 원장이 현장에서 찾은 해답" },
        { f: "detail-ko-3", lang: "KR", cap: "매일의 드라이·고데기 손상, 10초 만에 모발 보호" },
        { f: "detail-ko-4", lang: "KR", cap: "4가지 천연 추출물과 단백질 성분" },
        { f: "detail-ko-5", lang: "KR", cap: "짙은 탈색 극손상 모발 — Before & After" },
        { f: "detail-ko-6", lang: "KR", cap: "모든 웨이브펌 건조함 방지 — Before & After" },
        { f: "detail-ko-7", lang: "KR", cap: "어떤 손상 염색모발도 촉촉하고 빛나게 — Before & After" },
        { f: "detail-ko-8", lang: "KR", cap: "단 10초면 충분합니다 — 사용 방법" },
        { f: "detail-ko-9", lang: "KR", cap: "에센지 프로테인 실크 마스크 S1 — 제품 사양" }
      ] },
      { id: "en", label: "English", items: [
        { f: "detail-en-1", lang: "EN", cap: "Skip the rinse — 10-sec salon-grade care at home" },
        { f: "detail-en-2", lang: "EN", cap: "20 years behind the chair — a master stylist's answer" },
        { f: "detail-en-3", lang: "EN", cap: "Daily blow-dry & heat damage — a 10-sec shield" },
        { f: "detail-en-4", lang: "EN", cap: "Replenish lost protein with 4 natural extracts" },
        { f: "detail-en-5", lang: "EN", cap: "Over-bleached, severely dry hair — Before & After" },
        { f: "detail-en-6", lang: "EN", cap: "Dryness & tangles in permed waves — Before & After" },
        { f: "detail-en-7", lang: "EN", cap: "Color-damaged hair, hydrated & glossy — Before & After" },
        { f: "detail-en-8", lang: "EN", cap: "Just 10 seconds, once a day — how to use" },
        { f: "detail-en-9", lang: "EN", cap: "ESSENGE Protein Silk Mask S1 — product spec" }
      ] },
      { id: "zhCN", label: "简体中文", items: [
        { f: "detail-zh-1", lang: "ZH", cap: "告别冲洗 — 10秒沙龙级护发，尽在掌心" },
        { f: "detail-zh-2", lang: "ZH", cap: "20年美发沙龙院长在一线找到的答案" },
        { f: "detail-zh-3", lang: "ZH", cap: "每天吹风与夹板热损伤 — 10秒完美防护" },
        { f: "detail-zh-4", lang: "ZH", cap: "以天然植萃与护发成分充盈流失蛋白" },
        { f: "detail-zh-5", lang: "ZH", cap: "频繁漂染的重度受损干燥发 — 使用前后" },
        { f: "detail-zh-6", lang: "ZH", cap: "烫卷发告别干枯打结 — 使用前后" },
        { f: "detail-zh-7", lang: "ZH", cap: "再受损的染后发质也水润亮泽 — 使用前后" },
        { f: "detail-zh-8", lang: "ZH", cap: "只需10秒，每天一次 — 使用方法" },
        { f: "detail-zh-9", lang: "ZH", cap: "ESSENGE Protein Silk Mask S1 — 产品规格" }
      ] },
      { id: "zhTW", label: "繁體中文", items: [
        { f: "detail-zhTW-1", lang: "TW", cap: "無需再沖洗 — 10秒沙龍級奢華護髮，盡在掌心" },
        { f: "detail-zhTW-2", lang: "TW", cap: "20年美髮沙龍院長於現場實戰找到的解答" },
        { f: "detail-zhTW-3", lang: "TW", cap: "每天吹風與電棒熱損傷 — 10秒完美防護屏障" },
        { f: "detail-zhTW-4", lang: "TW", cap: "以天然植萃與護髮成分層層填滿流失秀髮蛋白" },
        { f: "detail-zhTW-5", lang: "TW", cap: "頻繁漂髮的極度受損乾燥髮 — 使用前後" },
        { f: "detail-zhTW-6", lang: "TW", cap: "燙捲髮告別乾燥糾結 — 使用前後" },
        { f: "detail-zhTW-7", lang: "TW", cap: "再受損的染後髮質也水潤亮澤 — 使用前後" },
        { f: "detail-zhTW-8", lang: "TW", cap: "只需10秒，每天一次 — 使用方法" },
        { f: "detail-zhTW-9", lang: "TW", cap: "ESSENGE Protein Silk Mask S1 — 產品規格" }
      ] },
      { id: "ja", label: "日本語", items: [
        { f: "detail-ja-1", lang: "JP", cap: "もう洗い流さない — たった10秒のサロンケア" },
        { f: "detail-ja-2", lang: "JP", cap: "歴20年の美容室オーナーが現場で見つけた答え" },
        { f: "detail-ja-3", lang: "JP", cap: "毎日のドライヤー・アイロンの熱ダメージに10秒の保護ヴェール" },
        { f: "detail-ja-4", lang: "JP", cap: "失われた髪のタンパク質を天然由来エキスと補修成分で" },
        { f: "detail-ja-5", lang: "JP", cap: "繰り返すブリーチのハイダメージ・超乾燥毛 — ビフォーアフター" },
        { f: "detail-ja-6", lang: "JP", cap: "すべてのウェーブパーマの乾燥・絡まりを防いで — ビフォーアフター" },
        { f: "detail-ja-7", lang: "JP", cap: "どんなダメージカラー毛も潤い輝くサラサラ髪へ — ビフォーアフター" },
        { f: "detail-ja-8", lang: "JP", cap: "たった10秒で十分です、毎日1回 — 使い方" },
        { f: "detail-ja-9", lang: "JP", cap: "ESSENGE Protein Silk Mask S1 — 商品仕様" }
      ] },
      { id: "th", label: "ภาษาไทย", items: [
        { f: "detail-th-1", lang: "TH", cap: "ไม่ต้องล้างออกอีกต่อไป — แค่ 10 วินาที การบำรุงระดับซาลอนในมือคุณ" },
        { f: "detail-th-2", lang: "TH", cap: "คำตอบจากประสบการณ์จริงของเจ้าของซาลอนกว่า 20 ปี" },
        { f: "detail-th-3", lang: "TH", cap: "ความร้อนจากไดร์และที่หนีบผมทุกวัน — เกราะป้องกันใน 10 วินาที" },
        { f: "detail-th-4", lang: "TH", cap: "เติมเต็มโปรตีนผมที่สูญเสียด้วยสารสกัดธรรมชาติ 4 ชนิด" },
        { f: "detail-th-5", lang: "TH", cap: "ผมฟอกสีเสียหนัก แห้งกรอบสะสม — ก่อนและหลัง" },
        { f: "detail-th-6", lang: "TH", cap: "ป้องกันลอนดัดแห้งเสียและพันกัน — ก่อนและหลัง" },
        { f: "detail-th-7", lang: "TH", cap: "ผมทำสีที่เสียแค่ไหนก็ชุ่มชื้น เงางาม — ก่อนและหลัง" },
        { f: "detail-th-8", lang: "TH", cap: "แค่ 10 วินาที วันละ 1 ครั้ง — วิธีใช้" },
        { f: "detail-th-9", lang: "TH", cap: "ESSENGE Protein Silk Mask S1 — ข้อมูลสินค้า" }
      ] },
      { id: "vi", label: "Tiếng Việt", items: [
        { f: "detail-vi-1", lang: "VI", cap: "Không cần xả lại — 10 giây chăm sóc chuẩn salon trong tay bạn" },
        { f: "detail-vi-2", lang: "VI", cap: "Lời giải từ 20 năm kinh nghiệm của viện trưởng salon tóc" },
        { f: "detail-vi-3", lang: "VI", cap: "Hư tổn do sấy và tạo kiểu mỗi ngày — lớp bảo vệ trong 10 giây" },
        { f: "detail-vi-4", lang: "VI", cap: "Bù đắp protein đã mất bằng chiết xuất thiên nhiên và dưỡng chất" },
        { f: "detail-vi-5", lang: "VI", cap: "Tóc tẩy nhiều lần hư tổn, siêu khô — Trước và sau" },
        { f: "detail-vi-6", lang: "VI", cap: "Ngăn khô xơ cho mọi mái tóc uốn — Trước và sau" },
        { f: "detail-vi-7", lang: "VI", cap: "Tóc nhuộm hư tổn cũng ẩm mượt, bóng khỏe — Trước và sau" },
        { f: "detail-vi-8", lang: "VI", cap: "Chỉ 10 giây, mỗi ngày một lần — cách dùng" },
        { f: "detail-vi-9", lang: "VI", cap: "ESSENGE Protein Silk Mask S1 — thông số sản phẩm" }
      ] },
      { id: "ms", label: "Bahasa Melayu", items: [
        { f: "detail-ms-1", lang: "MS", cap: "Tak perlu bilas lagi — 10 saat penjagaan taraf salon dalam genggaman" },
        { f: "detail-ms-2", lang: "MS", cap: "Jawapan yang ditemui di salon oleh pengasas berpengalaman 20 tahun" },
        { f: "detail-ms-3", lang: "MS", cap: "Kerosakan pengering & pelurus rambut harian — perisai dalam 10 saat" },
        { f: "detail-ms-4", lang: "MS", cap: "Lengkapkan semula protein rambut dengan ekstrak semula jadi" },
        { f: "detail-ms-5", lang: "MS", cap: "Rambut rosak teruk akibat pelunturan — Sebelum & Selepas" },
        { f: "detail-ms-6", lang: "MS", cap: "Cegah kekeringan rambut kerinting — Sebelum & Selepas" },
        { f: "detail-ms-7", lang: "MS", cap: "Rambut berwarna yang rosak tetap lembut & bersinar — Sebelum & Selepas" },
        { f: "detail-ms-8", lang: "MS", cap: "Hanya 10 saat, sekali sehari — cara penggunaan" },
        { f: "detail-ms-9", lang: "MS", cap: "ESSENGE Protein Silk Mask S1 — spesifikasi produk" }
      ] },
      { id: "es", label: "Español", items: [
        { f: "detail-es-1", lang: "ES", cap: "¡No más aclarado! — 10 seg de cuidado de salón en tus manos" },
        { f: "detail-es-2", lang: "ES", cap: "La respuesta de un estilista con 20 años de oficio" },
        { f: "detail-es-3", lang: "ES", cap: "Daño del secador y la plancha — escudo en 10 segundos" },
        { f: "detail-es-4", lang: "ES", cap: "Repón la proteína perdida con extractos naturales" },
        { f: "detail-es-5", lang: "ES", cap: "Cabello decolorado muy dañado y seco — Antes y después" },
        { f: "detail-es-6", lang: "ES", cap: "Ondas sin sequedad ni enredos — Antes y después" },
        { f: "detail-es-7", lang: "ES", cap: "Cabello teñido y dañado, hidratado y brillante — Antes y después" },
        { f: "detail-es-8", lang: "ES", cap: "Solo 10 segundos, una vez al día — cómo usar" },
        { f: "detail-es-9", lang: "ES", cap: "ESSENGE Protein Silk Mask S1 — ficha del producto" }
      ] },
      { id: "pt", label: "Português", items: [
        { f: "detail-pt-1", lang: "PT", cap: "Chega de enxaguar! — 10 seg de cuidado de salão nas suas mãos" },
        { f: "detail-pt-2", lang: "PT", cap: "A resposta de um cabeleireiro com 20 anos de prática" },
        { f: "detail-pt-3", lang: "PT", cap: "Danos do secador e da chapinha — escudo em 10 segundos" },
        { f: "detail-pt-4", lang: "PT", cap: "Reponha a proteína perdida com extratos naturais" },
        { f: "detail-pt-5", lang: "PT", cap: "Cabelo descolorido muito danificado e seco — Antes e depois" },
        { f: "detail-pt-6", lang: "PT", cap: "Ondas sem ressecamento nem nós — Antes e depois" },
        { f: "detail-pt-7", lang: "PT", cap: "Cabelo tingido e danificado, hidratado e brilhante — Antes e depois" },
        { f: "detail-pt-8", lang: "PT", cap: "Apenas 10 segundos, uma vez ao dia — como usar" },
        { f: "detail-pt-9", lang: "PT", cap: "ESSENGE Protein Silk Mask S1 — ficha do produto" }
      ] }
    ],
    classic: [
      { f: "classic-1", lang: "KR", cap: "Perfect Hair Styling — 제품 연출" },
      { f: "classic-2", lang: "KR", cap: "알로에 · 구기자 · 산수유 원물 연출" },
      { f: "classic-3", lang: "KR", cap: "4가지 천연 생약 추출물과 글리세린" },
      { f: "classic-4", lang: "KR", cap: "사용 전 · 사용 후" },
      { f: "classic-full", lang: "KR", cap: "에센지 프로테인 실크 마스크 상세페이지 — 원본 전체" }
    ],
    brand: [
      { f: "brand-1", capKey: "ing2n" },
      { f: "brand-2", capKey: "gal.capProduct" },
      { f: "brand-3", capKey: "ing3n" },
      { f: "brand-4", capKey: "gal.capProduct" },
      { f: "brand-5", capKey: "gal.capProduct" },
      { f: "print-1", lang: "KR", capKey: "gal.capCatalog" },
      { f: "print-2", lang: "KR", capKey: "gal.capCatalog" },
      { f: "print-3", lang: "KR", capKey: "gal.capPoster" },
      { f: "print-4", lang: "KR", capKey: "gal.capPoster" },
      { f: "print-5", lang: "KR", capKey: "gal.capCatalog" },
      { f: "print-6", lang: "KR", capKey: "gal.capBack" },
      { f: "print-en-1", lang: "EN", capKey: "gal.capEnCatalog" },
      { f: "print-en-2", lang: "EN", capKey: "gal.capEnCatalog" },
      { f: "print-en-3", lang: "EN", capKey: "gal.capEnCatalog" },
      { f: "print-en-4", lang: "EN", capKey: "gal.capEnCatalog" },
      { f: "print-en-5", lang: "EN", capKey: "gal.capEnCatalog" }
    ]
  };

  var TABS = [
    { id: "detail", key: "gal.tab1" },
    { id: "classic", key: "gal.tab2" },
    { id: "brand", key: "gal.tab3" }
  ];

  var galState = { tab: "detail", set: null, setAuto: true, items: [], dict: null, idx: 0 };

  var STORAGE_KEY = "essenge.lang";

  function t(dict, key) {
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return (window.I18N.en && window.I18N.en[key]) || "";
  }

  function guessLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (saved && window.I18N[saved]) return saved;
    var n = (navigator.language || "en").toLowerCase();
    if (n.indexOf("ko") === 0) return "ko";
    if (n.indexOf("ja") === 0) return "ja";
    if (n.indexOf("th") === 0) return "th";
    if (n.indexOf("vi") === 0) return "vi";
    if (n.indexOf("ms") === 0 || n.indexOf("id") === 0) return "ms";
    if (n.indexOf("es") === 0) return "es";
    if (n.indexOf("pt") === 0) return "pt";
    if (n.indexOf("zh") === 0) {
      return (n.indexOf("tw") > -1 || n.indexOf("hk") > -1 || n.indexOf("hant") > -1) ? "zhTW" : "zhCN";
    }
    return "en";
  }

  function buildLangBar() {
    var bar = document.getElementById("langbar");
    if (!bar) return;
    LANGUAGES.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lang-btn";
      b.dataset.lang = l.code;
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = '<span class="flag"><img src="' + l.flagImg + '" alt="" width="22" height="15" loading="lazy"></span>' +
                    '<span class="native">' + l.native + "</span>" +
                    '<span class="code">' + l.label + "</span>";
      b.addEventListener("click", function () { setLang(l.code); closeWelcome(true); });
      bar.appendChild(b);
    });
  }

  function channelCard(it, dict) {
    var card = document.createElement(it.url ? "a" : "div");
    card.className = "ch-card" + (it.url ? "" : " is-static") + (it.flag ? " has-flag" : "");
    if (it.url) {
      card.href = it.url;
      card.target = "_blank";
      card.rel = "noopener";
    }
    var name = it.nameKey ? t(dict, it.nameKey) : it.name;
    var badge;
    if (it.url) {
      badge = it.store
        ? '<span class="ch-badge is-buy">' + esc(t(dict, "ch.badge.buy")) + "</span>"
        : '<span class="ch-badge is-open">' + esc(t(dict, "ch.open")) + "</span>";
    } else {
      badge = '<span class="ch-badge is-soon">' + esc(t(dict, "ch.badge.soon")) + "</span>";
    }
    var mark = it.flag
      ? '<span class="ch-flag"><img src="assets/flags/' + it.flag + '.png" alt="" width="34" height="23" loading="lazy"></span>'
      : '<span class="ch-ico" aria-hidden="true">' + (it.ico || "") + "</span>";
    var sub = it.sub || t(dict, it.typeKey);
    card.innerHTML =
      '<span class="ch-card-top">' + mark + badge + "</span>" +
      '<span class="ch-name">' + esc(name) + "</span>" +
      '<span class="ch-sub">' + esc(sub) + "</span>" +
      '<span class="ch-desc">' + esc(t(dict, it.descKey)) + "</span>";
    return card;
  }

  function buildChannels(lang) {
    var host = document.getElementById("channelTiers");
    if (!host) return;
    var dict = window.I18N[lang] || window.I18N.en;
    host.innerHTML = "";
    CHANNEL_TIERS.forEach(function (tier, i) {
      var sec = document.createElement("section");
      sec.className = "ch-tier" + (tier.featured ? " is-featured" : "");
      sec.id = "ch-" + tier.id;

      var head = document.createElement("div");
      head.className = "ch-tier-head";
      head.innerHTML = '<span class="ch-tier-num">' + ("0" + (i + 1)).slice(-2) + "</span>" +
        '<h3 class="ch-tier-title">' + esc(t(dict, tier.titleKey)) + "</h3>";

      var desc = document.createElement("p");
      desc.className = "ch-tier-desc";
      desc.textContent = t(dict, tier.descKey);

      var grid = document.createElement("div");
      grid.className = "ch-grid";
      tier.items.forEach(function (it) { grid.appendChild(channelCard(it, dict)); });

      sec.appendChild(head);
      sec.appendChild(desc);
      sec.appendChild(grid);
      host.appendChild(sec);
    });
  }

  /* Channel-hub dictionaries (i18n-channels.js) are layered over the base ones. */
  function mergeChannelI18n() {
    var ext = window.I18N_CH;
    if (!ext) return;
    Object.keys(ext).forEach(function (code) {
      var base = window.I18N[code] || (window.I18N[code] = {});
      var src = ext[code] || {};
      Object.keys(src).forEach(function (k) { base[k] = src[k]; });
    });
  }

  /* Line-up dictionaries (i18n-lineup.js) are layered over the base ones too. */
  function mergeLineupI18n() {
    var ext = window.I18N_LP;
    if (!ext) return;
    Object.keys(ext).forEach(function (code) {
      var base = window.I18N[code] || (window.I18N[code] = {});
      var src = ext[code] || {};
      Object.keys(src).forEach(function (k) { base[k] = src[k]; });
    });
  }

  function lineupCat(id) {
    return LINEUP_CATS.filter(function (c) { return c.id === id; })[0] || LINEUP_CATS[0];
  }

  function buildLineup(lang) {
    var tabsEl = document.getElementById("lpTabs");
    var grid = document.getElementById("lpGrid");
    var descEl = document.getElementById("lpCatDesc");
    if (!tabsEl || !grid) return;
    var dict = window.I18N[lang] || window.I18N.en;

    tabsEl.innerHTML = "";
    LINEUP_CATS.forEach(function (cat) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lp-tab";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", lpState.tab === cat.id ? "true" : "false");
      b.textContent = t(dict, cat.tabKey);
      b.addEventListener("click", function () {
        if (lpState.tab === cat.id) return;
        lpState.tab = cat.id;
        buildLineup(document.body.getAttribute("data-lang") || "en");
      });
      tabsEl.appendChild(b);
    });

    var cur = lineupCat(lpState.tab);
    if (descEl) {
      if (cur.id === "all") {
        descEl.hidden = true;
        descEl.innerHTML = "";
      } else {
        descEl.hidden = false;
        descEl.innerHTML = '<span class="lp-cat-kicker">' + esc(t(dict, cur.kickerKey)) + "</span>" + esc(t(dict, cur.descKey));
      }
    }

    grid.innerHTML = "";
    LINEUP.filter(function (it) { return cur.id === "all" || it.cat === cur.id; }).forEach(function (it) {
      var cat = lineupCat(it.cat);
      var name = t(dict, it.nameKey);
      var chip = esc(t(dict, cat.nameKey));
      var media;
      if (it.img) {
        media = '<div class="lp-media"><img src="' + it.img + '" alt="' + esc(name) + '" width="480" height="600" loading="lazy">' +
                '<span class="lp-chip">' + chip + "</span></div>";
      } else {
        media = '<div class="lp-media is-mono"><span class="lp-chip">' + chip + "</span>" +
                '<span class="lp-mono-wrap"><img class="lp-mono-star" src="assets/star.png" alt="" width="46" height="27">' +
                '<span class="lp-mono">' + esc(it.mono) + "</span></span></div>";
      }
      var card = document.createElement("article");
      card.className = "lp-card";
      card.setAttribute("data-cat", it.cat);
      card.innerHTML = media +
        '<div class="lp-body"><h3 class="lp-name">' + esc(name) + "</h3>" +
        '<p class="lp-desc">' + esc(t(dict, it.descKey)) + "</p>" +
        '<p class="lp-spec">' + esc(t(dict, it.specKey)) + "</p></div>";
      grid.appendChild(card);
    });
  }

  function setLang(code, persist) {
    var lang = window.I18N[code] ? code : "en";
    var dict = window.I18N[lang];
    var meta = LANGUAGES.filter(function (l) { return l.code === lang; })[0] || LANGUAGES[0];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = t(dict, el.getAttribute("data-i18n"));
      if (val) el.textContent = val;
    });

    var title = t(dict, "meta.title");
    if (title) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t(dict, "meta.desc"));
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", t(dict, "meta.desc"));

    document.documentElement.lang = meta.html;
    document.body.setAttribute("data-lang", lang);

    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });

    buildChannels(lang);
    buildGallery(lang);
    buildLineup(lang);

    if (persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* Every site language has its own S1 detail-page set — pick the exact match. */
  var DETAIL_SETS = ["ko", "en", "zhCN", "zhTW", "ja", "th", "vi", "ms", "es", "pt"];
  function defaultSet(lang) {
    return DETAIL_SETS.indexOf(lang) >= 0 ? lang : "en";
  }

  function galleryItems() {
    if (galState.tab === "detail") {
      var set = GALLERY.detail.filter(function (s) { return s.id === galState.set; })[0] || GALLERY.detail[0];
      return set.items;
    }
    return GALLERY[galState.tab] || [];
  }

  function buildGallery(lang) {
    var tabsEl = document.getElementById("galTabs");
    var setsEl = document.getElementById("galSets");
    var grid = document.getElementById("galGrid");
    if (!tabsEl || !grid) return;
    var dict = window.I18N[lang] || window.I18N.en;
    galState.dict = dict;
    if (!galState.set || galState.setAuto) galState.set = defaultSet(lang);

    tabsEl.innerHTML = "";
    TABS.forEach(function (tb) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "gal-tab";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", galState.tab === tb.id ? "true" : "false");
      b.textContent = t(dict, tb.key);
      b.addEventListener("click", function () {
        galState.tab = tb.id;
        buildGallery(document.body.getAttribute("data-lang") || "en");
      });
      tabsEl.appendChild(b);
    });

    setsEl.innerHTML = "";
    if (galState.tab === "detail") {
      setsEl.hidden = false;
      GALLERY.detail.forEach(function (s) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "gal-set";
        b.textContent = s.label;
        b.setAttribute("aria-pressed", galState.set === s.id ? "true" : "false");
        b.addEventListener("click", function () {
          galState.set = s.id;
          galState.setAuto = false;
          buildGallery(document.body.getAttribute("data-lang") || "en");
        });
        setsEl.appendChild(b);
      });
    } else {
      setsEl.hidden = true;
    }

    var items = galleryItems();
    galState.items = items;
    grid.innerHTML = "";
    items.forEach(function (it, i) {
      var cap = it.capKey ? t(dict, it.capKey) : it.cap;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "gal-item";
      b.setAttribute("aria-label", t(dict, "gal.open") + ": " + cap);
      b.innerHTML =
        '<span class="gal-thumb"><img src="assets/gallery/thumb/' + it.f + '.webp" alt="' + esc(cap) + '" loading="lazy" width="560" height="746">' +
        (it.lang ? '<span class="gal-lang">' + it.lang + "</span>" : "") +
        '<span class="gal-view">' + t(dict, "gal.open") + "</span></span>" +
        '<span class="gal-cap">' + esc(cap) + "</span>";
      b.addEventListener("click", function () { openLightbox(i); });
      grid.appendChild(b);
    });
  }

  function lbEls() {
    return {
      box: document.getElementById("lightbox"),
      img: document.getElementById("lbImg"),
      cap: document.getElementById("lbCap"),
      count: document.getElementById("lbCount"),
      scroll: document.getElementById("lbScroll"),
      prev: document.getElementById("lbPrev"),
      next: document.getElementById("lbNext")
    };
  }

  function showLightbox() {
    var e = lbEls();
    var it = galState.items[galState.idx];
    if (!e.box || !it) return;
    var dict = galState.dict || window.I18N.en;
    var cap = it.capKey ? t(dict, it.capKey) : it.cap;
    e.img.src = "assets/gallery/full/" + it.f + ".webp";
    e.img.alt = cap;
    e.cap.textContent = cap;
    e.count.textContent = (galState.idx + 1) + " / " + galState.items.length;
    if (e.scroll) e.scroll.scrollTop = 0;
    var multi = galState.items.length > 1;
    if (e.prev) e.prev.hidden = !multi;
    if (e.next) e.next.hidden = !multi;
  }

  function openLightbox(i) {
    var e = lbEls();
    if (!e.box) return;
    galState.idx = i;
    showLightbox();
    e.box.hidden = false;
    document.body.classList.add("lb-open");
  }

  function closeLightbox() {
    var e = lbEls();
    if (!e.box) return;
    e.box.hidden = true;
    document.body.classList.remove("lb-open");
    if (e.img) e.img.src = "";
  }

  function stepLightbox(d) {
    if (!galState.items.length) return;
    galState.idx = (galState.idx + d + galState.items.length) % galState.items.length;
    showLightbox();
  }

  function initLightbox() {
    var e = lbEls();
    if (!e.box) return;
    e.box.querySelectorAll("[data-lb-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
    if (e.prev) e.prev.addEventListener("click", function () { stepLightbox(-1); });
    if (e.next) e.next.addEventListener("click", function () { stepLightbox(1); });
    document.addEventListener("keydown", function (ev) {
      if (e.box.hidden) return;
      if (ev.key === "Escape") closeLightbox();
      else if (ev.key === "ArrowLeft") stepLightbox(-1);
      else if (ev.key === "ArrowRight") stepLightbox(1);
    });
  }

  function initBrand() {
    document.querySelectorAll(".brand, .footer-brand").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.history && history.replaceState) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        closeWelcome(true);
      });
    });
  }

  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  function hasSavedLang() {
    try { return !!localStorage.getItem(STORAGE_KEY); } catch (e) { return false; }
  }

  function buildWelcome() {
    var modal = document.getElementById("langModal");
    var grid = document.getElementById("langModalGrid");
    if (!modal || !grid) return;
    if (grid.children.length) { modal.hidden = false; document.body.style.overflow = "hidden"; return; }

    LANGUAGES.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lang-card";
      b.dataset.lang = l.code;
      b.innerHTML = '<span class="flag"><img src="' + l.flagImg + '" alt="" width="22" height="15" loading="lazy"></span>' +
                    '<span class="native">' + l.native + "</span>" +
                    '<span class="code">' + l.label + "</span>";
      b.addEventListener("click", function () {
        setLang(l.code);
        closeWelcome(true);
      });
      grid.appendChild(b);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var first = grid.querySelector(".lang-card");
    if (first) first.focus();

    modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
      el.addEventListener("click", function () { closeWelcome(true); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeWelcome(true);
    });
  }

  function closeWelcome(persist) {
    var modal = document.getElementById("langModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (persist) {
      var current = document.body.getAttribute("data-lang") || "en";
      try { localStorage.setItem(STORAGE_KEY, current); } catch (e) {}
    }
  }

  function boot() {
    mergeChannelI18n();
    mergeLineupI18n();
    buildLangBar();
    initNav();
    initBrand();
    initLightbox();
    initReveal();
    var firstVisit = !hasSavedLang();
    setLang(guessLang(), !firstVisit);
    buildWelcome();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
