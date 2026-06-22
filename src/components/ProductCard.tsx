import React, { useState } from "react";
import { Product } from "../types";
import { Heart, Info, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useAppContext } from "../context";

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useAppContext();
  const [showDetail, setShowDetail] = useState(false);
  
  const hasVideo = !!product.video;
  const numSlides = hasVideo ? 2 : 1;
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlideIndex(prev => (prev + 1) % numSlides);
  };
  
  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlideIndex(prev => (prev - 1 + numSlides) % numSlides);
  };

  const renderSlideMedia = (isModal: boolean = false) => {
    const isVideoSlide = hasVideo && currentSlideIndex === 0;
    
    if (isVideoSlide) {
      return (
        <video 
          key={product.video}
          src={product.video} 
          className={`w-full h-full object-cover ${!isModal ? 'group-hover:scale-105 transition-transform duration-700' : ''}`}
          autoPlay 
          loop 
          muted 
          playsInline
        />
      );
    }
    
    return (
      <img 
        src={product.image} 
        alt={product.name} 
        className={`w-full h-full object-cover ${!isModal ? 'group-hover:scale-105 transition-transform duration-700' : ''}`}
        referrerPolicy="no-referrer"
      />
    );
  };

  const renderSliderControls = (isModal: boolean = false) => {
    if (numSlides <= 1) return null;
    return (
      <>
        {isModal && (
          <>
            <button 
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors z-20 backdrop-blur-sm"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors z-20 backdrop-blur-sm"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
          {Array.from({ length: numSlides }).map((_, i) => (
            <div 
              key={i} 
              className={`w-1.5 h-1.5 rounded-full transition-colors ${currentSlideIndex === i ? 'bg-white' : 'bg-white/40'}`} 
            />
          ))}
        </div>
      </>
    );
  };

  return (
    <>
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all duration-300">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100" onClick={() => setShowDetail(true)}>
          {renderSlideMedia()}
          {renderSliderControls(false)}
          {product.badge && (
            <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-md text-[10px] font-bold text-[#FFFFFF] tracking-wider uppercase border border-[#FFFFFF]/20 z-20">
              {product.badge}
            </div>
          )}
          <button 
            className="absolute top-4 right-4 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-brand-gray hover:bg-white hover:text-brand-olive transition-colors z-20"
            onClick={(e) => {
              e.stopPropagation();
              setShowDetail(true);
            }}
          >
            <Info size={16} strokeWidth={2} />
          </button>
        </div>
        <div className="p-5 flex flex-col flex-1" onClick={() => setShowDetail(true)}>
          <div className="flex justify-between items-start mb-2 gap-4">
            <h3 className="font-serif text-lg font-bold text-brand-dark leading-tight group-hover:text-brand-olive transition-colors">{product.name}</h3>
            <span className="font-bold text-brand-terracotta whitespace-nowrap">Rp {product.price.toLocaleString("id-ID")}</span>
          </div>
          <p className="text-brand-gray text-sm line-clamp-2 mb-6">{product.description}</p>
          
          <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-olive-light"></span>
              {product.deliveryTime}
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              className="px-5 py-2 bg-brand-olive text-white text-sm font-semibold rounded-full hover:bg-brand-olive-light transition-colors"
            >
              Tambah
            </button>
          </div>
        </div>
      </div>

      {showDetail && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setShowDetail(false)}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setShowDetail(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-black/5 hover:bg-black/10 rounded-full flex items-center justify-center text-brand-dark transition-colors z-10"
            >
              <X size={20} />
            </button>
            <div className="relative aspect-video w-full bg-gray-100">
              {renderSlideMedia(true)}
              {renderSliderControls(true)}
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-serif text-3xl font-bold text-brand-dark mb-2">{product.name}</h3>
                  <span className="text-sm font-bold tracking-wider uppercase text-brand-olive">{product.category}</span>
                </div>
                <span className="font-bold text-2xl text-brand-terracotta">Rp {product.price.toLocaleString("id-ID")}</span>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-brand-dark mb-2 text-sm uppercase tracking-wider">Deskripsi</h4>
                  <p className="text-brand-gray leading-relaxed">{product.description}</p>
                </div>
                
                {product.ingredients && (
                  <div className="bg-gray-50 p-5 rounded-2xl">
                    <h4 className="font-bold text-brand-dark mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                      <span className="text-brand-olive">🌿</span> Bahan Alami Pilihan
                    </h4>
                    <ul className="text-brand-gray text-sm space-y-2">
                      {product.ingredients.split('\n').map((ing, i) => (
                        <li key={i} className="flex gap-2"><span className="text-brand-terracotta">•</span> {ing}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {product.deliveryInfo && (
                  <div>
                    <h4 className="font-bold text-brand-dark mb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                      <span className="text-brand-terracotta">📦</span> Informasi Pengiriman
                    </h4>
                    <p className="text-brand-gray text-sm whitespace-pre-line leading-relaxed">{product.deliveryInfo}</p>
                  </div>
                )}
              </div>

              <div className="mt-10 pt-6 border-t border-gray-100">
                <button 
                  onClick={() => {
                    addToCart(product);
                    setShowDetail(false);
                  }}
                  className="w-full py-4 bg-brand-olive text-white text-lg font-bold rounded-xl hover:bg-brand-olive-light transition-colors"
                >
                  Tambah Ke Keranjang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
