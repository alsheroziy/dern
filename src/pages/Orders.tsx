import React from "react";
import { Package, Truck, CheckCircle, Clock, Eye } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

interface Order {
  id: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered";
  total: number;
  items: Array<{
    name: string;
    image: string;
    quantity: number;
    price: number;
  }>;
  trackingNumber?: string;
}

const Orders: React.FC = () => {
  const { user } = useAuth();

  // Mock orders data
  const orders: Order[] = [
    {
      id: "ORD-2025-001",
      date: "2025-01-15",
      status: "delivered",
      total: 299.99,
      items: [
        {
          name: "Premium Simsiz Naushniklar",
          image:
            "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=200",
          quantity: 1,
          price: 299.99,
        },
      ],
      trackingNumber: "TRK123456789",
    },
    {
      id: "ORD-2025-002",
      date: "2025-01-12",
      status: "shipped",
      total: 549.98,
      items: [
        {
          name: "Dizayner Teridan Kurtka",
          image:
            "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=200",
          quantity: 1,
          price: 459.99,
        },
        {
          name: "Klassik Krossovkalar",
          image:
            "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=200",
          quantity: 1,
          price: 89.99,
        },
      ],
      trackingNumber: "TRK987654321",
    },
    {
      id: "ORD-2025-003",
      date: "2025-01-10",
      status: "processing",
      total: 249.99,
      items: [
        {
          name: "Aqlli Fitnes Soat",
          image:
            "https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=200",
          quantity: 1,
          price: 249.99,
        },
      ],
    },
  ];

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "processing":
        return <Package className="w-5 h-5 text-blue-500" />;
      case "shipped":
        return <Truck className="w-5 h-5 text-purple-500" />;
      case "delivered":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">
            Ruxsat yo'q
          </h2>
          <p className="text-slate-600">
            Buyurtmalaringizni ko'rish uchun tizimga kiring.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Mening buyurtmalarim
          </h1>
          <p className="text-slate-600 mt-2">
            Buyurtmalaringizni kuzatib boring va boshqaring
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">
              Hali buyurtma yo'q
            </h3>
            <p className="text-slate-600 mb-6">
              Birinchi buyurtmangiz shu yerda ko'rinadi.
            </p>
            <a
              href="/products"
              className="inline-flex items-center bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Xaridni boshlash
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
              >
                {/* Order Header */}
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(order.status)}
                        <span className="font-semibold text-slate-800">
                          Buyurtma {order.id}
                        </span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          order.status
                        )}`}
                      >
                        {order.status === "pending" && "Kutilmoqda"}
                        {order.status === "processing" && "Qayta ishlanmoqda"}
                        {order.status === "shipped" && "Yuborilgan"}
                        {order.status === "delivered" && "Yetkazib berilgan"}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-slate-600">
                      <span>
                        Buyurtma sanasi:{" "}
                        {new Date(order.date).toLocaleDateString()}
                      </span>
                      <span className="font-semibold text-slate-800">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <div className="space-y-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-slate-800">
                            {item.name}
                          </h4>
                          <p className="text-sm text-slate-600">
                            Miqdor: {item.quantity}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-slate-800">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Actions */}
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div className="mb-4 sm:mb-0">
                        {order.trackingNumber && (
                          <p className="text-sm text-slate-600">
                            Kuzatish:{" "}
                            <span className="font-mono font-medium">
                              {order.trackingNumber}
                            </span>
                          </p>
                        )}
                      </div>
                      <div className="flex space-x-3">
                        <button className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-medium">
                          <Eye className="w-4 h-4" />
                          <span>Batafsil ko'rish</span>
                        </button>
                        {order.status === "shipped" && (
                          <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium">
                            <Truck className="w-4 h-4" />
                            <span>Posilkani kuzatish</span>
                          </button>
                        )}
                        {order.status === "delivered" && (
                          <button className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                            Qayta buyurtma berish
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Order Summary Stats */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Package className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800">
              {orders.length}
            </h3>
            <p className="text-slate-600">Jami buyurtmalar</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Truck className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800">
              {orders.filter((o) => o.status === "shipped").length}
            </h3>
            <p className="text-slate-600">Yo'lda</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800">
              {orders.filter((o) => o.status === "delivered").length}
            </h3>
            <p className="text-slate-600">Yetkazib berilgan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
