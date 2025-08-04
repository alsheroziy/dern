import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, Grid, List, SortAsc } from "lucide-react";
import ProductGrid from "../components/Product/ProductGrid";
import { products } from "../data/products";
import { Product } from "../types";

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("name");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [priceRange, setPriceRange] = useState([0, 1000]);

  const categories = [
    { value: "all", label: "Barcha toifalar" },
    { value: "fashion", label: "Moda" },
    { value: "electronics", label: "Elektronika" },
    { value: "office", label: "Ofis anjomlari" },
    { value: "accessories", label: "Aksessuarlar" },
  ];

  const sortOptions = [
    { value: "name", label: "Nomi A-Z" },
    { value: "price-low", label: "Narx: Pastdan yuqoriga" },
    { value: "price-high", label: "Narx: Yuqoridan pastga" },
    { value: "rating", label: "Eng yuqori baholangan" },
    { value: "newest", label: "Eng yangi" },
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product: Product) => {
      const categoryMatch =
        selectedCategory === "all" || product.category === selectedCategory;
      const priceMatch =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      return categoryMatch && priceMatch;
    });

    // Sort products
    filtered.sort((a: Product, b: Product) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return parseInt(b.id) - parseInt(a.id);
        default:
          return 0;
      }
    });

    return filtered;
  }, [selectedCategory, priceRange, sortBy]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Barcha mahsulotlar
          </h1>
          <p className="text-slate-600">
            {filteredAndSortedProducts.length} ta mahsulot {products.length}{" "}
            tadan ko'rsatilmoqda
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Sidebar Filters */}
          <div
            className={`lg:col-span-1 ${
              showFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                Filtrlash
              </h3>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-700 mb-3">
                  Toifa
                </h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category.value} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={category.value}
                        checked={selectedCategory === category.value}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className="text-emerald-500 focus:ring-emerald-500"
                      />
                      <span className="ml-2 text-sm text-slate-600">
                        {category.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-700 mb-3">
                  Narx oralig'i
                </h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([0, parseInt(e.target.value)])
                    }
                    className="w-full accent-emerald-500"
                  />
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>$0</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setPriceRange([0, 1000]);
                  searchParams.delete("category");
                  setSearchParams(searchParams);
                }}
                className="w-full text-sm text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Barcha filtrlarni tozalash
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 bg-white rounded-lg shadow-sm border border-slate-200 p-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center space-x-2 text-slate-600 hover:text-slate-800"
              >
                <Filter className="w-4 h-4" />
                <span>Filtrlash</span>
              </button>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <SortAsc className="w-4 h-4 text-slate-600" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-sm border-0 focus:ring-0 focus:outline-none text-slate-600"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center space-x-2 border-l border-slate-200 pl-4">
                  <button className="p-1 text-slate-400 hover:text-slate-600">
                    <Grid className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-slate-400 hover:text-slate-600">
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <ProductGrid products={filteredAndSortedProducts} />

            {/* Load More Button */}
            {filteredAndSortedProducts.length > 0 && (
              <div className="mt-12 text-center">
                <button className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                  Ko'proq mahsulot yuklash
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
