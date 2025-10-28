import React from 'react';
import { PhoneIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-sky-400 text-black border-t-4 border-black">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center">
            <h3 className="text-3xl font-black-han">행사 문의</h3>
            <p className="mt-2 text-black/80 font-gowun">
                웹툰 페스타에 대한 더 자세한 정보가 궁금하시면 언제든지 연락주세요.
            </p>
            <div className="mt-6 inline-flex">
                <a href="tel:053-320-5171" className="flex items-center bg-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 transform hover:scale-105 border-4 border-black shadow-[6px_6px_0_#000] hover:shadow-[8px_8px_0_#000] hover:-translate-y-1">
                    <PhoneIcon className="h-6 w-6 mr-3 text-sky-500" />
                    <span>053-320-5171 (대현도서관)</span>
                </a>
            </div>
        </div>
        <div className="mt-12 pt-8 border-t-2 border-black/50 text-center text-black/70 text-sm font-gowun">
            <p>&copy; {new Date().getFullYear()} 대현도서관. All rights reserved.</p>
            <p className="mt-1">이 웹사이트는 정보 제공을 위해 제작되었습니다.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;