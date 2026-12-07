/* ============================================================
   صدرا حاتمی — سیستم دو زبانه (فارسی / انگلیسی)
   ============================================================ */
(() => {
  "use strict";

  const DICT = {
    fa: {
      "skip": "پرش به محتوای اصلی",
      "hdr.now": "در حال حاضر:", "hdr.role": "متخصص فناوری اطلاعات و طراح وب",
      "hdr.loc": "محل فعالیت:", "hdr.locv": "ایران",
      "hdr.nav": "ناوبری:", "nav.services": "خدمات", "nav.works": "نمونه‌کارها", "nav.contact": "تماس",
      "ui.menu": "منو", "ui.menuClose": "بستن منو", "ui.sep": "،",

      "m.home": "صفحهٔ اصلی", "m.ch1": "فصل ۰۱ — سخت‌افزار", "m.ch2": "فصل ۰۲ — فناوری اطلاعات و شبکه",
      "m.ch3": "فصل ۰۳ — طراحی وب", "m.places": "حوزهٔ فعالیت", "m.comfy": "داستان کامفیوز",
      "m.services": "خدمات", "m.works": "نمونه‌کارها", "m.faq": "پرسش‌های متداول", "m.contact": "تماس با من",

      "hero.intro": "خدمات این مجموعه از اسمبل سیستم و عیب‌یابی سخت‌افزار تا طراحی وب‌سایت و کاربردهای هوش مصنوعی را در بر می‌گیرد؛ با سرعت، دقت و قیمت‌گذاری منصفانه. <strong>برای مشاهدهٔ ادامه، صفحه را به پایین اسکرول کنید.</strong>",
      "hero.cta": "آغاز مسیر",
      "hero.name": "Sadra Hatami",

      "ui.installing": "در حال نصب:", "ui.building": "در حال ساخت:",

      "c1.k": "فصل ۰۱ — سخت‌افزار", "c1.h2": "از نخستین پیچ تا روشن‌شدن سیستم",
      "c1.p": "هر سیستم مجموعه‌ای از قطعات هماهنگ است. با اسکرول همراه شوید تا کیس را قطعه‌به‌قطعه در کنار هم قرار دهیم؛ دقیقاً همان روشی که برای هر مشتری، انتخاب و اسمبل قطعات انجام می‌شود. در هر نقطه که اسکرول متوقف شود، مراحل اسمبل نیز در همان مرحله متوقف می‌گردد.",
      "c1.chip1": "اسمبل سیستم گیمینگ", "c1.chip2": "رندر و تدوین", "c1.chip3": "ارتقای سیستم",
      "c1.chip4": "عیب‌یابی سخت‌افزار", "c1.chip5": "کارشناسی خرید و فروش", "c1.chip6": "مدیریت کابل‌کشی", "c1.chip7": "اورکلاک",

      "p.floor": "شاسی و پیچ‌ها", "p.tray": "سینی مادربرد", "p.back": "قاب پشتی", "p.mobo": "مادربرد",
      "p.cpu": "پردازندهٔ مرکزی (CPU)", "p.cooler": "خنک‌کنندهٔ پردازنده", "p.ram1": "حافظهٔ موقت (RAM)", "p.ram2": "ماژول دوم حافظه",
      "p.gpu": "کارت گرافیک", "p.psu": "منبع تغذیه (PSU)", "p.ssd": "حافظهٔ SSD", "p.fan1": "فن‌های جلوی کیس",
      "p.fan2": "فن دوم جلوی کیس", "p.rim": "قاب بالایی", "p.glass": "پنل شیشه‌ای", "p.rgb": "نورپردازی RGB",
      "p.ready": "✓ سیستم آمادهٔ بهره‌برداری است",

      "c2.k": "فصل ۰۲ — فناوری اطلاعات و شبکه", "c2.h2": "سیستم‌هایی که هرگز متوقف نمی‌شوند",
      "c2.p": "سرور، سوئیچ، کابل و پیکربندی؛ زیرساختی که باید بی‌صدا و بی‌وقفه فعالیت کند. با اسکرول، رک را کامل کنید و شبکه را تا آخرین پورت راه‌اندازی نمایید.",
      "c2.chip1": "نصب و راه‌اندازی", "c2.chip2": "کابل‌کشی شبکه", "c2.chip3": "پیکربندی سرور",
      "c2.chip4": "امنیت و فایروال", "c2.chip5": "پشتیبان‌گیری", "c2.chip6": "پشتیبانی",

      "p.base": "سکوی رک", "p.posts": "ستون‌های رک", "p.srv1": "سرور ۱", "p.srv2": "سرور ۲",
      "p.srv3": "سرور ۳", "p.srv4": "سرور ۴", "p.switch": "سوئیچ شبکه", "p.cap": "درپوش رک",
      "p.cbl1": "کابل سرور ۱", "p.cbl2": "کابل سرور ۲", "p.cbl3": "کابل سرور ۳", "p.cbl4": "کابل سرور ۴",
      "p.net": "اتصال به اینترنت", "p.live": "✓ شبکه در حال بهره‌برداری است",

      "c3.k": "فصل ۰۳ — طراحی وب", "c3.h2": "ساخت یک وب‌سایت از نقطهٔ صفر",
      "c3.p": "از یک فایل خالی تا یک وب‌سایت کامل، بهینه برای موتورهای جست‌وجو و سازگار با نمایشگرهای گوناگون؛ مرحله‌به‌مرحله پیش می‌رویم. همین صفحه‌ای که در حال مشاهدهٔ آن هستید نیز با همین روش ساخته شده است.",
      "c3.chip1": "HTML و CSS", "c3.chip2": "جاوااسکریپت", "c3.chip3": "رابط کاربری",
      "c3.chip4": "بهینه‌سازی موتور جست‌وجو", "c3.chip5": "سازگاری با نمایشگرها", "c3.chip6": "سرعت بارگذاری",

      "l3.code": "نگارش کدها", "l3.frame": "ساختار مرورگر", "l3.nav": "منوی سایت",
      "l3.h1": "عنوان اصلی", "l3.h2": "زیرعنوان", "l3.sub": "متن معرفی", "l3.img": "تصویر شاخص",
      "l3.cards": "کارت‌های محتوا", "l3.foot": "بخش پایانی صفحه", "l3.badge": "امتیاز سئو و سرعت",
      "l3.badgesm": "سئو و سرعت", "l3.done": "✓ وب‌سایت آمادهٔ بهره‌برداری است",

      "c4.k": "فصل ۰۴ — حوزهٔ فعالیت", "c4.h2": "از سفارش‌های فردی تا همکاری با تیم‌های استارتاپی",
      "c4.t1": "پروژه‌های مستقل", "c4.p1": "سفارش‌های شخصی و کسب‌وکارهای کوچک؛ از مشاورهٔ اولیه و انتخاب قطعات تا طراحی وب‌سایت و تحویل نهایی، به‌صورت مستقیم و بدون واسطه.",
      "c4.t2": "کسب‌وکارها و سازمان‌ها", "c4.p2": "پشتیبانی سیستم‌ها، راه‌اندازی شبکه و طراحی وب‌سایت‌های سازمانی؛ حوزه‌هایی که در آن‌ها پایداری و سرعت پاسخ‌گویی بالاترین اهمیت را دارد.",
      "c4.t3": "استارتاپ کامفیوز", "c4.p3": "همکاری با استارتاپی که استفاده از هوش مصنوعی تصویری را برای همه آسان می‌کند؛ نقطه‌ای که سخت‌افزار، نرم‌افزار و خلاقیت به هم می‌پیوندند.",

      "c5.k": "فصل ۰۵ — داستان کامفیوز", "c5.h2": "یک ایده، چند گره، یک محصول",
      "c5.l1": "آغاز ماجرا با یک ابزار ساده بود: <b>ComfyUI</b>.",
      "c5.l2": "ابزاری که تولید تصویر با هوش مصنوعی را همانند اسمبل کامپیوتر، گره‌به‌گره ممکن می‌کند؛ هر گره یک قطعه، هر اتصال یک مسیر و هر ترکیب یک ایده.",
      "c5.l3": "ما نیز از همین منطق بهره گرفتیم: <b>هر ایده یک ترکیب، و هر ترکیب یک محصول.</b>",
      "c5.l4": "روزها با سیستم‌های رندر و مجموعه‌های سیم‌کشی‌شده کار می‌کنیم تا خروجی‌هایی تولید کنیم که پیش‌تر به یک استودیوی کامل نیاز داشت.",
      "c5.cta": "مایل هستید بدانید هوش مصنوعی چه امکاناتی برای کسب‌وکار شما فراهم می‌کند؟",
      "c5.go": "پرسش خود را از همین بخش ثبت کنید ←",

      "sv.k": "خدمات", "sv.h2": "از وب تا سخت‌افزار، در یک مجموعه",
      "sv.p": "تمام خدمات مرتبط با کامپیوتر و وب، با کیفیت تضمین‌شده و قیمت‌گذاری شفاف ارائه می‌شود.",
      "sv.t1": "طراحی و پیاده‌سازی وب‌سایت", "sv.p1": "صفحهٔ فرود، وب‌سایت شخصی و سازمانی؛ سریع، سازگار با نمایشگرها و بهینه برای موتورهای جست‌وجو. از ایده و طراحی تا انتشار روی دامنهٔ اختصاصی شما.",
      "sv.t2": "اسمبل و ارتقای کامپیوتر", "sv.p2": "اسمبل سیستم‌های گیمینگ، رندر و کاربری حرفه‌ای با بهترین بازده نسبت به قیمت؛ ارائهٔ فهرست قطعات متناسب با بودجهٔ شما.",
      "sv.t3": "عیب‌یابی و رفع اشکال", "sv.p3": "توقف ناگهانی، کندی، صفحهٔ آبی، مشکلات ویندوز و درایورها؛ عیب‌یابی دقیق و رفع ریشه‌ای مشکل.",
      "sv.t4": "کارشناسی خرید و فروش", "sv.p4": "پیش از خرید یا فروش سیستم و قطعات، از قیمت واقعی بازار و سلامت تجهیزات اطمینان حاصل کنید؛ مشاورهٔ منصفانه و بدون واسطه.",
      "sv.t5": "نصب و بهینه‌سازی نرم‌افزار", "sv.p5": "نصب ویندوز و نرم‌افزارهای تخصصی، نصب کامل درایورها، بهینه‌سازی و افزایش سرعت و امنیت سیستم.",
      "sv.t6": "پشتیبانی و نگهداری", "sv.p6": "پشتیبان‌گیری، به‌روزرسانی و بازرسی دوره‌ای سیستم‌ها تا فعالیت شما بدون وقفه ادامه یابد.",

      "wk.k": "نمونه‌کارها", "wk.h2": "نمونه‌هایی از پروژه‌های اجراشده",
      "wk.t1": "وب‌سایت معرفی خدمات", "wk.p1": "صفحهٔ فرود تک‌صفحه‌ای برای معرفی خدمات و دریافت سفارش؛ سازگار با نمایشگرها و بهینه برای موتورهای جست‌وجو.",
      "wk.t2": "اسمبل سیستم گیمینگ", "wk.p2": "اسمبل کامل با انتخاب قطعات متناسب با بودجهٔ مشتری، مدیریت کابل‌کشی و آزمون فشار.",
      "wk.t3": "بهینه‌سازی و رفع مشکل سیستم", "wk.p3": "عیب‌یابی مشکلات سخت‌افزاری و نرم‌افزاری، نصب ویندوز و افزایش سرعت سیستم.",
      "tag.assemble": "اسمبل", "tag.hw": "سخت‌افزار", "tag.consult": "مشاورهٔ خرید",
      "tag.win": "ویندوز", "tag.debug": "عیب‌یابی", "tag.optimize": "بهینه‌سازی",

      "fq.k": "پرسش‌های متداول", "fq.h2": "پاسخ پرسش‌های متداول",
      "fq.q1": "هزینهٔ طراحی وب‌سایت چه میزان است؟",
      "fq.a1": "هزینهٔ هر وب‌سایت به نوع پروژه (شخصی، سازمانی، فروشگاهی)، تعداد صفحات و امکانات موردنیاز بستگی دارد. پس از مشاورهٔ رایگان و بررسی نیازها، قیمت دقیق و زمان تحویل اعلام می‌شود.",
      "fq.q2": "برای خرید یا اسمبل کامپیوتر چگونه مشاوره دریافت کنم؟",
      "fq.a2": "کافی است بودجه و کاربرد موردنظر (گیمینگ، رندر، تدوین، اداری یا سایر کاربردها) را از طریق واتساپ، تلگرام یا فرم همین صفحه اعلام کنید؛ فهرست قطعات پیشنهادی با مناسب‌ترین قیمت بازار برای شما ارسال می‌شود.",
      "fq.q3": "خدمات به‌صورت حضوری ارائه می‌شوند یا غیرحضوری؟",
      "fq.a3": "بیشتر خدمات مانند طراحی وب‌سایت، نصب نرم‌افزار و عیب‌یابی به‌صورت غیرحضوری و آنلاین انجام می‌شود؛ خدمات سخت‌افزاری مانند اسمبل و تعمیر، بر اساس توافق و به‌صورت حضوری ارائه می‌گردد.",
      "fq.q4": "چگونه می‌توانم سفارش خود را ثبت کنم؟",
      "fq.a4": "از طریق شمارهٔ تماس، واتساپ، تلگرام یا فرم سفارش همین صفحه درخواست خود را ثبت کنید؛ در کوتاه‌ترین زمان پاسخ داده می‌شود و اجرای کار آغاز می‌گردد.",
      "fq.q5": "وب‌سایت من روی هاست و دامنهٔ خودم راه‌اندازی می‌شود؟",
      "fq.a5": "بله؛ وب‌سایت روی هاست و دامنهٔ اختصاصی شما راه‌اندازی می‌شود و تمام دسترسی‌ها به شما تحویل داده می‌شود. در صورت نداشتن هاست و دامنه نیز در انتخاب و راه‌اندازی آن‌ها راهنمایی لازم ارائه می‌گردد.",

      "ct.k": "تماس با من", "ct.h2": "ثبت سفارش پروژه یا دریافت مشاورهٔ رایگان",
      "ct.p": "فرم زیر را تکمیل کنید یا به‌صورت مستقیم پیام دهید؛ پاسخ در کوتاه‌ترین زمان ارائه می‌شود.",
      "ct.call": "تماس مستقیم", "ct.wa": "واتساپ", "ct.tg": "تلگرام", "ct.ig": "اینستاگرام", "ct.mail": "رایانامه",
      "ct.phone": "۰۹۱۰ ۷۶۵ ۷۹۶۹", "ct.hours": "ساعات پاسخ‌گویی: همهٔ روزها، ۹ تا ۲۳",
      "f.name": "نام و نام خانوادگی", "f.nameph": "نمونه: علی محمدی",
      "f.phone": "شمارهٔ تماس یا شناسهٔ تلگرام", "f.phoneph": "نمونه: ۰۹۱۰۷۶۵۷۹۶۹",
      "f.service": "نوع خدمت", "f.selpick": "لطفاً انتخاب کنید…",
      "f.opt1": "طراحی و پیاده‌سازی وب‌سایت", "f.opt2": "اسمبل و ارتقای کامپیوتر", "f.opt3": "عیب‌یابی و رفع اشکال",
      "f.opt4": "مشاوره و کارشناسی خرید و فروش", "f.opt5": "نصب و بهینه‌سازی نرم‌افزار", "f.opt6": "پشتیبانی و نگهداری", "f.opt7": "سایر موارد",
      "f.msg": "توضیح مختصر دربارهٔ درخواست", "f.msgph": "نمونه: به یک صفحهٔ فرود برای معرفی کسب‌وکار خود نیاز دارم…",
      "f.send": "ارسال درخواست", "f.note": "با ارسال این فرم، درخواست شما مستقیماً برای اینجانب ارسال می‌شود.",
      "form.alert": "فرم هنوز به سرویس ارسال ایمیل متصل نشده است.\nشناسهٔ Formspree را در فایل index.html جایگزین YOUR_FORM_ID نمایید،\nیا در این فاصله از طریق واتساپ یا تلگرام پیام دهید.",

      "ft.about": "وب‌سایت شخصی صدرا حاتمی — متخصص فناوری اطلاعات، طراح وب‌سایت و کارشناس کامپیوتر. ثبت سفارش آنلاین و مشاورهٔ رایگان.",
      "ft.travel": "مسیر", "ft.services": "خدمات", "ft.rights": "© ۱۴۰۵ صدرا حاتمی — تمامی حقوق محفوظ است.",
      "ft.made": "طراحی و توسعه: صدرا حاتمی",

      "ui.chapter": "فصل {n} از {t}",
      "ui.top": "بازگشت به بالا", "ui.wa": "گفت‌وگو در واتساپ",
    },

    en: {
      "skip": "Skip to main content",
      "hdr.now": "Currently:", "hdr.role": "IT Specialist and Web Designer",
      "hdr.loc": "Based in:", "hdr.locv": "Iran",
      "hdr.nav": "Navigation:", "nav.services": "Services", "nav.works": "Portfolio", "nav.contact": "Contact",
      "ui.menu": "Menu", "ui.menuClose": "Close menu", "ui.sep": ",",

      "m.home": "Home", "m.ch1": "Chapter 01 — Hardware", "m.ch2": "Chapter 02 — IT and Networking",
      "m.ch3": "Chapter 03 — Web Design", "m.places": "Areas of Work", "m.comfy": "The ComfyUI Story",
      "m.services": "Services", "m.works": "Portfolio", "m.faq": "Frequently Asked Questions", "m.contact": "Contact Me",

      "hero.intro": "The services offered here range from PC assembly and hardware troubleshooting to website design and artificial intelligence applications, delivered with speed, precision and fair pricing. <strong>Please scroll down to continue.</strong>",
      "hero.cta": "Begin the journey",
      "hero.name": "Sadra Hatami",

      "ui.installing": "Now installing:", "ui.building": "Now building:",

      "c1.k": "Chapter 01 — Hardware", "c1.h2": "From the first screw to system start-up",
      "c1.p": "Every system is an assembly of coordinated components. Scroll along to place the case together, piece by piece, exactly as components are selected and assembled for each client. Wherever scrolling stops, the assembly pauses at the same stage.",
      "c1.chip1": "Gaming builds", "c1.chip2": "Rendering and editing", "c1.chip3": "System upgrades",
      "c1.chip4": "Hardware troubleshooting", "c1.chip5": "Buying and selling consultation", "c1.chip6": "Cable management", "c1.chip7": "Overclocking",

      "p.floor": "Chassis and screws", "p.tray": "Motherboard tray", "p.back": "Rear panel", "p.mobo": "Motherboard",
      "p.cpu": "Processor (CPU)", "p.cooler": "CPU cooler", "p.ram1": "Memory (RAM)", "p.ram2": "Second memory module",
      "p.gpu": "Graphics card", "p.psu": "Power supply (PSU)", "p.ssd": "SSD storage", "p.fan1": "Front fans",
      "p.fan2": "Second front fan", "p.rim": "Top panel", "p.glass": "Tempered glass panel", "p.rgb": "RGB lighting",
      "p.ready": "✓ System ready for operation",

      "c2.k": "Chapter 02 — IT and Networking", "c2.h2": "Systems that never stop",
      "c2.p": "Servers, switches, cabling and configuration — infrastructure that must operate silently and without interruption. Scroll to complete the rack and bring the network online, port by port.",
      "c2.chip1": "Installation and deployment", "c2.chip2": "Network cabling", "c2.chip3": "Server configuration",
      "c2.chip4": "Security and firewall", "c2.chip5": "Backups", "c2.chip6": "Support",

      "p.base": "Rack platform", "p.posts": "Rack posts", "p.srv1": "Server 1", "p.srv2": "Server 2",
      "p.srv3": "Server 3", "p.srv4": "Server 4", "p.switch": "Network switch", "p.cap": "Rack top cover",
      "p.cbl1": "Server 1 cable", "p.cbl2": "Server 2 cable", "p.cbl3": "Server 3 cable", "p.cbl4": "Server 4 cable",
      "p.net": "Internet connection", "p.live": "✓ Network is operational",

      "c3.k": "Chapter 03 — Web Design", "c3.h2": "Building a website from the ground up",
      "c3.p": "From an empty file to a complete website — search-engine optimised and responsive — the work proceeds step by step. The very page you are viewing was built in exactly the same way.",
      "c3.chip1": "HTML and CSS", "c3.chip2": "JavaScript", "c3.chip3": "User interface",
      "c3.chip4": "Search engine optimisation", "c3.chip5": "Responsive layout", "c3.chip6": "Loading performance",

      "l3.code": "Writing the code", "l3.frame": "Browser structure", "l3.nav": "Site navigation",
      "l3.h1": "Main heading", "l3.h2": "Subheading", "l3.sub": "Introductory text", "l3.img": "Hero image",
      "l3.cards": "Content cards", "l3.foot": "Page footer", "l3.badge": "SEO and speed score",
      "l3.badgesm": "SEO and speed", "l3.done": "✓ Website ready for publication",

      "c4.k": "Chapter 04 — Areas of Work", "c4.h2": "From individual commissions to startup teams",
      "c4.t1": "Independent projects", "c4.p1": "Personal commissions and small businesses — from initial consultation and component selection to website design and final delivery, handled directly and without intermediaries.",
      "c4.t2": "Businesses and organisations", "c4.p2": "System support, network deployment and corporate website development — environments in which stability and rapid response are of the highest importance.",
      "c4.t3": "ComfyUI Startup", "c4.p3": "Collaboration with a startup that makes visual artificial intelligence accessible to everyone — a point where hardware, software and creativity converge.",

      "c5.k": "Chapter 05 — The ComfyUI Story", "c5.h2": "One idea, several nodes, one product",
      "c5.l1": "It began with a single, simple tool: <b>ComfyUI</b>.",
      "c5.l2": "A tool that makes AI image generation possible node by node, much like assembling a computer: each node is a component, each connection a pathway and each graph an idea.",
      "c5.l3": "We applied the same logic: <b>every idea is an assembly, and every assembly is a product.</b>",
      "c5.l4": "We work with rendering systems and cabled node graphs to produce outputs that previously required a complete studio.",
      "c5.cta": "Would you like to know what artificial intelligence can offer your business?",
      "c5.go": "Submit your question here ←",

      "sv.k": "Services", "sv.h2": "From web to hardware, in a single provider",
      "sv.p": "All computer and web services, delivered with guaranteed quality and transparent pricing.",
      "sv.t1": "Website design and development", "sv.p1": "Landing pages, personal and corporate websites — fast, responsive and search-engine optimised. From concept and design to publication on your own domain.",
      "sv.t2": "Computer assembly and upgrades", "sv.p2": "Gaming, rendering and professional workstation builds with the best price-to-performance ratio; a component list matched to your budget.",
      "sv.t3": "Troubleshooting and fault resolution", "sv.p3": "Crashes, freezes, blue screens, Windows and driver issues — precise diagnosis and a permanent fix at the root cause.",
      "sv.t4": "Buying and selling consultation", "sv.p4": "Before purchasing or selling a system or components, verify current market prices and the condition of the hardware; fair consultation without intermediaries.",
      "sv.t5": "Software installation and optimisation", "sv.p5": "Installation of Windows and professional software, complete driver setup, optimisation and improvement of system speed and security.",
      "sv.t6": "Support and maintenance", "sv.p6": "Backups, updates and periodic inspections so that your work continues without interruption.",

      "wk.k": "Portfolio", "wk.h2": "Selected delivered projects",
      "wk.t1": "Services presentation website", "wk.p1": "A single-page landing site for presenting services and receiving orders; responsive and search-engine optimised.",
      "wk.t2": "Gaming PC build", "wk.p2": "A complete build with components selected for the client's budget, cable management and stress testing.",
      "wk.t3": "System optimisation and repair", "wk.p3": "Hardware and software troubleshooting, Windows installation and a significant improvement in system performance.",
      "tag.assemble": "Build", "tag.hw": "Hardware", "tag.consult": "Buying advice",
      "tag.win": "Windows", "tag.debug": "Troubleshooting", "tag.optimize": "Optimisation",

      "fq.k": "Frequently Asked Questions", "fq.h2": "Answers to frequently asked questions",
      "fq.q1": "What is the cost of website design?",
      "fq.a1": "The cost depends on the project type (personal, corporate, e-commerce), the number of pages and the required features. Following a free consultation and a review of your requirements, an exact price and delivery schedule are provided.",
      "fq.q2": "How can I obtain advice on purchasing or assembling a computer?",
      "fq.a2": "Simply provide your budget and intended use (gaming, rendering, editing, office work or other applications) via WhatsApp, Telegram or the form on this page; a recommended component list at the best available market prices will be sent to you.",
      "fq.q3": "Are the services provided on-site or remotely?",
      "fq.a3": "Most services, including website design, software installation and troubleshooting, are provided remotely and online. Hardware services such as assembly and repair are provided on-site by prior arrangement.",
      "fq.q4": "How can I place an order?",
      "fq.a4": "Submit your request by phone, WhatsApp, Telegram or the order form on this page; a response is provided as quickly as possible and the work begins.",
      "fq.q5": "Will my website be hosted on my own hosting and domain?",
      "fq.a5": "Yes. The website is deployed on your own hosting and domain, and all access credentials are handed over to you. If you do not yet have hosting or a domain, guidance on selecting and setting them up is also provided.",

      "ct.k": "Contact", "ct.h2": "Project order or free consultation",
      "ct.p": "Complete the form below or send a message directly; a response is provided as quickly as possible.",
      "ct.call": "Direct call", "ct.wa": "WhatsApp", "ct.tg": "Telegram", "ct.ig": "Instagram", "ct.mail": "Email",
      "ct.phone": "+98 910 765 7969", "ct.hours": "Response hours: every day, 09:00 – 23:00",
      "f.name": "Full name", "f.nameph": "e.g. Ali Mohammadi",
      "f.phone": "Phone number or Telegram ID", "f.phoneph": "e.g. 09107657969",
      "f.service": "Service type", "f.selpick": "Please select…",
      "f.opt1": "Website design and development", "f.opt2": "Computer assembly and upgrade", "f.opt3": "Troubleshooting and fault resolution",
      "f.opt4": "Buying and selling consultation", "f.opt5": "Software installation and optimisation", "f.opt6": "Support and maintenance", "f.opt7": "Other",
      "f.msg": "A brief description of your request", "f.msgph": "e.g. I require a landing page to present my business…",
      "f.send": "Submit request", "f.note": "Submitting this form sends your request directly to me.",
      "form.alert": "The form is not yet connected to an email service.\nPlease replace YOUR_FORM_ID in index.html with your Formspree ID,\nor make contact via WhatsApp or Telegram in the meantime.",

      "ft.about": "The personal website of Sadra Hatami — IT specialist, web designer and computer consultant. Online ordering and free consultation.",
      "ft.travel": "Journey", "ft.services": "Services", "ft.rights": "© 2026 Sadra Hatami — All rights reserved.",
      "ft.made": "Design and development: Sadra Hatami",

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
