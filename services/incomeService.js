// services/incomeService.js
import { apiRequest } from "./api";

export const incomeService = {
  /**
   * Create an income source
   * POST /api/incomes/
   * @param data - Income data { name, amount, icon, budget }
   * @returns Promise with created income
   */
  createIncome: async (data) => {
    try {
      const response = await apiRequest("POST", "incomes/", data);
      return response;
    } catch (error) {
      console.error("Income service create income error:", error);
      throw error;
    }
  },

  /**
   * Partially update an income source
   * PATCH /api/incomes/{id}/
   * @param incomeId - UUID of the income
   * @param data - Partial income data to update
   * @returns Promise with updated income
   */
  updateIncome: async (incomeId, data) => {
    try {
      const response = await apiRequest("PATCH", `incomes/${incomeId}/`, data);
      return response;
    } catch (error) {
      console.error("Income service update income error:", error);
      throw error;
    }
  },

  /**
   * Delete an income source
   * DELETE /api/incomes/{id}/
   * @param incomeId - UUID of the income
   * @returns Promise
   */
  deleteIncome: async (incomeId) => {
    try {
      const response = await apiRequest("DELETE", `incomes/${incomeId}/`);
      return response;
    } catch (error) {
      console.error("Income service delete income error:", error);
      throw error;
    }
  },
};
