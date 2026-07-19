import type { Article, Category } from '../types'

export const CATEGORIES: Category[] = [
  {
    id: 'body',
    title: 'Tana O\'zgarishlari',
    emoji: '🌸',
    color: '#C41E3A',
    bgColor: '#FFE0E6',
    description: 'Tanangizda sodir bo\'layotgan o\'zgarishlar haqida bilib oling',
  },
  {
    id: 'period',
    title: 'Hayz haqida',
    emoji: '🩸',
    color: '#8B0000',
    bgColor: '#FFD1DB',
    description: 'Hayz sikli, og\'riqlar va mahsulotlar haqida to\'liq ma\'lumot',
  },
  {
    id: 'emotions',
    title: 'His-tuyg\'ular',
    emoji: '💭',
    color: '#A0649A',
    bgColor: '#F3E5F5',
    description: 'Kayfiyat o\'zgarishlari va his-tuyg\'ularingizni tushunish',
  },
  {
    id: 'hygiene',
    title: 'Gigiyena',
    emoji: '🧼',
    color: '#1565C0',
    bgColor: '#E3F2FD',
    description: 'Sog\'lom va toza bo\'lish uchun maslahatlar',
  },
  {
    id: 'selflove',
    title: 'O\'zingni sev',
    emoji: '❤️',
    color: '#C41E3A',
    bgColor: '#FFF0F2',
    description: 'O\'z-o\'zingni qadrlash va sog\'lom hayot kechirish',
  },
  {
    id: 'faq',
    title: 'Savol-javob',
    emoji: '❓',
    color: '#D4A017',
    bgColor: '#FFF8E1',
    description: 'Eng ko\'p so\'raladigan savollarga javoblar',
  },
]

