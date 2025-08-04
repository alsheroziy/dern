import { Product } from "../types";

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Simsiz Naushniklar",
    description:
      "Yuqori sifatli shovqinni bostiruvchi va a'lo ovozli simsiz naushniklar. Musiqa ishqibozlari va professionallar uchun ideal.",
    price: 299.99,
    originalPrice: 399.99,
    image:
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    category: "electronics",
    inStock: true,
    rating: 4.8,
    reviewCount: 342,
    brand: "AudioPro",
    tags: ["wireless", "noise-cancelling", "premium"],
  },
  {
    id: "2",
    name: "Dizayner Teridan Kurtka",
    description:
      "Yuqori sifatli materiallardan tayyorlangan nafis teri kurtka. Zamonaviy va qulaylikni birlashtirgan abadiy kiyim.",
    price: 459.99,
    originalPrice: 599.99,
    image:
      "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    category: "fashion",
    inStock: true,
    rating: 4.9,
    reviewCount: 128,
    brand: "StyleCraft",
    tags: ["leather", "designer", "jacket"],
  },
  {
    id: "3",
    name: "Aqlli Fitnes Soat",
    description:
      "Yurak urishi, GPS va aqlli bildirishnomalar bilan jihozlangan zamonaviy fitnes soati.",
    price: 249.99,
    image:
      "https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    category: "electronics",
    inStock: true,
    rating: 4.6,
    reviewCount: 891,
    brand: "FitTech",
    tags: ["fitness", "smartwatch", "health"],
  },
  {
    id: "4",
    name: "Ergonomik Ofis Stuli",
    description:
      "Bel uchun qulay va balandligi sozlanadigan professional ofis stuli. Uzoq ishlash uchun ideal.",
    price: 329.99,
    originalPrice: 449.99,
    image:
      "https://images.pexels.com/photos/4050299/pexels-photo-4050299.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/4050299/pexels-photo-4050299.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    category: "office",
    inStock: true,
    rating: 4.7,
    reviewCount: 203,
    brand: "OfficeComfort",
    tags: ["ergonomic", "office", "chair"],
  },
  {
    id: "5",
    name: "Klassik Krossovkalar",
    description:
      "Har kuni kiyish uchun qulay va zamonaviy krossovkalar. Barqaror materiallardan tayyorlangan.",
    price: 89.99,
    originalPrice: 119.99,
    image:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    category: "fashion",
    inStock: true,
    rating: 4.5,
    reviewCount: 456,
    brand: "ComfortStep",
    tags: ["sneakers", "casual", "sustainable"],
  },
  {
    id: "6",
    name: "Professional Stol Chirog'i",
    description:
      "Bir nechta yorug'lik darajalari va USB zaryadlash portiga ega sozlanadigan LED stol chirog'i.",
    price: 79.99,
    image:
      "https://images.pexels.com/photos/1129019/pexels-photo-1129019.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/1129019/pexels-photo-1129019.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    category: "office",
    inStock: true,
    rating: 4.4,
    reviewCount: 167,
    brand: "LightPro",
    tags: ["LED", "desk", "adjustable"],
  },
  {
    id: "7",
    name: "Simsiz Zaryadlash Paneli",
    description:
      "Barcha Qi moslamalari uchun mos tezkor simsiz zaryadlash paneli. Zamonaviy va samarali dizayn.",
    price: 49.99,
    originalPrice: 69.99,
    image:
      "https://images.pexels.com/photos/4526471/pexels-photo-4526471.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/4526471/pexels-photo-4526471.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    category: "electronics",
    inStock: true,
    rating: 4.3,
    reviewCount: 234,
    brand: "ChargeTech",
    tags: ["wireless", "charging", "fast"],
  },
  {
    id: "8",
    name: "Dizayner Qo'l Sumi",
    description:
      "Yuqori sifatli teridan tayyorlangan nafis dizayner sumkasi. Kundalik va rasmiy tadbirlar uchun mos.",
    price: 199.99,
    originalPrice: 299.99,
    image:
      "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=500",
    images: [
      "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    category: "fashion",
    inStock: true,
    rating: 4.8,
    reviewCount: 189,
    brand: "LuxeFashion",
    tags: ["handbag", "leather", "designer"],
  },
];

export const featuredProducts = products.slice(0, 4);
export const newArrivals = products.slice(4);
