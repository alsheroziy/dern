import React, { useState } from "react";
import { ChevronDown, ChevronUp, Search, HelpCircle } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const FAQ: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "Buyurtma qanday berish mumkin?",
      answer:
        "Buyurtma berish uchun mahsulotlarimizni ko'rib chiqing, savatga qo'shing va to'lovga o'ting. Hisob yaratish yoki tizimga kirish kerak, keyin yetkazib berish va to'lov ma'lumotlarini kiriting.",
      category: "orders",
    },
    {
      id: 2,
      question: "Qanday to'lov usullarini qabul qilasiz?",
      answer:
        "Biz barcha asosiy kredit kartalarini (Visa, MasterCard, American Express), PayPal, Apple Pay va Google Pay ni qabul qilamiz. Barcha to'lovlar xavfsiz shifrlangan to'lov tizimi orqali amalga oshiriladi.",
      category: "payment",
    },
    {
      id: 3,
      question: "Yetkazib berish qancha vaqt oladi?",
      answer:
        "Oddiy yetkazib berish odatda 3-5 ish kunini oladi. Tezkor yetkazib berish (1-2 ish kuni) va bir kechada yetkazib berish imkoniyatlari ham mavjud. $50 dan ortiq buyurtmalarda bepul yetkazib berish.",
      category: "shipping",
    },
    {
      id: 4,
      question: "Qaytarish siyosatingiz qanday?",
      answer:
        "Biz ko'pchilik mahsulotlar uchun 30 kunlik qaytarish siyosatini taklif qilamiz. Mahsulotlar original holatda, yorliqlari bilan bo'lishi kerak. Ba'zi mahsulotlar, masalan shaxsiy mahsulotlar yoki ichki kiyimlar qaytarilmasligi mumkin.",
      category: "returns",
    },
    {
      id: 5,
      question: "Buyurtmamni qanday kuzatish mumkin?",
      answer:
        "Buyurtmangiz yuborilgandan so'ng, sizga email orqali kuzatish raqami yuboriladi. Shuningdek, hisobingizga kirib, \"Mening buyurtmalarim\" bo'limiga tashrif buyurish orqali buyurtmangizni kuzatishingiz mumkin.",
      category: "orders",
    },
    {
      id: 6,
      question: "Xalqaro yetkazib berish qilasizmi?",
      answer:
        "Hozirda biz faqat AQSh ichida yetkazib beramiz. Yaqin kelajakda xalqaro manzillarga yetkazib berishni kengaytirish ustida ishlaymiz.",
      category: "shipping",
    },
    {
      id: 7,
      question: "Buyurtmamni qanday o'zgartirish yoki bekor qilish mumkin?",
      answer:
        "Buyurtmani berganingizdan keyin 1 soat ichida mijozlarga xizmat ko'rsatish bilan bog'lanib, buyurtmangizni o'zgartirishingiz yoki bekor qilishingiz mumkin. Shundan so'ng buyurtmangizni yuborish uchun qayta ishlashni boshlagan bo'lishimiz mumkin.",
      category: "orders",
    },
    {
      id: 8,
      question: "Mahsulotlaringiz haqiqatdanmi?",
      answer:
        "Ha, barcha mahsulotlarimiz 100% haqiqiy. Biz to'g'ridan-to'g'ri ruxsat etilgan distribyutorlar va ishlab chiqaruvchilar bilan ishlaymiz.",
      category: "products",
    },
    {
      id: 9,
      question: "Promo kodini qanday ishlatish mumkin?",
      answer:
        "To'lov vaqtida \"Promo kod\" maydoniga promo kodingizni kiriting. Chegirma avtomatik ravishda savatchangizdagi mos keladigan mahsulotlarga qo'llaniladi.",
      category: "payment",
    },
    {
      id: 10,
      question: "Agar mahsulot buzilgan bo'lsa nima qilishim kerak?",
      answer:
        "Agar buzilgan mahsulot olgan bo'lsangiz, darhol biz bilan bog'laning va zarar ko'rsatmalarining fotosuratlarini yuboring. Biz almashtirish yoki to'liq qaytarishni tashkil qilamiz.",
      category: "returns",
    },
    {
      id: 11,
      question: "O'lcham almashishni taklif qilasizmi?",
      answer:
        "Ha, biz moda buyumlari uchun 30 kun ichida bepul o'lcham almashishni taklif qilamiz. Mahsulot kiyilmagan va original yorliqlari bilan bo'lishi kerak.",
      category: "returns",
    },
    {
      id: 12,
      question: "Hisob qanday yaratish mumkin?",
      answer:
        'Yuqori o\'ng burchakdagi "Kirish" tugmasini bosing, keyin "Yangi hisob yarating" ni tanlang. Ma\'lumotlaringizni to\'ldiring va email manzilingizni tasdiqlang.',
      category: "account",
    },
  ];

  const categories = [
    { value: "all", label: "Barcha toifalar" },
    { value: "orders", label: "Buyurtmalar" },
    { value: "shipping", label: "Yetkazib berish" },
    { value: "returns", label: "Qaytarish va almashtirish" },
    { value: "payment", label: "To'lov" },
    { value: "products", label: "Mahsulotlar" },
    { value: "account", label: "Hisob" },
  ];

  const filteredFAQs = faqData.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold mb-4">
            Tez-tez so'raladigan savollar
          </h1>
          <p className="text-xl text-slate-300">
            Mahsulotlar, yetkazib berish, qaytarish va boshqa savollarga
            javoblarni toping.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Javoblarni qidiring..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-6 py-4 text-left focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-inset"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-800 pr-4">
                      {item.question}
                    </h3>
                    {openItems.includes(item.id) ? (
                      <ChevronUp className="w-5 h-5 text-slate-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                    )}
                  </div>
                </button>

                {openItems.includes(item.id) && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-slate-100 pt-4">
                      <p className="text-slate-600 leading-relaxed">
                        {item.answer}
                      </p>
                      <div className="mt-3">
                        <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-medium px-2 py-1 rounded-full">
                          {
                            categories.find(
                              (cat) => cat.value === item.category
                            )?.label
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                Hech narsa topilmadi
              </h3>
              <p className="text-slate-600">
                Qidiruv so'zlarini o'zgartiring yoki boshqa toifani tanlang.
              </p>
            </div>
          )}
        </div>

        {/* Contact Support */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 mt-12 text-center">
          <h3 className="text-xl font-semibold text-emerald-800 mb-2">
            Hali ham yordam kerakmi?
          </h3>
          <p className="text-emerald-700 mb-6">
            Kerakli javobni topa olmadingizmi? Mijozlarga xizmat ko'rsatish
            jamoamiz yordam beradi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Yordam xizmatiga murojaat qiling
            </a>
            <a
              href="mailto:support@dernmarket.com"
              className="inline-flex items-center justify-center border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Email yuboring
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
