import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

interface UIPreferencesState {
  selectedPair: string;
  orderFormDraft: {
    price: string;
    amount: string;
    type: 'limit' | 'market';
  };

  // Actions
  setSelectedPair: (pair: string) => void;
  updateOrderDraft: (field: string, value: string) => void;
  clearOrderDraft: () => void;
}

export const useUIPreferences = create<UIPreferencesState>()(
  devtools(
    persist(
      (set) => ({
        selectedPair: 'BTC/USDT',
        orderFormDraft: {
          price: '',
          amount: '',
          type: 'limit',
        },
        setSelectedPair: (selectedPair) => set({ selectedPair }),
        updateOrderDraft: (field, value) => 
          set((state) => ({
            orderFormDraft: { ...state.orderFormDraft, [field]: value }
          })),
        clearOrderDraft: () => set({ 
          orderFormDraft: { price: '', amount: '', type: 'limit' } 
        }),
      }),
      { name: 'ls-ui-session' }
    )
  )
);