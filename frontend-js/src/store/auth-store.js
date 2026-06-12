import { create } from "zustand";
import { persist } from "zustand/middleware";
import { adminUsers } from "@/lib/mock-data";
import { resolveUserScreens } from "@/lib/screen-access";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      allowedScreens: [],

      login: (username, mpin) => {
        const normalized = username.trim().toLowerCase();
        const match = adminUsers.find(
          (u) => u.username.toLowerCase() === normalized && u.mpin === mpin && u.status === "Active"
        );
        if (!match) return { ok: false, error: "Invalid username or MPIN" };

        const user = {
          ...match,
          lastLogin: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
        };
        const allowedScreens = resolveUserScreens(user.role, user.allowedScreens);
        set({ user, isAuthenticated: true, allowedScreens });
        return { ok: true, user };
      },

      logout: () => set({ user: null, isAuthenticated: false, allowedScreens: [] }),

      hasScreen: (screenId) => get().allowedScreens.includes(screenId),
    }),
    {
      name: "staybuddy-auth",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        allowedScreens: state.allowedScreens,
      }),
    }
  )
);
