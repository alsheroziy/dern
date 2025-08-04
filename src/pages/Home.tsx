import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, Headphones, RotateCcw } from "lucide-react";
import ProductGrid from "../components/Product/ProductGrid";
import { featuredProducts, newArrivals } from "../data/products";

const Home: React.FC = () => {
  const features = [
    {
      icon: Truck,
      title: "Bepul yetkazib berish",
      description: "$50 dan ortiq buyurtmalarda bepul yetkazib berish",
    },
    {
      icon: Shield,
      title: "Xavfsiz to'lov",
      description: "100% xavfsiz to'lov tizimi",
    },
    {
      icon: Headphones,
      title: "24/7 yordam",
      description: "Kunduzi-kechasi mijozlarga xizmat",
    },
    {
      icon: RotateCcw,
      title: "Oson qaytarish",
      description: "30 kunlik qaytarish siyosati",
    },
  ];

  const categories = [
    {
      name: "Moda",
      image:
        "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400",
      link: "/products?category=fashion",
    },
    {
      name: "Elektronika",
      image:
        "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400",
      link: "/products?category=electronics",
    },
    {
      name: "Ofis",
      image:
        "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=400",
      link: "/products?category=office",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Ajoyib
                  <span className="block text-emerald-400">Mahsulotlarni</span>
                  Kashf eting
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed">
                  Eng so'nggi moda, zamonaviy elektronika va yuqori sifatli ofis
                  anjomlarini xarid qiling. Sifatli mahsulotlar eng yaxshi
                  narxlarda.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors group"
                >
                  Xarid qilish
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/products?featured=true"
                  className="inline-flex items-center justify-center border-2 border-white/20 hover:border-emerald-400 text-white hover:text-emerald-400 px-8 py-4 rounded-lg font-semibold transition-colors"
                >
                  Tavsiya etilgan mahsulotlar
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Moda"
                  className="rounded-xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300"
                />
                <img
                  src="https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Elektronika"
                  className="rounded-xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-300 mt-8"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Toifa bo'yicha xarid qiling
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Moda, elektronika va ofis anjomlarining maxsus tanlangan
              to'plamlarini ko'rib chiqing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="group relative overflow-hidden rounded-xl aspect-square"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">
                Tavsiya etilgan mahsulotlar
              </h2>
              <p className="text-slate-600">
                To'plamimizdan qo'lda tanlanganlar
              </p>
            </div>
            <Link
              to="/products"
              className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center group"
            >
              Barchasini ko'rish
              <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">
                Yangi kelganlar
              </h2>
              <p className="text-slate-600">
                Do'konimizga yangi qo'shilgan mahsulotlar
              </p>
            </div>
            <Link
              to="/products?sort=newest"
              className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center group"
            >
              Barchasini ko'rish
              <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <ProductGrid products={newArrivals} />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Yangiliklardan xabardor bo'ling
          </h2>
          <p className="text-emerald-100 mb-8 text-lg">
            Maxsus takliflar va yangi mahsulotlar haqida xabarnoma olish uchun
            obuna bo'ling
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Emaillingizni kiriting"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
            <button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Obuna bo'lish
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
