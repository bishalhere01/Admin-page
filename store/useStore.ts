import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  token: string;
}

interface AppState {
  user: User | null;
  token: string | null;
  users: any[];
  totalUsers: number;
  products: any[];
  totalProducts: number;
  loadingUsers: boolean;
  loadingProducts: boolean;
  
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  
  setUsers: (users: any[], total: number) => void;
  setProducts: (products: any[], total: number) => void;
  setLoadingUsers: (loading: boolean) => void;
  setLoadingProducts: (loading: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      users: [],
      totalUsers: 0,
      products: [],
      totalProducts: 0,
      loadingUsers: false,
      loadingProducts: false,

      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),

      setUsers: (users, total) => set({ users, totalUsers: total }),
      setProducts: (products, total) => set({ products, totalProducts: total }),
      setLoadingUsers: (loading) => set({ loadingUsers: loading }),
      setLoadingProducts: (loading) => set({ loadingProducts: loading }),
    }),
    {
      name: 'admin-storage',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);
