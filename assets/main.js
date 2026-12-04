/* ============================================================
   Salim Haddad — Editorial Index · shared behaviour + i18n
   ============================================================ */
(function(){
"use strict";

/* ---------------- i18n dictionary ---------------- */
var I18N = {
en:{
  "nav.home":"Home","nav.about":"About","nav.services":"Services","nav.work":"Work","nav.faq":"FAQ","nav.contact":"Contact",
  "hero.kicker":"Portfolio — Vol. 02 · Dubai, UAE",
  "hero.role.html":"Digital <span class=\"serif-i\">designer</span> &amp; frontend developer",
  "hero.sub":"I help startups and studios ship brands, websites and products that feel editorial, load fast and convert quietly. Currently booking new projects for Q3 2026.",
  "hero.cta1":"View selected work","hero.cta2":"Start a project",
  "stat.years":"Years of experience","stat.projects":"Projects delivered","stat.awards":"Design awards","stat.clients":"Happy clients",
  "sec.about":"About","sec.services":"Services","sec.exp":"Experience","sec.work":"Selected Work","sec.show":"Visual Showcase","sec.video":"Video & Motion","sec.testi":"Testimonials","sec.contact":"Contact",
  "about.p1":"I am <strong>Salim Haddad</strong>, a digital designer and frontend developer based in Dubai. For the past six years I have been turning fuzzy briefs into sharp, typographic interfaces for fintech, hospitality and e-commerce teams across the Gulf and Europe.",
  "about.p2":"My sweet spot sits between <strong>brand systems and buildable design</strong> — identities that survive contact with real code, and interfaces that still look considered at 360 pixels wide. When I am not pushing pixels, I am probably sketching signage or arguing about em-dashes.",
  "about.loc":"Based in","about.loc.v":"Dubai, UAE","about.spec":"Specialities","about.spec.v":"Product · Brand · Web","about.avail":"Availability","about.avail.v":"Booking — Q3 2026",
  "dp.title":"Design output — trailing 6 months","dp.live":"Live index","dp.n1":"Projects shipped","dp.n2":"Avg. client rating","dp.n3":"Repeat clients",
  "skills.title":"Core skills",
  "services.sub":"Six disciplines, one standard: work that reads beautifully and ships on time.",
  "svc1.t":"Brand Identity","svc1.d":"Logos, visual languages and guidelines that give young companies a grown-up voice — and the rules to keep it consistent.",
  "svc2.t":"Web Design","svc2.d":"Editorial, typography-led websites designed mobile-first and art-directed down to the last caption.",
  "svc3.t":"Frontend Development","svc3.d":"Hand-coded, accessible frontends in React and TypeScript. No page builders, no bloat — just fast, semantic code.",
  "svc4.t":"Product Design — UI/UX","svc4.d":"End-to-end app design: research, flows, wireframes and polished UI for web and mobile products.",
  "svc5.t":"Design Systems","svc5.d":"Component libraries and tokens that let whole teams design at the speed of one person.",
  "svc6.t":"Motion & Interaction","svc6.d":"Micro-interactions, scroll choreography and short-form motion that make interfaces feel alive, not noisy.",
  "price.from":"from",
  "exp1.role":"Senior Product Designer","exp1.d":"Leading design on a B2B payments platform used across the GCC; own the design system and a team of two designers.",
  "exp2.role":"UI Designer","exp2.d":"Designed marketing sites and product interfaces for retail and F&B clients; introduced the agency's first component library.",
  "exp3.role":"Freelance Designer","exp3.d":"Brand and web projects for early-stage founders — 20+ launches, mostly word of mouth.",
  "work.sub":"Nine projects, three disciplines. Select a row to read the full case study.",
  "filter.all":"All","cat.branding":"Branding","cat.web":"Web","cat.product":"Product","cat.motion":"Motion",
  "proj1.sub":"Mobile banking, redesigned end-to-end","proj2.sub":"Identity & packaging for a specialty roaster","proj3.sub":"Property search without the headache","proj4.sub":"A calmer kind of fashion e-commerce","proj5.sub":"Analytics dashboards people actually read","proj6.sub":"One identity, four restaurants","proj7.sub":"Fitness tracking with a human tone","proj8.sub":"Freight, made visible","proj9.sub":"Dark, quiet luxury for a niche perfumer",
  "show.sub":"Fragments from shipped projects — posters, screens, packaging and social kits.",
  "video.sub":"Short-form motion studies and product films. Select a poster to read about each piece.",
  "vid1.t":"Novapay — Launch Film","vid1.d":"A 30-second product film built from interface captures and type animation for the Novapay launch.",
  "vid2.t":"Kahwa — Roast Study","vid2.d":"Macro motion study of beans, steam and copper for the Kahwa Roasters brand film.",
  "vid3.t":"Velour — Seasonal Loop","vid3.d":"A looping social cutdown for Velour's autumn drop — garments, grain and one very patient model.",
  "vid4.t":"Pulseboard — Data in Motion","vid4.d":"Dashboard charts animated as a narrative: from chaos to one clear line.",
  "vid5.t":"FitTrack — Coach Spots","vid5.d":"Three 15-second coach-led spots shot on phones, finished with bold type overlays.",
  "vid6.t":"Ambre Noir — Ingredient Film","vid6.d":"Slow cinema for a perfume launch: amber, smoke and black glass.",
  "testi1.q":"Salim took a brief that was mostly vibes and turned it into a product our users describe as 'the calm one'. Our activation rate jumped within a quarter — and the design system still carries every feature we have shipped since.",
  "testi1.role":"Product Manager, fintech (fictional)","testi2.q":"He rebuilt our brand and site in six weeks and suddenly wholesale buyers started taking us seriously. The packaging alone paid for the project.",
  "testi2.role":"Founder, coffee brand (fictional)",
  "contact.title.html":"Let\u2019s build something <span class=\"serif-i\">great</span>",
  "contact.sub":"Tell me about your project — timelines, hopes, constraints. I reply within two working days.",
  "c.email":"Email","c.phone":"Phone / WhatsApp","c.studio":"Studio","c.studio.v":"Business Bay, Dubai, UAE",
  "form.name":"Your name","form.email":"Email address","form.subject":"Subject","form.message":"Project details",
  "form.name.ph":"e.g. Layla Haddad","form.email.ph":"you@company.com","form.subject.ph":"New brand project","form.message.ph":"Tell me about the project, timeline and budget\u2026",
  "form.send":"Send message","form.note":"The form opens your email app with everything pre-filled — no data is stored.",
  "foot.rights":"\u00A9 2026 Salim Haddad — All rights reserved.","foot.tag":"Fictional portfolio sample — Direction A \u201CEditorial Index\u201D",
  "page.services.title.html":"Services &amp; <span class=\"serif-i\">prices</span>","page.services.sub":"Transparent, fixed-fee packages. Every engagement starts with a free 30-minute discovery call.",
  "page.work.title.html":"All <span class=\"serif-i\">work</span>","page.work.sub":"The full index — nine case studies across branding, web and product design.",
  "page.faq.title.html":"Questions, <span class=\"serif-i\">answered</span>","page.faq.sub":"The things clients ask before we start. Something missing? Email me.",
  "page.privacy.title":"Privacy Policy","page.terms.title":"Terms of Service","legal.updated":"Last updated: 12 January 2026",
  "sp.per":"per project","sp.note":"Need something in between? Most projects blend two packages — ask for a tailored quote.",
  "sp1.t":"Brand Identity Package","sp1.d":"Complete identity: logo suite, colour and type system, brand guidelines and launch assets for print and social.",
  "sp2.t":"Logo & Visual Identity","sp2.d":"A focused identity sprint — primary logo, marks, palette and typography, delivered in two weeks.",
  "sp3.t":"Website Design (UI/UX)","sp3.d":"Design for a marketing site up to 8 pages: wireframes, art direction, responsive UI and developer handoff.",
  "sp4.t":"Frontend Development","sp4.d":"Pixel-faithful build of an approved design in React/TypeScript, with CMS wiring and performance budget.",
  "sp5.t":"E-commerce Design","sp5.d":"Storefront design for Shopify or WooCommerce — product pages, checkout flow and email templates.",
  "sp6.t":"Product Design (App)","sp6.d":"End-to-end app design for iOS/Android: research, UX flows, UI kit and interactive prototype.",
  "sp7.t":"Design System Build","sp7.d":"Audit, tokens and a documented component library in Figma, ready for your team to build on.",
  "sp8.t":"Motion & Interaction Design","sp8.d":"Micro-interactions, scroll animations and a short brand film — the layer that makes it feel expensive.",
  "faq.q1":"How long does a typical project take?","faq.a1":"A logo sprint takes about two weeks, a full identity four to six, and a website design-and-build six to ten depending on scope. You get a written timeline before we start — and weekly demos while we work.",
  "faq.q2":"What do you need from me to start?","faq.a2":"A short brief (I will send a one-page template), any existing brand assets, and one decision-maker I can talk to. That is genuinely it — research and strategy are part of my job, not homework for you.",
  "faq.q3":"How does payment work?","faq.a3":"Fixed-fee projects are split 40% to book, 40% at the design milestone and 20% on delivery. I invoice in USD or AED and accept bank transfer. No surprise line items — the quote is the price.",
  "faq.q4":"How many revisions are included?","faq.a4":"Two structured revision rounds per phase. In practice most clients use one — we align on direction early with moodboards and prototypes, so revisions stay small and fast.",
  "faq.q5":"Do you work with clients outside Dubai?","faq.a5":"Yes — most of my clients are remote across the Gulf, Europe and North America. I keep four overlap hours with your timezone for calls, and everything else runs async with Loom walkthroughs.",
  "faq.q6":"Can you build the site as well as design it?","faq.a6":"Yes. Frontend development is half my practice: React, TypeScript and modern CSS, with performance and accessibility budgets baked in. For larger backends I partner with developers I trust.",
  "faq.q7":"Who owns the final files and IP?","faq.a7":"You do — full IP transfers on final payment, including source files (Figma, code repository and font licences where transferable). I only ask to show the work in my portfolio.",
  "faq.q8":"What if I only need something small?","faq.a8":"Small is fine. I keep a few \u201Cstudio days\u201D each month for audits, landing pages and quick identity refreshes — email me what you need and I will tell you honestly if it fits.",
  "case.back":"All work","case.client":"Client","case.year":"Year","case.role":"Role","case.stack":"Stack",
  "case.overview":"Overview","case.challenge":"The Challenge","case.solution":"The Solution","case.results":"Results","case.next":"Next project",
  "case1.summary":"ملخص: إعادة تصميم شاملة لتطبيق نوڤاباي المصرفي — هوية أهدأ، وتدفق تحويل من ٩ خطوات إلى ٣، وارتفاع ملحوظ في تفعيل الحسابات.",
  "case2.summary":"ملخص: هوية بصرية وتغليف لمحمصة قهوة مختصة في دبي — نظام بصري دافئ رفع مبيعات الجملة وفتح أبواب مقاهٍ جديدة.",
  "case3.summary":"ملخص: منصة بحث عقاري تخلّصت من الفوضى المعتادة — خرائط أوضح وفلاتر أذكى وارتفاع في طلبات المعاينة.",
  "case4.summary":"ملخص: متجر أزياء إلكتروني بإيقاع أبطأ وأرقى — صفحات منتج تحريرية وارتفاع في قيمة الطلب المتوسطة.",
  "case5.summary":"ملخص: لوحات تحليلات تُقرأ فعلاً — إعادة بناء كاملة للواجهة ونظام مكوّنات اختصر زمن بناء التقارير.",
  "case6.summary":"ملخص: هوية واحدة مرنة لأربع مطاعم — نظام أمّ يتفرّع منه طابع خاص لكل مطعم دون أن يفقد العائلة وحدتها.",
  "case7.summary":"ملخص: تطبيق لياقة بنبرة إنسانية — تتبّع بلا شعور بالذنب، وارتفاع في الاحتفاظ بالمستخدمين بعد ٣٠ يوماً.",
  "case8.summary":"ملخص: منصة لوجستية جعلت الشحن مرئياً — خريطة حية وتنبيهات استباقية خفّضت مكالمات الدعم بشكل كبير.",
  "case9.summary":"ملخص: هوية فاخرة هادئة لدار عطور متخصصة — سواد وذهب مطفي وتغليف أصبح قطعة تُقتنى بحد ذاتها."
},
ar:{
  "nav.home":"الرئيسية","nav.about":"من أنا","nav.services":"الخدمات","nav.work":"أعمالي","nav.faq":"الأسئلة الشائعة","nav.contact":"تواصل",
  "hero.kicker":"معرض أعمال — الإصدار ٠٢ · دبي، الإمارات",
  "hero.role.html":"مصمم <span class=\"serif-i\">رقمي</span> ومطوّر واجهات أمامية",
  "hero.sub":"أساعد الشركات الناشئة والاستوديوهات على إطلاق هويات ومواقع ومنتجات بطابع تحريري، سريعة التحميل وتحوّل الزوار بهدوء. أستقبل حالياً مشاريع جديدة للربع الثالث من ٢٠٢٦.",
  "hero.cta1":"شاهد أعمالي","hero.cta2":"ابدأ مشروعك",
  "stat.years":"سنوات خبرة","stat.projects":"مشروع منجز","stat.awards":"جائزة تصميم","stat.clients":"عميل سعيد",
  "sec.about":"نبذة عني","sec.services":"الخدمات","sec.exp":"الخبرة","sec.work":"أعمال مختارة","sec.show":"المعرض البصري","sec.video":"الفيديو والموشن","sec.testi":"آراء العملاء","sec.contact":"تواصل",
  "about.p1":"أنا <strong>سليم حداد</strong>، مصمم رقمي ومطوّر واجهات مقيم في دبي. على مدى ست سنوات حوّلت موجزات غامضة إلى واجهات حادة الطابع لفرق التقنية المالية والضيافة والتجارة الإلكترونية في الخليج وأوروبا.",
  "about.p2":"نقطة قوتي تقع بين <strong>أنظمة الهوية والتصميم القابل للبناء</strong> — هويات تصمد أمام الكود الحقيقي، وواجهات تبدو مدروسة حتى على شاشة بعرض ٣٦٠ بكسل. وحين لا أحرّك البكسلات، غالباً أرسم لافتات أو أتجادل حول الشرطات الطويلة.",
  "about.loc":"مقيم في","about.loc.v":"دبي، الإمارات","about.spec":"التخصصات","about.spec.v":"منتجات · هوية · ويب","about.avail":"التوفر","about.avail.v":"متاح للحجز — الربع الثالث ٢٠٢٦",
  "dp.title":"إنتاج التصميم — آخر ٦ أشهر","dp.live":"مؤشر مباشر","dp.n1":"مشاريع منشورة","dp.n2":"متوسط تقييم العملاء","dp.n3":"عملاء متكررون",
  "skills.title":"المهارات الأساسية",
  "services.sub":"ستة تخصصات بمعيار واحد: عمل يُقرأ بجمال ويُسلَّم في وقته.",
  "svc1.t":"الهوية البصرية","svc1.d":"شعارات ولغات بصرية وأدلة استخدام تمنح الشركات الشابة صوتاً ناضجاً — وقواعد للحفاظ عليه.",
  "svc2.t":"تصميم المواقع","svc2.d":"مواقع تحريرية تقودها الطباعة، مصممة للجوال أولاً ومُخرجة فنياً حتى آخر سطر توضيحي.",
  "svc3.t":"تطوير الواجهات","svc3.d":"واجهات مبرمجة يدوياً ومتاحة للجميع بـ React وTypeScript. بلا بنّائين صفحات وبلا حشو — كود سريع وسليم فحسب.",
  "svc4.t":"تصميم المنتجات — UI/UX","svc4.d":"تصميم تطبيقات من الطرف إلى الطرف: بحث، وتدفقات، ونماذج أولية وواجهات مصقولة للويب والجوال.",
  "svc5.t":"أنظمة التصميم","svc5.d":"مكتبات مكوّنات ورموز تصميم تجعل فريقاً كاملاً يصمم بسرعة شخص واحد.",
  "svc6.t":"الموشن والتفاعل","svc6.d":"تفاعلات دقيقة وكوريغرافيا تمرير وموشن قصير يجعل الواجهات حية لا صاخبة.",
  "price.from":"يبدأ من",
  "exp1.role":"مصمم منتجات أول","exp1.d":"قيادة التصميم في منصة مدفوعات للشركات تُستخدم عبر الخليج؛ أملك نظام التصميم وفريقاً من مصممين.",
  "exp2.role":"مصمم واجهات","exp2.d":"تصميم مواقع تسويقية وواجهات منتجات لعملاء التجزئة والمطاعم؛ أدخلت أول مكتبة مكوّنات في الوكالة.",
  "exp3.role":"مصمم مستقل","exp3.d":"مشاريع هوية وويب لمؤسسين في مراحل مبكرة — أكثر من ٢٠ إطلاقاً، معظمها عبر التوصيات.",
  "work.sub":"تسعة مشاريع في ثلاثة تخصصات. اختر أي صف لقراءة دراسة الحالة كاملة.",
  "filter.all":"الكل","cat.branding":"هوية بصرية","cat.web":"ويب","cat.product":"منتجات رقمية","cat.motion":"موشن",
  "proj1.sub":"مصرفية جوال أُعيد تصميمها بالكامل","proj2.sub":"هوية وتغليف لمحمصة قهوة مختصة","proj3.sub":"بحث عقاري بلا صداع","proj4.sub":"تجارة أزياء إلكترونية بإيقاع أهدأ","proj5.sub":"لوحات تحليلات تُقرأ فعلاً","proj6.sub":"هوية واحدة لأربعة مطاعم","proj7.sub":"تتبّع لياقة بنبرة إنسانية","proj8.sub":"شحن أصبح مرئياً","proj9.sub":"فخامة داكنة هادئة لدار عطور متخصصة",
  "show.sub":"شذرات من مشاريع منشورة — ملصقات وشاشات وتغليف وأطقم سوشيال.",
  "video.sub":"دراسات موشن قصيرة وأفلام منتجات. اختر أي ملصق لقراءة نبذة عن العمل.",
  "vid1.t":"نوڤاباي — فيلم الإطلاق","vid1.d":"فيلم منتج من ٣٠ ثانية مبني من لقطات الواجهة وحركة الطباعة لإطلاق نوڤاباي.",
  "vid2.t":"قهوة — دراسة تحميص","vid2.d":"دراسة موشن ماكرو للحبوب والبخار والنحاس لفيلم هوية محمصة قهوة.",
  "vid3.t":"ڤيلور — حلقة موسمية","vid3.d":"نسخة سوشيال متكررة لإصدار ڤيلور الخريفي — ملابس وحبيبات وعارضة صبورة جداً.",
  "vid4.t":"بولس بورد — بيانات متحركة","vid4.d":"مخططات لوحة بيانات متحركة كسرد: من الفوضى إلى خط واحد واضح.",
  "vid5.t":"فيت تراك — إعلانات المدرب","vid5.d":"ثلاثة إعلانات من ١٥ ثانية بقيادة مدرب، صُوّرت بالهواتف وخُتمت بطباعة جريئة.",
  "vid6.t":"أمبر نوار — فيلم المكوّنات","vid6.d":"سينما بطيئة لإطلاق عطر: عنبر ودخان وزجاج أسود.",
  "testi1.q":"أخذ سليم موجزاً كان معظمه إحساساً وحوّله إلى منتج يصفه مستخدمونا بأنه «الهادئ». ارتفع معدل التفعيل لدينا خلال ربع واحد — ونظام التصميم ما زال يحمل كل ميزة أطلقناها منذ ذلك الحين.",
  "testi1.role":"مديرة منتج، تقنية مالية (وهمي)","testi2.q":"أعاد بناء هويتنا وموقعنا في ستة أسابيع، وفجأة بدأ مشترو الجملة يأخذوننا بجدية. التغليف وحده سدد تكلفة المشروع.",
  "testi2.role":"مؤسس، علامة قهوة (وهمي)",
  "contact.title.html":"لنبنِ شيئاً <span class=\"serif-i\">رائعاً</span>",
  "contact.sub":"حدّثني عن مشروعك — الجداول والآمال والقيود. أردّ خلال يومي عمل.",
  "c.email":"البريد الإلكتروني","c.phone":"الهاتف / واتساب","c.studio":"الاستوديو","c.studio.v":"الخليج التجاري، دبي، الإمارات",
  "form.name":"اسمك","form.email":"البريد الإلكتروني","form.subject":"الموضوع","form.message":"تفاصيل المشروع",
  "form.name.ph":"مثال: ليلى حداد","form.email.ph":"you@company.com","form.subject.ph":"مشروع هوية جديد","form.message.ph":"حدّثني عن المشروع والجدول والميزانية…",
  "form.send":"إرسال الرسالة","form.note":"يفتح النموذج تطبيق بريدك مع كل شيء مُعبّأ مسبقاً — لا تُحفظ أي بيانات.",
  "foot.rights":"\u00A9 2026 سليم حداد — جميع الحقوق محفوظة.","foot.tag":"موقع بورتفوليو وهمي نموذجي — الاتجاه A «الفهرس التحريري»",
  "page.services.title.html":"الخدمات <span class=\"serif-i\">والأسعار</span>","page.services.sub":"باقات شفافة بسعر ثابت. كل تعاون يبدأ بمكالمة استكشافية مجانية من ٣٠ دقيقة.",
  "page.work.title.html":"كل <span class=\"serif-i\">الأعمال</span>","page.work.sub":"الفهرس الكامل — تسع دراسات حالة في الهوية والويب وتصميم المنتجات.",
  "page.faq.title.html":"أسئلة <span class=\"serif-i\">وأجوبة</span>","page.faq.sub":"ما يسأله العملاء قبل أن نبدأ. ينقصك شيء؟ راسلني بالبريد.",
  "page.privacy.title":"سياسة الخصوصية","page.terms.title":"شروط الخدمة","legal.updated":"آخر تحديث: ١٢ يناير ٢٠٢٦",
  "sp.per":"للمشروع","sp.note":"تحتاج شيئاً بين الباقات؟ معظم المشاريع تمزج باقتين — اطلب عرض سعر مخصصاً.",
  "sp1.t":"باقة الهوية البصرية الكاملة","sp1.d":"هوية متكاملة: مجموعة شعارات، ونظام ألوان وطباعة، ودليل هوية وأصول إطلاق للطباعة والسوشيال.",
  "sp2.t":"الشعار والهوية البصرية","sp2.d":"سباق هوية مركّز — شعار أساسي وعلامات ولوحة ألوان وطباعة، يُسلَّم خلال أسبوعين.",
  "sp3.t":"تصميم موقع (UI/UX)","sp3.d":"تصميم موقع تسويقي حتى ٨ صفحات: هياكل أولية وإخراج فني وواجهات متجاوبة وتسليم للمطوّر.",
  "sp4.t":"تطوير الواجهات الأمامية","sp4.d":"بناء مطابق للتصميم المعتمد بـ React/TypeScript، مع ربط نظام إدارة المحتوى وميزانية أداء.",
  "sp5.t":"تصميم متجر إلكتروني","sp5.d":"تصميم واجهة متجر لـ Shopify أو WooCommerce — صفحات منتج وتدفق دفع وقوالب بريد.",
  "sp6.t":"تصميم منتج (تطبيق)","sp6.d":"تصميم تطبيق متكامل لـ iOS/Android: بحث وتدفقات تجربة ومجموعة واجهات ونموذج تفاعلي.",
  "sp7.t":"بناء نظام تصميم","sp7.d":"تدقيق ورموز ومكتبة مكوّنات موثقة في Figma، جاهزة ليبني عليها فريقك.",
  "sp8.t":"تصميم الموشن والتفاعل","sp8.d":"تفاعلات دقيقة وحركات تمرير وفيلم علامة قصير — الطبقة التي تجعل العمل يبدو فاخراً.",
  "faq.q1":"كم يستغرق المشروع المعتاد؟","faq.a1":"سباق الشعار يستغرق نحو أسبوعين، والهوية الكاملة من أربعة إلى ستة، وتصميم وبناء موقع من ستة إلى عشرة حسب النطاق. تحصل على جدول مكتوب قبل البدء — وعروض أسبوعية أثناء العمل.",
  "faq.q2":"ما الذي تحتاجه مني للبدء؟","faq.a2":"موجز قصير (سأرسل نموذجاً من صفحة واحدة)، وأي أصول هوية موجودة، وشخص واحد صاحب قرار أتواصل معه. هذا كل شيء فعلاً — البحث والاستراتيجية جزء من عملي لا واجب عليك.",
  "faq.q3":"كيف يتم الدفع؟","faq.a3":"المشاريع ثابتة السعر تُقسَّم ٤٠٪ للحجز و٤٠٪ عند محطة التصميم و٢٠٪ عند التسليم. أُصدر فواتير بالدولار أو الدرهم وأقبل التحويل البنكي. لا بنود مفاجئة — عرض السعر هو السعر.",
  "faq.q4":"كم جولة مراجعة مشمولة؟","faq.a4":"جولتا مراجعة منظمتان لكل مرحلة. عملياً يستخدم معظم العملاء جولة واحدة — نتفق على الاتجاه مبكراً بلوحات إلهام ونماذج أولية، فتبقى المراجعات صغيرة وسريعة.",
  "faq.q5":"هل تعمل مع عملاء خارج دبي؟","faq.a5":"نعم — معظم عملائي عن بُعد عبر الخليج وأوروبا وأمريكا الشمالية. أحتفظ بأربع ساعات تداخل مع منطقتك الزمنية للمكالمات، وكل شيء آخر يجري بشكل غير متزامن مع شروحات فيديو.",
  "faq.q6":"هل يمكنك بناء الموقع أيضاً لا تصميمه فقط؟","faq.a6":"نعم. تطوير الواجهات نصف ممارستي: React وTypeScript وCSS حديث، بميزانيات أداء وإتاحة مدمجة. وللخلفيات الأكبر أتعاون مع مطوّرين أثق بهم.",
  "faq.q7":"من يملك الملفات النهائية والملكية الفكرية؟","faq.a7":"أنت — تنتقل الملكية الفكرية كاملة عند الدفع النهائي، بما في ذلك ملفات المصدر (Figma ومستودع الكود وتراخيص الخطوط حيثما أمكن نقلها). أطلب فقط عرض العمل في معرض أعمالي.",
  "faq.q8":"ماذا لو احتجت شيئاً صغيراً فقط؟","faq.a8":"الصغير مرحّب به. أحتفظ ببضعة «أيام استوديو» شهرياً للتدقيقات وصفحات الهبوط وتجديدات الهوية السريعة — راسلني بما تحتاجه وسأخبرك بصراحة إن كان يناسب.",
  "case.back":"كل الأعمال","case.client":"العميل","case.year":"السنة","case.role":"الدور","case.stack":"الأدوات",
  "case.overview":"نظرة عامة","case.challenge":"التحدي","case.solution":"الحل","case.results":"النتائج","case.next":"المشروع التالي",
  "case1.summary":"ملخص: إعادة تصميم شاملة لتطبيق نوڤاباي المصرفي — هوية أهدأ، وتدفق تحويل من ٩ خطوات إلى ٣، وارتفاع ملحوظ في تفعيل الحسابات.",
  "case2.summary":"ملخص: هوية بصرية وتغليف لمحمصة قهوة مختصة في دبي — نظام بصري دافئ رفع مبيعات الجملة وفتح أبواب مقاهٍ جديدة.",
  "case3.summary":"ملخص: منصة بحث عقاري تخلّصت من الفوضى المعتادة — خرائط أوضح وفلاتر أذكى وارتفاع في طلبات المعاينة.",
  "case4.summary":"ملخص: متجر أزياء إلكتروني بإيقاع أبطأ وأرقى — صفحات منتج تحريرية وارتفاع في قيمة الطلب المتوسطة.",
  "case5.summary":"ملخص: لوحات تحليلات تُقرأ فعلاً — إعادة بناء كاملة للواجهة ونظام مكوّنات اختصر زمن بناء التقارير.",
  "case6.summary":"ملخص: هوية واحدة مرنة لأربع مطاعم — نظام أمّ يتفرّع منه طابع خاص لكل مطعم دون أن يفقد العائلة وحدتها.",
  "case7.summary":"ملخص: تطبيق لياقة بنبرة إنسانية — تتبّع بلا شعور بالذنب، وارتفاع في الاحتفاظ بالمستخدمين بعد ٣٠ يوماً.",
  "case8.summary":"ملخص: منصة لوجستية جعلت الشحن مرئياً — خريطة حية وتنبيهات استباقية خفّضت مكالمات الدعم بشكل كبير.",
  "case9.summary":"ملخص: هوية فاخرة هادئة لدار عطور متخصصة — سواد وذهب مطفي وتغليف أصبح قطعة تُقتنى بحد ذاتها."
}};

/* ---------------- language ---------------- */
var lang = "en";
try{ lang = localStorage.getItem("sh-lang") || "en"; }catch(e){}
if(lang !== "ar") lang = "en";

function applyLang(l){
  lang = l;
  var dict = I18N[l] || I18N.en;
  document.documentElement.lang = l;
  document.documentElement.dir = (l === "ar") ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var k = el.getAttribute("data-i18n");
    var v = dict[k];
    if(v === undefined) v = I18N.en[k];
    if(v !== undefined) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){
    var k = el.getAttribute("data-i18n-html");
    var v = dict[k];
    if(v === undefined) v = I18N.en[k];
    if(v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
    var k = el.getAttribute("data-i18n-ph");
    var v = dict[k];
    if(v === undefined) v = I18N.en[k];
    if(v !== undefined) el.setAttribute("placeholder", v);
  });
  document.querySelectorAll(".lang-btn").forEach(function(b){
    b.textContent = (l === "ar") ? "EN" : "\u0639\u0631\u0628\u064A";
  });
  try{ localStorage.setItem("sh-lang", l); }catch(e){}
}
document.querySelectorAll(".lang-btn").forEach(function(b){
  b.addEventListener("click", function(){ applyLang(lang === "ar" ? "en" : "ar"); });
});
applyLang(lang);

/* ---------------- mobile nav ---------------- */
var burger = document.querySelector(".burger");
var nav = document.querySelector("nav.main");
if(burger && nav){
  burger.addEventListener("click", function(){ nav.classList.toggle("open"); });
  nav.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ nav.classList.remove("open"); }); });
}

