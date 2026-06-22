import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../context";
import { DecorativeBg } from "../components/DecorativeBg";
import { User, MapPin, ShieldCheck, Gift, QrCode, Landmark } from "lucide-react";

export const Checkout = () => {
  const { cart, cartTotal, discount, setDiscount, promoCode, setPromoCode, clearCart, hasUsedPromo, setHasUsedPromo } = useAppContext();
  const navigate = useNavigate();
  const [localPromo, setLocalPromo] = useState(promoCode);

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("QRIS");

  const isFormValid = name.trim() !== "" && whatsapp.trim() !== "" && address.trim() !== "" && city.trim() !== "";

  const handleApplyPromo = () => {
    if (hasUsedPromo) {
      alert("Kode promo hanya dapat digunakan satu kali per akun.");
      return;
    }
    if (localPromo.toUpperCase() === "ILOVEETAFIJOFOOD") {
        if (cart.length > 0) {
           const maxPriceItem = cart.reduce((max, item) => item.product.price > max.product.price ? item : max, cart[0]);
           setDiscount(maxPriceItem.product.price);
           setPromoCode(localPromo.toUpperCase());
           alert(`Promo berhasil! Anda mendapatkan diskon Rp ${maxPriceItem.product.price.toLocaleString("id-ID")} untuk ${maxPriceItem.product.name}`);
        } else {
           alert("Keranjang belanja kosong.");
        }
    } else {
        alert("Kode promo tidak valid");
        setDiscount(0);
        setPromoCode("");
    }
  };

  const handleCompleteOrder = () => {
    if (isFormValid) {
      if (discount > 0) {
        setHasUsedPromo(true);
      }
      if (paymentMethod === "Cash") {
        clearCart();
        navigate("/success", { state: { method: "Cash" } });
      } else {
        navigate("/payment", { state: { method: paymentMethod } });
      }
    }
  };

  return (
    <div className="relative w-full">
      <DecorativeBg />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-12">
        <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">Selesaikan Pesanan</h1>
      <p className="text-brand-gray mb-10">Terima kasih telah mempercayakan hidangan hangat kami di meja makan Anda.</p>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Form Kiri */}
        <div className="flex-[3] flex flex-col gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
              <User size={20} className="text-brand-olive" />
              <h2 className="font-serif font-bold text-lg text-brand-dark">Informasi Pelanggan</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-2">Nama Lengkap</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Joel Sebastian" 
                  className="w-full bg-brand-input rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-olive/50 text-brand-dark"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-2">WhatsApp</label>
                <input 
                  type="text" 
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Contoh: 0812xxxxxxxx" 
                  className="w-full bg-brand-input rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-olive/50 text-brand-dark"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
              <MapPin size={20} className="text-brand-olive" />
              <h2 className="font-serif font-bold text-lg text-brand-dark">Alamat Pengiriman</h2>
            </div>
            <div className="flex flex-col gap-6">
              <div>
                <label className="block text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-2">Alamat Lengkap (Beserta RT/RW, Patokan Rumah)</label>
                <textarea 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Contoh: Jl. Kitapa No.53, Kotabaru, RT 02/09, Sebelah toko barokah" 
                  rows={3}
                  className="w-full bg-brand-input rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-olive/50 text-brand-dark resize-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-2">Kota / Kecamatan</label>
                <input 
                  type="text" 
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Contoh: Kec. Serang, Kota Serang" 
                  className="w-full bg-brand-input rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-olive/50 text-brand-dark"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mt-6 lg:mt-0">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
              <div className="text-brand-olive">💼</div>
              <h2 className="font-serif font-bold text-lg text-brand-dark">Metode Pembayaran</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button 
                onClick={() => setPaymentMethod("QRIS")}
                className={`py-4 px-6 rounded-xl border flex flex-col items-center gap-2 transition-colors ${paymentMethod === "QRIS" ? "border-brand-olive bg-brand-olive/5 text-brand-olive font-bold" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
              >
                <div className="w-8 h-8 flex items-center justify-center">
                  <img src="https://drive.google.com/thumbnail?id=1uVmCv47MyH8x_llQatI7M6N3z7c4rnbi&sz=w800" alt="QRIS" className={`w-8 h-8 object-contain ${paymentMethod === "QRIS" ? "" : "grayscale opacity-70"}`} />
                </div>
                <span>QRIS</span>
              </button>
              <button 
                onClick={() => setPaymentMethod("Transfer bank")}
                className={`py-4 px-6 rounded-xl border flex flex-col items-center gap-2 transition-colors ${paymentMethod === "Transfer bank" ? "border-brand-olive bg-brand-olive/5 text-brand-olive font-bold" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
              >
                <div className="w-8 h-8 flex items-center justify-center">
                  <img src="https://drive.google.com/thumbnail?id=1_i1amKo_KeXEFAQ83cI-FD6MsJfBE64N&sz=w800" alt="Transfer bank" className={`w-8 h-8 object-contain ${paymentMethod === "Transfer bank" ? "" : "grayscale opacity-70"}`} />
                </div>
                <span>Transfer bank</span>
              </button>
              <button 
                onClick={() => setPaymentMethod("Cash")}
                className={`py-4 px-6 rounded-xl border flex flex-col items-center gap-2 transition-colors ${paymentMethod === "Cash" ? "border-brand-olive bg-brand-olive/5 text-brand-olive font-bold" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
              >
                <span className="text-2xl mt-1">💵</span>
                <span>Cash</span>
              </button>
            </div>
          </div>
        </div>

        {/* Ringkasan Kanan */}
        <div className="flex-[2] flex flex-col gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h2 className="font-serif font-bold text-xl text-brand-dark">Ringkasan Pesanan</h2>
              <span className="text-[10px] border border-gray-200 bg-gray-50 px-2 py-1 rounded text-gray-400 font-bold">#ETA-240901-X9</span>
            </div>
            
            <div className="flex flex-col gap-4 mb-6">
              {cart.map(item => (
                <div key={item.product.id} className="flex gap-4">
                  <img src={item.product.image} className="w-12 h-12 rounded object-cover" alt="" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <h4 className="font-bold text-brand-dark text-sm">{item.product.name}</h4>
                    <span className="text-brand-gray text-xs">x{item.quantity}</span>
                  </div>
                  <span className="font-bold text-brand-terracotta text-sm text-right">Rp {(item.product.price * item.quantity).toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-100 pt-6 flex flex-col gap-3 mb-6">
              <div className="flex justify-between text-brand-gray text-sm">
                <span>Subtotal</span>
                <span>Rp {cartTotal.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-brand-gray text-sm">
                <span>Ongkos Kirim</span>
                <span className="text-brand-olive font-medium">Gratis</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-brand-terracotta text-sm font-medium">
                  <span>Diskon Promo Pilihan ({promoCode})</span>
                  <span>- Rp {discount.toLocaleString("id-ID")}</span>
                </div>
              )}
              <div className="flex justify-between items-center mt-2">
                <span className="font-bold text-brand-dark text-sm">Total Pembayaran</span>
                <span className="font-bold text-xl text-brand-terracotta">Rp {Math.max(0, cartTotal - discount).toLocaleString("id-ID")}</span>
              </div>
            </div>

            <button 
              onClick={handleCompleteOrder}
              disabled={!isFormValid}
              className={`w-full py-4 text-[#FFFFFF] rounded-xl font-bold uppercase tracking-wider mb-4 transition-colors ${
                isFormValid ? "bg-brand-terracotta hover:bg-[#8e694d]" : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Selesaikan Pesanan
            </button>
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-brand-olive tracking-wide">
              <ShieldCheck size={14} /> TRANSAKSI AMAN & TERENKRIPSI
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-brand-dark text-sm mb-4 flex items-center gap-2"><Gift size={16} className="text-brand-terracotta"/> Punya kode promo?</h3>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={localPromo}
                onChange={(e) => setLocalPromo(e.target.value)}
                placeholder="KODEPROMO" 
                className="flex-1 bg-brand-input rounded-xl px-4 py-2 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-olive/50 text-brand-dark text-sm uppercase"
              />
              <button onClick={handleApplyPromo} className="bg-brand-olive text-white px-6 rounded-xl font-semibold text-sm hover:bg-brand-olive-light transition-colors">
                Pakai
              </button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};
