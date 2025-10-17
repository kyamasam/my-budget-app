// services/expenseService.js
import { apiRequest } from "./api";

export const expenseService = {
  /**
   * Create an expense (fixed or variable)
   * POST /api/expenses/
   * @param data - Expense data { name, budgeted, icon, type, budget }
   * @returns Promise with created expense
   */
  createExpense: async (data) => {
    try {
      const response = await apiRequest("POST", "expenses/", data);
      return response;
    } catch (error) {
      console.error("Expense service create expense error:", error);
      throw error;
    }
  },

  /**
   * Partially update an expense
   * PATCH /api/expenses/{id}/
   * @param expenseId - UUID of the expense
   * @param data - Partial expense data to update
   * @returns Promise with updated expense
   */
  updateExpense: async (expenseId, data) => {
    try {
      const response = await apiRequest(
        "PATCH",
        `expenses/${expenseId}/`,
        data
      );
      return response;
    } catch (error) {
      console.error("Expense service update expense error:", error);
      throw error;
    }
  },

  /**
   * Delete an expense
   * DELETE /api/expenses/{id}/
   * @param expenseId - UUID of the expense
   * @returns Promise
   */
  deleteExpense: async (expenseId) => {
    try {
      const response = await apiRequest("DELETE", `expenses/${expenseId}/`);
      return response;
    } catch (error) {
      console.error("Expense service delete expense error:", error);
      throw error;
    }
  },
};
