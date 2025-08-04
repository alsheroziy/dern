import React, { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import {
  Star,
  ShoppingCart,
  Heart,
  Truck,
  Shield,
  RotateCcw,
  Minus,
  Plus,
} from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../contexts/CartContext";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const features = [
    {
      icon: Truck,
      title: "Bepul yetkazib berish",
      description: "$50 dan ortiq buyurtmalarda bepul yetkazib berish",
    },
    {
      icon: Shield,
      title: "Xavfsiz to'lov",
      description: "100% xavfsiz to'lov",
    },
    {
      icon: RotateCcw,
      title: "Oson qaytarish",
      description: "30 kunlik qaytarish siyosati",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12">
          {/* Product Images */}
          <div className="mb-8 lg:mb-0">
            <div className="aspect-square mb-4 rounded-xl overflow-hidden bg-slate-100">
              <img
                src={product.images[selectedImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index
                        ? "border-emerald-500"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-emerald-600 uppercase tracking-wide">
                  {product.category}
                </span>
                <button className="text-slate-400 hover:text-red-500 transition-colors">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

              <h1 className="text-3xl font-bold text-slate-800 mb-4">
                {product.name}
              </h1>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-slate-600">
                    {product.rating} ({product.reviewCount} ta baho)
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-slate-800">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-slate-500 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="bg-orange-100 text-orange-600 text-sm font-semibold px-2 py-1 rounded-full">
                    ${(product.originalPrice - product.price).toFixed(2)} tejang
                  </span>
                )}
              </div>

              <p className="text-slate-600 leading-relaxed mb-6">
                {product.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-100 text-slate-600 text-sm px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-slate-700">
                  Miqdor:
                </span>
                <div className="flex items-center border border-slate-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-slate-50 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 text-center min-w-[3rem]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-slate-50 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>
                    {product.inStock ? "Savatga qo'shish" : "Skladda yo'q"}
                  </span>
                </button>

                <button className="bg-slate-800 hover:bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                  Hozir xarid qilish
                </button>
              </div>

              {product.inStock && (
                <p className="text-sm text-green-600 font-medium">
                  ✓ Skladda va yuborishga tayyor
                </p>
              )}
            </div>

            {/* Features */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-800">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-slate-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                Mahsulot haqida
              </h3>
              <dl className="space-y-2">
                <div className="flex">
                  <dt className="text-sm font-medium text-slate-600 w-24">
                    Brend:
                  </dt>
                  <dd className="text-sm text-slate-800">{product.brand}</dd>
                </div>
                <div className="flex">
                  <dt className="text-sm font-medium text-slate-600 w-24">
                    Toifa:
                  </dt>
                  <dd className="text-sm text-slate-800 capitalize">
                    {product.category}
                  </dd>
                </div>
                <div className="flex">
                  <dt className="text-sm font-medium text-slate-600 w-24">
                    SKU:
                  </dt>
                  <dd className="text-sm text-slate-800">
                    DM-{product.id.padStart(6, "0")}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
