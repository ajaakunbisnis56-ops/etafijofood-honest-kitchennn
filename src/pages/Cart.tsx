import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context";
import { DecorativeBg } from "../components/DecorativeBg";
import { Leaf, Trash2, Clock, MapPin, Search } from "lucide-react"; // Using similar icons or exact

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartCount, cartTotal } = useAppContext();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="relative w-full">
        <DecorativeBg />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-16">
          <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">Keranjang Belanja</h1>
        <p className="text-brand-gray mb-12">Keranjang belanja Anda kosong</p>

        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-16 shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive mb-6">
            <Leaf size={32} />
          </div>
          <h2 className="text-2xl font-serif font-bold text-brand-dark mb-4">Keranjang Anda Kosong</h2>
          <p className="text-brand-gray mb-8 max-w-md">Anda belum menambahkan makanan lezat kami ke keranjang belanja Anda. Mari lihat menu premium kami sekarang.</p>
          <Link to="/menu" className="px-8 py-3 bg-brand-olive text-[#FFFFFF] rounded-full font-semibold hover:bg-brand-olive-light transition-colors">
            Pesan Sekarang &rarr;
          </Link>
        </div>
      </div>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <DecorativeBg />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-12">
        <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">Keranjang Belanja</h1>
      <p className="text-brand-gray mb-10">Anda memiliki {cartCount} item dalam keranjang</p>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Item List */}
        <div className="flex-1 flex flex-col gap-4">
          {cart.map((item) => (
            <div key={item.product.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-6">
              <img src={item.product.image} alt={item.product.name} className="w-24 h-24 object-cover rounded-lg" referrerPolicy="no-referrer" />
              <div className="flex-1">
                <h3 className="font-serif font-bold text-lg text-brand-dark">{item.product.name}</h3>
                <p className="text-brand-gray text-sm">{item.product.shortDesc}</p>
              </div>
              <div className="flex items-center gap-4 border border-gray-200 rounded-full px-3 py-1">
                <button onClick={() => updateQuantity(item.product.id, -1)} className="text-gray-500 hover:text-brand-dark px-2">-</button>
                <span className="font-semibold text-brand-dark min-w-[20px] text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.product.id, 1)} className="text-gray-500 hover:text-brand-dark px-2">+</button>
              </div>
              <div className="flex flex-col items-end gap-2 min-w-[100px]">
                <span className="font-bold text-brand-terracotta">Rp {(item.product.price * item.quantity).toLocaleString("id-ID")}</span>
                <button onClick={() => removeFromCart(item.product.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          <div className="mt-4">
            <Link to="/menu" className="text-brand-olive font-medium hover:underline text-sm">&larr; Lanjutkan Belanja</Link>
          </div>
        </div>

        {/* Summary Card */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 sticky top-24">
            <h2 className="font-serif font-bold text-xl text-brand-dark mb-6">Ringkasan Pesanan</h2>
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex justify-between text-brand-gray">
                <span>Subtotal</span>
                <span>Rp {cartTotal.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-brand-gray">
                <span>Biaya Pengiriman</span>
                <span className="text-brand-olive font-medium">Gratis</span>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-6 mb-8 flex justify-between items-center">
              <span className="font-bold text-brand-dark">Total Pembayaran</span>
              <span className="font-bold text-2xl text-brand-terracotta">Rp {cartTotal.toLocaleString("id-ID")}</span>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-brand-olive text-white rounded-xl font-bold uppercase tracking-wider mb-6 hover:bg-brand-olive-light transition-colors"
            >
              Lanjut ke Pembayaran &rarr;
            </button>

            <div className="bg-gray-50 rounded-xl p-4 flex gap-3 text-sm text-brand-gray items-start border border-gray-100">
              <Clock size={16} className="shrink-0 mt-0.5 text-gray-400" />
              <p>Pesanan akan diproses segera. Gunakan pengiriman instan untuk menjaga kualitas makanan beku.</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};
