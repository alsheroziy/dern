import React from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../contexts/CartContext";

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, clearCart, total, itemCount } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="w-24 h-24 mx-auto bg-slate-100 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-slate-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Savatchangiz bo'sh
            </h2>
            <p className="text-slate-600 mb-6">
              Xarid qilish uchun mahsulot qo'shing
            </p>
            <Link
              to="/products"
              className="inline-flex items-center bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Xaridni davom ettirish
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Xaridni davom ettirish
          </Link>
          <h1 className="text-3xl font-bold text-slate-800">Savat</h1>
          <p className="text-slate-600 mt-2">
            {itemCount} {itemCount === 1 ? "mahsulot" : "mahsulot"}{" "}
            savatchangizda
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4 mb-8 lg:mb-0">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-lg shadow-sm border border-slate-200 p-6"
              >
                <div className="flex items-start space-x-4">
                  <Link
                    to={`/product/${item.product.id}`}
                    className="flex-shrink-0"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.id}`}
                      className="text-lg font-semibold text-slate-800 hover:text-emerald-600 transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-slate-600 mt-1">
                      {item.product.brand}
                    </p>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                      {item.product.description}
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium text-slate-700">
                          Miqdor:
                        </span>
                        <div className="flex items-center border border-slate-200 rounded-lg">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="p-1 hover:bg-slate-50 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 py-1 text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="p-1 hover:bg-slate-50 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <span className="text-lg font-bold text-slate-800">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 font-medium text-sm"
              >
                Savatni tozalash
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">
                Buyurtma haqida
              </h2>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-slate-600">Oraliq summa</span>
                  <span className="text-slate-800">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Yetkazib berish</span>
                  <span className="text-slate-800">
                    {total > 50 ? "Bepul" : "$9.99"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Soliq</span>
                  <span className="text-slate-800">
                    ${(total * 0.08).toFixed(2)}
                  </span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-slate-800">Jami</span>
                    <span className="text-slate-800">
                      $
                      {(total + (total > 50 ? 0 : 9.99) + total * 0.08).toFixed(
                        2
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {total < 50 && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-emerald-700">
                    Bepul yetkazib berish uchun yana ${(50 - total).toFixed(2)}{" "}
                    lik mahsulot qo'shing!
                  </p>
                </div>
              )}

              <Link
                to="/checkout"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors text-center block"
              >
                To'lovga o'tish
              </Link>

              <p className="text-xs text-slate-500 text-center mt-4">
                Xavfsiz to'lov zamonaviy shifrlash bilan himoyalangan
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