/* ---------------- active nav ---------------- */
(function(){
  var path = location.pathname;
  document.querySelectorAll("nav.main a[data-nav]").forEach(function(a){
    var key = a.getAttribute("data-nav");
    var on = false;
    if(key === "home") on = /\/(index\.html)?$/.test(path) && !/\/(work|services|faq)/.test(path);
    if(key === "services") on = path.indexOf("/services") > -1;
    if(key === "work") on = path.indexOf("/work") > -1;
    if(key === "faq") on = path.indexOf("/faq") > -1;
    if(on) a.classList.add("active");
  });
})();

/* ---------------- reveal on scroll ---------------- */
var revealEls = document.querySelectorAll(".reveal");
if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, {threshold:.12});
  revealEls.forEach(function(el){ io.observe(el); });
}else{
  revealEls.forEach(function(el){ el.classList.add("in"); });
}

/* ---------------- skill bars ---------------- */
var bars = document.querySelectorAll(".skill .bar i");
if("IntersectionObserver" in window){
  var io2 = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.style.width = en.target.getAttribute("data-w") + "%"; io2.unobserve(en.target); }
    });
  }, {threshold:.4});
  bars.forEach(function(b){ io2.observe(b); });
}else{
  bars.forEach(function(b){ b.style.width = b.getAttribute("data-w") + "%"; });
}

