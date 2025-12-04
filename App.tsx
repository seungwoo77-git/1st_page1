import React, { useState } from 'react';
import { UserCategory } from './types';
import { StudyZone } from './components/StudyZone';
import { RecluseZone } from './components/RecluseZone';
import { RestedZone } from './components/RestedZone';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<UserCategory>(UserCategory.STUDY);

  const renderContent = () => {
    switch (activeTab) {
      case UserCategory.STUDY:
        return <StudyZone />;
      case UserCategory.RECLUSE:
        return <RecluseZone />;
      case UserCategory.RESTED:
        return <RestedZone />;
      default:
        return <StudyZone />;
    }
  };

  const getTabStyle = (category: UserCategory) => {
    const isActive = activeTab === category;
    return `
      flex-1 h-[58px] lg:h-[62px] rounded-lg font-semibold text-sm transition-all duration-200
      ${isActive 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50 scale-105' 
        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
    `;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      {/* Main Container mirroring "Container1" from JSON but responsive */}
      <div className="w-full max-w-4xl bg-gray-800/80 backdrop-blur-sm border border-gray-600 rounded-xl shadow-2xl overflow-hidden flex flex-col"
           style={{ minHeight: '600px' }}>
        
        {/* Header Section */}
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
            청년 성장 지원 플랫폼
          </h1>
          
          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              className={getTabStyle(UserCategory.STUDY)}
              onClick={() => setActiveTab(UserCategory.STUDY)}
            >
              공부 (Study)
            </button>
            <button
              className={getTabStyle(UserCategory.RECLUSE)}
              onClick={() => setActiveTab(UserCategory.RECLUSE)}
            >
              은둔형 외톨이 (Recluse)
            </button>
            <button
              className={getTabStyle(UserCategory.RESTED)}
              onClick={() => setActiveTab(UserCategory.RESTED)}
            >
              쉬었음 세대 (Rested)
            </button>
          </div>
        </div>

        {/* Dynamic Content Area (Misc1) */}
        <div className="flex-1 p-6 bg-gray-800/50 relative">
          <div className="h-full border-2 border-dashed border-gray-700/50 rounded-lg p-4 bg-gray-900/30 overflow-hidden">
            {/* The content rendered here matches the Misc1 logic from the JSON */}
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;