// services/authService.js
import { apiRequest, apiRequestNoAuth } from "./api";

export const authService = {
  // Login with username (can be username or email) and password
  login: async (username, password) => {
    try {
      const response = await apiRequestNoAuth("POST", "token", {
        username: username,
        password: password,
      });

      // Check if we received tokens
      if (response && response.access && response.refresh) {
        return {
          success: true,
          data: response
        };
      } else {
        return {
          success: false,
          error: { message: "Invalid response from server" }
        };
      }
    } catch (error) {
      console.error("Auth service login error:", error);
      return {
        success: false,
        error: { message: error.response?.data?.detail || error.message || "Login failed" }
      };
    }
  },

  // Get current user data
  getCurrentUser: async () => {
    try {
      const response = await apiRequest("GET", "get-current-user/");
      return response;
    } catch (error) {
      console.error("Auth service get current user error:", error);
      throw error;
    }
  },

  // Refresh token
  refreshToken: async (refreshToken) => {
    try {
      const response = await apiRequestNoAuth("POST", "users/token/refresh", {
        refresh: refreshToken,
      });
      return response;
    } catch (error) {
      console.error("Auth service refresh token error:", error);
      throw error;
    }
  },

  // Logout (if you have an endpoint for it)
  logout: async () => {
    try {
      const response = await apiRequest("POST", "users/logout/");
      return response;
    } catch (error) {
      console.error("Auth service logout error:", error);
      throw error;
    }
  },
};
