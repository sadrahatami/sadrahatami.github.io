/* ============================================================
   صدرا حاتمی — سیستم دو زبانه (فارسی / انگلیسی)
   ============================================================ */
(() => {
  "use strict";

  const DICT = {
    fa: {
      "skip": "پرش به محتوای اصلی",
      "hdr.now": "فعلاً:", "hdr.role": "متخصص IT و طراح وب",
      "hdr.loc": "مستقر در:", "hdr.locv": "ایران",
      "hdr.nav": "ناوبری:", "nav.services": "خدمات", "nav.works": "نمونه‌کارها", "nav.contact": "تماس",
      "ui.menu": "منو", "ui.menuClose": "بستن منو", "ui.sep": "،",

      "m.home": "خانه", "m.ch1": "فصل ۰۱ — سخت‌افزار", "m.ch2": "فصل ۰۲ — IT و شبکه",
      "m.ch3": "فصل ۰۳ — طراحی وب", "m.places": "جایی که کار می‌کنم", "m.comfy": "داستان کامفیوز",
      "m.services": "خدمات", "m.works": "نمونه‌کارها", "m.faq": "سوالات متداول", "m.contact": "تماس با من",

      "hero.intro": "از اسمبل سیستم و رفع مشکل سخت‌افزار تا طراحی وب‌سایت و هوش مصنوعی؛ هر چه به کامپیوتر ربط دارد — سریع، مطمئن و با قیمت منصفانه. <strong>با اسکرول، سفر را شروع کن.</strong>",
      "hero.cta": "شروع سفر",
      "hero.name": "صدرا حاتمی",

      "ui.installing": "در حال نصب:", "ui.building": "در حال ساخت:",

      "c1.k": "فصل ۰۱ — سخت‌افزار", "c1.h2": "از پیچ اول، تا روشن‌شدن",
      "c1.p": "هر سیستم یک پازل است. با اسکرول همراه شو تا کیس را تیکه‌تیکه کنار هم بگذاریم — دقیقاً همان‌طور که برای هر مشتری، قطعه‌به‌قطعه انتخاب و اسمبل می‌کنم. هر جا اسکرول را نگه داری، اسمبل همان‌جا می‌ایستد.",
      "c1.chip1": "اسمبل گیمینگ", "c1.chip2": "رندر و ادیت", "c1.chip3": "ارتقای سیستم",
      "c1.chip4": "عیب‌یابی سخت‌افزار", "c1.chip5": "کارشناسی خرید و فروش", "c1.chip6": "کابل‌منیجمنت", "c1.chip7": "اورکلاک",

      "p.floor": "شاسی و پیچ‌ها", "p.tray": "ترِی مادربرد", "p.back": "قاب پشتی", "p.mobo": "مادربرد",
      "p.cpu": "پردازنده (CPU)", "p.cooler": "خنک‌کننده CPU", "p.ram1": "رم (RAM)", "p.ram2": "رم دوم (RAM)",
      "p.gpu": "کارت گرافیک", "p.psu": "منبع تغذیه (PSU)", "p.ssd": "حافظه SSD", "p.fan1": "فن‌های جلو",
      "p.fan2": "فن دوم جلو", "p.rim": "قاب بالایی", "p.glass": "پنل شیشه‌ای", "p.rgb": "نور RGB",
      "p.ready": "✓ سیستم آماده است — پاور کن!",

      "c2.k": "فصل ۰۲ — IT و شبکه", "c2.h2": "سیستم‌هایی که هرگز نمی‌خوابند",
      "c2.p": "سرور، سوییچ، کابل و کانفیگ؛ زیرساختی که باید بی‌صدا و بی‌وقفه کار کند. با اسکرول، رک را کامل کن و سیم‌کشی شبکه را تا آخرین پورت زنده کن.",
      "c2.chip1": "نصب و راه‌اندازی", "c2.chip2": "کابل‌کشی شبکه", "c2.chip3": "پیکربندی سرور",
      "c2.chip4": "امنیت و فایروال", "c2.chip5": "بکاپ‌گیری", "c2.chip6": "پشتیبانی",

      "p.base": "سکوی رک", "p.posts": "ستون‌های رک", "p.srv1": "سرور ۱", "p.srv2": "سرور ۲",
      "p.srv3": "سرور ۳", "p.srv4": "سرور ۴", "p.switch": "سوییچ شبکه", "p.cap": "درپوش رک",
      "p.cbl1": "کابل سرور ۱", "p.cbl2": "کابل سرور ۲", "p.cbl3": "کابل سرور ۳", "p.cbl4": "کابل سرور ۴",
      "p.net": "اتصال به اینترنت", "p.live": "✓ شبکه زنده است",

      "c3.k": "فصل ۰۳ — طراحی وب", "c3.h2": "ساختن یک سایت، از هیچ",
      "c3.p": "از یک فایل خالی تا یک وب‌سایت کامل، سئوشده و واکنش‌گرا؛ خط‌به‌خط جلو می‌رویم. همین صفحه‌ای که الان می‌بینی هم دقیقاً همین‌طور ساخته شده است.",
      "c3.chip1": "HTML و CSS", "c3.chip2": "جاوااسکریپت", "c3.chip3": "رابط کاربری",
      "c3.chip4": "سئو", "c3.chip5": "واکنش‌گرا", "c3.chip6": "سرعت",

      "l3.code": "نوشتن خط‌های کد", "l3.frame": "اسکلت مرورگر", "l3.nav": "منوی سایت",
      "l3.h1": "تیتر اصلی", "l3.h2": "زیرتیتر", "l3.sub": "متن معرفی", "l3.img": "تصویر هیرو",
      "l3.cards": "کارت‌های محتوا", "l3.foot": "فوتر", "l3.badge": "امتیاز سئو و سرعت", "l3.done": "✓ سایت آماده است!",

      "c4.k": "فصل ۰۴ — جایی که کار می‌کنم", "c4.h2": "از سفارش‌های تک‌نفره تا تیم استارتاپی",
      "c4.t1": "فریلنس", "c4.p1": "سفارش‌های شخصی و کسب‌وکارهای کوچک؛ از مشاوره اولیه و انتخاب قطعات تا طراحی سایت و تحویل نهایی — مستقیم و بدون واسطه.",
      "c4.t2": "کسب‌وکارها و سازمان‌ها", "c4.p2": "پشتیبانی سیستم‌ها، راه‌اندازی شبکه و ساخت سایت‌های شرکتی؛ جایی که پایداری و واکنش سریع بیشتر از همه‌چیز اهمیت دارد.",
      "c4.t3": "استارتاپ کامفیوز", "c4.p3": "همکاری در استارتاپی که کار با هوش مصنوعی تصویری را برای همه ساده می‌کند؛ جایی که سخت‌افزار، نرم‌افزار و خلاقیت به هم می‌رسند.",

      "c5.k": "فصل ۰۵ — داستان کامفیوز", "c5.h2": "یه ایده، چند گره، یک محصول",
      "c5.l1": "همه‌چیز با یک ابزار ساده شروع شد؛ <b>ComfyUI</b>.",
      "c5.l2": "ابزاری که ساخت تصویر با هوش مصنوعی را مثل اسمبل کامپیوتر، گره‌به‌گره ممکن می‌کند — هر گره یک قطعه، هر اتصال یک سیم، هر سرهم‌بندی یک ایده.",
      "c5.l3": "ما از همین منطق استفاده کردیم: <b>هر ایده، یک سرهم‌بندی؛ هر سرهم‌بندی، یک محصول.</b>",
      "c5.l4": "روزها با کیس‌های رندر و گردهای سیم‌کشی‌شده زندگی می‌کنیم تا خروجی‌هایی بسازیم که قبلاً به یک استودیوی کامل نیاز داشتند.",
      "c5.cta": "می‌خواهی بدانی هوش مصنوعی چه می‌تواند برای کار تو بسازد؟",
      "c5.go": "از همین‌جا بپرس ←",

      "sv.k": "خدمات", "sv.h2": "از وب تا سخت‌افزار؛ همه‌چیز یک‌جا",
      "sv.p": "هر کاری که به کامپیوتر و وب ربط دارد، با کیفیت تضمینی و قیمت شفاف.",
      "sv.t1": "طراحی و ساخت وب‌سایت", "sv.p1": "لندینگ‌پیج، سایت شخصی و شرکتی؛ سریع، واکنش‌گرا و سئوشده. از ایده و طراحی تا انتشار روی دامنه اختصاصی خودت.",
      "sv.t2": "اسمبل و ارتقای کامپیوتر", "sv.p2": "اسمبل سیستم گیمینگ، رندر و کار حرفه‌ای با بهترین بازده در برابر قیمت؛ پیشنهاد لیست قطعات متناسب با بودجه‌ات.",
      "sv.t3": "عیب‌یابی و رفع اشکال", "sv.p3": "کرش، هنگ، آبی‌شدن صفحه، مشکلات ویندوز و درایورها؛ مشکل را دقیق پیدا و ریشه‌ای حل می‌کنم.",
      "sv.t4": "کارشناسی خرید و فروش", "sv.p4": "قبل از خرید یا فروش سیستم و قطعات، از قیمت واقعی بازار و سلامت تجهیزات مطمئن شو؛ مشاوره منصفانه و بدون واسطه.",
      "sv.t5": "نصب و بهینه‌سازی نرم‌افزار", "sv.p5": "نصب ویندوز و نرم‌افزارهای تخصصی، درایور کامل، بهینه‌سازی و افزایش سرعت و امنیت سیستم.",
      "sv.t6": "پشتیبانی و نگهداری", "sv.p6": "بکاپ‌گیری، به‌روزرسانی و چک دوره‌ای سیستم‌ها تا کارت همیشه بدون وقفه و دغدغه پیش برود.",

      "wk.k": "نمونه‌کارها", "wk.h2": "چند نمونه از پروژه‌های انجام‌شده",
      "wk.t1": "وب‌سایت معرفی خدمات", "wk.p1": "لندینگ‌پیج تک‌صفحه‌ای برای معرفی خدمات و دریافت سفارش؛ واکنش‌گرا و سئوشده.",
      "wk.t2": "اسمبل سیستم گیمینگ", "wk.p2": "اسمبل کامل با انتخاب قطعات متناسب با بودجه مشتری، کابل‌منیجمنت و تست فشار.",
      "wk.t3": "بهینه‌سازی و رفع مشکل سیستم", "wk.p3": "عیب‌یابی مشکلات سخت‌افزاری و نرم‌افزاری، نصب ویندوز و افزایش سرعت سیستم.",
      "tag.assemble": "اسمبل", "tag.hw": "سخت‌افزار", "tag.consult": "مشاوره خرید",
      "tag.win": "ویندوز", "tag.debug": "عیب‌یابی", "tag.optimize": "بهینه‌سازی",

      "fq.k": "سوالات متداول", "fq.h2": "هر سوالی داری، جوابش اینجاست",
      "fq.q1": "هزینه طراحی سایت چقدر است؟",
      "fq.a1": "قیمت هر سایت به نوع پروژه (شخصی، شرکتی، فروشگاهی)، تعداد صفحات و امکانات موردنیاز بستگی دارد. پس از یک مشاوره رایگان و بررسی نیاز شما، قیمت دقیق و زمان تحویل اعلام می‌شود.",
      "fq.q2": "برای خرید یا اسمبل کامپیوتر چطور مشاوره بگیرم؟",
      "fq.a2": "کافی است بودجه و کاربرد موردنظر (گیم، رندر، ادیت، اداری یا دیگر کاربردها) را از طریق واتساپ، تلگرام یا فرم همین صفحه اعلام کنید؛ لیست قطعات پیشنهادی با بهترین قیمت بازار برایتان ارسال می‌شود.",
      "fq.q3": "خدمات به‌صورت حضوری است یا غیرحضوری؟",
      "fq.a3": "بیشتر سرویس‌ها مثل طراحی سایت، نصب نرم‌افزار و عیب‌یابی به‌صورت غیرحضوری و آنلاین انجام می‌شوند؛ سرویس‌های سخت‌افزاری مثل اسمبل و تعمیر، حسب توافق حضوری انجام می‌شود.",
      "fq.q4": "چطور می‌توانم سفارش بدهم؟",
      "fq.a4": "از طریق شماره تماس، واتساپ، تلگرام یا فرم سفارش همین صفحه درخواست خود را ثبت کنید؛ در کمترین زمان پاسخ داده می‌شود و کار آغاز می‌گردد.",
      "fq.q5": "سایت من روی هاست و دامنه خودم قرار می‌گیرد؟",
      "fq.a5": "بله؛ سایت روی هاست و دامنه اختصاصی خودتان راه‌اندازی می‌شود و تمام دسترسی‌ها به شما تحویل داده می‌شود. اگر هاست و دامنه نداشته باشید، در انتخاب و راه‌اندازی آن‌ها هم راهنمایی می‌شوید.",

      "ct.k": "تماس با من", "ct.h2": "سفارش پروژه یا مشاوره رایگان",
      "ct.p": "فرم را پر کن یا مستقیم پیام بده؛ در کمتر از چند ساعت جواب می‌گیری.",
      "ct.call": "تماس مستقیم", "ct.wa": "واتساپ", "ct.tg": "تلگرام", "ct.ig": "اینستاگرام", "ct.mail": "ایمیل",
      "ct.phone": "۰۹۱۲ ۰۰۰ ۰۰۰۰", "ct.hours": "پاسخ‌گویی: همه‌روزه، ۹ صبح تا ۱۱ شب",
      "f.name": "نام و نام خانوادگی", "f.nameph": "مثلاً: علی محمدی",
      "f.phone": "شماره تماس یا آی‌دی تلگرام", "f.phoneph": "مثلاً: ۰۹۱۲۰۰۰۰۰۰۰",
      "f.service": "نوع خدمت", "f.selpick": "انتخاب کنید…",
      "f.opt1": "طراحی و ساخت وب‌سایت", "f.opt2": "اسمبل و ارتقای کامپیوتر", "f.opt3": "عیب‌یابی و رفع اشکال",
      "f.opt4": "مشاوره و کارشناسی خرید و فروش", "f.opt5": "نصب و بهینه‌سازی نرم‌افزار", "f.opt6": "پشتیبانی و نگهداری", "f.opt7": "سایر",
      "f.msg": "توضیح کوتاه درباره درخواست", "f.msgph": "مثلاً: یک لندینگ‌پیج برای معرفی کسب‌وکارم می‌خواهم…",
      "f.send": "ارسال درخواست", "f.note": "با ارسال این فرم، درخواستت مستقیم برای من ارسال می‌شود.",
      "form.alert": "فرم هنوز به سرویس ارسال وصل نشده است.\nشناسه Formspree را در index.html جایگزین YOUR_FORM_ID کنید،\nیا در این میان از واتساپ/تلگرام پیام بدهید.",

      "ft.about": "سایت شخصی صدرا حاتمی — متخصص IT، طراح وب‌سایت و کارشناس کامپیوتر. سفارش آنلاین، مشاوره رایگان.",
      "ft.travel": "سفر", "ft.services": "خدمات", "ft.rights": "© ۱۴۰۵ صدرا حاتمی — تمامی حقوق محفوظ است.",
      "ft.made": "طراحی و توسعه: صدرا حاتمی",

      "ui.chapter": "فصل {n} از {t}",
      "ui.top": "بازگشت به بالا", "ui.wa": "گفتگو در واتساپ",
    },

    en: {
      "skip": "Skip to main content",
      "hdr.now": "Currently:", "hdr.role": "IT Specialist & Web Designer",
      "hdr.loc": "Based in:", "hdr.locv": "Iran",
      "hdr.nav": "Navigation:", "nav.services": "Services", "nav.works": "Work", "nav.contact": "Contact",
      "ui.menu": "Menu", "ui.menuClose": "Close menu", "ui.sep": ",",

      "m.home": "Home", "m.ch1": "Chapter 01 — Hardware", "m.ch2": "Chapter 02 — IT & Network",
      "m.ch3": "Chapter 03 — Web Design", "m.places": "Where I Work", "m.comfy": "The ComfyUI Story",
      "m.services": "Services", "m.works": "Selected Work", "m.faq": "FAQ", "m.contact": "Contact",

      "hero.intro": "From PC building and hardware troubleshooting to web design and AI — everything computers, done fast, reliably and fairly priced. <strong>Scroll to start the journey.</strong>",
      "hero.cta": "Start the journey",
      "hero.name": "Sadra Hatami",

      "ui.installing": "Now installing:", "ui.building": "Now building:",

      "c1.k": "Chapter 01 — Hardware", "c1.h2": "From the first screw, to power-on",
      "c1.p": "Every build is a puzzle. Scroll along and we'll assemble the case piece by piece — exactly how I pick and mount parts for every client, one component at a time. Stop scrolling anywhere and the build freezes right there.",
      "c1.chip1": "Gaming builds", "c1.chip2": "Render & edit", "c1.chip3": "Upgrades",
      "c1.chip4": "Hardware debugging", "c1.chip5": "Buy & sell consulting", "c1.chip6": "Cable management", "c1.chip7": "Overclocking",

      "p.floor": "Chassis & screws", "p.tray": "Motherboard tray", "p.back": "Rear frame", "p.mobo": "Motherboard",
      "p.cpu": "CPU", "p.cooler": "CPU cooler", "p.ram1": "RAM", "p.ram2": "Second RAM stick",
      "p.gpu": "Graphics card", "p.psu": "Power supply", "p.ssd": "SSD storage", "p.fan1": "Front fans",
      "p.fan2": "Second front fan", "p.rim": "Top frame", "p.glass": "Glass panel", "p.rgb": "RGB lighting",
      "p.ready": "✓ Build complete — power it on!",

      "c2.k": "Chapter 02 — IT & Network", "c2.h2": "Machines that never sleep",
      "c2.p": "Servers, switches, cables and configuration — infrastructure that has to run silently, non-stop. Scroll to complete the rack and bring the network to life, port by port.",
      "c2.chip1": "Setup & deployment", "c2.chip2": "Network cabling", "c2.chip3": "Server configuration",
      "c2.chip4": "Security & firewall", "c2.chip5": "Backups", "c2.chip6": "Support",

      "p.base": "Rack platform", "p.posts": "Rack posts", "p.srv1": "Server 1", "p.srv2": "Server 2",
      "p.srv3": "Server 3", "p.srv4": "Server 4", "p.switch": "Network switch", "p.cap": "Rack cap",
      "p.cbl1": "Server 1 cable", "p.cbl2": "Server 2 cable", "p.cbl3": "Server 3 cable", "p.cbl4": "Server 4 cable",
      "p.net": "Connecting to the internet", "p.live": "✓ Network is alive",

      "c3.k": "Chapter 03 — Web Design", "c3.h2": "Building a website out of nothing",
      "c3.p": "From an empty file to a complete, SEO-ready, responsive website — line by line. The page you are looking at right now was built exactly the same way.",
      "c3.chip1": "HTML & CSS", "c3.chip2": "JavaScript", "c3.chip3": "UI design",
      "c3.chip4": "SEO", "c3.chip5": "Responsive", "c3.chip6": "Performance",

      "l3.code": "Writing the code", "l3.frame": "Browser skeleton", "l3.nav": "Site navigation",
      "l3.h1": "Main headline", "l3.h2": "Sub-headline", "l3.sub": "Intro text", "l3.img": "Hero image",
      "l3.cards": "Content cards", "l3.foot": "Footer", "l3.badge": "SEO & speed score", "l3.done": "✓ Website ready!",

      "c4.k": "Chapter 04 — Where I Work", "c4.h2": "From solo orders to a startup team",
      "c4.t1": "Freelance", "c4.p1": "Personal and small-business orders — from early consulting and picking parts to web design and final delivery. Direct, no middlemen.",
      "c4.t2": "Businesses & Teams", "c4.p2": "System support, network setup and corporate websites — where stability and fast response matter more than anything.",
      "c4.t3": "ComfyUI Startup", "c4.p3": "Working with a startup that makes visual AI simple for everyone — where hardware, software and creativity meet.",

      "c5.k": "Chapter 05 — The ComfyUI Story", "c5.h2": "One idea, a few nodes, a product",
      "c5.l1": "It all started with one simple tool: <b>ComfyUI</b>.",
      "c5.l2": "A tool that makes AI image creation possible node by node — like building a PC: every node is a part, every wire a connection, every graph an idea.",
      "c5.l3": "We took the same logic: <b>every idea is a build, every build is a product.</b>",
      "c5.l4": "We spend our days with render rigs and wire-covered graphs, creating outputs that used to require an entire studio.",
      "c5.cta": "Want to know what AI could build for your business?",
      "c5.go": "Ask right here ←",

      "sv.k": "Services", "sv.h2": "From web to hardware — all in one place",
      "sv.p": "Anything computer or web related, with guaranteed quality and transparent pricing.",
      "sv.t1": "Web Design & Development", "sv.p1": "Landing pages, personal and corporate websites — fast, responsive and SEO-ready. From idea and design to publishing on your own domain.",
      "sv.t2": "PC Building & Upgrades", "sv.p2": "Gaming, rendering and workstation builds with the best price-to-performance; a parts list tailored to your budget.",
      "sv.t3": "Troubleshooting", "sv.p3": "Crashes, freezes, blue screens, Windows and driver issues — I find the exact cause and fix it at the root.",
      "sv.t4": "Buy & Sell Consulting", "sv.p4": "Before buying or selling a PC or parts, know the real market price and the true condition of the hardware — fair advice, no middlemen.",
      "sv.t5": "Software & Optimization", "sv.p5": "Windows and professional software installation, full drivers, tuning and boosting system speed and security.",
      "sv.t6": "Support & Maintenance", "sv.p6": "Backups, updates and periodic check-ups so your work never stops.",

      "wk.k": "Selected Work", "wk.h2": "A few of the delivered projects",
      "wk.t1": "Services Landing Page", "wk.p1": "A one-page landing for presenting services and taking orders — responsive and SEO-ready.",
      "wk.t2": "Gaming PC Build", "wk.p2": "Full build with parts chosen for the client's budget, cable management and stress testing.",
      "wk.t3": "System Tune-up & Repair", "wk.p3": "Hardware and software troubleshooting, Windows installation and a serious speed boost.",
      "tag.assemble": "Build", "tag.hw": "Hardware", "tag.consult": "Consulting",
      "tag.win": "Windows", "tag.debug": "Debugging", "tag.optimize": "Tuning",

      "fq.k": "FAQ", "fq.h2": "Every question, already answered",
      "fq.q1": "How much does a website cost?",
      "fq.a1": "It depends on the project type (personal, corporate, e-commerce), the number of pages and the features you need. After a free consultation we quote an exact price and delivery time.",
      "fq.q2": "How do I get advice on buying or building a PC?",
      "fq.a2": "Just send your budget and the intended use (gaming, rendering, editing, office…) via WhatsApp, Telegram or the form on this page — you'll get a recommended parts list with the best market prices.",
      "fq.q3": "Are the services on-site or remote?",
      "fq.a3": "Most services — web design, software installation, troubleshooting — are done remotely and online. Hardware services like building and repair are done on-site by agreement.",
      "fq.q4": "How do I place an order?",
      "fq.a4": "Send your request by phone, WhatsApp, Telegram or the order form on this page — you'll get a reply as soon as possible and the work begins.",
      "fq.q5": "Will my website run on my own host and domain?",
      "fq.a5": "Yes — your site is deployed on your own host and domain and you receive every credential. If you don't have them yet, I'll guide you through choosing and setting them up.",

      "ct.k": "Contact", "ct.h2": "Order a project or get free advice",
      "ct.p": "Fill the form or message me directly — you'll get a reply within a few hours.",
      "ct.call": "Direct call", "ct.wa": "WhatsApp", "ct.tg": "Telegram", "ct.ig": "Instagram", "ct.mail": "Email",
      "ct.phone": "+98 912 000 0000", "ct.hours": "Available: every day, 9 AM – 11 PM",
      "f.name": "Full name", "f.nameph": "e.g. Ali Mohammadi",
      "f.phone": "Phone or Telegram ID", "f.phoneph": "e.g. +98 912 000 0000",
      "f.service": "Service type", "f.selpick": "Choose one…",
      "f.opt1": "Web design & development", "f.opt2": "PC building & upgrade", "f.opt3": "Troubleshooting",
      "f.opt4": "Buy & sell consulting", "f.opt5": "Software & optimization", "f.opt6": "Support & maintenance", "f.opt7": "Other",
      "f.msg": "A short note about your request", "f.msgph": "e.g. I need a landing page for my business…",
      "f.send": "Send request", "f.note": "Sending this form delivers your request straight to me.",
      "form.alert": "The form is not connected to a mail service yet.\nReplace YOUR_FORM_ID in index.html with your Formspree ID,\nor reach out via WhatsApp/Telegram meanwhile.",

      "ft.about": "Personal website of Sadra Hatami — IT specialist, web designer and computer consultant. Online orders, free advice.",
      "ft.travel": "Journey", "ft.services": "Services", "ft.rights": "© 2026 Sadra Hatami — All rights reserved.",
      "ft.made": "Designed & developed by Sadra Hatami",

      "ui.chapter": "Chapter {n} of {t}",
      "ui.top": "Back to top", "ui.wa": "Chat on WhatsApp",
    },
  };

  let lang = "fa";
  try { lang = localStorage.getItem("lang") === "en" ? "en" : "fa"; } catch (e) { /* noop */ }

  function apply() {
    const d = DICT[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i]").forEach((el) => {
      const v = d[el.dataset.i];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i-ph]").forEach((el) => {
      const v = d[el.dataset.iPh];
      if (v != null) el.setAttribute("placeholder", v);
    });
    const btn = document.getElementById("langBtn");
    if (btn) btn.textContent = lang === "fa" ? "EN" : "فا";
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  function setLang(l) {
    if (!DICT[l]) return;
    lang = l;
    try { localStorage.setItem("lang", l); } catch (e) { /* noop */ }
    apply();
  }

  function t(key) {
    const d = DICT[lang];
    return d[key] != null ? d[key] : (DICT.fa[key] != null ? DICT.fa[key] : key);
  }
  function tpl(key, vars) {
    let s = t(key);
    for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  function fmt2(n) {
    if (lang === "fa") return "۰" + Number(n).toLocaleString("fa-IR");
    return "0" + n;
  }

  const btn = document.getElementById("langBtn");
  if (btn) btn.addEventListener("click", () => setLang(lang === "fa" ? "en" : "fa"));

  window.I18N = { apply, setLang, t, tpl, fmt2, get lang() { return lang; } };
  apply();
})();
