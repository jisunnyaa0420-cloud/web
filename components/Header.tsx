import React from 'react';
import { BookOpenIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white/90 backdrop-blur-xl sticky top-0 z-50 border-b-4 border-black">
      <div className="container mx-auto px-6 py-3 flex items-center justify-center">
        <BookOpenIcon className="h-8 w-8 text-sky-500 mr-3" />
        <h1 className="text-3xl md:text-4xl font-black-han text-gray-800 tracking-tight">
          대현도서관 <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-pink-500">웹툰 페스타</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;