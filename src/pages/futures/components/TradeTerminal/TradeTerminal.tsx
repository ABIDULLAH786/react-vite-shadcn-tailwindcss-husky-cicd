// src/pages/Futures/components/TradeTerminal/TradeTerminal.tsx
import React from 'react';
import { useTradeTerminal } from './useTradeTerminal';
import { Slider } from '@/components/ui/slider'; // Shadcn Slider
import { Button } from '@/components/ui/button';
import { Ellipsis } from 'lucide-react';
import IconWraper from '@/components/common/IconWraper';

export const TradeTerminal: React.FC<{ symbol: string }> = ({ symbol }) => {
  const {
    markPrice, leverage, setLeverage, setMarginMode, submitOrder
  } = useTradeTerminal(symbol);

  return (
    <div className="p-4 flex flex-col gap-6 select-none">
      {/* Mode Selectors */}
      <div className="flex justify-between ">
        <div className='flex gap-2 '>
          <Button
            size={"xs"}
            variant="secondary"
            className='px-5'
            onClick={() => setMarginMode('CROSS')}
          >
            Cross
          </Button>
          <Button
            className='px-5'
            size={"xs"}
            variant="secondary"
            onClick={() => setMarginMode('ISOLATED')}
          >
            {leverage}x
          </Button>
          <Button
            size={"xs"}
            variant="secondary"
            onClick={() => setMarginMode('ISOLATED')}
          >
            S
          </Button>
        </div>
        <IconWraper icon={Ellipsis} />
      </div>

      {/* Mark Price Display */}
      <div className="flex justify-between items-center text-xs">
        <span className="text-gray-400">Mark Price</span>
        <span className="text-white font-mono">{markPrice.toLocaleString()} USDT</span>
      </div>

      {/* Leverage Slider */}
      <div className="space-y-4">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Leverage</span>
          <span className="text-[#FCD535]">{leverage}x</span>
        </div>
        <Slider
          value={[leverage]}
          max={125}
          step={1}
          onValueChange={(val) => setLeverage(val[0])}
          className="hover:cursor-pointer"
        // In actual CSS, target [data-orientation=horizontal] for #FCD535 background
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-4">
        <Button
          className="flex-1 bg-[#0ECB81] hover:bg-[#0BA66A] text-black font-bold"
          onClick={() => submitOrder('BUY')}
        >
          Buy / Long
        </Button>
        <Button
          className="flex-1 bg-[#F6465D] hover:bg-[#D43D50] text-black font-bold"
          onClick={() => submitOrder('SELL')}
        >
          Sell / Short
        </Button>
      </div>
    </div>
  );
};