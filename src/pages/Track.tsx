import React from "react";
import { Check, Search, Truck, MapPin, ExternalLink, MessageCircle } from "lucide-react";
import { DecorativeBg } from "../components/DecorativeBg";

export const Track = () => {
  return (
    <div className="relative w-full">
      <DecorativeBg />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Col */}
        <div className="flex-[2] flex flex-col gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-1 block">Nomor Pesanan</span>
              <h2 className="font-serif font-bold text-xl text-brand-dark">#EF-95338</h2>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-1 block">Waktu Estimasi</span>
              <span className="font-bold text-brand-olive text-lg">25-35 Menit</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="relative pl-8 flex flex-col gap-8 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-brand-cream">
              
              <div className="relative z-10">
                <div className="absolute -left-12 w-8 h-8 rounded-full bg-[#8B9A46] text-[#FFFFFF] flex items-center justify-center border-4 border-[#FFFFFF] shadow-sm">
                  <Check size={14} strokeWidth={3} />
                </div>
                <h3 className="font-serif font-bold text-brand-olive text-lg mb-1">Pesanan Diterima</h3>
                <p className="text-brand-gray text-sm">Dapur telah mengonfirmasi bahan alami Anda siap diolah.</p>
              </div>

              <div className="relative z-10">
                <div className="absolute -left-12 w-8 h-8 rounded-full bg-brand-cream text-brand-olive flex items-center justify-center border-4 border-white shadow-sm ring-2 ring-[#8B9A46]/20">
                  <Search size={14} strokeWidth={2} />
                </div>
                <h3 className="font-serif font-bold text-brand-dark text-lg mb-1">Sedang Dipersiapkan</h3>
                <p className="text-brand-gray text-sm">Makanan sedang dimasak fresh dengan bumbu higienis.</p>
              </div>

              <div className="relative z-10">
                <div className="absolute -left-12 w-8 h-8 rounded-full bg-white text-gray-400 border-2 border-gray-200 flex items-center justify-center">
                  <Truck size={14} strokeWidth={2} />
                </div>
                <h3 className="font-serif font-bold text-gray-500 text-lg mb-1">Sedang Dikirim</h3>
                <p className="text-gray-400 text-sm">Driver sedang mengantar pesanan hangat Anda ke tujuan.</p>
              </div>

              <div className="relative z-10">
                <div className="absolute -left-12 w-8 h-8 rounded-full bg-white text-gray-400 border-2 border-gray-200 flex items-center justify-center">
                  <MapPin size={14} strokeWidth={2} />
                </div>
                <h3 className="font-serif font-bold text-gray-500 text-lg mb-1">Tiba di Tujuan</h3>
                <p className="text-gray-400 text-sm">Makanan lezat siap dihidangkan hangat di meja Anda.</p>
              </div>

            </div>
          </div>

          <div className="bg-brand-cream rounded-2xl p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200">
              <MapPin size={20} className="text-brand-terracotta" />
              <h2 className="font-serif font-bold text-lg text-brand-dark">Detail Pengiriman</h2>
            </div>
            <div className="flex flex-col gap-4 text-sm">
              <div>
                <span className="font-bold text-brand-dark block mb-1">Penerima</span>
                <span className="text-brand-gray">FILIA FELICIA ALEK (088888888888)</span>
              </div>
              <div>
                <span className="font-bold text-brand-dark block mb-1">Alamat Tujuan</span>
                <span className="text-brand-gray">Jalan Kitapa No. 51, Kota Baru, Kec. Serang, Kota Serang, Banten 42112, Kota Serang</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col */}
        <div className="flex-[3] flex flex-col gap-6 h-full">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col h-[500px]">
            <div className="flex justify-between items-center mb-4 px-2">
              <div className="flex items-center gap-2 font-serif font-bold text-brand-dark text-sm">
                <span className="text-brand-terracotta">🛵</span> Google Maps Route (Serang, Banten)
              </div>
              <a href="#" className="flex items-center gap-1 text-xs text-brand-olive font-semibold hover:underline">
                Buka di Maps Tab Baru <ExternalLink size={12} />
              </a>
            </div>
            {/* Fake Map using iframe to coordinate */}
            <div className="flex-1 rounded-xl overflow-hidden bg-gray-100 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15867.753896588974!2d106.1432!3d-6.11!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e41f5!2sSerang%2C%20Serang%20City%2C%20Banten!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-70 contrast-125 saturate-50"
              ></iframe>
            </div>
          </div>

          <div className="bg-brand-cream rounded-2xl p-6 border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-brand-gray">
              <span>💡</span> Perlu bantuan dengan pesanan Anda?
            </div>
            <button className="px-6 py-2 bg-brand-olive text-white rounded-xl font-semibold text-sm hover:bg-brand-olive-light transition-colors">
              Hubungi Etafijofood
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};
