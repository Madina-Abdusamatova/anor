// src/pages/PrivacyPolicy.tsx

interface Props {
  onBack: () => void
}

const sections = [
  {
    title: "1. Biz Kimmiz",
    content: `Anor Qizlar — O'zbekistonda 9 yoshdan yuqori foydalanuvchilar uchun mo'ljallangan hayz salomatligi ilovasi. Ushbu siyosat bo'yicha savollaringiz bo'lsa, sahifa oxiridagi aloqa ma'lumotlari orqali biz bilan bog'laning.`,
  },
  {
    title: "2. Qanday Ma'lumotlar To'planadi",
    content: `Biz faqat ilovani ishlashi uchun zarur bo'lgan ma'lumotlarni to'playmiz:`,
    list: [
      "Ism va yosh — ro'yxatdan o'tish vaqtida siz tomonidan kiritiladigan, faqat qurilmangizda saqlanadigan ma'lumotlar.",
      "Hayz tsikli sanalari va faza ma'lumotlari — faqat qurilmangizda saqlanadi.",
      "Kundalik yozuvlar — ilovada yozgan shaxsiy qaydlaringiz, faqat qurilmangizda saqlanadi.",
      "Avatar tanlovi — tanlangan profil rasmi, faqat qurilmangizda saqlanadi.",
    ],
    highlight:
      "✦ Yuqoridagi ma'lumotlarning hech biri serverlarimizga yuklanmaydi yoki uchinchi shaxslarga uzatilmaydi.",
  },
  {
    title: "3. Anonim Savol Xizmati",
    content: `Anor Qizlar orqali malakali ginekologga ixtiyoriy ravishda anonim savol yuborish imkoniyati mavjud — bu Telegram-bot orqali amalga oshiriladi.`,
    list: [
      "Savollar anonim tarzda yuboriladi — ism, yosh yoki tsikl ma'lumotlari ilova qilinmaydi.",
      "Savollar Telegram orqali uzatiladi va Telegram Maxfiylik Siyosatiga bo'ysunadi.",
      "Yuborilgan savollar bizning hech qanday bazamizda saqlanmaydi.",
      "Ginekologning javobi Telegram orqali yetkaziladi.",
    ],
    footer:
      "Ushbu xizmatdan foydalanib, savolingiz Telegram platformasi orqali o'tishini qabul qilgan bo'lasiz.",
  },
  {
    title: "4. Ma'lumotlarni Saqlash va Xavfsizlik",
    content: `Anor Qizlar to'plagan barcha shaxsiy ma'lumotlar qurilmangizdagi xavfsiz lokal xotirada saqlanadi. Biz shaxsiy ma'lumotlaringizni saqlaydigan serverlarni boshqarmaymiz. Ilovani o'chirib tashlasangiz, ma'lumotlaringiz qurilmangizdan butunlay o'chiriladi.`,
  },
  {
    title: "5. Bolalar Maxfiyligi",
    content: `Anor Qizlar 9 yoshdan yuqori foydalanuvchilar uchun mo'ljallangan. Biz 13 yoshdan kichik bolalarning shaxsiy ma'lumotlarini ota-ona yoki vasiyning rozilligisiz to'plashni kafolatlamaymiz. Agar siz ota-ona yoki vasiy bo'lsangiz va farzandingizning ilova foydalanishi haqida savollaringiz bo'lsa, iltimos biz bilan bog'laning.\n\nBarcha ma'lumotlar faqat foydalanuvchining qurilmasida saqlanishi va serverlarimizga uzatilmasligi sababli, hech qaysi yosh guruhidan bulutli ma'lumot to'planmaydi.`,
  },
  {
    title: "6. Uchinchi Tomon Xizmatlari",
    content: `Biz faqat Telegram bilan aloqa qilamiz — va bu faqat siz anonim savol yuborishni tanlaganingizda amalga oshadi. Biz hech qanday reklama tarmog'i, tahlil platformasi yoki ma'lumot brokeri bilan ishlamaymiz.`,
  },
  {
    title: "7. Sizning Huquqlaringiz",
    content: `Siz o'z ma'lumotlaringizni to'liq nazorat qilasiz:`,
    list: [
      "Kirish: Barcha ma'lumotlaringiz ilovada istalgan vaqtda ko'rinadi.",
      "O'chirish: Ma'lumotlaringizni ilova sozlamalari orqali yoki ilovani o'chirib tashlash orqali istalgan vaqtda o'chirishingiz mumkin.",
      "Hisob talab qilinmaydi: Ilova onlayn hisob yaratishni talab qilmaydi.",
    ],
  },
  {
    title: "8. Siyosatdagi O'zgarishlar",
    content: `Ushbu maxfiylik siyosatini yangilasak, ilova orqali sizni xabardor qilamiz va "Oxirgi yangilanish" sanasini yangilaymiz. O'zgartirishlardan keyin ilovadan foydalanishni davom ettirish yangilangan siyosatni qabul qilganingizni bildiradi.`,
  },
];

