// src/pages/Futures/components/TradeTerminal/TradeTerminal.types.ts

export type MarginMode = 'CROSS' | 'ISOLATED';
export type OrderSide = 'BUY' | 'SELL';

export interface TradeTerminalState {
  symbol: string;
  markPrice: number;
  leverage: number;
  marginMode: MarginMode;
  amount: number;
  maxLeverage: number;
}

export interface TradeTerminalActions {
  setLeverage: (val: number) => void;
  setMarginMode: (mode: MarginMode) => void;
  setAmount: (val: number) => void;
  submitOrder: (side: OrderSide) => Promise<void>;
}