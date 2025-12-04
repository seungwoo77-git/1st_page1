import React, { useState, useEffect } from 'react';
import { Compass, Book, Briefcase, Map, Sparkles, Send } from 'lucide-react';
import { UserCategory } from '../types';

const CHEERING_MESSAGES = [
  "잠시 멈춰 있는 시간은 더 멀리 도약하기 위한 준비 운동입니다.",
  "당신의 길은 아직 끝나지 않았어요. 이제 막 새로운 챕터가 시작된 거예요.",
  "남들과 비교하지 마세요. 당신만의 속도와 리듬이 있으니까요.",
  "좋아하는 것을 찾는 과정 자체가 이미 멋진 여행입니다.",
  "오늘 하루, 나를 위해 어떤 작은 선물을 해볼까요?",
  "불확실함은 두려움이 아니라, 무한한 가능성의 다른 이름입니다.",
  "당신의 경험과 고민들은 훗날 누군가에게 큰 위로가 될 거예요."
];

export const RestedZone: React.FC = () => {
  const [dailyMessage, setDailyMessage] = useState("");

  useEffect(() => {
    const randomMsg = CHEERING_MESSAGES[Math.floor(Math.random() * CHEERING_MESSAGES.length)];
    setDailyMessage(randomMsg);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
      {/* Left Col: Exploration Hub */}
      <div className="space-y-4">
        <div className="bg-gray-700/40 p-6 rounded-lg border border-gray-600 h-full">
          <h3 className="text-xl font-bold text-gray-200 mb-4 flex items-center gap-2">
            <Compass className="w-6 h-6 text-purple-400" />
            나를 찾아가는 여정
          </h3>
          <p className="text-gray-300 text-sm mb-6">
            쉬어가는 것은 멈춘 것이 아닙니다. 더 멀리 뛰기 위한 준비 과정입니다. 
            가볍게 흥미를 느낄만한 것부터 시작해보세요.
          </p>

          <div className="grid grid-cols-1 gap-3">
            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-purple-500 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="bg-purple-900/50 p-2 rounded text-purple-400 group-hover:text-purple-300">
                  <Book className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200">원데이 클래스 탐색</h4>
                  <p className="text-xs text-gray-400">부담 없이 하루만 배워보는 취미</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="bg-blue-900/50 p-2 rounded text-blue-400 group-hover:text-blue-300">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200">청년 인턴십 정보</h4>
                  <p className="text-xs text-gray-400">경험을 쌓을 수 있는 기회 알아보기</p>
                </div>
              </div>
            </div>

             <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-green-500 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="bg-green-900/50 p-2 rounded text-green-400 group-hover:text-green-300">
                  <Map className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200">내 흥미 지도 만들기</h4>
                  <p className="text-xs text-gray-400">내가 좋아하는 키워드 연결해보기</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Col: Encouragement Message Card (Replaces ChatBot) */}
      <div className="h-full">
        <div className="bg-gradient-to-br from-teal-900/60 to-emerald-900/60 p-8 rounded-lg border border-teal-500/30 h-full flex flex-col justify-center items-center text-center relative overflow-hidden shadow-inner">
          <Sparkles className="w-12 h-12 text-teal-300 mb-6 animate-pulse" />
          
          <h3 className="text-2xl font-bold text-white mb-6">내일을 위한 응원</h3>
          
          <div className="relative z-10 bg-black/20 p-6 rounded-xl backdrop-blur-sm border border-white/10">
            <p className="text-lg text-teal-50 font-medium leading-relaxed">
              "{dailyMessage}"
            </p>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-teal-200/80">
            <Send className="w-4 h-4" />
            <span>당신의 잠재력은 아직 다 피어나지 않았어요.</span>
          </div>

          {/* Decorative background elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-20 h-20 bg-emerald-400/20 rounded-full blur-2xl"></div>
        </div>
      </div>
    </div>
  );
};