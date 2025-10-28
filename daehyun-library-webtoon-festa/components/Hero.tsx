import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative py-20 md:py-32 overflow-hidden bg-amber-100"
      style={{
        backgroundImage: 'repeating-linear-gradient(45deg, rgba(252, 211, 77, 0.8) 0, rgba(252, 211, 77, 0.8) 20px, transparent 20px, transparent 40px)'
      }}
    >
      <div className="relative container mx-auto px-6 text-center">
        <h2 className="text-sm md:text-base font-black uppercase tracking-widest text-black/70 drop-shadow-md font-black-han">
          대현도서관 개관 10주년 기념
        </h2>
        <h1 className="text-5xl md:text-7xl font-black mt-4 mb-8 leading-tight drop-shadow-lg text-white font-black-han transform -rotate-3"
          style={{ WebkitTextStroke: '3px black' }}>
          제2회 웹툰 페스타
        </h1>
        
        <div className="relative inline-block">
          <div className="absolute -inset-2 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full transform rotate-6"></div>
           <p className="relative text-xl md:text-2xl font-gowun bg-white inline-block px-8 py-4 rounded-full border-4 border-black font-bold shadow-[8px_8px_0_#000]">
            "웹툰은 지금, 도서관"
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;