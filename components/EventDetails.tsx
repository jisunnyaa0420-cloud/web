import React from 'react';
import { CalendarIcon, LocationMarkerIcon, MicrophoneIcon, SparklesIcon, PhotographIcon, TrophyIcon, UserGroupIcon } from './Icons';

interface ProgramDetail {
  icon: React.ReactNode;
  title: string;
  description: string;
  note?: string;
}

const programDetails: ProgramDetail[] = [
  {
    icon: <MicrophoneIcon className="h-8 w-8 text-white" />,
    title: "서이레 작가 특별 강연회",
    description: "TV 드라마 '정년이' 원작 웹툰 작가 초청! '어떤 사람이 작가가 될까요?'라는 주제로 특별한 강연이 진행됩니다.",
    note: "사전 신청자에 한해 참여 가능",
  },
  {
    icon: <SparklesIcon className="h-8 w-8 text-white" />,
    title: "전시 및 체험 부스",
    description: "웹툰 공모전 수상작 전시, 캐리커처 그리기, 코스튬 체험, AR 책 카드 만들기 등 다채로운 체험을 즐겨보세요.",
  },
  {
    icon: <PhotographIcon className="h-8 w-8 text-white" />,
    title: "디지털 사진전",
    description: "도서관 1층 로비에서 대현도서관의 지난 10년 역사를 담은 아름다운 순간들을 사진으로 만나보세요.",
  },
  {
    icon: <TrophyIcon className="h-8 w-8 text-white" />,
    title: "웹툰 공모전 시상식",
    description: "미래의 웹툰 작가를 꿈꾸는 인재들의 수상을 축하하고, 빛나는 작품들을 함께 감상하는 시간입니다.",
  },
];

const InfoCard: React.FC<{ icon: React.ReactNode; title: string; content: string; }> = ({ icon, title, content }) => (
    <div className="bg-white rounded-2xl p-6 text-center transition-all duration-300 border-4 border-black shadow-[8px_8px_0_#000] hover:shadow-[8px_8px_0_#f472b6] hover:-translate-y-2 hover:-translate-x-1">
        <div className="mx-auto bg-gradient-to-br from-purple-400 to-pink-400 w-20 h-20 rounded-full flex items-center justify-center border-2 border-black">
            {icon}
        </div>
        <h3 className="mt-4 text-xl font-bold font-black-han text-gray-800">{title}</h3>
        <p className="mt-1 text-lg font-semibold text-purple-600 font-gowun">{content}</p>
    </div>
);


const ProgramCard: React.FC<{ detail: ProgramDetail }> = ({ detail }) => (
  <div className="bg-white rounded-2xl overflow-hidden transition-all duration-300 flex flex-col border-4 border-black shadow-[8px_8px_0_#000] hover:shadow-[8px_8px_0_#fbbf24] hover:-translate-y-2 hover:-translate-x-1">
    <div className="bg-gradient-to-br from-yellow-400 via-red-400 to-pink-500 p-6 flex items-center justify-center border-b-4 border-black">
      {detail.icon}
    </div>
    <div className="p-6 flex-grow flex flex-col">
      <h3 className="text-xl font-bold font-black-han text-gray-900 mb-2">{detail.title}</h3>
      <p className="text-gray-600 font-gowun flex-grow">{detail.description}</p>
      {detail.note && <p className="mt-4 text-sm text-yellow-900 font-semibold bg-yellow-200 border-2 border-yellow-800 p-2 rounded-lg text-center font-gowun">{detail.note}</p>}
    </div>
  </div>
);

const EventDetails: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white border-y-4 border-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black-han text-gray-900">2025년 제2회 웹툰 페스타</h2>
          <p className="mt-4 text-lg text-gray-600 font-gowun">
            대현도서관 개관 10주년을 기념하여 더욱 풍성해진 프로그램으로 여러분을 초대합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <InfoCard icon={<CalendarIcon className="h-10 w-10 text-white"/>} title="일시" content="2025년 10월 18일 (토)" />
            <InfoCard icon={<LocationMarkerIcon className="h-10 w-10 text-white"/>} title="장소" content="대현도서관 앞마당 및 내부" />
            <InfoCard icon={<UserGroupIcon className="h-10 w-10 text-white"/>} title="참여 대상" content="지역 주민 누구나" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {programDetails.map((detail, index) => (
            <ProgramCard key={index} detail={detail} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventDetails;