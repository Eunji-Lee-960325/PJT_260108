import React from 'react';
import { formatCurrency } from '../utils/math';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: { neededQty: number; neededMoney: number } | null;
  targetAvg: number;
  currentAvg: number;
}

const ResultModal: React.FC<ResultModalProps> = ({ isOpen, onClose, data, targetAvg, currentAvg }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm transition-opacity duration-300">
      <div className="bg-[#fbfbf8] w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100 p-8 relative border border-gray-200">
        
        <div className="space-y-6 text-gray-800 leading-relaxed text-center">
          <div className="text-lg font-medium leading-loose">
            내 평단가 <span className="font-bold text-gray-900 border-b-2 border-gray-200">{formatCurrency(currentAvg)}원</span>을<br/>
            현재 주가 <span className="font-bold text-gray-900 border-b-2 border-gray-200">{formatCurrency(targetAvg)}원</span>에 맞추려면
          </div>
          
          <div className="py-2">
            <div className="text-5xl mb-2">👇</div>
          </div>

          <div className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm">
            <p className="mb-4 text-xl">
              <span className="font-black text-3xl text-gray-900">{formatCurrency(data.neededQty)}</span>
              <span className="text-gray-500 font-bold text-base ml-1">주</span>
              <span className="text-gray-500 text-base">를 더 사야하고,</span>
            </p>
            <p className="text-xl">
              <span className="font-black text-3xl text-red-500">{formatCurrency(data.neededMoney)}</span>
              <span className="text-red-400 font-bold text-base ml-1">원</span>
              <span className="text-gray-500 text-base">이 필요합니다!</span>
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full py-4 bg-gray-900 hover:bg-black text-white font-bold rounded-xl active:scale-95 transition-transform"
        >
          확인
        </button>
      </div>
    </div>
  );
};

export default ResultModal;