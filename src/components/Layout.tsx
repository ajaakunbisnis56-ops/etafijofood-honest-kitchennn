import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MessageCircle } from "lucide-react";

export const Layout = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="flex flex-col min-h-screen pt-20">

      <Header />
      <main className="flex-1 w-full bg-brand-cream">
        <Outlet />
      </main>
      <Footer />

      {/* Floating WhatsApp */}
      <a 
        href="#"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-brand-whatsapp text-[#FFFFFF] rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
};

