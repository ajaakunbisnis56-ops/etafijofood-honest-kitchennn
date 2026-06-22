import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../data";
import { ProductCard } from "../components/ProductCard";
import { DecorativeBg } from "../components/DecorativeBg";

const CATEGORIES = ["Semua Menu", "Bakso", "Nugget", "Puding", "Ikan"];

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("Semua Menu");

  const filteredProducts = activeCategory === "Semua Menu" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="relative w-full">
      <DecorativeBg />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-12">
        {/* Breadcrumb */}
      <div className="text-sm text-brand-gray mb-8">
        <Link to="/" className="hover:text-brand-olive">Beranda</Link> <span className="mx-2">/</span> <span className="font-medium text-brand-dark">Menu Kami</span>
      </div>

      <div className="mb-12 max-w-3xl">
        <h1 className="text-5xl font-serif font-bold text-brand-dark mb-4">Menu Kami</h1>
        <p className="text-brand-gray text-lg">Pilihan makanan rumahan premium yang dibuat dengan bahan pilihan dan penuh kasih sayang untuk momen hangat keluarga Anda.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-24">
            <h3 className="text-xs font-bold tracking-[0.1em] text-brand-gray uppercase mb-6">Kategori</h3>
            <ul className="flex flex-col gap-2 mb-10">
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left px-5 py-3 rounded-full transition-colors flex items-center justify-between ${
                      activeCategory === cat 
                        ? "bg-brand-olive text-[#FFFFFF] font-medium shadow-sm" 
                        : "text-brand-gray hover:bg-gray-100"
                    }`}
                  >
                    {cat}
                    {activeCategory === cat && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                  </button>
                </li>
              ))}
            </ul>

            {/* Promo Card */}
            <div className="bg-[#4A4238] text-white rounded-2xl p-6 shadow-md">
              <span className="text-[10px] font-bold tracking-wider uppercase text-brand-terracotta mb-2 block">Penawaran Spesial</span>
              <h4 className="font-serif text-xl font-bold mb-3 leading-tight">Gratis Ongkir Akhir Pekan</h4>
              <p className="text-white/80 text-sm mb-6 leading-relaxed">Dapatkan bonus gratis ongkir untuk setiap pengantaran di hari Sabtu dan Minggu (S&K Berlaku).</p>
              <button className="px-5 py-2 bg-[#A67B5B] text-white text-sm font-semibold rounded-md hover:bg-[#8e694d] transition-colors">
                Cek Sekarang
              </button>
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
