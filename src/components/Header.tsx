// I will replace the logo with the new SVG and link 'Tentang Kami' properly
import React, { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Search, User, ShoppingCart, MessageCircle, X, ClipboardList } from "lucide-react";
import { useAppContext } from "../context";
import { PRODUCTS } from "../data";

export const Header = () => {
  const { cartCount } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-20 bg-white z-40 border-b border-gray-100 flex items-center justify-between px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 45L50 5L95 45V95H5V45Z" fill="#8B9A46"/>
            <g style={{ transformOrigin: "center", transform: "scale(0.7) translateY(5px)" }}>
              <path d="M29 35C29 33 30.5 32 32 32C33.5 32 35 33 35 35V45H36V35C36 33 37.5 32 39 32C40.5 32 42 33 42 35V45H43V35C43 33 44.5 32 46 32C47.5 32 49 33 49 35V47C49 52 45 56 41 56V70H37V56C33 56 29 52 29 47V35Z" fill="#1C1917"/>
              <path d="M54 44C54 35 58 30 63 30C68 30 72 35 72 44C72 51 69 54 67 55V70H59V55C57 54 54 51 54 44Z" fill="#F9F7F2"/>
            </g>
          </svg>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold text-brand-dark leading-tight">
              Etafij<span className="text-brand-olive">o</span>f<span className="text-brand-olive">o</span>od
            </span>
            <span className="text-[10px] tracking-[0.2em] font-sans font-medium text-brand-terracotta">HONEST KITCHEN</span>
          </div>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.05em] font-semibold text-gray-500 uppercase">
          <NavLink to="/" className={({ isActive }) => `pb-1 border-b-2 transition-colors ${isActive && location.hash !== "#tentang-kami" ? "border-brand-olive text-brand-olive" : "border-transparent hover:text-brand-olive"}`}>Beranda</NavLink>
          <NavLink to="/menu" className={({ isActive }) => `pb-1 border-b-2 transition-colors ${isActive ? "border-brand-olive text-brand-olive" : "border-transparent hover:text-brand-olive"}`}>Menu</NavLink>
          {isHome ? (
            <a href="#tentang-kami" className={`pb-1 border-b-2 transition-colors ${location.hash === '#tentang-kami' ? "border-brand-olive text-brand-olive" : "border-transparent hover:text-brand-olive"}`}>Tentang Kami</a>
          ) : (
            <Link to="/#tentang-kami" className="pb-1 border-b-2 transition-colors border-transparent hover:text-brand-olive">Tentang Kami</Link>
          )}
          <NavLink to="/contact" className={({ isActive }) => `pb-1 border-b-2 transition-colors ${isActive ? "border-brand-olive text-brand-olive" : "border-transparent hover:text-brand-olive"}`}>Contact</NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6 text-gray-600">
          <button onClick={() => setIsSearchOpen(true)} className="hover:text-brand-olive transition-colors"><Search size={20} strokeWidth={1.5} /></button>
          <Link to="/history" className="hover:text-brand-olive transition-colors cursor-pointer"><ClipboardList size={20} strokeWidth={1.5} /></Link>
          <Link to="/auth" className="hover:text-brand-olive transition-colors cursor-pointer"><User size={20} strokeWidth={1.5} /></Link>
          <Link to="/cart" className="relative hover:text-brand-olive transition-colors cursor-pointer">
            <ShoppingCart size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-brand-terracotta text-[#FFFFFF] text-[10px] flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center backdrop-blur-sm pt-24" onClick={() => setIsSearchOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-gray-100 flex items-center gap-4">
              <Search size={24} className="text-gray-400" />
              <input 
                type="text" 
                autoFocus
                placeholder="Cari menu makanan..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-lg text-brand-dark"
              />
              <button onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-brand-dark p-2">
                <X size={24} />
              </button>
            </div>
            
            {(searchQuery && searchResults.length > 0) && (
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {searchResults.map(product => (
                  <div 
                    key={product.id} 
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate("/menu");
                    }}
                    className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                  >
                    <img src={product.image} className="w-16 h-16 rounded-lg object-cover" alt={product.name} referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="font-bold text-brand-dark">{product.name}</h4>
                      <p className="text-sm text-brand-gray line-clamp-1">{product.description}</p>
                    </div>
                    <span className="font-bold text-brand-terracotta whitespace-nowrap">Rp {product.price.toLocaleString("id-ID")}</span>
                  </div>
                ))}
              </div>
            )}
            
            {(searchQuery && searchResults.length === 0) && (
              <div className="p-12 text-center text-brand-gray">
                Tidak ada menu yang sesuai dengan pencarian Anda.
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
