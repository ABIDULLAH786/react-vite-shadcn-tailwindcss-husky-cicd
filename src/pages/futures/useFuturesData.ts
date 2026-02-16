import { marketService } from "@/services/market.service";
import { useQuery } from "@tanstack/react-query";

export const useFuturesData = (symbol: string) => {
  return useQuery({
    queryKey: ["exchange-info", symbol],
    queryFn: () => marketService.getExchangeInfo(symbol),
    staleTime: 0, 
    refetchInterval: 5000, // Polling every 5s for fresh data
  });
};