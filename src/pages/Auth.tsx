import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useAppContext } from "../context";
import { DecorativeBg } from "../components/DecorativeBg";

export const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate("/");
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-80px)]">
      <DecorativeBg />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 py-16 flex flex-col items-center">
        <div className="w-full max-w-[500px]">
        {/* Tabs */}
        <div className="flex bg-white rounded-t-2xl border-b border-gray-200">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 font-serif font-bold text-center transition-colors ${isLogin ? "text-brand-olive border-b-2 border-brand-olive bg-white" : "text-gray-400 bg-gray-50 hover:text-gray-600"}`}
          >
            Masuk Akun
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 font-serif font-bold text-center transition-colors ${!isLogin ? "text-brand-olive border-b-2 border-brand-olive bg-white" : "text-gray-400 bg-gray-50 hover:text-gray-600"}`}
          >
            Daftar Baru
          </button>
        </div>

        {/* Form */}
        <div className="bg-white p-10 rounded-b-2xl shadow-sm border border-t-0 border-gray-100 flex flex-col pt-12">
          {isLogin ? (
            <>
              <h2 className="text-3xl font-serif font-bold text-center text-brand-dark mb-2">Masuk ke Akun Anda</h2>
              <p className="text-brand-gray text-center text-sm mb-8 px-4">Silahkan isi kredensial manual untuk mengakses akun pelanggan premium.</p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-2">Alamat Email</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="email" 
                      required
                      placeholder="Contoh: joel@email.com" 
                      className="w-full bg-brand-input rounded-xl pl-12 pr-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-olive/50 text-brand-dark"
                    />
                  </div>
                </div>
                
                <div className="mb-2">
                  <label className="block text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-2">Kata Sandi</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      required
                      placeholder="Masukkan kata sandi unik" 
                      className="w-full bg-brand-input rounded-xl pl-12 pr-12 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-olive/50 text-brand-dark"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-brand-terracotta text-[#FFFFFF] rounded-xl font-bold uppercase tracking-wider mt-2 hover:bg-[#8e694d] transition-colors"
                >
                  Masuk Sekarang
                </button>
              </form>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-serif font-bold text-center text-brand-dark mb-2">Buat Akun Baru</h2>
              <p className="text-brand-gray text-center text-sm mb-8 px-4">Daftar sekarang untuk mendafatkan informasi dan penawaran khusus dari kami.</p>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block text-[10px] font-bold tracking-wider uppercase text-brand-gray mb-2">Alamat Email</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="email" 
                      required
                      placeholder="Contoh: joel@email.com" 
                      className="w-full bg-brand-input rounded-xl pl-12 pr-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-olive/50 text-brand-dark"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-brand-terracotta text-white rounded-xl font-bold uppercase tracking-wider mt-2 hover:bg-[#8e694d] transition-colors"
                >
                  Daftar Sekarang
                </button>
              </form>
            </>
          )}

          <div className="mt-8 flex items-center justify-center gap-2 text-[10px] font-semibold text-gray-400 tracking-wider">
            <ShieldCheck size={14} className="text-brand-olive" /> 100% SECURE CREDENTIALS CHECK
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
