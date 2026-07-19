import type { Phase } from '../types'

export interface PhaseTip {
  phase: Phase
  activities: string[]
  foods: string[]
  avoid: string[]
}

export const PHASE_TIPS: Record<Phase, PhaseTip> = {
  period: {
    phase: 'period',
    activities: [
      '🚶 Engil yurish yoki sog\'lom sayr',
      '🧘 Yin yoga — qorin og\'rig\'ini kamaytiradi',
      '📖 Kitob o\'qish yoki sevimli kino tomosha qilish',
      '🛁 Issiq vanna — mushak tarangligini kamaytiradi',
      '🎵 Musiqa tinglash va dam olish',
      '✍️ Kundalik yozish — his-tuyg\'ularingizni ifodalang',
      '🕯️ Aromaterapi — lavanda yoki chamomile',
    ],
    foods: [
      '🥩 Temirga boy ovqat: jigar, qo\'ziqorin, loviya',
      '🍌 Banan — magniy beradi, og\'riqni kamaytiradi',
      '🫖 Zanjabil yoki papatiya choy',
      '🥣 Issiq sho\'rva — isitadi va tasalli beradi',
      '🍊 Apelsin — C vitamini temir so\'rilishini yaxshilaydi',
      '🥬 Ismaloq — temir va foliy kislota',
      '🫐 Qoragʻat va rezavor — antioxidantlar',
    ],
    avoid: [
      '☕ Kofein va energetik ichimliklarni kamaytiring',
      '🧂 Juda sho\'r va qayta ishlangan ovqatlardan saqlaning',
      '🍬 Shakarli ichimliklar shishishni kuchaytiradi',
      '🧊 Sovuq ovqat va ichimliklardan saqlaning',
      '🍟 Yog\'li fast food — og\'riqni kuchaytiradi',
    ],
  },
  follicular: {
    phase: 'follicular',
    activities: [
      '💪 Kuch mashqlari yoki intensiv trening — energiya yuqori',
      '💃 Raqsga tushish yoki yangi sport turi sinash',
      '✨ Yangi loyiha yoki ijodiy ish boshlash',
      '🚴 Velosiped minish yoki tashqi faoliyat',
      '🏋️ Og\'irlik ko\'tarish — bu fazada muskul yaxshi o\'sadi',
      '🎨 Ijodiy mashg\'ulot: rasm, musiqa, qo\'l ishi',
      '🏃 Ertalabki yugurish — energiyani oshiradi',
      '🤸 Stretching yoki pilates',
    ],
    foods: [
      '🥦 Yashil sabzavotlar: brokkoli, ismaloq, kale',
      '🥚 Tuxum — oqsil va B vitaminlari',
      '🫙 Fermentlangan ovqat: qatiq, kefir — hazm uchun',
      '🌾 Murakkab uglevodlar: jo\'xori non, jigarrang guruch',
      '🥑 Avokado — sog\'lom yog\'lar va vitamin E',
      '🐔 Tovuq go\'shti — oqsil va sink',
      '🍋 Limon — detoks va C vitamini',
      '🌰 Zig\'ir urug\'i — fitoestrogen va omega-3',
    ],
    avoid: [
      '🍬 Ortiqcha shakardan saqlaning',
      '🍕 Qayta ishlangan ovqat hormonlarni buzadi',
      '🥤 Gaz li ichimliklar — shishishga olib keladi',
    ],
  },
  ovulation: {
    phase: 'ovulation',
    activities: [
      '🏃 Intensiv cardio: yugurish, velosiped, suzish',
      '👥 Guruh sporti yoki jamoa mashg\'uloti',
      '🎉 Sotsial faollik — bu davr muloqot uchun eng qulay',
      '🏊 Suzish — butun tana mashqi',
      '⛰️ Piyoda yurish yoki tog\'lar sayri',
      '🎾 Tennis yoki raketbal — refleks va koordinatsiya',
    ],
    foods: [
      '🐟 Yog\'li baliq: losos, sardina — omega-3',
      '🫐 Rezavor mevalar: antioxidantlar manbayi',
      '🥕 Sabzi va qovoq — beta-karotin',
      '🥜 Yong\'oq va urug\'lar — sog\'lom yog\'lar',
      '🥗 Rang-barang salat — turli vitaminlar',
      '🍅 Pomidor — likopen va C vitamini',
    ],
    avoid: [
      '🍺 Alkogoldan saqlaning',
      '🧂 Sho\'r ovqatlar shishishni kuchaytiradi',
      '🍔 Yog\'li taomlar energiyani kamaytiradi',
    ],
  },
  luteal: {
    phase: 'luteal',
    activities: [
      '🧘 Yoga yoki meditatsiya — PMS belgilarini kamaytiradi',
      '🏊 Cho\'milish yoki engil suzish',
      '🌿 Tabiatda yurish — stress pasaytiradi',
      '🎵 Musiqa tinglash yoki raqsga tushish',
      '📓 Jurnal yozish — his-tuyg\'ularingizni tartibga soling',
      '🕯️ Issiq vanna va dam olish rituali',
      '🤸 Engil cho\'zilish — mushak og\'riqlariga yordam beradi',
      '🎨 Ijodiy mashg\'ulot — ijobiy energiya beradi',
      '🌸 Do\'stlar bilan suhbat — emotsional qo\'llab-quvvatlash',
      '📚 Kitob yoki podcast — ongni tinchlantiради',
    ],
    foods: [
      '🎃 Qovoq urug\'i — magniy manbayi, asabni tinchlantiradi',
      '🍫 Qoq shokolad (70%+) — kayfiyatni ko\'taradi',
      '🍠 Battat (sweet potato) — murakkab uglevod',
      '🥛 Sut mahsulotlari — kalsiy va D vitamini',
      '🍌 Banan — serotonin ishlab chiqarishga yordam beradi',
      '🥦 Brokkoli — B6 vitamini, PMS belgilarini kamaytiradi',
      '🫖 Papatiya choy — tinchlantiradi va uxlashga yordam beradi',
      '🐟 Yog\'li baliq — omega-3 kayfiyatni yaxshilaydi',
      '🥑 Avokado — gormonlarni muvozanatlashtirishga yordam beradi',
      '🌰 Yong\'oq — magniy va sog\'lom yog\'lar',
    ],
    avoid: [
      '☕ Kofein — asabiylikni kuchaytiradi',
      '🍷 Alkogol — PMS belgilarini yomonlashtiradi',
      '🍬 Shakar — qon shakari keskin o\'zgarib kayfiyatga ta\'sir qiladi',
      '🧂 Sho\'r ovqat — shishishni kuchaytiradi',
      '🍟 Fast food — yallig\'lanishni oshiradi',
    ],
  },
}
