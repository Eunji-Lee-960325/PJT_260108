
export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('ko-KR').format(Math.floor(value));
};

export const calculateWatering = (
  currentAvg: number,
  currentQty: number,
  currentPrice: number,
  targetAvg: number
) => {
  // Math logic:
  // Target = (TotalCost + (NewQty * CurrentPrice)) / (CurrentQty + NewQty)
  // Target * (CurrentQty + NewQty) = (CurrentAvg * CurrentQty) + (NewQty * CurrentPrice)
  // (Target * CurrentQty) + (Target * NewQty) = (CurrentAvg * CurrentQty) + (NewQty * CurrentPrice)
  // Target * NewQty - CurrentPrice * NewQty = CurrentAvg * CurrentQty - Target * CurrentQty
  // NewQty * (Target - CurrentPrice) = CurrentQty * (CurrentAvg - Target)
  // NewQty = (CurrentQty * (CurrentAvg - Target)) / (Target - CurrentPrice)

  if (targetAvg <= currentPrice) {
    throw new Error("희망 평단가는 현재 주가보다 커야 합니다.");
  }
  
  if (targetAvg >= currentAvg) {
    throw new Error("희망 평단가는 현재 내 평단가보다 낮아야 합니다.");
  }

  const numerator = currentQty * (currentAvg - targetAvg);
  const denominator = targetAvg - currentPrice;
  
  const neededQty = Math.ceil(numerator / denominator);
  const neededMoney = neededQty * currentPrice;

  return {
    neededQty,
    neededMoney
  };
};