export function PrivacyPolicy({ onBack }: Props) {
  return (
    <div className="min-h-screen bg-rose-50 text-stone-800">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-rose-50/90 backdrop-blur-sm border-b border-rose-100 px-4 py-3 flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 rounded-full hover:bg-rose-100 transition-colors"
          aria-label="Orqaga"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-rose-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <h1 className="text-base font-semibold text-rose-800 tracking-wide">
          Maxfiylik Siyosati
        </h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 pb-16">
        {/* App name + date */}
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
            Anor Qizlar
          </span>
          <p className="text-xs text-stone-400 mt-1">
            Oxirgi yangilanish: 10 iyun 2026
          </p>
        </div>

        {/* Intro card */}
        <div className="bg-white border-l-4 border-rose-400 rounded-r-xl px-5 py-4 mb-8 shadow-sm">
          <p className="text-sm text-stone-600 leading-relaxed">
            Anor Qizlar qizlar va yosh ayollar o'z tanalarini xavfsiz va maxfiy
            muhitda tushunishlari uchun yaratilgan. Shaxsiy ma'lumotlaringiz
            faqat qurilmangizda saqlanadi. Biz sizning ma'lumotlaringizni hech
            kimga sotmaymiz, ijaraga bermaymiz yoki ulashmaymiz.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.title} className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-widest text-rose-500 mb-3">
                {section.title}
              </h2>

              {section.content && (
                <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-line mb-3">
                  {section.content}
                </p>
              )}

              {section.list && (
                <ul className="space-y-2 mb-3">
                  {section.list.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-stone-600">
                      <span className="text-rose-300 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.highlight && (
                <div className="bg-rose-50 rounded-xl px-4 py-3 text-xs text-rose-700 font-medium">
                  {section.highlight}
                </div>
              )}

              {section.footer && (
                <p className="text-xs text-stone-400 mt-3 italic">
                  {section.footer}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-8 bg-rose-100 rounded-2xl p-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-rose-500 mb-3">
            9. Biz Bilan Bog'laning
          </h2>
          <p className="text-sm text-stone-600 mb-3">
            Ushbu maxfiylik siyosati bo'yicha savol yoki tashvishlaringiz
            bo'lsa, iltimos murojaat qiling:
          </p>
          <div className="bg-white rounded-xl px-4 py-3 space-y-1">
            <p className="text-sm font-semibold text-stone-700">Anor Qizlar</p>
            <a
              href="mailto:anorqizlar@gmail.com"
              className="text-sm text-rose-600 hover:underline"
            >
              📧 anorqizlar@gmail.com
            </a>
            <p className="text-sm text-stone-500">🌍 O'zbekiston</p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-stone-300 mt-10">
          © 2026 Anor Qizlar. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </div>
  )
}
