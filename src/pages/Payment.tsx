import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Wallet, QrCode, Landmark } from "lucide-react";
import { useAppContext } from "../context";
import { DecorativeBg } from "../components/DecorativeBg";

export const Payment = () => {
  const { cartTotal, discount, clearCart, cart, addOrder } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  const method = location.state?.method || "QRIS";
  
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  const finalTotal = Math.max(0, cartTotal - discount);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeString = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  const handleVerify = () => {
    addOrder({
      items: cart,
      total: finalTotal,
      status: "Diproses",
    });
    clearCart();
    navigate("/success", { state: { method } });
  };

  return (
    <div className="relative w-full">
      <DecorativeBg />
      <div className="relative z-10 max-w-2xl mx-auto w-full px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className={`${method === "Transfer bank" ? "bg-[#108EE9]" : "bg-[#6BB5D8]"} p-6 text-[#FFFFFF] flex justify-between items-start`}>
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center p-2">
              {method === "Transfer bank" ? (
                <img src="https://drive.google.com/thumbnail?id=1_i1amKo_KeXEFAQ83cI-FD6MsJfBE64N&sz=w800" alt="Transfer Bank" className="w-8 h-8 object-contain" />
              ) : (
                <img src="https://drive.google.com/thumbnail?id=1uVmCv47MyH8x_llQatI7M6N3z7c4rnbi&sz=w800" alt="QRIS" className="w-8 h-8 object-contain" />
              )}
            </div>
            <div>
              <h1 className="font-serif font-bold text-xl mb-1">{method} Payment</h1>
              <p className="text-white/90 text-sm">Pembayaran Instan Aman & Cepat</p>
            </div>
          </div>
          <span className="bg-white/20 px-3 py-1 text-xs font-bold rounded">#EF-95338</span>
        </div>

        {/* Body */}
        <div className="p-8 flex flex-col items-center">
          <div className="w-full bg-brand-cream rounded-xl p-6 text-center mb-8">
            <span className="text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-2 block">Langkah Akhir Pembayaran</span>
            <div className="font-serif font-bold text-4xl text-brand-terracotta mb-2">Rp {(finalTotal).toLocaleString('id-ID')}</div>
            <p className="text-sm text-brand-gray">Mohon transfer sesuai dengan nilai tagihan Anda di atas.</p>
          </div>

          {/* Fake QR */}
          <div className="relative border border-gray-200 rounded-2xl p-4 mb-6 bg-white shadow-sm flex items-center justify-center">
            <div className="w-64 h-64 bg-[#F2F2F2] rounded-xl flex flex-col items-center justify-center relative overflow-hidden">
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=etafijofood-payment-${finalTotal}`} alt="QRIS" className="w-full h-full object-contain" />
              {/* Logo Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white rounded-xl p-1.5 shadow-[0_0_10px_rgba(0,0,0,0.1)] flex items-center justify-center border border-gray-100">
                  <div className={`${method === "Transfer bank" ? "bg-[#108EE9]" : "bg-[#00AED6]"} w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden`}>
                    {method === "Transfer bank" ? (
                      <img src="https://drive.google.com/thumbnail?id=1_i1amKo_KeXEFAQ83cI-FD6MsJfBE64N&sz=w800" alt="Transfer Bank" className="w-6 h-6 object-contain filter brightness-0 invert" />
                    ) : (
                      <img src="https://drive.google.com/thumbnail?id=1uVmCv47MyH8x_llQatI7M6N3z7c4rnbi&sz=w800" alt="QRIS" className="w-6 h-6 object-contain filter brightness-0 invert" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-brand-terracotta mb-1 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span> Menunggu Pembayaran...
            </div>
            <p className="text-sm text-brand-gray">Selesaikan pembayaran dalam <span className="font-bold text-brand-terracotta">{timeString}</span></p>
          </div>

          <div className="w-full border-t border-gray-100 pt-8 mb-8 text-sm text-brand-gray text-left">
            <h3 className="font-serif font-bold text-brand-dark text-base mb-4">Petunjuk Pembayaran {method}:</h3>
            <ol className="list-decimal pl-5 space-y-3">
              <li>Buka aplikasi <span className={`font-bold ${method === "Transfer bank" ? "text-[#108EE9]" : "text-[#6BB5D8]"}`}>{method}</span> atau aplikasi pendukung.</li>
              <li>Pilih opsi <span className="font-bold text-brand-dark">Bayar/Transfer</span> pada aplikasi Anda.</li>
              <li>Arahkan kamera ke <span className="font-bold text-brand-dark">Kode QR {method}</span> di atas.</li>
              <li>Masukkan jumlah bayar senilai <span className="text-brand-terracotta">Rp {(finalTotal).toLocaleString('id-ID')}</span>.</li>
              <li>Selesaikan transaksi pada ponsel Anda, lalu klik tombol "<span className="font-bold text-brand-dark">Verifikasi Pembayaran</span>" di bawah ini.</li>
            </ol>
          </div>

          <button 
            onClick={handleVerify}
            className="w-full py-4 bg-[#8B9A46] text-white rounded-xl font-bold uppercase tracking-wider hover:bg-brand-olive-light transition-colors mb-4"
          >
            Verifikasi Pembayaran
          </button>
          <Link to="/checkout" className="text-sm text-brand-gray font-semibold hover:text-brand-dark border border-gray-200 py-4 w-full text-center rounded-xl block">
            &larr; Ubah Metode Pembayaran / Kembali
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
};
