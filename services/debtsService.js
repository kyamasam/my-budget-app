// services/debtsService.js
import { apiRequest } from "./api";

export const debtsService = {
  /**
   * Create a debt
   * POST /api/debts/
   * Optionally provide 'amount_paid' to create a payment along with the debt
   * @param data - Debt data { name, amount, icon, budget, amount_paid?, note?, payment_method?, payment_timestamp? }
   * @returns Promise with created debt
   */
  createDebt: async (data) => {
    try {
      const response = await apiRequest("POST", "debts/", data);
      return response;
    } catch (error) {
      console.error("Debts service create debt error:", error);
      throw error;
    }
  },

  /**
   * Partially update a debt
   * PATCH /api/debts/{id}/
   * Optionally provide 'amount_paid' to create a new payment for this debt
   * @param debtId - UUID of the debt
   * @param data - Partial debt data { name?, amount?, icon?, budget?, amount_paid?, note?, payment_method?, payment_timestamp? }
   * @returns Promise with updated debt
   */
  updateDebt: async (debtId, data) => {
    try {
      const response = await apiRequest("PATCH", `debts/${debtId}/`, data);
      return response;
    } catch (error) {
      console.error("Debts service update debt error:", error);
      throw error;
    }
  },

  /**
   * Delete a debt
   * DELETE /api/debts/{id}/
   * Deletes the debt and all associated payments (cascade delete)
   * @param debtId - UUID of the debt
   * @returns Promise
   */
  deleteDebt: async (debtId) => {
    try {
      const response = await apiRequest("DELETE", `debts/${debtId}/`);
      return response;
    } catch (error) {
      console.error("Debts service delete debt error:", error);
      throw error;
    }
  },
};
