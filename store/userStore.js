import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { authService } from "../services/authService";

///userdata
// {
//   "id": 0,
//   "username": "string",
//   "email": "user@example.com",
//   "first_name": "string",
//   "last_name": "string",
//   "phone_number": "+938567--965770",
//   "staff_number": "string",
//   "id_number": "string",
//   "organization": {
//     "organization_name": "string",
//     "country": "string",
//     "industry": "string",
//     "other_industry": "string",
//     "logo": "string",
//     "active": true,
//     "id": 0
//   },
//   "is_active": true,
//   "date_joined": "2025-10-16T17:00:12.966Z",
//   "last_login": "2025-10-16T17:00:12.966Z"
// }

export const useUserStore = create(
  persist(
    (set, get) => ({
      // User state
      //
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login flow state
      phoneNumber: "",

      // Actions
      setPhoneNumber: (phoneNumber) => {
        set({ phoneNumber });
      },

      // Login action that calls the auth service
      // store/userStore.ts
      login: async (username, password) => {
        set({ isLoading: true, error: null });

        try {
          const response = await authService.login(username, password);

          // 🔍 Add detailed logging to see what's returned
          console.log("📦 Login response:", JSON.stringify(response, null, 2));

          // Check if response has the expected structure
          if (!response) {
            throw new Error("Invalid response structure from login API");
          }

          const { access, refresh } = response.data;

          // Set tokens - this should persist due to zustand middleware
          set({
            accessToken: access,
            refreshToken: refresh,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          console.log("✅ Tokens set in store:", { access, refresh });

          // Fetch user data after successful login
          try {
            const userResponse = await authService.getCurrentUser();
            console.log(
              "👤 User response:",
              JSON.stringify(userResponse, null, 2)
            );

            set({ user: userResponse });
            console.log("✅ User set in store");
          } catch (userError) {
            console.warn("⚠️ Could not fetch user data:", userError);
            // Don't fail login if user data fetch fails
          }

          // Verify the state was actually set
          const currentState = get();
          console.log("🔍 Current store state after login:", {
            accessToken: currentState.accessToken,
            refreshToken: currentState.refreshToken,
            hasUser: !!currentState.user,
            isAuthenticated: currentState.isAuthenticated,
          });

          return { success: true };
        } catch (error) {
          console.error("❌ Login error:", error);
          const errorMessage = error.message || "Network error occurred";
          set({
            error: errorMessage,
            isLoading: false,
            isAuthenticated: false,
            accessToken: null,
            refreshToken: null,
          });
          return { success: false, error: errorMessage };
        }
      },

      setUser: (userData) => {
        set({
          user: userData,
          isAuthenticated: true,
          error: null,
        });
      },
      fetchUser: async () => {
        const accessToken = get().accessToken;
        if (!accessToken) return { success: false };

        set({ isLoading: true });
        try {
          const response = await authService.getCurrentUser();
          set({ user: response, isLoading: false });
          return { success: true };
        } catch (error) {
          console.error("Error fetching user:", error);
          set({ isLoading: false });
          return { success: false };
        }
      },

      setTokens: (accessToken, refreshToken) => {
        set({
          accessToken,
          refreshToken,
          isAuthenticated: true,
        });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      setError: (error) => {
        set({ error, isLoading: false });
      },

      clearError: () => {
        set({ error: null });
      },

      updateUser: (updatedData) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...updatedData },
          });
        }
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          error: null,
          isLoading: false,
          phoneNumber: "",
        });
      },

      // Helper functions
      getFullName: () => {
        const user = get().user;
        if (!user) return "";
        return `${user.first_name || ""} ${user.last_name || ""}`.trim();
      },

      getUserType: () => {
        const user = get().user;
        return user?.user_type || null;
      },

      isWageWorker: () => {
        return get().getUserType() === "WageWorker";
      },

      isSiteManager: () => {
        return get().getUserType() === "SiteManager";
      },

      isSystemAdmin: () => {
        return get().getUserType() === "SystemAdmin";
      },

      // Phone number validation
      isValidPhoneNumber: () => {
        const phoneNumber = get().phoneNumber;
        // Basic validation - at least 9 digits
        const phoneRegex = /^\+?[1-9]\d{8,14}$/;
        return phoneRegex.test(phoneNumber.replace(/\s/g, ""));
      },
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist certain fields
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
