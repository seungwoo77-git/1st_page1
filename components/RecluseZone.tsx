import React, { useState, useEffect } from 'react';
import { Sun, Coffee, Smile, Trophy, Check, Heart, MessageCircleHeart } from 'lucide-react';
import { UserCategory } from '../types';

const COMFORT_MESSAGES = [
  "오늘은 그저 숨을 쉬는 것만으로도 충분히 잘하고 있어요.",
  "당신의 속도는 느린 게 아니라, 신중한 거예요.",
  "작은 한 걸음이 모여서 결국 목적지에 닿게 될 거예요.",
  "혼자만의 시간은 당신을 더 단단하게 만들어 줄 자양분입니다.",
  "아무것도 하지 않아도 괜찮아요. 당신은 존재만으로 가치 있으니까요.",
  "창밖의 햇살이 당신에게 따뜻한 인사를 건네고 있어요.",
  "힘들면 잠시 멈춰도 돼요. 우리는 언제나 여기서 기다릴게요."
];

export const RecluseZone: React.FC = () => {
  const [missions, setMissions] = useState([
    { id: 1, text: '창문 열고 환기 5분 하기', completed: false, icon: <Sun className="w-5 h-5 text-yellow-400"/> },
    { id: 2, text: '따뜻한 물 한 잔 마시기', completed: false, icon: <Coffee className="w-5 h-5 text-orange-400"/> },
    { id: 3, text: '좋아하는 음악 1곡 듣기', completed: false, icon: <Smile className="w-5 h-5 text-pink-400"/> },
  ]);

  const [dailyMessage, setDailyMessage] = useState("");

  useEffect(() => {
    const randomMsg = COMFORT_MESSAGES[Math.floor(Math.random() * COMFORT_MESSAGES.length)];
    setDailyMessage(randomMsg);
  }, []);

  const toggleMission = (id: number) => {
    setMissions(prev => prev.map(m => 
      m.id === id ? { ...m, completed: !m.completed } : m
    ));
  };

  const progress = Math.round((missions.filter(m => m.completed).length / missions.length) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
      {/* Left Col: Daily Missions */}
      <div className="space-y-4">
        <div className="bg-gray-700/40 p-6 rounded-lg border border-gray-600 h-full">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-200">🌱 오늘의 작은 발걸음</h3>
            <span className="text-sm text-gray-400">{progress}% 달성</span>
          </div>
          
          <div className="w-full bg-gray-600 rounded-full h-2.5 mb-6">
            <div className="bg-green-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="space-y-3">
            {missions.map(mission => (
              <button
                key={mission.id}
                onClick={() => toggleMission(mission.id)}
                className={`w-full flex items-center p-4 rounded-lg border transition-all ${
                  mission.completed 
                    ? 'bg-green-900/20 border-green-700 text-gray-300' 
                    : 'bg-gray-800 border-gray-700 text-white hover:bg-gray-750'
                }`}
              >
                <div className={`p-2 rounded-full mr-4 ${mission.completed ? 'bg-green-800' : 'bg-gray-700'}`}>
                  {mission.completed ? <Check className="w-5 h-5 text-green-400"/> : mission.icon}
                </div>
                <span className={`text-left flex-1 ${mission.completed ? 'line-through opacity-60' : ''}`}>
                  {mission.text}
                </span>
              </button>
            ))}
          </div>
          
          {progress === 100 && (
            <div className="mt-6 p-4 bg-yellow-900/30 border border-yellow-700 rounded-lg flex items-center gap-3 animate-pulse">
              <Trophy className="w-6 h-6 text-yellow-500" />
              <p className="text-yellow-200 text-sm">정말 대단해요! 오늘 하루도 의미 있게 보내셨군요.</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Col: Warm Message Card (Replaces ChatBot) */}
      <div className="h-full">
        <div className="bg-gradient-to-br from-indigo-900/60 to-purple-900/60 p-8 rounded-lg border border-indigo-500/30 h-full flex flex-col justify-center items-center text-center relative overflow-hidden">
          <Heart className="w-12 h-12 text-pink-400 mb-6 animate-bounce" style={{ animationDuration: '3s' }} />
          
          <h3 className="text-2xl font-bold text-white mb-6">오늘의 따뜻한 한마디</h3>
          
          <div className="relative z-10 max-w-sm">
            <MessageCircleHeart className="w-8 h-8 text-indigo-300 absolute -top-4 -left-4 opacity-50" />
            <p className="text-xl text-indigo-100 font-medium leading-relaxed italic">
              "{dailyMessage}"
            </p>
            <MessageCircleHeart className="w-8 h-8 text-indigo-300 absolute -bottom-4 -right-4 opacity-50 transform scale-x-[-1]" />
          </div>

          <div className="mt-8 text-sm text-indigo-300 opacity-80">
            당신은 혼자가 아니에요. 언제나 응원하고 있습니다.
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};