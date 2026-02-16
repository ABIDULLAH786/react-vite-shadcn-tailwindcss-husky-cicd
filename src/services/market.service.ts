
const BASE_URL = "https://api.longsword.com/api/v1";

export const marketService = {

  getExchangeInfo: async (symbol: string): Promise<{data: string }> => {
    const res = await fetch(`${BASE_URL}/exchangeInfo?symbol=${symbol}`);
    return res.json();
  },


};