import React from 'react';
import { LibraryIcon } from './Icons';

const LibraryInfo: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden border-b-4 border-black">
       <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-20"
        style={{
            background: 'radial-gradient(circle, transparent 0%, transparent 40%, #FFD700 40%, #FFD700 42%, transparent 42%)',
            maskImage: 'repeating-conic-gradient(#000 0 5deg, transparent 5deg 10deg)'
        }}
      ></div>
      <div className="container mx-auto px-6 relative">
        <div className="lg:flex lg:items-center lg:space-x-12 bg-white/80 backdrop-blur-sm p-8 rounded-2xl border-4 border-black">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
                <img src="https://picsum.photos/600/400" alt="Daehyun Library" className="rounded-2xl shadow-lg w-full transform hover:scale-105 transition-transform duration-500 border-4 border-black" />
            </div>
            <div className="lg:w-1/2">
                <div className="inline-block bg-gradient-to-br from-yellow-100 to-pink-100 text-yellow-700 rounded-full p-4 mb-4 border-2 border-black">
                    <LibraryIcon className="h-8 w-8" />
                </div>
                <h2 className="text-4xl md:text-5xl font-black-han text-gray-900 leading-tight">
                    지역 최초의 <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">웹툰 특화 도서관</span>
                </h2>
                <p className="mt-6 text-lg text-gray-600 font-gowun">
                    대현도서관은 지역 사회 최초로 '웹툰 특화 도서관'으로 지정된 특별한 공간입니다.
                    웹툰 페스타는 도서관의 정체성을 살려 지역 주민들에게 웹툰을 더욱 다채롭고 깊이 있게 체험할 기회를 제공하는 대표적인 문화 행사입니다.
                </p>
                <p className="mt-4 text-lg text-gray-600 font-gowun">
                    웹툰 창작에 관심 있는 분들부터 가볍게 즐기는 독자들까지, 모두를 위한 열린 공간이 되겠습니다.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default LibraryInfo;