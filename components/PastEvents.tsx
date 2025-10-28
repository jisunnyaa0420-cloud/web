import React from 'react';
import { RewindIcon } from './Icons';

const PastEvents: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-sky-100 border-b-4 border-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-block bg-gradient-to-r from-sky-400 to-cyan-400 text-white rounded-full p-4 mb-4 border-2 border-black shadow-md">
                <RewindIcon className="h-8 w-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black-han text-gray-900">지난 행사 돌아보기</h2>
            <p className="mt-4 text-lg text-gray-600 font-gowun">
                웹툰 페스타의 첫 시작, 설렘 가득했던 순간들을 기억합니다.
            </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl overflow-hidden md:flex border-4 border-black shadow-[10px_10px_0_#0ea5e9]">
            <div className="md:w-1/3">
                 <img className="h-full w-full object-cover border-b-4 md:border-b-0 md:border-r-4 border-black" src="https://picsum.photos/400/500" alt="Past event placeholder" />
            </div>
            <div className="p-8 md:w-2/3">
                <p className="text-sm font-black uppercase tracking-wider text-sky-600 font-black-han">2024년 10월 12일</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2 font-black-han">제1회 웹툰 페스타</h3>
                <p className="mt-1 text-xl text-gray-500 font-gowun">"처음 웹툰, 설렘의 시작!"</p>
                <div className="mt-6 border-t-2 border-gray-300 pt-6">
                    <h4 className="font-bold text-gray-700 text-lg font-black-han">주요 프로그램:</h4>
                    <ul className="list-disc list-inside mt-2 space-y-2 text-gray-600 font-gowun text-base">
                        <li>웹툰 &lt;닥터 프로스트&gt; <span className="font-bold text-gray-800">이종범 작가</span> 강연</li>
                        <li>온 가족이 함께 즐기는 웹툰 가족 골든벨</li>
                        <li>다양한 웹툰 관련 체험 부스 운영</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default PastEvents;