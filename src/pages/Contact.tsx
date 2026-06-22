import React from "react";
import { Phone, Mail as MailIcon, MapPin, MessageCircle } from "lucide-react";
import { DecorativeBg } from "../components/DecorativeBg";

export const Contact = () => {
  return (
    <div className="relative w-full">
      <DecorativeBg />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-16">
        <div className="text-center mb-16">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-olive mb-4 block">Hubungi Kami</span>
        <h1 className="text-5xl font-serif font-bold text-brand-dark mb-6">Mari Terhubung Bersama Kami</h1>
        <p className="text-brand-gray text-lg max-w-2xl mx-auto">
          Punya kritik, saran, pertanyaan kerjasama, atau pemesanan katering besar? Tim Etafijofood siap melayani pesan hangat Anda melalui WhatsApp.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-stretch pt-4">
        {/* Contact Info Card */}
        <div className="flex-1 bg-white rounded-2xl p-10 shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <h2 className="font-serif font-bold text-2xl text-brand-dark mb-6">Informasi Kontak</h2>
            <div className="w-full h-[1px] bg-gray-100 mb-8"></div>

            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark mb-1">WhatsApp Admin</h3>
                  <p className="text-brand-olive font-medium">+62 812-1420-7880</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive shrink-0">
                  <MailIcon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark mb-1">Instagram & Email</h3>
                  <p className="text-brand-gray">@etafijofood / halo@etafijofood.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-cream rounded-full flex items-center justify-center text-brand-olive shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark mb-1">Lokasi Dapur Utama</h3>
                  <p className="text-brand-gray">Jl. Kitapa No.53, Kotabaru, Kec. Serang, Kota Serang, Banten 42112</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-brand-cream p-5 rounded-xl border border-gray-100 text-sm text-brand-gray flex gap-3 items-start">
            <span className="text-brand-terracotta">🕐</span>
            <p>Dapur buka setiap hari pukul 08:00 - 20:00 WIB. Pengantaran menggunakan Instant Day & Sameday Courier.</p>
          </div>
        </div>

        {/* WhatsApp Card */}
        <div className="flex-1 bg-white rounded-2xl p-10 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 bg-brand-whatsapp/10 rounded-full flex items-center justify-center text-brand-whatsapp mb-8">
            <MessageCircle size={48} strokeWidth={1.5} />
          </div>
          <h2 className="font-serif font-bold text-3xl text-brand-dark mb-4">Chat Admin Via WhatsApp</h2>
          <p className="text-brand-gray mb-10 max-w-md">
            Tanya menu favorit, kelola pesanan katering, atau dapatkan rekomendasi rasa terbaik kami secara langsung lewat admin yang ramah.
          </p>
          
          <a href="#" className="w-full sm:w-auto px-10 py-5 bg-brand-whatsapp text-[#FFFFFF] rounded-full font-bold text-lg hover:bg-[#20b858] transition-colors flex items-center justify-center gap-3 shadow-md shadow-brand-whatsapp/20 mb-8">
            <MessageCircle size={24} /> Hubungi Admin WhatsApp
          </a>

          <div className="flex gap-4 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">
            <span>Respon Cepat</span>
            <span>•</span>
            <span>Ramah</span>
            <span>•</span>
            <span>Setiap Hari</span>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
