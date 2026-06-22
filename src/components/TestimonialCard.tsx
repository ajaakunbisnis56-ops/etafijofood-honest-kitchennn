import React from "react";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-300">
      <div className="text-4xl text-gray-200 font-serif leading-none mb-4">"</div>
      <p className="text-brand-gray text-base italic mb-8 flex-1">{testimonial.quote}</p>
      
      <div className="flex gap-1 text-brand-terracotta mb-4">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star key={s} size={16} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      
      <div className="flex items-center gap-4 border-t border-gray-100 pt-4">
        <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full object-cover bg-gray-100" />
        <div>
          <h4 className="font-bold text-brand-dark text-sm leading-tight">{testimonial.name}</h4>
          <span className="text-[10px] text-gray-400 tracking-wider uppercase font-semibold">{testimonial.role}</span>
        </div>
      </div>
    </div>
  );
};
