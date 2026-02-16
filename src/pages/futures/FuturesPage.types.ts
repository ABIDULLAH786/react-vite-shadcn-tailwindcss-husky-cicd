export interface MarketHeaderProps {
  symbol: string;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
}

export type SidebarTab = 'orderbook' | 'trades';
export type BottomTab = 'positions' | 'open-orders' | 'history';