import create from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { vendors, SeedItem } from '../seeds';

type ViewMode = 'vendors' | 'friends' | 'barracas' | 'all';

type CartItem = { id: string; name: string; price: number; qty: number };
type CartVendor = { vendorId: string; vendorName: string; items: CartItem[]; subtotal: number };
type Cart = { vendors: CartVendor[]; fees: number; delivery: number; total: number };

interface StoreState {
  viewMode: ViewMode;
  setViewMode: (m: ViewMode) => void;
  ui: { gridMode: 'list' | 'grid'; toggleGridMode: () => void };
  cart: Cart;
  addItem: (vendorId: string, item: SeedItem) => void;
  inc: (vendorId: string, itemId: string) => void;
  dec: (vendorId: string, itemId: string) => void;
  clearCart: () => void;
}

const emptyCart: Cart = { vendors: [], fees: 0, delivery: 0, total: 0 };

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      viewMode: 'vendors',
      setViewMode: m => set({ viewMode: m }),
      ui: {
        gridMode: 'list',
        toggleGridMode: () =>
          set(s => ({ ui: { ...s.ui, gridMode: s.ui.gridMode === 'list' ? 'grid' : 'list' } }))
      },
      cart: emptyCart,
      addItem: (vendorId, item) => {
        const state = get();
        const vendorsCopy = [...state.cart.vendors];
        let vendor = vendorsCopy.find(v => v.vendorId === vendorId);
        if (!vendor) {
          const v = vendors.find(v => v.id === vendorId)!;
          vendor = { vendorId, vendorName: v.name, items: [], subtotal: 0 };
          vendorsCopy.push(vendor);
        }
        let cartItem = vendor.items.find(i => i.id === item.id);
        if (!cartItem) {
          cartItem = { id: item.id, name: item.name, price: item.price, qty: 0 };
          vendor.items.push(cartItem);
        }
        cartItem.qty += 1;
        vendor.subtotal = vendor.items.reduce((s, i) => s + i.price * i.qty, 0);
        const fees = vendor.subtotal * 0.03;
        const delivery = 5;
        const total = vendorsCopy.reduce((s, v) => s + v.subtotal, 0) + fees + delivery;
        set({ cart: { vendors: vendorsCopy, fees, delivery, total } });
      },
      inc: (vendorId, itemId) => {
        const state = get();
        const vendorsCopy = [...state.cart.vendors];
        const vendor = vendorsCopy.find(v => v.vendorId === vendorId);
        const item = vendor?.items.find(i => i.id === itemId);
        if (item) item.qty += 1;
        if (vendor) vendor.subtotal = vendor.items.reduce((s, i) => s + i.price * i.qty, 0);
        const fees = vendorsCopy.reduce((s, v) => s + v.subtotal, 0) * 0.03;
        const delivery = 5;
        const total = vendorsCopy.reduce((s, v) => s + v.subtotal, 0) + fees + delivery;
        set({ cart: { vendors: vendorsCopy, fees, delivery, total } });
      },
      dec: (vendorId, itemId) => {
        const state = get();
        let vendorsCopy = [...state.cart.vendors];
        const vendor = vendorsCopy.find(v => v.vendorId === vendorId);
        const item = vendor?.items.find(i => i.id === itemId);
        if (item) {
          item.qty -= 1;
          if (item.qty <= 0) {
            vendor!.items = vendor!.items.filter(i => i.id !== itemId);
          }
        }
        if (vendor) {
          vendor.subtotal = vendor.items.reduce((s, i) => s + i.price * i.qty, 0);
          if (vendor.items.length === 0) {
            vendorsCopy = vendorsCopy.filter(v => v.vendorId !== vendorId);
          }
        }
        if (vendorsCopy.length === 0) {
          set({ cart: emptyCart });
          return;
        }
        const fees = vendorsCopy.reduce((s, v) => s + v.subtotal, 0) * 0.03;
        const delivery = 5;
        const total = vendorsCopy.reduce((s, v) => s + v.subtotal, 0) + fees + delivery;
        set({ cart: { vendors: vendorsCopy, fees, delivery, total } });
      },
      clearCart: () => set({ cart: emptyCart })
    }),
    { name: 'veme-store', getStorage: () => AsyncStorage }
  )
);

export type { Cart, CartVendor, CartItem, ViewMode };