export const ARTICLES: Article[] = [
  // ─── TANA O'ZGARISHLARI ──────────────────────────────────────────────────

  {
    id: 'birinchi-ozgarishlar',
    categoryId: 'body',
    title: 'Birinchi o\'zgarishlar',
    emoji: '🌱',
    readTime: 4,
    summary: 'O\'sish davri 9-10 yoshdan boshlanishi mumkin — bu bilish kerak bo\'lgan barcha narsalar.',
    content: `O'sish davri — bu hayotingizdagi ajoyib va tabiiy bir bosqich. Ko'p qizlar bu haqda hech kimdan eshitmagan va tana o'zgara boshlaganda qo'rqib ketishadi. Lekin siz yolg'iz emassiz — barcha qizlar bu bosqichdan o'tadi.

**O'sish davri qachon boshlanadi?**

Aksariyat qizlarda o'sish davri 9 yoshdan 13 yoshgacha boshlanadi. Ba'zilarida erta, ba'zilarida kech boshlanishi mumkin — ikkalasi ham mutlaqo normal.

**Birinchi belgilar nimalar?**

Odatda birinchi o'zgarish — ko'krakning rivojlana boshlashi. Bu birdan emas, asta-sekin sodir bo'ladi. Ko'krak sohasida qattiqroq, biroz og'riqli bo'lakcha paydo bo'lishi mumkin. Bu "ko'krak kurtagi" deb ataladi va bu mutlaqo normal.

Boshqa dastlabki belgilar:
• Qo'ltiq osti va qorintuban sohada tuklar o'sishi
• Tana o'lchamlarining o'zgarishi — songa, dumba kengayishi
• Boy tez o'sishi (tezda 5–8 sm o'sish mumkin)
• Tana hidining paydo bo'lishi
• Teriда moykina bezlarining faollashishi (akne)

**Bu nima uchun sodir bo'ladi?**

Miyangizda joylashgan gipofiz bezi gormonlar ishlab chiqara boshlaydi. Bu gormonlar butun tanangizni o'zgartirib, sizni kattalar hayotiga tayyorlaydi. Bu jarayon bir necha yil davom etadi.

**Qachon birinchi hayz keladi?**

Ko'krak rivojlana boshlaganidan taxminan 2 yil o'tib birinchi hayz kelishi mumkin. Ba'zilarida esa ko'krak rivojlanishi boshlanishidan oldinroq ham hayz kelishi mumkin.

**Eslab qoling:**

O'sish davri har bir qiz uchun alohida va o'ziga xos bo'ladi. Sinflashingizdagi boshqa qizlar siz bilan bir vaqtda o'zgarmasa, bu normal. Tanangiz o'zining ritmida rivojlanadi va bu juda yaxshi.

Agar biror narsa sizni xavotirga solsa, bu ilovadagi "Do'stim" bo'limida savol berishingiz yoki ishonchli kattaga murojaat qilishingiz mumkin.`,
    tags: ['o\'sish', 'birinchi', 'o\'zgarish', 'gormon', 'yoshlik'],
    sources: ['WHO: Adolescent health (who.int)', 'American Academy of Pediatrics — Stages of Puberty', 'NHS: Puberty (nhs.uk)'],
  },

  {
    id: 'kokrak',
    categoryId: 'body',
    title: 'Ko\'krak rivojlanishi',
    emoji: '🌺',
    readTime: 4,
    summary: 'Ko\'krak o\'zgarishlari bosqichlari va bu paytda nimalarga e\'tibor berish kerak.',
    content: `Ko'krakning rivojlanishi — o'sish davrining eng muhim bosqichlaridan biri. Bu jarayon odatda 8-13 yoshda boshlanadi va bir necha yil davom etadi.

**Ko'krak rivojlanishining bosqichlari (Tanner bosqichlari):**

🌱 **1-bosqich:** Tanner bo'yicha 1-bosqich — ko'krakda hech qanday o'zgarish yo'q (bolalik davri).

🌸 **2-bosqich:** Ko'krak uchi atrofida kichik tepalik paydo bo'ladi. Bu "ko'krak kurtagi" deb ataladi. Biroz og'riq yoki sezgirlik normal.

🌼 **3-bosqich:** Ko'krak kengayib, tepalik kattalasha boshlaydi.

🌻 **4-bosqich:** Ko'krak uchi alohida tepalik shaklini oladi.

🌹 **5-bosqich:** Kattalar ko'kragiga xos shakl shakllanadi.

**Ko'krak og'rishi normal-mi?**

Ha, ko'krak rivojlanishi davrida og'riq, sezgirlik yoki g'alati his bo'lishi mumkin. Bu ko'krak to'qimasi o'sib, kengayayotgani tufayli sodir bo'ladi. Davra ko'ylagidan oldinroq sport sutyen kiyish yordam beradi.

**Ikki ko'krak bir xil bo'lmasligi mumkin-mi?**

Albatta! Ko'pchilik qizlarda bir ko'krak ikkinchisidan biroz katta bo'ladi. Bu mutlaqo normal va vaqt o'tishi bilan farq kamayadi.

**Sutyen qachon kiyish kerak?**

Bunga majbur qiluvchi qoida yo'q. Ko'kraklaringiz sport paytida yoki harakatda noqulay hissiyot bersa, yengil sport sutyeni kiyishni boshlashingiz mumkin. Ona yoki ishonchli katta ayol bilan birga do'konga borib, o'lchamingizni aniqlashtirish yaxshi bo'ladi.

**Qachon shifokorga murojaat qilish kerak?**

Agar bir ko'krakda qattiqlashgan bo'lak paydo bo'lsa, ko'krakdan suyuqlik chiqsa yoki kuchli og'riq bo'lsa, shifokorga ko'rinish tavsiya etiladi.`,
    tags: ['ko\'krak', 'rivojlanish', 'sutyen', 'o\'sish', 'bosqich'],
    sources: ['Planned Parenthood — Breast Development', 'NHS: Breast changes in girls (nhs.uk)', 'American Academy of Pediatrics — Tanner Stages'],
  },

  {
    id: 'soch-osishi',
    categoryId: 'body',
    title: 'Tana tukchasi o\'sishi',
    emoji: '✨',
    readTime: 3,
    summary: 'Qo\'ltiq osti va boshqa joylarda tuk o\'sishi — bu nima, nima qilish kerak.',
    content: `O'sish davrida tanangizning turli joylarida tuklar o'sa boshlaydi. Bu gormonlarning ta'siri bo'lib, mutlaqo tabiiy jarayon.

**Qayerda tuklar o'sadi?**

• **Qov sohasi** — birinchi tuklar odatda qo'ltiq ostida emas, balki bu yerda paydo bo'ladi
• **Qo'ltiq osti** — biroz keyinroq o'sa boshlaydi
• **Oyoq** — mayda tuklar paydo bo'lishi mumkin
• **Qosh va kipriklardа** — qalinroq bo'lishi mumkin

**Bu nima uchun sodir bo'ladi?**

Gormonlar, ayniqsa androgen deb ataladigan gormonlar, soch follikulalarini (tuk o'sadigan kichik xaltachalarni) faollashtiradi. Bu tabiiy biologik jarayon bo'lib, barcha qizlarda sodir bo'ladi.

**Tukni olib tashlash shart-mi?**

Yo'q, majburlash yo'q. Bu shaxsiy tanlov va madaniy me'yorlarga bog'liq. Agar olib tashlashni xohlasangiz, bir necha yo'l mavjud:

🪒 **Ustara** — eng oddiy usul. Qo'ltiq osti va oyoqlar uchun qulay.

🍯 **Vaks** — tukni ildizi bilan yulib oladi, natija uzoq davom etadi. Birinchi marta shifokor yoki kosmetolog yordamida qilish tavsiya etiladi.

✂️ **Qaychi** — tukni qisqartirish uchun.

**Eslab qoling:**

Tuk o'sishi — bu sog'lom tanangizning belgisi. Agar sizga bu haqda kimdir yomon gap aytsа, bilsingki, bu juda normal va tabiiy jarayon.`,
    tags: ['tuk', 'soch', 'qo\'ltiq', 'epil', 'gormon'],
    sources: ['Planned Parenthood — Body Hair & Puberty', 'NHS: Puberty — body changes in girls (nhs.uk)'],
  },

  {
    id: 'tana-hidi',
    categoryId: 'body',
    title: 'Tana hidi',
    emoji: '🌿',
    readTime: 3,
    summary: 'Nima uchun tana hidi paydo bo\'ladi va undan qanday himoya qilish mumkin.',
    content: `O'sish davrida tana hidi paydo bo'lishi ko'pchilik qizlarni bezovta qiladi. Lekin bu — mutlaqo tabiiy va har kimda sodir bo'ladigan jarayon.

**Nima uchun tana hidi kuchayadi?**

Tanangizda ikki xil ter bezi bor:

💧 **Ekrin bezlar** — butun tana bo'ylab joylashgan, suv kabi shaffof ter ishlab chiqaradi. Bu ter o'zi hidlanmaydi.

💦 **Apokrin bezlar** — asosan qo'ltiq osti va qov sohasida joylashgan. O'sish davrida ular faollashadi. Bu bezlarning teri va tana bakteriyalari bilan aralashishi natijasida hid paydo bo'ladi.

**Tana hidini kamaytirish uchun:**

🚿 **Kunlik cho'milish** — ayniqsa qo'ltiq osti va qov sohasini yaxshilab yuvish.

🧴 **Dezodorant ishlatish** — antiperspirant teri bezlarini bloklaydi, dezodorant esa hidni niqoblaydi. Ikkisining birikmasidan foydalanish yaxshiroq.

👗 **Tabiiy matolardan kiyim** — paxta kiyimlar teri nafas olishiga yordam beradi.

🧺 **Kiyimlarni muntazam almashtirish** — ayniqsa ichki kiyimlarni har kuni almashtiring.

**Hayz davrida hid kuchayadimi?**

Ha, hayz davrida gormonlar ta'sirida tana hidi biroz kuchayishi mumkin. Bu paytda ayniqsa sinchkovlik bilan gigiyenaga e'tibor bering.

**Eslab qoling:**

Tana hidi — kasallik emas. Bu sog'lom, o'sib kelayotgan tanangizning belgisi. Kunlik gigiyena odatini shakllantirish esa sizni o'zingizga ishonch bilan katta bo'lishga yordam beradi.`,
    tags: ['hid', 'ter', 'dezodorant', 'gigiyena', 'qo\'ltiq'],
    sources: ['NHS: Body odour (nhs.uk)', 'American Academy of Dermatology — Teen Skin Care'],
  },

  {
    id: 'teri-akne',
    categoryId: 'body',
    title: 'Teri va toshma (akne)',
    emoji: '🌟',
    readTime: 4,
    summary: 'Akne nima, nima uchun paydo bo\'ladi va undan qanday parvarish qilish kerak.',
    content: `O'sish davrida ko'p qizlar yuz, orqa va ko'krak sohasida toshma (akne) paydo bo'lishini payqashadi. Bu juda keng tarqalgan holat va siz yolg'iz emassiz.

**Akne nima uchun paydo bo'ladi?**

Gormonlar, ayniqsa androgen gormonlari, teri moykina bezlarini kuchaytiradi. Bu bezlar ortiqcha moy (sebum) ishlab chiqaradi. Bu moy tuk kanallarini berkitib, bakteriyalar ko'payishiga sharoit yaratadi va toshma paydo bo'ladi.

**Aksalar va donacha turlari:**

⚪ **Oq donachalar (whitehead)** — tiqilib qolgan va teri ostida qolgan moy.
⚫ **Qora donachalar (blackhead)** — teri yuzasiga chiqib, havo ta'sirida qoraygan moy.
🔴 **Qizil donachalar (pimple)** — yallig'langan teshiklar.

**Parvarish qilish:**

🧼 **Yuvinish:** Kuniga 2 marta yuz yuvish vositasi bilan yuvish — ko'p emas, kam emas. Ortiqcha yuvish terini quritadi va akne yomonlashadi.

💧 **Namlovchi krem:** "Komedogen emas" (non-comedogenic) deb yozilgan kremlar ishlatish.

☀️ **Quyosh kremlari:** Akne bo'lgan terida ham quyosh kremidan foydalaning.

🚫 **Siqmang!** Donachalarni siqish infektsiyani chuqurroq kiritib, chandiq qoldiradi.

🥗 **Ovqat:** Shakar va yog'li ovqat akneni yomonlashtirishi mumkin. Ko'proq suv iching.

**Qachon dermatologga murojaat qilish kerak?**

Agar toshma juda ko'payib, og'riqli bo'lsa yoki o'z-o'zidan o'tib ketmasa, dermatolog ko'rikdan o'tkazishi va maxsus davo tayinlashi mumkin.

**Eslab qoling:** Aksariyat qizlarda o'sish davri o'tgach, teri holatи yaxshilanadi.`,
    tags: ['akne', 'toshma', 'teri', 'yuz', 'gormon', 'parvarish'],
    sources: ['American Academy of Dermatology — Acne in Teens (aad.org)', 'Mayo Clinic — Teen acne (mayoclinic.org)', 'NHS: Acne (nhs.uk)'],
  },

  {
    id: 'qomat',
    categoryId: 'body',
    title: 'Qomat o\'zgarishi',
    emoji: '🦋',
    readTime: 3,
    summary: 'Songa, dumba kengayishi va bo\'y o\'sishi — bu nima va nima kutish mumkin.',
    content: `O'sish davrida tanangizning shakli o'zgaradi. Bu o'zgarishlar ba'zan qo'rqitib yuborishi mumkin, lekin bu mutlaqo tabiiy jarayon.

**Qanday o'zgarishlar bo'ladi?**

📏 **Bo'y o'sishi:** Ko'pchilik qizlar o'sish davrida yiliga 5-8 sm o'sadi. Bu "bo'y sakrashi" deb ataladi. Ko'pincha qo'l va oyoqlar birinchi o'sadi, shuning uchun bir muncha vaqt noqulay his qilishingiz mumkin.

🌿 **Son va dumba kengayishi:** Gormonlar son suyaklarining kengroq bo'lishiga olib keladi. Bu kelajakda ona bo'lish uchun tanadagi tabiiy tayyorgarlik.

⚖️ **Vazn:** Tana yog'i ko'payishi tabiiy va kerakli. Bu sog'lom tananing belgisi. Ko'krak, dumba va son sohasida yog' to'planishi normal.

**Ko'p qizlar his qiladigan narsalar:**

Ba'zida yangi tanangizga ko'nikish qiyin bo'ladi. Ayniqsa agar do'stlaringiz boshqacha tezlikda rivojlanayotgan bo'lsa. Bilsingki — har bir tana o'ziga xos va har qanday o'lcham normal.

**Cho'zishdan paydo bo'ladigan izlar:**

Tez o'sish tufayli ba'zan son, dumba yoki ko'krak sohasida "cho'zilish izlari" (stretchmark) paydo bo'lishi mumkin. Bu teri tez cho'zilganda vujudga keladigan tabiiy holat. Vaqt o'tishi bilan rangi ochilib, ko'rinmas bo'lib qoladi.

**Eslab qoling:**

Tanangiz qanday shaklda bo'lishidan qat'iy nazar, u siz uchun ishlayapti va sizni hayotda ushlab turibdi. O'z tanangizni hurmat qiling va unga mehribon bo'ling.`,
    tags: ['qomat', 'bo\'y', 'vazn', 'son', 'dumba', 'o\'zgarish'],
    sources: ['WHO: Adolescent growth and development', 'Planned Parenthood — Growth Spurts & Puberty', 'NHS: Healthy weight for teens (nhs.uk)'],
  },

  // ─── HAYZ HAQIDA ─────────────────────────────────────────────────────────

  {
    id: 'sikl-kuzatish',
    categoryId: 'period',
    title: 'Siklni kuzatish nima uchun muhim?',
    emoji: '📊',
    readTime: 4,
    summary: 'Hayz siklini kuzatib borish sog\'lig\'ingiz, kayfiyatingiz va energiyangizni yaxshiroq tushunishga yordam beradi.',
    content: `Ko'p qizlar hayz siklini faqat "qachon keladi" deb kuzatadi. Lekin siklni tizimli kuzatish bundan ancha ko'proq beradi.

**Siklni kuzatish nima beradi?**

🔮 **Kelajakni bilish:** Qachon hayz kelishini, qachon energiyangiz eng yuqori bo'lishini, qachon PMS bo'lishini oldindan bilishingiz mumkin. Bu imtihon, sayohat, sport musobaqasini rejalashtirish uchun juda foydali.

💡 **O'z tanangizni tushunish:** Har bir ayolning sikli o'ziga xos. Siklni kuzatib, o'zingizning shaxsiy "normalingizni" bilasiz.

⚠️ **Muammoni erta aniqlash:** Agar siklda o'zgarish bo'lsa — kechikish, juda ko'p qon, noto'g'ri interval — buni erta sezasiz va shifokorga xabar bera olasiz. Shifokor uchun bu ma'lumot juda qimmatli.

📈 **Kayfiyat va energiya:** Ko'p ayollar hayotning turli sohalari (ijodiylik, kuch, sabr) siklga bog'liq ekanini sezishadi. Buni bilib olsangiz, o'zingizni mos holatda rejalashtira olasiz.

**Nima kuzatiladi?**

✅ Hayz boshlangan va tugagan sana
✅ Qon miqdori (kam, o'rta, ko'p)
✅ Og'riq darajasi
✅ Kayfiyat va energiya
✅ Alomatlар (bosh og'rig'i, shishlik, ko'ngil aynish va h.)

**Qancha vaqt kuzatish kerak?**

Kamida 3 oy kuzatilsa, siklning o'rtacha uzunligi, pattern'lar va anomaliyalar aniqlanadi. 6 oydan keyin esa juda aniq rasm hosil bo'ladi.

**Bu ilova nima uchun?**

Anor ilovasi siklni kuzatib, avtomatik hisoblab beradi. Har kuni qanday his qilganingizni qayd eting — vaqt o'tishi bilan tana haqida ko'p narsa bilib olasiz.

**Eslab qoling:** Siklni kuzatish — o'zingizga g'amxo'rlik qilishning eng oddiy va samarali usullaridan biri.`,
    tags: ['kuzatish', 'sikl', 'muhim', 'sog\'liq', 'rejalashtirish', 'tahlil'],
    sources: ['ACOG: Why Track Your Period (acog.org)', 'Planned Parenthood — Period Tracking', 'NHS: Tracking your menstrual cycle (nhs.uk)'],
  },

  {
    id: 'sikl-bosqichlari-hayot',
    categoryId: 'period',
    title: 'Sikl bosqichlari — tanangizni tushunish',
    emoji: '🌕',
    readTime: 5,
    summary: 'Hayz siklining 4 bosqichi tanangiz va kayfiyatingizga qanday ta\'sir qiladi — batafsil qo\'llanma.',
    content: `Hayz sikli — faqat "qon kelishi va ketishi" emas. Bu 4 ta aniq bosqichdan iborat murakkab va ajoyib jarayon. Har bir bosqichda tanangiz va miyangiz boshqacha ishlaydi.

**🩸 1-bosqich: Hayz (1–5 kun)**

Nima bo'ladi: Bachadon devori tushadi.

Gormonlar: Estrogen va progesteron darajasi eng past.

Tanangiz: Charchoq, og'riq bo'lishi mumkin. Energiya past.

Kayfiyat: Ko'p ayollar bu paytda ichga qarab, o'z-o'zi bilan bo'lishni xohlaydi.

✅ Tavsiya: Dam oling, iliq choy, qizdirgich. O'zingizga mehribon bo'ling.

---

**🌱 2-bosqich: Follikulyar (6–13 kun)**

Nima bo'ladi: Tuxumdonlarda yangi tuxumcha pishadi. Estrogen ko'tariladi.

Tanangiz: Energiya oshadi, tana yengilroq his qiladi.

Kayfiyat: Optimizm, ijodiylik, yangi narsalarga qiziqish paydo bo'ladi. Ko'p ayollar bu davrda eng yaxshi his qiladi.

✅ Tavsiya: Yangi narsalar boshlash, o'rganish, ijodiy ishlar uchun ideal vaqt.

---

**✨ 3-bosqich: Ovulyatsiya (14-kun atrofida)**

Nima bo'ladi: Tuxumcha tuxumdondan chiqadi. Estrogen va LH (luteinlovchi gormon) eng yuqori darajada.

Tanangiz: Energiya va kuch eng yuqori. Ovoz ham o'zgarishi mumkin — biroz yorqinroq bo'ladi.

Kayfiyat: Ijtimoiy, ochiq, ishonchli. Ko'pchilik bu davrda odamlar bilan muloqotga moyilroq bo'ladi.

✅ Tavsiya: Muhim suhbatlar, taqdimotlar, ijtimoiy tadbirlar uchun yaxshi vaqt.

---

**🌙 4-bosqich: Lyuteal (15–28 kun)**

Nima bo'ladi: Progesteron ko'tariladi, tana homiladorlikka tayyorlanadi. Hayz oldidan gormonlar pasaya boshlaydi.

Tanangiz: Shishlik, ko'krak og'rishi, ishtaha o'zgarishi. Hayz oldida PMS belgilari paydo bo'lishi mumkin.

Kayfiyat: Kayfiyat tebranishi, charchoq, ichga qarab bo'lish. Kichik narsalar katta his qildirishı mumkin.

✅ Tavsiya: Qiyin narsalarni majburlamang. Dam olish, yengil sport, o'zingizga vaqt ajrating.

---

**Bu bilim nima uchun kerak?**

Siklni tushunish orqali "nima uchun bugun bunday his qilyapman?" degan savolga javob topasiz. Bu o'z-o'zingizni qoralamay, tanangizga ishonish imkonini beradi.`,
    tags: ['bosqich', 'follikulyar', 'ovulyatsiya', 'lyuteal', 'hayz', 'kayfiyat', 'gormon'],
    sources: ['ACOG: The Menstrual Cycle (acog.org)', 'Planned Parenthood — Menstrual Cycle Phases', 'Harvard Health — Hormones and mood'],
  },

  {
    id: 'gormonlar-sikl',
    categoryId: 'body',
    title: 'Gormonlar va sikl',
    emoji: '🧬',
    readTime: 4,
    summary: 'Estrogen, progesteron, LH, FSH — ular nima qiladi va siklning har qadamida nima ro\'y beradi.',
    content: `Gormonlar — tanangizning "kimyoviy xabarchilari". Ular hayz siklingizni boshqaradi va har oy taxminan bir xil ssenariy bo'yicha ishlaydi.

**Asosiy gormonlar:**

**🌸 Estrogen**
Kim: Asosan tuxumdonlar tomonidan ishlab chiqariladi.
Nima qiladi: Ko'krak, son, dumba rivojlanishini boshqaradi. Suyakni mustahkamlaydi. Kayfiyatni ko'taradi. Follikulyar fazada eng yuqori darajaga chiqadi.

**🌙 Progesteron**
Kim: Tuxumdon (ovulyatsiyadan keyin hosil bo'lgan sariq tana).
Nima qiladi: Bachadon devorini homiladorlikka tayyorlaydi. Lyuteal fazada yuqori. Uyquchanlik, shishlik va PMS ko'pincha progesteron tufayli.

**⚡ LH (Luteinlovchi gormon)**
Kim: Gipofiz bezi (miyada).
Nima qiladi: Ovulyatsiyani "buyuradi". LH keskin ko'tarilgandan 24-36 soat o'tib tuxumcha chiqadi — bu ovulyatsiya.

**🔬 FSH (Follikul stimullovchi gormon)**
Kim: Gipofiz bezi.
Nima qiladi: Yangi tuxumchani "o'stiradi". Hayz boshlanishi bilan ko'tariladi va follikulyar fazada ishlaydi.

**Siklda gormonlar qanday harakat qiladi:**

🩸 Hayz (1–5 kun): Barcha gormonlar past. Tanа "qayta boshlaydi".

🌱 Follikulyar (6–13 kun): FSH tuxumchani pishiradi → Estrogen ko'tariladi → kayfiyat yaxshilanadi.

✨ Ovulyatsiya (≈14 kun): LH keskin ko'tariladi → tuxumcha chiqadi.

🌙 Lyuteal (15–28 kun): Progesteron ko'tariladi → tana homiladorlikka tayyorlanadi → agar bo'lmasa, gormonlar tushadi → hayz boshlanadi.

**Nima uchun gormonlar kayfiyatni o'zgartiradi?**

Estrogen va progesteron miyaning serotonin (xursandlik gormoni) va dopamin ishlab chiqarishiga ta'sir qiladi. Shu tufayli siklning turli bosqichlarida kayfiyat sezilarli darajada farqlanadi — bu siz "beqaror" ekansiz degani emas, tanangizning kimyosi shunday ishlaydi.

**Eslab qoling:** Gormonlaringiz sizning xususiyatingiz — ularni tushunish o'zingizni yaxshiroq boshqarishga yordam beradi.`,
    tags: ['gormon', 'estrogen', 'progesteron', 'ovulyatsiya', 'sikl', 'kayfiyat'],
    sources: ['ACOG: Hormones and the menstrual cycle (acog.org)', 'Endocrine Society — Female Reproductive Hormones', 'NHS: Female hormones (nhs.uk)'],
  },

  {
    id: 'hayz-nima',
    categoryId: 'period',
    title: 'Hayz nima?',
    emoji: '🌊',
    readTime: 5,
    summary: 'Hayz nima, u nima uchun sodir bo\'ladi va qanday ishlaydi.',
    content: `Hayz — bu har oy ayol organizmida sodir bo'ladigan tabiiy va normal jarayon. U sizning tanangizning sog'lom va yaxshi ishlayotganligining belgisi.

**Hayz qanday sodir bo'ladi?**

Har oy tanangiz homiladorlikka tayyorlanadi. Bachadon (uterus) ichki devori qalinlashib, to'qimalar bilan qoplanadi — xuddi ildiz uzayib, yangi o'simlikni kutgandek.

Agar homiladorlik bo'lmasa, bu qalinlashgan dеvor kerak bo'lmay qoladi va bachadon uni tashqariga chiqara boshlaydi. Shu jarayon hayz deb ataladi.

Hayz — qon, to'qima va shilimshiq moddaning aralashmasi.

**Hayz qancha davom etadi?**

Odatda 3 dan 7 kungacha. Ko'pchilik qizlarda 4-5 kun.

**Qancha qon yo'qotiladi?**

O'rtacha bir hayzda 30-80 ml qon yo'qotiladi. Bu ko'p emas — taxminan 3-5 osh qoshiq.

**Hayz sikli nima?**

Hayz sikli — bir hayzning boshidan keyingi hayzning boshigacha bo'lgan vaqt. Odatda 21-35 kun. O'rtacha 28 kun deyiladi.

**Siklning bosqichlari:**

🩸 **Hayz (1-5 kun):** Bachadon devori tushadi.

🌸 **Follikulyar (6-13 kun):** Tuxumdonlarda yangi tuxumcha pishadi.

✨ **Ovulyatsiya (o'rtacha 14-kun):** Tuxumcha tuxumdondan chiqadi.

🌙 **Lyuteal (15-28 kun):** Tana homiladorlikni kutadi. Agar bo'lmasa, hayz boshlanadi.

**Hayz — kasallik emasmi?**

Mutlaqo! Hayz — bu sog'lom tanangizning normal ishi. Faqat og'riq juda kuchli bo'lsa yoki kunlik hayotingizga xalaqit bersa, shifokorga murojaat qilish tavsiya etiladi.`,
    tags: ['hayz', 'sikl', 'bachadon', 'qon', 'normal'],
    sources: ['ACOG: Menstruation in Girls (acog.org)', 'WHO: Menstrual health', 'Planned Parenthood — Menstrual Cycle'],
  },

  {
    id: 'birinchi-hayz',
    categoryId: 'period',
    title: 'Birinchi hayz',
    emoji: '🌹',
    readTime: 5,
    summary: 'Birinchi hayz qachon keladi, uni qanday tanish va nima qilish kerak.',
    content: `Birinchi hayz — "menarxe" deb ataladi va bu sizning hayotingizda muhim bir bosqich. Ko'p qizlar bu haqda oldindan bilmasa, qo'rqib ketishi mumkin. Shuning uchun oldindan tayyorlanish juda muhim.

**Birinchi hayz qachon keladi?**

Ko'pincha ko'krak rivojlana boshlaganidan 2-2.5 yil o'tib keladi. Odatda 10-15 yosh orasida. Ba'zi qizlarda erta (8-9 yoshda) yoki kech (16 yoshda) kelishi ham mumkin — ikkalasi ham normal bo'lishi mumkin.

**Birinchi hayz qanday ko'rinadi?**

Birinchi hayz odatda juda kam bo'ladi. Ichki kiyimingizda jigarrang yoki qizg'ish dog' ko'rishingiz mumkin. Birinchi hayz har doim ham qip-qizil bo'lavermaydi — u pushti, qo'ng'ir yoki jigarrang bo'lishi mumkin.

**Birinchi hayz qachon kelishini qanday bilsa bo'ladi?**

Bir necha belgi bor:
• Ko'krak rivojlana boshlaganiga 1.5-2 yil bo'ldi
• Qov sohasida oq rangli, shilimshiq ajralma paydo bo'ldi (bu hayzdan 6-12 oy oldin boshlanishi mumkin)
• Qorin pastida biroz og'riq seza boshlaysiz

**Birinchi hayz kelganda nima qilish kerak?**

1. Sakin bo'ling — bu normal va yaxshi narsa.
2. Sanitariya pedi (prokladka) qo'ying. Agar uyda bo'lmasa, vaqtincha yumshoq to'qima yoki yog'och qog'oz ishlatishingiz mumkin.
3. Onangizga, opangizga yoki ishonchli kattaga ayting.
4. Ushbu ilovada sanani belgilab qo'ying.

**Maktabda yoki ko'chada kelsa nima qilaman?**

Xotirjam bo'ling. Xona o'qituvchisiga yoki maktab hamshirasiga (agar bo'lsa) murojaat qilishingiz mumkin. Ular tushunadi va yordam beradi.

**Eslab qoling:**

Birinchi hayz — siz kattayib kelayotganingizning belgisi. Bu sevinchli hodisa, qo'rqinchli emas!`,
    tags: ['birinchi', 'hayz', 'menarxe', 'tayyorgarlik', 'belgi'],
    sources: ['ACOG: Your First Period (acog.org)', 'NHS: Starting your periods (nhs.uk)', 'Planned Parenthood — First Period'],
  },

  {
    id: 'hayz-ogrigi',
    categoryId: 'period',
    title: 'Hayz og\'rig\'i',
    emoji: '🤝',
    readTime: 4,
    summary: 'Hayz og\'rig\'i nima uchun bo\'ladi va undan qanday yengillik topish mumkin.',
    content: `Hayz og'rig'i — meditsina tilida "dismenoreya" deb ataladi. Bu ko'p qizlar va ayollar boshdan kechiradigan narsa. Lekin og'riq juda kuchli bo'lsa, unga chidash shart emas.

**Og'riq nima uchun bo'ladi?**

Hayz davrida bachadon devori tushayotganda, bachadon mushaklari qisqaradi. Bu qisqarishlar "prostaglandin" deb ataladigan modda ta'sirida bo'ladi. Prostaglandin qancha ko'p bo'lsa, og'riq shuncha kuchli.

**Og'riq qayerda his qilinadi?**

• Qorin pastida — eng ko'p
• Belda
• Son ichki tomonida
• Ba'zida ko'ngil aynish ham qo'shilishi mumkin

**Og'riqni kamaytirish usullari:**

🌡️ **Issiq:** Qorin pastiga issiq grёlka yoki issiq suvli idish bosing. Issiq dush ham yaxshi.

🚶 **Engil harakat:** Yotib qolish emas, balki engil yurish og'riqni kamaytiradi.

💆 **Massaj:** Qorin pastini aylana harakatlarda sekin silab turing.

💊 **Og'riq qoldiruvchi:** Ibuprofen (agar allergiyangiz yo'q bo'lsa) hayz boshlanishidan 1-2 soat oldin ichish og'riqni kamaytiradi. Dori ichishdan oldin ota-onangizga yoki shifokorga maslahatlashing.

🫖 **Choy:** Zanjabil yoki papatiya choy kam spazmolitik ta'sir ko'rsatadi.

**Qachon shifokorga borish kerak?**

• Og'riq juda kuchli va dori ham yordam bermasa
• Og'riq maktabga yoki kundalik hayotga xalaqit bersa
• Hayz juda ko'p qon bilan bo'lsa

**Eslab qoling:** Kuchli og'riq "normal" deb chidash shart emas. Shifokorlar yordam bera oladi.`,
    tags: ['og\'riq', 'agram', 'dismenoreya', 'grёlka', 'ibuprofen'],
    sources: ['ACOG: Dysmenorrhea (acog.org)', 'Mayo Clinic — Menstrual Cramps (mayoclinic.org)', 'NHS: Period pain (nhs.uk)'],
  },

  {
    id: 'hayz-mahsulotlari',
    categoryId: 'period',
    title: 'Hayz mahsulotlari',
    emoji: '🛡️',
    readTime: 5,
    summary: 'Prokladka, tampon, menstrual kosa va boshqa mahsulotlar haqida to\'liq qo\'llanma.',
    content: `Hayz davrida tanangizni himoya qilish uchun bir necha xil mahsulot mavjud. Qaysi birini tanlash shaxsiy qulaylikka bog'liq.

**1. Sanitariya pedi (Prokladka)**

Eng ko'p qo'llaniladigan vosita. Ichki kiyimga yopishtiriladi.

✅ Afzalliklari: Ishlatish oson, tampon kabi ichki kiritish kerak emas, birinchi hayzda ideal.
❌ Kamchiliklari: Sport paytida noqulay bo'lishi mumkin, issiq ob-havo uchun qulayroq variant yo'q.

🔵 **Turlari:** Kunlik, tungi (uzunroq), juda ko'p oqim uchun.

**2. Tampon**

Vagina ichiga kiritiladigan paxtadan yasalgan silindr.

✅ Afzalliklari: Sport va suzish uchun ideal, his qilmaysiz deyarli.
❌ Kamchiliklari: Birinchi marta kiritish qiyin bo'lishi mumkin.

⚠️ **Muhim:** Tamponi 4-8 soatdan ko'p vaqt ushlab turmaslik kerak (TSS xavfi).

**3. Menstrual kosa (Menstrual cup)**

Silikonian kichik kosa — vaginaga kiritilib, qonni to'playdi.

✅ Afzalliklari: Qayta ishlatiladi (10 yilgacha), arzon, atrof-muhitga yaxshi.
❌ Kamchiliklari: Ishlatishni o'rganish kerak, tozalash kerak.

**4. Hayz shimgichlari (Menstrual disc / Menstrual underwear)**

Maxsus shimdiruvchi ichki kiyim. Odatiy kiyim kabi kiyiladi.

✅ Afzalliklari: Juda qulay, bezovtali kunlar uchun qo'shimcha himoya sifatida.

**Qaysi birini tanlash kerak?**

Birinchi hayz uchun — **prokladka** eng qulay. Vaqt o'tishi bilan o'zingizga mos keladiganini topasiz. Ko'p qizlar turli mahsulotlarni vaziyatga qarab almashtiradi.

**Eslab qoling:** Prokladkani 4-6 soatdan so'ng almashtiring, tamponni 4-8 soatda bir marta.`,
    tags: ['prokladka', 'tampon', 'kosa', 'mahsulot', 'himoya'],
    sources: ['Planned Parenthood — Period Products', 'FDA: Menstrual Tampons (fda.gov)', 'NHS: Sanitary products (nhs.uk)'],
  },

  {
    id: 'notogri-hayz',
    categoryId: 'period',
    title: 'Noto\'g\'ri hayz — tashvishlanish kerakmi?',
    emoji: '📅',
    readTime: 4,
    summary: 'Noto\'g\'ri hayz, kechikish, o\'tkazib yuborish — qachon bu normal, qachon shifokor kerak.',
    content: `Birinchi hayzdan keyin bir necha yil davomida sikl noto'g'ri bo'lishi mumkin. Bu juda ko'p qizlarda uchraydi va ko'pincha tashvishlanishga hojat yo'q.

**Noto'g'ri hayz nima?**

• Har oy kechikadi yoki avvalroq keladi
• Ba'zan o'tkazib ketiladi
• Gohida juda ko'p, gohida juda kam bo'ladi
• Bir sikl 21 kundan qisqa yoki 35 kundan uzun

**Birinchi yillarda noto'g'rilik normal-mi?**

Ha! Birinchi hayzdan keyin 1-2 yil davomida (ba'zida 3-5 yil) sikl noto'g'ri bo'lishi juda normal. Chunki miyangiz va tuxumdonlaringiz o'rtasidagi gormon ishlab chiqarish mexanizmi hali ham shakllanib bormqoda.

**Noto'g'rlarga olib keladigan boshqa sabablar:**

😓 **Stress:** Imtihon, muammo, hissiy qiyinchilik siklni kechiktirishI mumkin.
🏃 **Jismoniy zo'riqish:** Juda ko'p sport qilish siklni to'xtatishi mumkin.
⚖️ **Tez vazn yo'qotish/ortish:** Og'irlik o'zgarishi gormonal muvozanatga ta'sir qiladi.
😴 **Uyqu etishmasligi:** Bu ham gormonga ta'sir qiladi.

**Qachon shifokorga borish kerak?**

• 15-16 yoshga yetib hayz boshlanmagan bo'lsa
• Hayz birdaniga to'xtab qolsa (homiladorlik yoki boshqa sabab bo'lishi mumkin)
• Hayz juda og'riqli va ko'p bo'lsa
• 90 kundan ko'p o'tkazib ketilsa

**Ilovada siklni kuzatish foydasi:**

Siklni muntazam belgilab borish, siz va shifokoringizga muammo tezda aniqlanishiga yordam beradi.`,
    tags: ['noto\'g\'ri', 'kechikish', 'stress', 'sikl', 'o\'tkazib'],
    sources: ['ACOG: Irregular Periods (acog.org)', 'Mayo Clinic — Irregular periods (mayoclinic.org)', 'NHS: Irregular periods (nhs.uk)'],
  },

  {
    id: 'hayz-ranglari',
    categoryId: 'period',
    title: 'Hayz qoni ranglari',
    emoji: '🎨',
    readTime: 3,
    summary: 'Qoʻngʻir, qip-qizil, qoraygan — turli ranglar nima bildiradi.',
    content: `Hayz qoni har doim ham bir xil ko'rinmaydi. Rang va qo'yiqlik o'zgarib turishi mumkin — bu ko'pincha normal.

**Ranglar va ularning ma'nosi:**

🟤 **Qo'ng'ir yoki jigarrang:**
Ko'pincha hayzning boshida yoki oxirida bo'ladi. Bu eski qon — u vaqt o'tishi bilan oksidlanib qo'ng'ir rangga aylangan. Mutlaqo normal.

🔴 **Yorqin qizil:**
Hayzning eng faol kunlarida (odatda 2-3 kun) bo'ladi. Yangi qon — normal.

🟣 **To'q qizil yoki to'q qo'ng'ir:**
Sicl oxirida bo'lishi mumkin. Ba'zida uning ichida kichik bo'lakchalar bo'lishi mumkin — bu bachadon devori to'qimasi, normal.

🩷 **Pushti:**
Juda kam qon bilan kelsa, pushti ko'rinishi mumkin. Odatda hayz boshida yoki oxirida.

⚫ **Qora:**
Ba'zan juda eski qon qora rangga o'tishi mumkin. Ko'pincha hayz oxirida. Normal.

🟡 **Sariq yoki yashilimtir:**
Bu hayz qoni emas. Bu infektsiya belgisi bo'lishi mumkin — shifokorga murojaat qiling.

**Qo'yiqlik haqida:**

Ba'zida qonda kichik bo'lakchalar bo'lishi mumkin — bu pıhtı (qon laxta) yoki bachadon devori to'qimasi. Agar bo'laklarning o'lchami 2-3 sm dan kichik bo'lsa, bu ko'pincha normal.

**Qachon tashvishlanish kerak?**

• Juda katta pıxtılar (4-5 sm dan katta)
• Bir soatda bir prokladkani to'ldirib tashlash
• Sariq yoki yashil rang va yoqimsiz hid

**Eslab qoling:** Har bir hayz o'ziga xos. O'zingizning "normalingizni" bilib oling.`,
    tags: ['rang', 'qo\'ng\'ir', 'qizil', 'hid', 'qon', 'laxta'],
    sources: ['Cleveland Clinic — Menstrual Blood Color (my.clevelandclinic.org)', 'Healthline — Period Blood Colors Explained', 'Planned Parenthood — Period Facts'],
  },

  // ─── HIS-TUYGʻULAR ───────────────────────────────────────────────────────

  {
    id: 'kayfiyat',
    categoryId: 'emotions',
    title: 'Kayfiyat o\'zgarishlari',
    emoji: '🌈',
    readTime: 4,
    summary: 'Nima uchun kayfiyat tez-tez o\'zgaradi va bu bilan nima qilish kerak.',
    content: `O'sish davrida kayfiyat juda tez o'zgarishi — bir lahzada xursand bo'lib, keyin yig'lab yuborishingiz mumkin. Bu ko'pchilikni hayron qoldiradi. Lekin bu mutlaqo normal.

**Nima uchun kayfiyat o'zgaradi?**

O'sish davrida gormonlar (estrogen, progesteron va boshqalar) darajasi doimiy o'zgarib turadi. Bu gormonlar kayfiyatni boshqaradigan miyaning qismlariga ta'sir qiladi. Natijada hissiyotlar juda kuchayib ketadi.

**Ko'p qizlar his qiladigan narsalar:**

• Kichik narsadan juda ko'p yig'lash
• Birdaniga g'azablanib ketish, keyin afsuslanish
• Oiladan yoki do'stlardan ajralib yurish istagi
• Ba'zida hamma gap yaxshi bo'lsa ham g'amgin bo'lish
• Juda tez charchash

**Bu his'lar qachon kuchayadi?**

Odatda hayz oldidan (PMS davrida) kayfiyat eng beqaror bo'ladi. Hayz boshlangach esa ko'pchilikda yaxshilanadi.

**Kayfiyatni boshqarish uchun:**

📓 **Yozib boring:** Daftarga his-tuyg'ularingizni yozish ularni tushunishga yordam beradi.

🎵 **Musiqa:** Sevimli musiqa tinglab o'zingizni ko'tarib oling.

🏃 **Harakat:** Engil yurish, raqsga tushish, yoga — jismoniy harakat kayfiyatni yaxshilaydi.

🗣️ **Gapiring:** Ishonchli do'st yoki ona bilan gaplashish yumriqqa tutilgan narsalarni chiqaradi.

😌 **Nafas oling:** Chuqur nafas olish va qisqa meditatsiya stress darajasini pasaytiradi.

**Eslab qoling:** Kuchli hissiyot sezish — zaiflik emas, insoning tabiiy xususiyati. Bularni his qilish siz sog'lom insonligingizning belgisi.`,
    tags: ['kayfiyat', 'gormon', 'hissiyot', 'o\'zgarish', 'g\'azab', 'yig\'lash'],
    sources: ['UNICEF: Adolescent Mental Health', 'WHO: Mental health of adolescents', 'American Psychological Association — Teen Mental Health'],
  },

  {
    id: 'pms',
    categoryId: 'emotions',
    title: 'PMS nima?',
    emoji: '🌙',
    readTime: 4,
    summary: 'PMS — hayzdan oldingi sindrom, uning belgilari va undan engil o\'tish usullari.',
    content: `PMS — Premenstrual Sindrom, ya'ni hayzdan oldingi sindrom. Bu hayz boshlanishidan 1-2 hafta oldin paydo bo'ladigan jismoniy va hissiy o'zgarishlar majmuasi.

**PMS belgilari:**

Jismoniy:
• Qorin pastida og'riq yoki shishlik
• Ko'krak og'rishi va sezgirlik
• Bosh og'rig'i
• Charchoq, uyquchanlik
• Ishtaha o'zgarishi (ayniqsa shirinlik yeyish istagi)

Hissiy:
• Kayfiyat o'zgarishlari
• Asabiylik, ortiqcha ta'sirlanuvchanlik
• Ko'p yig'lash
• Xavotir yoki g'amginlik
• Diqqatni jamlash qiyinligi

**Qancha qiz PMSdan aziyat chekadi?**

Taxminan qizlarning 75-85% si har oyda kamida bir nechta PMS belgilarini sezadi.

**PMS bilan nima qilish kerak?**

🥗 **Ovqat:** Sho'r, yog'li va shakarli ovqatlarni kamaytiring. Ko'p suv iching. Kofeinni kamaytiring.

🏃 **Sport:** Muntazam jismoniy faollik PMS belgilarini kamaytiradi.

😴 **Uyqu:** Yetarli uxlang — PMS davrida uyqu ayniqsa muhim.

🧘 **Stress boshqarish:** Yoga, meditatsiya, chuqur nafas.

💊 **Dori:** Agar og'riq juda kuchli bo'lsa, ibuprofen yordam beradi.

**Qachon shifokorga borish kerak?**

Agar PMS belgilari juda kuchli bo'lib, maktabga borish yoki kundalik hayot kechirish qiyin bo'lsa, bu PMDD (qattiqroq shakli) bo'lishi mumkin. Shifokor maxsus davolash usullarini taklif qila oladi.`,
    tags: ['pms', 'hayz', 'avvalgi', 'sindrom', 'kayfiyat', 'gormon'],
    sources: ['ACOG: Premenstrual Syndrome (PMS) (acog.org)', 'Mayo Clinic — PMS (mayoclinic.org)', 'NHS: PMS (nhs.uk)'],
  },

  {
    id: 'yolgizlik',
    categoryId: 'emotions',
    title: 'Yolg\'izlik va o\'zingizni tushunmaslik hissi',
    emoji: '🕊️',
    readTime: 3,
    summary: 'O\'sish davrida hech kim tushunmaydi degan his — buni qanday yengish mumkin.',
    content: `O'sish davrida ko'p qizlar "hech kim meni tushunmaydi" degan his bilan kurashadi. Bu his juda real va og'ir bo'lishi mumkin. Siz yolg'iz emassiz.

**Nima uchun bu his paydo bo'ladi?**

• Tanangiz va his-tuyg'ularingiz juda tez o'zgarmoqda
• Oilangiz bilan aloqa ba'zan qiyin bo'lib qolishi mumkin
• Do'stlar ham o'z muammolari bilan band
• Ba'zida o'z his-tuyg'ularingizni so'z bilan ifodalash qiyin

**Bu o'tib ketadimi?**

Ha. Ko'pchilik katta yoshdagi ayollar o'sish davri qiyin bo'lganini, lekin o'tib ketganini aytadi.

**O'zingizni yaxshi his qilish uchun:**

✍️ **Kun daftari:** Kuniga bir necha daqiqa yozib oling — hech kimga ko'rsatmasangiz ham bo'ladi. Bu his-tuyg'ularingizni tartibga solishda yordam beradi.

🎨 **Ijod:** Rasm chizish, qo'shiq aytish, tarjima qilish — o'zingizni ifodalash usullari.

🤲 **Yordam so'rang:** Ishonchli bir kattaga — ona, opa, xola, maktab psixologi — murojaat qiling. Bu zaiflik emas, kuchning belgisi.

🌱 **O'zingizga mehribon bo'ling:** Boshqalarga qanday muomala qilsangiz, o'zingizga ham shunday muomala qiling.

**Agar kayfiyat juda og'ir bo'lsa:**

Agar g'amginlik uzoq davom etsa, yig'lash to'xtamasa, yoki hayotdan zavq olmaysiz degan his bo'lsa — bu muhim belgi. Albatta biror ishonchli kishiga yoki mutaxassisga murojaat qiling.`,
    tags: ['yolg\'izlik', 'tushunmagan', 'his', 'gapirish', 'psixolog'],
    sources: ['WHO: Adolescent Mental Health', 'NAMI: Teen Mental Health (nami.org)', 'UNICEF: Loneliness and mental health in adolescents'],
  },

  {
    id: 'dostlik',
    categoryId: 'emotions',
    title: 'Do\'stlik va munosabatlar',
    emoji: '🌷',
    readTime: 3,
    summary: 'O\'sish davrida do\'stlik o\'zgaradi — bu normal, va buni qanday boshqarish mumkin.',
    content: `O'sish davrida do'stlik va munosabatlar ham o'zgaradi. Kilar eski do'stlaringiz sizga boshqacharoq tuyulishi mumkin, yangi odamlar hayotingizga kiradi.

**Nima uchun do'stlik o'zgaradi?**

O'sish davrida har bir odam o'ziga xos tezlikda rivojlanadi. Manfaatlar, his-tuyg'ular va dunyo qarashi ham o'zgaradi. Shuning uchun ba'zan eski do'stlar bilan kelishmovchilik yuzaga kelishi mumkin.

**Sog'lom do'stlik belgilari:**

✅ Bir-biringizni hurmat qilasiz
✅ Bir-biringizning farqlarini qabul qilasiz
✅ Qiyinchiliklarda bir-biringizni qo'llab-quvvatlaysiz
✅ Hech kim ikkinchisini o'zgartirishga majburlamaydi
✅ Bir-biringiz bilan haqiqiy his-tuyg'ularni bo'lishish mumkin

**Noto'g'ri do'stlik belgilari:**

❌ Do'stingiz sizni doim o'zgartirishga urinadi
❌ Siz bilan faqat guruh oldida yaxshi muomala qiladi
❌ Sizni kamsitish yoki masxara qilish
❌ Sizning qiyin siri bilan boshqalarga aytadi

**Yangi do'stlik qurish:**

O'zingizga yoqadigan faoliyat — sport, san'at, kitob klubi, ixtiyoriy ish — bilan shug'ullaning. Umumiy manfaat asosida qurilgan do'stlik ko'pincha kuchli bo'ladi.

**Eslab qoling:**

1-2 ta haqiqiy do'st yuz nafar yuzaki do'stdan yaxshiroq. Sifat miqdordan muhim.`,
    tags: ['do\'stlik', 'munosabat', 'guruh', 'hurmat', 'manfaat'],
    sources: ['UNICEF: Adolescent social development', 'American Psychological Association — Teen Friendship'],
  },

  // ─── GIGIYeNA ────────────────────────────────────────────────────────────

  {
    id: 'kunlik-tahorat',
    categoryId: 'hygiene',
    title: 'Kunlik gigiyena',
    emoji: '🚿',
    readTime: 4,
    summary: 'O\'sish davrida kunlik gigiyena odatlari — to\'g\'ri yo\'l.',
    content: `O'sish davrida tanangizda ko'p o'zgarishlar sodir bo'ladi — gormonlar, ter, tana hidi. Kunlik gigiyena odatlarini shakllantirish sog'lig'ingiz va o'zingizga ishonchingiz uchun juda muhim.

**Kunlik gigiyena dasturi:**

🚿 **Cho'milish:** Kuniga bir marta issiq suv bilan cho'miling. Ayniqsa hayz davrida va sport qilgandan keyin cho'milish zarur.

🧼 **Tana saboyi:** Yaxshi hidli, terga mos saboydan foydalaning. Qo'ltiq osti va qov sohasini ehtiyotkorlik bilan yuvish.

💆 **Soch:** Soch turiga qarab — yog'li soch uchun har kuni yuvish, quruq soch uchun 2-3 kunda bir marta. Sochni yuvmadan oldin tarang qilmang.

🦷 **Tish:** Kuniga 2 marta (ertalab va kechasi) tish tozalang. Tish ipi ham ishlatish tavsiya etiladi.

👃 **Yuz:** Ertalab va kechasi yuz yuvish vositasi bilan yuvish. Uylab oldin makiyajni to'liq tozalang.

💅 **Tirnoq:** Tirnoqni qisqa va toza saqlang. Uzun tirnoq ostida mikrob ko'payadi.

👗 **Kiyim:** Ichki kiyimni har kuni almashtiring. Paxta ichki kiyim eng yaxshi — teri nafas oladi.

**Intim gigiyena:**

Qov sohasi o'z-o'zini tozalaydi — ichkarisini yuvish yoki sprey ishlatish kerak emas. Faqat tashqi qismini suv va yengil saboydan foydalanib yuvish kerak. Intim soha uchun maxsus vositalar (pH-neytral) ham mavjud.

**Eslab qoling:** Yaxshi gigiyena odatlari bir marta shakllantirilsa, umr bo'yi foydali bo'ladi.`,
    tags: ['gigiyena', 'cho\'milish', 'tish', 'soch', 'kunlik'],
    sources: ['WHO: Hygiene Fundamentals', 'CDC: Personal Hygiene (cdc.gov)', 'NHS: Personal hygiene (nhs.uk)'],
  },

  {
    id: 'hayz-gigiyena',
    categoryId: 'hygiene',
    title: 'Hayz paytida gigiyena',
    emoji: '💧',
    readTime: 4,
    summary: 'Hayz kunlarida tozalikni saqlash — amaliy maslahatlar.',
    content: `Hayz davrida gigiyena alohida e'tibor talab qiladi. To'g'ri parvarish infektsiyaning oldini oladi va o'zingizni qulay his qilishga yordam beradi.

**Prokladkani almashtirish:**

• Har 4-6 soatda bir marta, hatto qon kam bo'lsa ham
• Ko'p bo'lgan kunlarda tezroq almashtiring
• Eskilasini maxsus sumkachaga solib axlatga tashlang (unitazga tashlamang!)

**Tampon ishlatsangiz:**

• Har 4-8 soatda almashtiring — hech qachon 8 soatdan ko'p qoldirmang
• Kechasi uxlashdan oldin tamponni almashtiring yoki prokladkaga o'ting

**Hayz davrida yuvish:**

• Kuniga 2-3 marta intim soha tashqi qismini yuvish tavsiya etiladi
• Faqat iliq suv yoki pH-neytral vosita ishlatish
• Intim sohani quruq saqlang — namlik infektsiyaga sharoit yaratadi

**Kiyim tanlash:**

• Paxta ichki kiyim — mikrob ko'payishiga yo'l qo'ymaydi
• Oq yoki och rangdagi ichki kiyim — agar qon tushsa, ko'rib almashtirish oson
• Kiyimga qon tushsa: sovuq suvga botirib, keyin yuvish

**Kiyimdan qon izini tozalash:**

1. Darhol sovuq suv bilan chayish (issiq suv qonni mahkamlab qo'yadi)
2. Tuzli suv bilan ushlab turish
3. Maxsus tozalagich yoki vodorod peroksid (agar mavjud bo'lsa)

**Hayz davrida cho'milish mumkinmi?**

Ha! Cho'milish va dush olish juda tavsiya etiladi. Hayz paytida cho'milish taqiqlangan degan noto'g'ri tushuncha bor — aslida cho'milish sog'liq va gigiyena uchun foydali.`,
    tags: ['hayz', 'gigiyena', 'prokladka', 'yuvish', 'infektsiya'],
    sources: ['WHO: Menstrual Hygiene Management', 'UNICEF: Menstrual Hygiene', 'NHS: How to use sanitary pads (nhs.uk)'],
  },

  {
    id: 'kiyim',
    categoryId: 'hygiene',
    title: 'To\'g\'ri kiyim tanlash',
    emoji: '👗',
    readTime: 3,
    summary: 'Sog\'lik uchun to\'g\'ri kiyim tanlanishi qanday amalga oshiriladi.',
    content: `Kiyim tanlash shaxsiy did meselasi bo'lgani kabi, sog'liq uchun ham muhim. Ayniqsa o'sish davrida tanangiz uchun qulay va to'g'ri kiyimlar tanlash foydali.

**Ichki kiyim:**

🌿 **Paxta:** Eng yaxshi material. Teri nafas oladi, namlikni yutadi, bakteriyaga yo'l qo'ymaydi.

❌ **Sintetika:** Uzok vaqt kiyilsa, hid va infektsiya xavfini oshiradi.

📏 **O'lcham:** O'lchamingizga mos. Juda kichik ichki kiyim noqulaylik va teri ta'sirlanishiga olib keladi.

**Sutyen tanlash:**

Birinchi sutyeningizni tanlashda:
• Sport sutyen — yumshoq, eslatuvchi, birinchi bosqich uchun ideal
• Odatiy sutyen — to'g'ri o'lcham muhim (ko'krak o'lchamini o'lchab ko'ring)
• Hayz davrida yumshoqroq sutyenlar ko'krak og'rig'ini kamaytiradi

**Hayz kunlari uchun kiyim:**

• To'q rangli ichki kiyim (qon ko'rinmas)
• Uzun kofta yoki yubka — yoqimsiz hissiyotni kamaytiradi
• Qulay, elastik kiyimlar

**Sport kiyimlari:**

• Sport sutyen jismoniy faollikda ko'krakni ushlab turadi
• Nafas oladigan sport kiyimlari
• Paxta yoki maxsus nem chiqaruvchi sport materiallar

**Kundalik maslahat:**

Kiyimni kuniga bir marta almashtirib turing. Ayniqsa sport qilgandan keyin, hayz kunlarida va issiq kunlarda.`,
    tags: ['kiyim', 'sutyen', 'paxta', 'ichki', 'sport'],
    sources: ['American Academy of Dermatology — Clothing & Skin', 'NHS: Healthy underwear choices (nhs.uk)'],
  },

  {
    id: 'sport-hayz',
    categoryId: 'hygiene',
    title: 'Sport va hayz davri',
    emoji: '🏃‍♀️',
    readTime: 3,
    summary: 'Hayz paytida sport qilish mumkinmi va qanday faollik tavsiya etiladi.',
    content: `Ko'p qizlar hayz davrida sport qilishni to'xtatadi. Lekin aslida harakat ko'pincha og'riqni kamaytiradi va kayfiyatni yaxshilaydi!

**Hayz davrida sport qilish foydali-mi?**

Ha! Jismoniy faollik:
• Qorin og'rig'ini kamaytiradi (qisqarishlarni pasaytiradi)
• Endorfin (xursandlik gormoni) ishlab chiqaradi
• Kayfiyatni ko'taradi
• Shishlikni kamaytiradi

**Qaysi sport turlari yaxshi?**

🚶 **Yurish:** Eng oddiy va foydali. Sekin yurish ham og'riqni kamaytiradi.

🧘 **Yoga:** Qorin og'rig'i uchun maxsus yoga pozalari juda samarali (child's pose, cat-cow).

🏊 **Suzish:** Hayz paytida tampon yoki menstrual kosa bilan suzish mumkin. Prokladka bilan suzish esa tavsiya etilmaydi.

🚲 **Velosiped:** Qulay, yuklamani o'zingiz boshqarasiz.

**Qaysi sport turlari og'ir bo'lishi mumkin?**

Hayz boshlanishining birinchi 1-2 kunida juda og'ir sport (yuqori intensiv trening, og'ir atletika) og'riqni kuchaytirishi mumkin. Lekin siz qanday his qilsangiz, shunday davom eting — tanangizni tinglang.

**Sport va hayz gigiyenasi:**

• Tampon yoki menstrual kosa sport paytida qulayroq
• Sport keyin darhol cho'miling
• Sport kiyimlarini yuving

**Eslab qoling:**

"Hayz paytida sport qilish taqiqlangan" degan tushuncha noto'g'ri. Tanangizni tinglang va o'zingizga mos faollikni tanlang.`,
    tags: ['sport', 'hayz', 'yoga', 'suzish', 'harakat', 'og\'riq'],
    sources: ['ACOG: Exercise During Menstruation (acog.org)', 'British Journal of Sports Medicine — Exercise & Menstrual Cycle', 'NHS: Exercise in women (nhs.uk)'],
  },

  // ─── O'ZINGNI SEV ─────────────────────────────────────────────────────────

  {
    id: 'tana-qabul',
    categoryId: 'selflove',
    title: 'Tanangni qabul qilish',
    emoji: '🤗',
    readTime: 4,
    summary: 'O\'zingizning tanangizni sevish va qabul qilish — bu qanday amalga oshiriladi.',
    content: `O'sish davrida ko'p qizlar o'z tanasidan norozi bo'ladi. Bu his juda ko'p qizlarda bo'ladi. Lekin tanangiz siz uchun har kuni ishlayapti va uni hurmat qilish muhim.

**Tana imidji nima?**

Tana imidji — o'zingizning tanangizia qanday qarashingiz. Bu haqiqat bilan mos bo'lmasligi ham mumkin. Ko'p qizlar o'z tanasini boshqalar ko'rganidan yomonroq ko'radi.

**Nima uchun o'z tanasidan norozi bo'lamiz?**

• Reklama va ijtimoiy tarmoqlarda ko'rinadigan "ideal" tana obrazlari
• Do'stlar yoki oila a'zolarining ba'zan noo'rin sharhlari
• O'sish davridagi tez o'zgarishlar
• Boshqalar bilan solishtirish odati

**Tanangizni qabul qilish uchun amaliy maslahatlar:**

🚫 **Solishtirmang:** Hech kim o'z tanasini boshqasi bilan solishtirishga haqli emas. Har bir tana noyob.

📱 **Ijtimoiy tarmoq filtrini o'rnating:** Salbiy his qildiradigan akkauntlarni unfollow qiling.

💪 **Tanangiz nima qila olishini qadriang:** Yugurish, raqsga tushish, kitob o'qish — tanangiz bularni sizga imkon beradi.

🙏 **Minnatdorchilik:** Har kuni tanangizning bir narsasiga minnatdor bo'ling. Bu ijobiy fikrlashni rivojlantiradi.

👗 **O'zingizni yaxshi his qiladigan kiyim kiying:** O'lcham emas, qulaylik va quvonch muhim.

**Eslab qoling:**

"Ideal tana" degan narsa yo'q. Har bir tana o'ziga xos va chiroyli. Tanangiz sizning uyingiz — unga mehribon bo'ling.`,
    tags: ['tana', 'qabul', 'imij', 'solishtirish', 'sevish'],
    sources: ['NEDA: Body Image (nationaleatingdisorders.org)', 'American Psychological Association — Body Image in Teens', 'UNICEF: Body image & self-esteem in girls'],
  },

  {
    id: 'ovqatlanish',
    categoryId: 'selflove',
    title: 'Sog\'lom ovqatlanish',
    emoji: '🥗',
    readTime: 4,
    summary: 'O\'sish davrida to\'g\'ri ovqatlanish nima uchun muhim va qanday amalga oshiriladi.',
    content: `O'sish davrida tanangiz tez rivojlanmoqda va u ko'p oziq-ovqat moddalariga ehtiyoj sezadi. To'g'ri ovqatlanish sog'lik, kayfiyat va energiyangizga bevosita ta'sir qiladi.

**Nima uchun ovqatlanish muhim?**

• Suyak va mushaklaringiz o'smoqda — kalsiy kerak
• Hayz paytida temir yo'qotiladi — temirga boy ovqat kerak
• Miya rivojlanishida davom etmoqda — yaxshi yog'lar kerak
• Gormonlar to'g'ri ishlashi uchun vitaminlar kerak

**Nima yeyish yaxshi:**

🥛 **Kalsiy uchun:** Sut, qatiq, kefir, pishloq, sezam, mosh

🥩 **Temir uchun:** Go'sht, jigar, loviya, naxut, qo'ng'ir guruch, ismaloq

🐟 **Yaxshi yog'lar uchun:** Baliq, yong'oq, zarg'aldoq, zeytun moyi

🥦 **Vitaminlar uchun:** Har xil sabzavot va meva — ayniqsa rangli

💧 **Suv:** Kuniga 6-8 stakan suv ichish

**Hayz davrida ovqatlanish:**

• Temirga boy ovqat (go'sht, loviya) ko'proq yeng
• Magniy (banan, qovoq urug'i) og'riq va PMS belgilarini kamaytiradi
• Kofein va sho'r ovqatni kamaytiring — shishlikni kuchaytiradi
• Shakarli gazlangan ichimliklardan saqlanish

**Ovqat bilan muammo:**

Agar ovqatdan qo'rqish, ovqatni nazorat qilish ishtiyoqi yoki o'zini ixtiyoriy ravishda qayt qilish kabi holatlar bo'lsa — bu jiddiy belgi. Albatta ishonchli kattaga yoki shifokorga murojaat qiling.`,
    tags: ['ovqat', 'sog\'lom', 'kalsiy', 'temir', 'vitamin'],
    sources: ['WHO: Nutrition for Adolescents', 'USDA Dietary Guidelines for Americans 2020–2025', 'NHS: Healthy eating for teens (nhs.uk)'],
  },

  {
    id: 'uyqu',
    categoryId: 'selflove',
    title: 'Uyqu va dam olish',
    emoji: '🌙',
    readTime: 3,
    summary: 'O\'sish davrida uyqu nima uchun ayniqsa muhim va yaxshi uxlash sirlarи.',
    content: `O'sish davrida uyqu ayniqsa muhim. Tanangiz uxlab yotganingizda o'sadi, tiklanadi va gormonlar tartibga solinadi.

**O'smirlar qancha uxlashi kerak?**

13-18 yoshdagilar uchun **8-10 soat** uyqu tavsiya etiladi. Ko'p o'smirlar 6-7 soat uxlaydi — bu yetarli emas.

**Yetarli uxlamaslik oqibatlari:**

• Kayfiyat yomonlashadi
• Diqqat tarqoq bo'ladi, maktabda qiyin bo'ladi
• Gormonlar buzilishi mumkin (hayz noto'g'ri bo'lishi)
• Immunitet zaiflashadi
• Akne ko'payishi mumkin
• Ortiqcha og'irlik olish xavfi

**Yaxshi uyqu uchun maslahatlar:**

📵 **Ekranni o'chiring:** Uxlashdan 1 soat oldin telefon, planshet, kompyuterni qo'ying. Ko'k nur uyquni qo'zg'atadi.

🌡️ **Xona harorati:** Salqin xona (16-19°C) yaxshi uyqu uchun ideal.

⏰ **Tartib:** Har kuni bir vaqtda yotib turish miyani uyquga o'rgatadi.

🫖 **Kechki ichimlik:** Uxlashdan oldin papatiya yoki zira choy. Kofe va energetik ichimliklar — yo'q.

📚 **Uxlashdan oldin:** Kitob o'qish, engil cho'zilish mashqlari.

**Hayz paytida uyqu qiyinlaasadimi?**

Ha, PMS va hayz davrida uxlash qiyinlashishi mumkin. Isitgich yostiq, qulay o'rindiq va uyqudan oldin cho'milish yordam beradi.

**Eslab qoling:**

Uyqu — dangasalik emas, sog'lik. "Hamma uxlab o'tiradi, men esa harakat qilaman" degan fikr noto'g'ri. Yaxshi uyqu eng samarali "davolanish" usullaridan biri.`,
    tags: ['uyqu', 'dam', 'soat', 'gormon', 'telefon', 'tartib'],
    sources: ['American Academy of Sleep Medicine — Teen Sleep', 'CDC: How Much Sleep Do I Need? (cdc.gov)', 'NHS: Sleep and teens (nhs.uk)'],
  },

  // ─── SAVOL-JAVOB ─────────────────────────────────────────────────────────

  {
    id: 'faq-savollar',
    categoryId: 'faq',
    title: 'Ko\'p so\'raladigan savollar',
    emoji: '💬',
    readTime: 6,
    summary: 'Qizlar eng ko\'p so\'raydigan savollarga to\'g\'ridan-to\'g\'ri javoblar.',
    content: `**Hayz kelishidan oldin sezib bo'ladimi?**

Ha. Ko'p qizlar hayzdan 1-2 kun oldin qorin pastida og'riq, ko'krak og'rishi, shishlik yoki kayfiyat o'zgarishlarini sezadi. Bular PMS belgilari.

---

**Birinchi hayz qachon keladi bilsam bo'ladimi?**

To'liq aniqlik bilan yo'q. Lekin qov sohasida oq, shilimshiq ajralma paydo bo'lgandan 6-12 oy o'tib, va ko'krak rivojlanishidan 1.5-2 yil o'tib kelishi ehtimoli katta.

---

**Hayz davrida cho'miling bo'ladimi?**

Ha, albatta! Bu taqiqlangan emas. Aksincha, cho'milish gigiyena va rahatlash uchun juda yaxshi.

---

**Agar ichki kiyimga qon tushsa nima qilaman?**

Sovuq suv bilan (issiq emas!) darhol chayish. Keyin tuz yoki sovuq suvda ushlab turish. Eski dog' bo'lsa, vodorod peroksid yordam beradi.

---

**Hayz qon bir oyda bir marta keladimi yoki ko'proq?**

Odatda oyda bir marta. Agar bir oyda ikki marta qon ko'rsangiz, shifokorga murojaat qiling.

---

**Tampon ishlatish paytida his qilish mumkinmi?**

To'g'ri kiritilgan tamponni his qilmasligingiz kerak. Agar og'riq sezayotgan bo'lsangiz, tampon to'g'ri joyga kiritiilmagan — chiqarib, qaytadan kiriting.

---

**Sport yoki raqsga tushish hayzga ta'sir qiladimi?**

Kuchli sport hayz miqdorini biroz o'zgartirishi mumkin, lekin umuman olganda siklga zarari yo'q. Juda professional sportchilar ba'zan hayzni o'tkazib yuboradi — bu kuchli jismoniy stress tufayli.

---

**Hayz paytida suzish mumkinmi?**

Tampon yoki menstrual kosa bilan ha. Prokladka bilan yo'q — suv shimib ketadi.

---

**Hayz kechsa sababini qanday bilaman?**

Stress, kasallik, jismoniy zo'riqish, oz uxlash — bular siklni kechiktirishi mumkin. Agar 3 oydan ko'p o'tib ketsa, shifokorga boring.

---

**O'sish davri necha yoshda tugaydi?**

Ko'pchilik qizlarda 17-21 yoshda asosiy o'zgarishlar tugaydi. Lekin gormonlar butun hayot davomida o'zgarib turadi.`,
    tags: ['savol', 'javob', 'faq', 'cho\'milish', 'tampon', 'kechikish'],
    sources: ['Planned Parenthood — Menstruation FAQ', 'NHS: Periods FAQ (nhs.uk)', 'ACOG: Teen FAQs (acog.org)'],
  },

  {
    id: 'shifokor',
    categoryId: 'faq',
    title: 'Shifokorga qachon murojaat qilish kerak?',
    emoji: '🏥',
    readTime: 4,
    summary: 'Qaysi belgilar jiddiy ekanini va shifokorga borishning to\'g\'ri vaqtini bilish.',
    content: `Ko'p narsalar normal o'sish davrining bir qismi. Lekin ba'zi belgilar shifokorga murojaat qilishni talab qiladi. Uyalinmasdan boring — shifokorlar sizga yordam berishga tayyorlangan.

**Darhol shifokorga boring, agar:**

🚨 Qorin pastida juda kuchli va birdaniga paydo bo'lgan og'riq
🚨 Bir soatda bir prokladkani to'ldirib tashlashdan ko'p qon
🚨 Hayz 10 kundan ko'p davom etsa
🚨 Hayz davrida isitma (38°C dan yuqori)
🚨 Tampon kiritib qo'yib unutgan bo'lsangiz va 8 soatdan ko'p o'tgan bo'lsa

**Navbatdagi davrda shifokorga boring, agar:**

⚠️ 15-16 yoshga yetdingiz va hayz hali boshlanmagan bo'lsa
⚠️ Hayz 90 kundan ko'p o'tkazib yuborilsa
⚠️ Har oyda hayz juda og'riqli bo'lib, dori ham yordam bermasa
⚠️ Hayz sikli juda qisqa (21 kundan qisqa) yoki juda uzun (35 kundan uzun) bo'lsa
⚠️ Intim sohadan yoqimsiz hidli yoki rangi g'alati (sariq/yashil) ajralma chiqsa
⚠️ Ko'kraklaringizda qattiqlashgan bo'lak yoki og'riq paydo bo'lsa
⚠️ Sichqon panjasidek katta pıhtılar bo'lsa

**Qaysi shifokorga borish kerak?**

Ginekolog — ayollar sog'ligi bo'yicha mutaxassis. Agar ginekologga borish qiyin bo'lsa, avval umumiy shifokor yoki terapevtga murojaat qiling.

**Shifokorga borishdan qo'rqasizmi?**

Ko'p qizlar shifokorga borishdan uyaladi. Lekin shifokorlar har kuni minglab qizlar bilan ishlaydi. Ular sizni hukm qilmaydi — yordam beradi.

Murojaat qilishdan oldin savollaringizni yozib boring va shifokorga bering.

**Eslab qoling:** O'z sog'lig'ingizni e'tiborsiz qoldirmang. Erta murojaat — tez davolanish.`,
    tags: ['shifokor', 'ginekolog', 'murojaat', 'jiddiy', 'belgi'],
    sources: ['ACOG: When to See a Gynecologist (acog.org)', 'Mayo Clinic — Teen gynecology visits (mayoclinic.org)', 'NHS: First gynaecology appointment (nhs.uk)'],
  },
]
