import React from 'react';

const WateringLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md transition-all duration-300">
      <div className="flex flex-col items-center animate-pulse">
        
        {/* Title Animation Container */}
        <div className="flex items-center space-x-2 sm:space-x-3 mb-6">
          <span className="text-4xl sm:text-5xl font-black text-gray-900">앗</span>
          
          {/* Emoji Transformation 1: Sweat -> Grin */}
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
             <span className="absolute text-4xl sm:text-5xl animate-emoji-swap-1">😅</span>
             <span className="absolute text-4xl sm:text-5xl animate-emoji-swap-2 opacity-0">😁</span>
          </div>

          <span className="text-4xl sm:text-5xl font-black text-gray-900">물렸다!</span>
          
          {/* Emoji Transformation 2: Snake -> Money/Dragon */}
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
             <span className="absolute text-4xl sm:text-5xl animate-emoji-swap-1">🐍</span>
             <span className="absolute text-4xl sm:text-5xl animate-emoji-swap-2 opacity-0">🤑</span>
          </div>
        </div>

        <p className="text-gray-500 font-medium text-lg tracking-wide">
          희망회로 가동 중...
        </p>
      </div>

      <style>{`
        @keyframes swap-out {
          0%, 100% { opacity: 1; transform: scale(1) rotate(0deg); }
          50% { opacity: 0; transform: scale(0.5) rotate(10deg); }
        }
        @keyframes swap-in {
          0%, 100% { opacity: 0; transform: scale(0.5) rotate(-10deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(0deg); }
        }
        
        .animate-emoji-swap-1 {
          animation: swap-out 1.5s infinite ease-in-out;
        }
        .animate-emoji-swap-2 {
          animation: swap-in 1.5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default WateringLoader;