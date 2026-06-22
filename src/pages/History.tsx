import React from "react";
import { DecorativeBg } from "../components/DecorativeBg";
import { useAppContext } from "../context";
import { Package, MapPin, Clock, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export const History = () => {
  const { orders } = useAppContext();

  return (
    <div className="relative w-full">
      <DecorativeBg />
      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 py-16">
        <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">Riwayat Pesanan</h1>
        <p className="text-brand-gray mb-12">Lacak pesanan aktif dan lihat riwayat pembelian Anda.</p>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive mb-6">
              <Package size={32} />
            </div>
            <h2 className="font-serif font-bold text-2xl text-brand-dark mb-4">Belum Ada Pesanan</h2>
            <p className="text-brand-gray mb-8">Anda belum pernah melakukan pesanan. Yuk, mulai pesan makanan favorit Anda!</p>
            <Link to="/menu" className="px-8 py-4 bg-brand-olive text-white rounded-full font-bold hover:bg-brand-olive-light transition-colors">
              Lihat Menu
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-bold text-brand-dark">{order.id}</span>
                      <span className="text-sm text-brand-gray">•</span>
                      <span className="text-sm text-brand-gray">
                        {new Date(order.date).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${order.status === 'Selesai' ? 'bg-green-500' : order.status === 'Dibatalkan' ? 'bg-red-500' : order.status === 'Dikirim' ? 'bg-blue-500' : 'bg-yellow-500'}`}></div>
                      <span className="text-sm font-semibold text-brand-dark uppercase tracking-wider">{order.status}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-brand-gray mb-1">Total Belanja</div>
                    <div className="font-bold text-brand-terracotta text-lg">Rp {order.total.toLocaleString("id-ID")}</div>
                  </div>
                </div>
                
                <div className="p-6">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 py-4 border-b border-gray-50 last:border-0 last:pb-0">
                      <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded-lg" referrerPolicy="no-referrer" />
                      <div className="flex-1">
                        <div className="font-bold text-brand-dark">{item.product.name}</div>
                        <div className="text-sm text-brand-gray">{item.quantity} x Rp {item.product.price.toLocaleString("id-ID")}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 p-4 px-6 flex justify-end gap-3">
                  {order.status === "Diproses" || order.status === "Dikirim" ? (
                    <Link to="/track" className="px-6 py-2 bg-brand-olive text-white rounded-lg font-bold text-sm hover:bg-brand-olive-light transition-colors">
                      Lacak Pesanan
                    </Link>
                  ) : (
                    <Link to="/menu" className="px-6 py-2 bg-white border border-gray-200 text-brand-dark hover:text-brand-olive hover:border-brand-olive rounded-lg font-bold text-sm transition-colors">
                      Pesan Lagi
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
