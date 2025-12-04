import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Brain, Coffee, BarChart2, Quote } from 'lucide-react';

const QUOTES = [
  "성공은 매일 반복되는 작은 노력들의 합이다.",
  "미래를 예측하는 가장 좋은 방법은 미래를 창조하는 것이다.",
  "공부는 마라톤이다. 속도보다는 방향과 꾸준함이 중요하다.",
  "오늘 걷지 않으면 내일은 뛰어야 한다.",
  "가장 위대한 영광은 한 번도 실패하지 않음이 아니라 실패할 때마다 다시 일어서는 데 있다.",
  "지금 흘린 땀방울이 미래의 눈물을 닦아준다.",
  "시작이 반이다. 일단 자리에 앉은 당신은 이미 절반을 해낸 것이다."
];

const WEEKLY_DATA = [
  { day: '월', hours: 2.5 },
  { day: '화', hours: 4.0 },
  { day: '수', hours: 1.5 },
  { day: '목', hours: 5.0 },
  { day: '금', hours: 3.5 },
  { day: '토', hours: 6.0 },
  { day: '일', hours: 2.0 },
];

export const StudyZone: React.FC = () => {
  // Configuration State (in minutes)
  const [focusDuration, setFocusDuration] = useState(25);
  const [breakDuration, setBreakDuration] = useState(5);

  // Timer State
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'FOCUS' | 'BREAK'>('FOCUS');

  // Daily Quote
  const [todayQuote, setTodayQuote] = useState("");

  useEffect(() => {
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setTodayQuote(randomQuote);
  }, []);

  // Update timer when inputs change
  const handleFocusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(1, Math.min(180, parseInt(e.target.value) || 0));
    setFocusDuration(val);
    if (!isActive && mode === 'FOCUS') {
      setTimeLeft(val * 60);
    }
  };

  const handleBreakChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(1, Math.min(60, parseInt(e.target.value) || 0));
    setBreakDuration(val);
    if (!isActive && mode === 'BREAK') {
      setTimeLeft(val * 60);
    }
  };

  // Timer Logic
  useEffect(() => {
    let interval: number | null = null;
    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      const nextMode = mode === 'FOCUS' ? 'BREAK' : 'FOCUS';
      setMode(nextMode);
      setTimeLeft((nextMode === 'FOCUS' ? focusDuration : breakDuration) * 60);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode, focusDuration, breakDuration]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setMode('FOCUS');
    setTimeLeft(focusDuration * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = mode === 'FOCUS' 
    ? ((focusDuration * 60 - timeLeft) / (focusDuration * 60)) * 100
    : ((breakDuration * 60 - timeLeft) / (breakDuration * 60)) * 100;

  const maxHours = Math.max(...WEEKLY_DATA.map(d => d.hours));

  return (
    <div className="flex flex-col h-full gap-6 max-w-4xl mx-auto w-full">
      
      {/* 1. Daily Quote Section */}
      <div className="w-full bg-gradient-to-r from-blue-900/40 to-indigo-900/40 p-4 rounded-lg border-l-4 border-blue-400 flex items-start gap-4">
        <Quote className="w-6 h-6 text-blue-300 flex-shrink-0 mt-1" />
        <div>
          <h4 className="text-blue-200 text-sm font-bold mb-1">오늘의 명언</h4>
          <p className="text-white font-medium italic">"{todayQuote}"</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 2. Timer Section */}
        <div className="flex flex-col gap-4">
          {/* Settings */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-700/40 p-3 rounded-lg border border-gray-600 flex flex-col items-center">
              <label className="text-gray-300 text-xs font-semibold mb-1 flex items-center gap-1">
                <Brain className="w-3 h-3 text-blue-400" /> 집중(분)
              </label>
              <input
                type="number"
                value={focusDuration}
                onChange={handleFocusChange}
                disabled={isActive && mode === 'FOCUS'}
                className="w-full bg-gray-800 border border-gray-600 text-white rounded px-2 py-1 text-center focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="bg-gray-700/40 p-3 rounded-lg border border-gray-600 flex flex-col items-center">
              <label className="text-gray-300 text-xs font-semibold mb-1 flex items-center gap-1">
                <Coffee className="w-3 h-3 text-yellow-400" /> 휴식(분)
              </label>
              <input
                type="number"
                value={breakDuration}
                onChange={handleBreakChange}
                disabled={isActive && mode === 'BREAK'}
                className="w-full bg-gray-800 border border-gray-600 text-white rounded px-2 py-1 text-center focus:border-yellow-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Timer Circle/Card */}
          <div className={`flex-1 min-h-[300px] rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center relative overflow-hidden ${
            mode === 'FOCUS' 
              ? 'bg-blue-900/20 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.1)]' 
              : 'bg-yellow-900/20 border-yellow-500/50 shadow-[0_0_30px_rgba(234,179,8,0.1)]'
          }`}>
             <div 
              className={`absolute bottom-0 left-0 h-1.5 transition-all duration-1000 ease-linear ${
                mode === 'FOCUS' ? 'bg-blue-500' : 'bg-yellow-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
            
            <h3 className={`text-xl font-bold mb-2 flex items-center gap-2 ${
              mode === 'FOCUS' ? 'text-blue-400' : 'text-yellow-400'
            }`}>
              {mode === 'FOCUS' ? 'FOCUS TIME' : 'BREAK TIME'}
            </h3>
            
            <div className="text-7xl font-mono font-bold text-white my-6 tracking-wider tabular-nums">
              {formatTime(timeLeft)}
            </div>

            <div className="flex gap-3">
              <button
                onClick={toggleTimer}
                className={`px-6 py-2 rounded-full flex items-center gap-2 transition-all hover:scale-105 font-bold shadow-lg ${
                  isActive 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : (mode === 'FOCUS' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-yellow-600 hover:bg-yellow-700 text-white')
                }`}
              >
                {isActive ? <><Pause className="w-5 h-5"/> 일시정지</> : <><Play className="w-5 h-5"/> 시작</>}
              </button>
              <button
                onClick={resetTimer}
                className="bg-gray-700 hover:bg-gray-600 text-gray-200 px-4 py-2 rounded-full flex items-center gap-2 transition-all hover:scale-105"
              >
                <RotateCcw className="w-4 h-4"/> 리셋
              </button>
            </div>
          </div>
        </div>

        {/* 3. Weekly Graph Section */}
        <div className="bg-gray-700/40 p-6 rounded-lg border border-gray-600 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-200 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-green-400" />
              이번 주 학습 기록
            </h3>
            <span className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">단위: 시간</span>
          </div>

          <div className="flex-1 flex items-end justify-between gap-2 px-2 pb-2">
            {WEEKLY_DATA.map((data, index) => {
              const heightPercent = (data.hours / maxHours) * 100;
              return (
                <div key={index} className="flex flex-col items-center gap-2 w-full group">
                  <div className="relative w-full flex justify-center">
                     <div 
                      className="w-full max-w-[30px] bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-md hover:from-blue-500 hover:to-blue-300 transition-all duration-300"
                      style={{ height: `${heightPercent * 0.7}%` }} // Scale down slightly to fit container
                    >
                      {/* Tooltip */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-xs py-1 px-2 rounded pointer-events-none whitespace-nowrap z-10">
                        {data.hours}시간
                      </div>
                    </div>
                  </div>
                  <span className="text-gray-400 text-xs font-medium">{data.day}</span>
                </div>
              );
            })}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-600 text-center">
            <p className="text-sm text-gray-400">
              이번 주 총 학습 시간: <span className="text-white font-bold">{WEEKLY_DATA.reduce((acc, cur) => acc + cur.hours, 0)}시간</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};