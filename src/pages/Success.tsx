import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import { DecorativeBg } from "../components/DecorativeBg";

export const Success = () => {
  const location = useLocation();
  const method = location.state?.method || "QRIS";
  
  return (
    <div className="relative w-full">
      <DecorativeBg />
      <div className="relative z-10 max-w-3xl mx-auto w-full px-8 py-16">
        <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 flex flex-col items-center">
        <div className="w-24 h-24 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive mb-8">
          <Check size={40} strokeWidth={1.5} />
        </div>
        
        <span className="text-[10px] font-bold tracking-wider uppercase text-brand-olive mb-4">Pesanan Berhasil Dibuat</span>
        <h1 className="text-4xl font-serif font-bold text-center text-brand-dark mb-6">Makanan Anda Sedang Dipersiapkan!</h1>
        <p className="text-brand-gray text-center max-w-lg mb-10 leading-relaxed">
          Hore! Pesanan anda telah dikonfirmasi. Kami akan segera menghubungi anda setelah makanan sudah selesai diproses!
        </p>

        <div className="w-full bg-brand-cream rounded-xl p-8 mb-10 border border-gray-100">
          <h3 className="font-serif font-bold text-lg mb-6 text-brand-dark">Detail Transaksi</h3>
          <div className="flex flex-col gap-4 text-sm">
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-brand-gray">No. Pesanan</span>
              <span className="font-bold text-brand-dark">#EF-95338</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-brand-gray">Metode Pembayaran</span>
              <span className="font-bold text-brand-dark">{method}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link to="/" className="px-8 py-4 bg-brand-olive text-[#FFFFFF] rounded-xl font-bold hover:bg-brand-olive-light transition-colors text-center">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
};
