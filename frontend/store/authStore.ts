import { apiFetch } from "@/service/api";
import toast from "react-hot-toast";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type AuthState = {
  admin: any | null;
  setAuth: (admin: any) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      admin: null,
      setAuth: (admin) => set({ admin }),
      logout: async () => {
        try {
          await apiFetch.post("/auth/logout", {}); // clear cookie
        } catch (err:any) {
           toast.error(err?.message || 'Failed to logout');
        } finally {
          set({ admin: null }); // clear Zustand state
        }
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
