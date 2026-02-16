// src/pages/Futures/components/TradeTerminal/useTradeTerminal.ts
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { TradeTerminalState, TradeTerminalActions, MarginMode, OrderSide } from './TradeTerminal.types';

export const useTradeTerminal = (symbol: string): TradeTerminalState & TradeTerminalActions => {
  const [leverage, setLeverage] = useState(20);
  const [marginMode, setMarginMode] = useState<MarginMode>('CROSS');
  const [amount, setAmount] = useState(0);

  // TanStack Query for Mark Price (Simulating 1:1 Freshness)
  // In production, this would also connect to a WebSocket via market.service.ts
  const { data: marketData } = useQuery({
    queryKey: ['markPrice', symbol],
    queryFn: async () => ({ markPrice: 42069.50 }), // Mocked for now
    refetchInterval: 1000, // Frequent polling fallback
    staleTime: 0, 
  });

  const submitOrder = async (side: OrderSide) => {
    console.log(`Executing ${side} order at ${marketData?.markPrice} with ${leverage}x`);
    // Logic for API call to Binance Clone Backend
  };

  return {
    symbol,
    markPrice: marketData?.markPrice || 0,
    leverage,
    marginMode,
    amount,
    maxLeverage: 125,
    setLeverage,
    setMarginMode,
    setAmount,
    submitOrder
  };
};




