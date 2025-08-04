import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Contact form submitted:", formData);
    alert("Xabaringiz uchun rahmat! Tez orada siz bilan bog'lanamiz.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email yuboring",
      details: "support@dernmarket.com",
      description: "Istalgan vaqtda email yuboring!",
    },
    {
      icon: Phone,
      title: "Qo'ng'iroq qiling",
      details: "+1 (555) 123-4567",
      description: "Dushanbadan juma 8:00 dan 17:00 gacha",
    },
    {
      icon: MapPin,
      title: "Bizni ziyorat qiling",
      details: "123 Commerce Street, New York, NY 10001",
      description: "Ofisimizga kelib salom bering",
    },
    {
      icon: Clock,
      title: "Ish vaqti",
      details: "Dushanba - Juma: 8:00 - 17:00",
      description: "Dam olish kunlari: 10:00 - 14:00",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Biz bilan bog'laning</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Savolingiz, taklifingiz yoki yordamga muhtojmisiz? Biz bilan
            bog'laning, tez orada javob beramiz.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                Xabar yuboring
              </h2>
              <p className="text-slate-600">
                Quyidagi formani to'ldiring va biz sizga tez orada javob
                beramiz.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    To'liq ism
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="To'liq ismingiz"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Email manzili
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Mavzu
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Mavzuni tanlang</option>
                  <option value="general">Umumiy savol</option>
                  <option value="order">Buyurtma bo'yicha yordam</option>
                  <option value="technical">Texnik muammo</option>
                  <option value="billing">To'lov bo'yicha savol</option>
                  <option value="return">Qaytarish va almashtirish</option>
                  <option value="partnership">Hamkorlik taklifi</option>
                  <option value="other">Boshqa</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Xabar
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                  placeholder="Qanday yordam bera olishimizni yozing..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Xabar yuborish</span>
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Bog'laning
              </h2>
              <p className="text-slate-600 mb-8">
                Biz sizga yordam berish va savollaringizga javob berishga
                tayyormiz. Sizdan xabar kutamiz.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-emerald-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-800 mb-1">
                        {info.title}
                      </h3>
                      <p className="text-slate-800 font-medium mb-1">
                        {info.details}
                      </p>
                      <p className="text-sm text-slate-600">
                        {info.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                Bizning manzil
              </h3>
              <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-500">
                    Interaktiv xarita shu yerda bo'ladi
                  </p>
                  <p className="text-sm text-slate-400">
                    123 Commerce Street, New York, NY 10001
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Link */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-emerald-800 mb-2">
                Tez javoblarni qidiryapsizmi?
              </h3>
              <p className="text-emerald-700 mb-4">
                Tez-tez so'raladigan savollar bo'limimizni ko'ring.
              </p>
              <a
                href="/faq"
                className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium"
              >
                FAQ bo'limiga o'tish →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
