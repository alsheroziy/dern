import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-bold">Dern-Market</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Moda, elektronika, ofis anjomlari va boshqalar uchun eng yaxshi
              manzil. Sifatli mahsulotlar va a'lo mijozlarga xizmat.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tezkor havolalar</h3>
            <div className="space-y-2">
              <Link
                to="/products"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                Barcha mahsulotlar
              </Link>
              <Link
                to="/products?category=fashion"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                Moda
              </Link>
              <Link
                to="/products?category=electronics"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                Elektronika
              </Link>
              <Link
                to="/products?category=office"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                Ofis anjomlari
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Mijozlarga xizmat</h3>
            <div className="space-y-2">
              <Link
                to="/contact"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                Biz bilan bog'laning
              </Link>
              <Link
                to="/faq"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                FAQ
              </Link>
              <a
                href="#"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                Yetkazib berish haqida
              </a>
              <a
                href="#"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                Qaytarish va almashtirish
              </a>
              <a
                href="#"
                className="block text-slate-300 hover:text-emerald-400 transition-colors text-sm"
              >
                O'lchamlar bo'yicha qo'llanma
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Aloqa ma'lumotlari</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-0.5 text-emerald-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">
                  123 Commerce Street
                  <br />
                  New York, NY 10001
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">
                  +1 (555) 123-4567
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">
                  support@dernmarket.com
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2025 Dern-Market. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a
              href="#"
              className="text-slate-400 hover:text-emerald-400 transition-colors text-sm"
            >
              Maxfiylik siyosati
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-emerald-400 transition-colors text-sm"
            >
              Foydalanish shartlari
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
