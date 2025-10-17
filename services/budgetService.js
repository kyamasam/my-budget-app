// services/budgetService.js
import { apiRequest } from "./api";

export const budgetService = {
  /**
   * Get all budgets for the authenticated user
   * GET /api/budgets/
   * @returns Promise with array of budgets
   */
  getBudgets: async () => {
    try {
      const response = await apiRequest("GET", "budgets/");
      console.log("arrrrrr", response);
      // Ensure response.data is an array
      if (!Array.isArray(response)) {
        console.warn(
          "getBudgets: Response data is not an array, returning empty array",
          response
        );
        return [];
      }

      return response;
    } catch (error) {
      console.error("Budget service get budgets error:", error);
      throw error;
    }
  },

  /**
   * Create a new budget for a specific month and year
   * POST /api/budgets/
   * @param data - Budget creation data { month, year }
   * @returns Promise with created budget
   */
  createBudget: async (data) => {
    try {
      const response = await apiRequest("POST", "budgets/", data);

      return response.data;
    } catch (error) {
      console.error("Budget service create budget error:", error);
      throw error;
    }
  },

  /**
   * Get budget for a specific month and year
   * Helper function that filters budgets by month/year
   * @param month - Month (0-11)
   * @param year - Year (e.g., 2025)
   * @returns Promise with budget data or null
   */
  getBudgetByMonthYear: async (month, year) => {
    try {
      const budgets = await budgetService.getBudgets();

      // Extra safety check
      if (!Array.isArray(budgets)) {
        console.error("getBudgetByMonthYear: budgets is not an array", budgets);
        return null;
      }
      console.log("&&&&& bud", budgets);

      const budget = budgets.find((b) => b.month === month && b.year === year);
      return budget || null;
    } catch (error) {
      console.error("Budget service get budget by month/year error:", error);
      throw error;
    }
  },

  /**
   * Get or create budget for a specific month and year
   * If budget doesn't exist, creates one
   * @param month - Month (0-11)
   * @param year - Year (e.g., 2025)
   * @returns Promise with budget data
   */
  getOrCreateBudget: async (month, year) => {
    try {
      // Try to get existing budget
      const existingBudget = await budgetService.getBudgetByMonthYear(
        month,
        year
      );

      if (existingBudget) {
        console.log("Found existing budget:", existingBudget.id);
        return existingBudget;
      }

      // Create new budget if it doesn't exist
      console.log("Creating new budget for month:", month, "year:", year);
      const newBudget = await budgetService.createBudget({ month, year });
      return newBudget;
    } catch (error) {
      console.error("Budget service get or create budget error:", error);
      throw error;
    }
  },
};
