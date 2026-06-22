import React from "react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../data";
import { ProductCard } from "../components/ProductCard";
import { TestimonialCard } from "../components/TestimonialCard";
import { Leaf, Utensils, ClipboardCheck } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Eleanor Thompson",
    role: "Local Food Critic",
    quote: "Baksonya terasa seperti masakan rumah sendiri. Kuahnya gurih dan dagingnya benar-benar terasa.",
    avatar: "https://i.pravatar.cc/150?u=eleanor",
  },
  {
    name: "Marcus Chen",
    role: "Software Architect",
    quote: "Dimsumnya lembut dan isiannya banyak. Cocok untuk camilan maupun makan bersama keluarga.",
    avatar: "https://i.pravatar.cc/150?u=marcus",
  },
  {
    name: "Joel",
    role: "Software Engineer",
    quote: "Pudingnya teksturnya silky dan manisnya pas. Bikin nostalgia makan di rumah saat liburan.",
    avatar: "https://i.pravatar.cc/150?u=joel",
  },
];

import { DecorativeBg } from "../components/DecorativeBg";

export const Home = () => {
  return (
    <div className="w-full flex flex-col">
      {/* Section A: Hero Section */}
      <section className="relative w-full h-[600px] flex items-center overflow-hidden">
        <video 
          key="home-bg-video"
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="https://res.cloudinary.com/dcymeyvow/video/upload/v1782150376/Food_montage_simmering_broth_fri__202606230013_mbsa1f.mp4"
          autoPlay 
          loop 
          muted 
          playsInline
        />
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-8 flex flex-col items-start gap-6">
          <span className="text-[#FFFFFF]/80 text-xs font-bold tracking-[0.2em] uppercase">Dibuat Dengan Sepenuh Hati</span>
          <h1 className="text-5xl md:text-6xl text-[#FFFFFF] font-serif font-bold leading-tight max-w-2xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
            Pure Ingredients,<br/>Real Flavor.
          </h1>
          <p className="text-[#FFFFFF]/90 text-lg md:text-xl max-w-2xl leading-relaxed">
            Homemade food dengan bahan pilihan, diantar hangat ke rumah Anda. Nikmati kenyamanan makanan rumahan yang dibuat dengan penuh perhatian.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <Link to="/menu" className="px-8 py-4 bg-brand-olive text-[#FFFFFF] rounded-full font-semibold hover:bg-brand-olive-light transition-colors">
              Lihat Menu &rarr;
            </Link>
            <a href="#how-to-order" className="px-8 py-4 border border-[#FFFFFF]/30 text-[#FFFFFF] rounded-full font-semibold hover:bg-[#FFFFFF]/10 transition-colors">
              Cara Order
            </a>
          </div>
        </div>
      </section>

      {/* Section B: Values */}
      <section className="relative py-24 w-full">
        <DecorativeBg />
        <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
          <div className="text-center mb-16 flex flex-col items-center">
            <h2 className="text-4xl font-serif font-bold text-brand-dark mb-4">Honest Kitchen. Honest Food.</h2>
            <div className="w-16 h-1 bg-brand-terracotta rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive mb-6">
                <Leaf size={28} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Pure Ingredients</h3>
              <p className="text-brand-gray">Kami menggunakan bahan-bahan segar dan berkualitas untuk menghasilkan cita rasa terbaik.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive mb-6">
                <Utensils size={28} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Homemade Quality</h3>
              <p className="text-brand-gray">Setiap makanan dibuat dalam jumlah terbatas seperti masakan untuk keluarga sendiri.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive mb-6">
                <ClipboardCheck size={28} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Freshly Cooked</h3>
              <p className="text-brand-gray">Makanan dipersiapkan dengan penuh perhatian agar sampai ke tangan Anda dalam kondisi terbaik.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section C: Specialties */}
      <section className="relative py-24 w-full">
        <DecorativeBg />
        <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-bold tracking-[0.1em] text-brand-gray uppercase mb-2 block">Our Specialties</span>
              <h2 className="text-4xl font-serif font-bold text-brand-dark">Fresh From Our Kitchen</h2>
            </div>
            <Link to="/menu" className="text-brand-olive font-semibold hover:underline">Lihat Semua Menu &rarr;</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section B-2: Tentang Kami */}
      <section id="tentang-kami" className="relative bg-white border-y border-gray-100">
        <DecorativeBg />
        <div className="relative z-10 max-w-4xl mx-auto px-8 pt-20 pb-16 text-center">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-olive mb-6 block">Tentang Kami</span>
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-brand-dark mb-10 pb-4 relative inline-block">
            Honest Kitchen. Honest Food.
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-brand-terracotta rounded-full"></div>
          </h2>
          <p className="text-xl text-brand-gray leading-relaxed">
            Etafijofood lahir dari kehangatan resep warisan keluarga yang diwariskan turun-temurun dengan satu keyakinan sederhana: makanan lezat berawal dari bahan baku yang jujur.
          </p>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-8 pb-24 flex flex-col items-center">
          <Link to="/menu" className="inline-block px-8 py-4 bg-brand-olive text-[#FFFFFF] rounded-full font-bold hover:bg-brand-olive-light transition-colors">
            Lihat Menu Kami &rarr;
          </Link>
        </div>
      </section>

      {/* Section D: Cara Order */}
      <section id="how-to-order" className="relative py-24 px-8 border-y border-gray-200 bg-white">
        <DecorativeBg />
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="text-center mb-20 flex flex-col items-center">
            <h2 className="text-4xl font-serif font-bold text-brand-dark mb-4">Cara Order</h2>
            <div className="w-16 h-1 bg-brand-terracotta rounded-full"></div>
          </div>
          
          <div className="relative flex flex-col md:flex-row justify-between items-start gap-8 md:gap-0">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-gray-200 z-0"></div>
            
            {[
              { num: 1, title: "Pilih Menu", desc: "Pilih menu favorit Anda." },
              { num: 2, title: "Checkout", desc: "Isi detail alamat pengiriman." },
              { num: 3, title: "Kami Proses", desc: "Disiapkan fresh sesuai hari." },
              { num: 4, title: "Dikirim Ke Anda", desc: "Aman sampai di tangan Anda." },
            ].map((step) => (
              <div key={step.num} className="relative z-10 flex flex-col items-center text-center w-full md:w-1/4 px-4">
                <div className="w-16 h-16 bg-brand-cream border border-gray-200 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <span className="font-serif text-2xl font-bold text-brand-terracotta">{step.num}</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-brand-gray text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section E: Testimonials */}
      <section className="relative py-24 w-full">
        <DecorativeBg />
        <div className="max-w-7xl mx-auto px-8 w-full text-center relative z-10">
          <h2 className="text-4xl font-serif font-bold text-brand-dark mb-4">Kata Mereka Tentang Etafijofood</h2>
          <p className="text-brand-gray mb-16 max-w-2xl mx-auto">Temukan alasan mengapa pelanggan kami menyukai cita rasa dan kehangatan makanan rumahan Etafijofood.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {TESTIMONIALS.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Section F: CTA */}
      <section className="relative bg-brand-cream py-24 px-8 border-t border-gray-200 text-center">
        <DecorativeBg />
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="text-4xl font-serif font-bold text-brand-dark mb-6">Siap Memesan Hari Ini?</h2>
          <p className="text-brand-gray mb-10 text-lg">Nikmati makanan rumahan berkualitas yang dibuat dengan bahan pilihan dan penuh perhatian untuk Anda.</p>
          <Link to="/menu" className="inline-block px-10 py-4 bg-brand-olive text-white rounded-full font-bold text-lg hover:bg-brand-olive-light transition-colors">
            Pesan Sekarang
          </Link>
        </div>
      </section>
    </div>
  );
};