/* ---------------- filters ---------------- */
document.querySelectorAll("[data-filter-group]").forEach(function(group){
  var targetSel = group.getAttribute("data-filter-group");
  var target = document.querySelector(targetSel);
  if(!target) return;
  var items = target.querySelectorAll("[data-cat]");
  group.querySelectorAll(".chip-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      group.querySelectorAll(".chip-btn").forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      var shown = 0;
      items.forEach(function(it){
        var cats = (it.getAttribute("data-cat") || "").split(" ");
        var show = (f === "all" || cats.indexOf(f) > -1);
        it.classList.toggle("hidden-item", !show);
        if(show) shown++;
      });
      group.setAttribute("data-shown", shown);
    });
  });
});

/* ---------------- showcase lightbox ---------------- */
var lb = document.querySelector(".lightbox");
if(lb){
  var lbImg = lb.querySelector("img"), lbT = lb.querySelector(".lb-title"), lbC = lb.querySelector(".lb-cat");
  document.querySelectorAll(".show-item").forEach(function(item){
    item.addEventListener("click", function(){
      var img = item.querySelector("img");
      lbImg.src = img.src; lbImg.alt = img.alt;
      lbT.textContent = item.getAttribute("data-title") || "";
      var ck = "cat." + (item.getAttribute("data-catkey") || "");
      var dict = I18N[lang] || I18N.en;
      lbC.textContent = dict[ck] || I18N.en[ck] || item.getAttribute("data-catkey") || "";
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });
  function closeLb(){ lb.classList.remove("open"); document.body.style.overflow = ""; }
  lb.querySelector(".lb-close").addEventListener("click", closeLb);
  lb.addEventListener("click", function(e){ if(e.target === lb) closeLb(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeLb(); });
}

/* ---------------- video modal ---------------- */
var vm = document.querySelector(".vmodal");
if(vm){
  var vmImg = vm.querySelector("img"), vmT = vm.querySelector(".vm-title"), vmD = vm.querySelector(".vm-desc"), vmTag = vm.querySelector(".tag");
  document.querySelectorAll(".vid-card").forEach(function(card){
    card.addEventListener("click", function(){
      var img = card.querySelector("img");
      vmImg.src = img.src; vmImg.alt = img.alt;
      var vk = card.getAttribute("data-vkey") || "";
      var dict = I18N[lang] || I18N.en;
      vmT.textContent = dict[vk + ".t"] || I18N.en[vk + ".t"] || "";
      vmD.textContent = dict[vk + ".d"] || I18N.en[vk + ".d"] || "";
      vmTag.textContent = card.getAttribute("data-vtag") || "";
      vm.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });
  function closeVm(){ vm.classList.remove("open"); document.body.style.overflow = ""; }
  vm.querySelector(".vm-close").addEventListener("click", closeVm);
  vm.addEventListener("click", function(e){ if(e.target === vm) closeVm(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeVm(); });
}

/* ---------------- FAQ accordion ---------------- */
document.querySelectorAll(".faq-item").forEach(function(item){
  var q = item.querySelector(".faq-q"), a = item.querySelector(".faq-a");
  q.addEventListener("click", function(){
    var open = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach(function(o){
      o.classList.remove("open"); o.querySelector(".faq-a").style.maxHeight = "0px";
      o.querySelector(".faq-q").setAttribute("aria-expanded","false");
    });
    if(!open){
      item.classList.add("open");
      a.style.maxHeight = a.scrollHeight + "px";
      q.setAttribute("aria-expanded","true");
    }
  });
});

/* ---------------- contact form (mailto fallback) ---------------- */
var form = document.querySelector("form.contact-form");
if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var fd = new FormData(form);
    var subject = encodeURIComponent(fd.get("subject") || "New project enquiry");
    var body = encodeURIComponent(
      "Name: " + (fd.get("name") || "") + "\nEmail: " + (fd.get("email") || "") + "\n\n" + (fd.get("message") || ""));
    location.href = "mailto:hello@salimhaddad.design?subject=" + subject + "&body=" + body;
  });
}
})();
