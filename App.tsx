import React, { useState } from 'react';
import InputRow from './components/InputRow';
import WateringLoader from './components/WateringLoader';
import ResultModal from './components/ResultModal';
import { calculateWatering } from './utils/math';

export default function App() {
  const [avgPrice, setAvgPrice] = useState('');
  const [qty, setQty] = useState('');
  const [currentPrice, setCurrentPrice] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ neededQty: number; neededMoney: number } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Helper to safely parse numbers from comma strings
  const parseNum = (str: string) => parseInt(str.replace(/,/g, ''), 10) || 0;

  // Helper to format number with commas
  const formatValue = (val: string) => {
    const num = val.replace(/,/g, '');
    if (!num) return '';
    return parseInt(num).toLocaleString('ko-KR');
  };

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (val: string) => {
    setter(formatValue(val));
  };

  const handleCalculate = () => {
    setErrorMsg(null);
    const cAvg = parseNum(avgPrice);
    const cQty = parseNum(qty);
    const cPrice = parseNum(currentPrice);
    const tAvg = parseNum(targetPrice);

    if (!cAvg || !cQty || !cPrice || !tAvg) {
      setErrorMsg("모든 항목을 입력해주세요.");
      return;
    }

    let calcResult;
    try {
      // Calculate immediately to validate inputs. 
      // This ensures we catch errors (like targetPrice <= currentPrice) before showing the animation.
      calcResult = calculateWatering(cAvg, cQty, cPrice, tAvg);
    } catch (e: any) {
      setErrorMsg(e.message);
      return;
    }

    setIsLoading(true);
    
    // Simulate "calculation time" and animation
    setTimeout(() => {
      setResult(calcResult);
      setIsLoading(false);
      setIsModalOpen(true);
    }, 2000); // 2 seconds to see the cute animation
  };

  return (
    <div className="min-h-screen bg-[#f2f2f7] flex justify-center py-8 px-4 sm:px-0">
      <div className="w-full max-w-md h-full sm:h-auto bg-[#fbfbf8] sm:rounded-2xl shadow-xl overflow-hidden flex flex-col relative min-h-[600px]">
        
        {/* Top Paper Texture Effect - slightly reduced opacity */}
        <div className="h-2 bg-yellow-100 opacity-30 w-full"></div>

        <main className="flex-1 p-6 sm:p-8 flex flex-col">
          
          {/* Header Section */}
          <header className="mb-8">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
              앗 <span className="text-4xl">😅</span> 물렸다! <span className="text-4xl">🐍</span>
            </h1>
            <p className="text-gray-400 font-light text-sm sm:text-base tracking-wide border-l-2 border-yellow-400 pl-3">
              손실 중인 나의 주식, 얼마를 더 투자해야할까?
            </p>
          </header>

          {/* Input Section */}
          <div className="flex-1 space-y-4 relative">
            
            <div className="space-y-4">
              <InputRow 
                label="내 평단가" 
                value={avgPrice} 
                onChange={handleInputChange(setAvgPrice)} 
                placeholder="0" 
                suffix="원"
              />
              <InputRow 
                label="보유 수량" 
                value={qty} 
                onChange={handleInputChange(setQty)} 
                placeholder="0" 
                suffix="주"
              />
              <InputRow 
                label="현재 주가" 
                value={currentPrice} 
                onChange={handleInputChange(setCurrentPrice)} 
                placeholder="0" 
                suffix="원"
              />
              
              <div className="pt-4 pb-2">
                <InputRow 
                  label="희망 평단가" 
                  value={targetPrice} 
                  onChange={handleInputChange(setTargetPrice)} 
                  placeholder="얼마까지 낮출까요?" 
                  suffix="원"
                />
                <div className="flex items-center space-x-2 mt-2 ml-1">
                   <span className="text-xs font-bold text-red-400 bg-red-50 px-2 py-0.5 rounded-full border border-red-100">주의</span>
                   <span className="text-xs text-red-400">현재 주가와 내 평단가 사이로 입력해주세요.</span>
                </div>
              </div>
            </div>

            {/* Error Message Display */}
            {errorMsg && (
              <div className="mt-4 p-3 bg-red-50 text-red-500 text-sm rounded-lg border border-red-100 animate-pulse whitespace-pre-line leading-relaxed">
                <span className="font-bold mr-1">🚨</span>
                {errorMsg}
              </div>
            )}
          </div>

          {/* Action Section */}
          <div className="mt-8 mb-4">
            <button
              onClick={handleCalculate}
              className="w-full bg-gray-900 hover:bg-black text-white font-bold text-lg py-4 rounded-xl shadow-lg transform transition-all active:scale-95 active:shadow-none flex items-center justify-center space-x-2"
            >
              <span>계산하기</span>
            </button>
          </div>
          
        </main>
        
        {/* Footer/Note Bottom texture */}
        <div className="h-4 bg-gradient-to-t from-gray-100 to-transparent opacity-30"></div>
      </div>

      {/* Full Screen Loading Overlay */}
      {isLoading && <WateringLoader />}

      <ResultModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        data={result}
        targetAvg={parseNum(targetPrice)}
        currentAvg={parseNum(avgPrice)}
      />
    </div>
  );
}