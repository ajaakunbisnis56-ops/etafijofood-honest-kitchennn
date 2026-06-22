import React from "react";

export const Footer = () => {
  return (
    <footer className="w-full bg-gray-100 flex flex-col items-center justify-center py-12 px-6 text-center border-t border-gray-200 mt-auto">
      <div className="flex gap-4 tracking-[0.2em] uppercase text-[11px] font-bold text-gray-500 mb-6">
        <span>Homemade</span>
        <span className="text-gray-300">•</span>
        <span>Organic</span>
        <span className="text-gray-300">•</span>
        <span>Premium</span>
      </div>
      <p className="text-xs text-gray-400">
        &copy; 2026 Etafijofood. All original recipes made with heart. All rights reserved.
      </p>
    </footer>
  );
}
