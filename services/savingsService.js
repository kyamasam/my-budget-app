// services/savingsService.js
import { apiRequest } from "./api";

export const savingsService = {
  /**
   * Create a savings goal
   * POST /api/savings/
   * Optionally provide 'amount_saved' to create a payment along with the savings goal
   * @param data - Savings data { name, amount, icon, budget, amount_saved?, note?, payment_method?, payment_timestamp? }
   * @returns Promise with created savings goal
   */
  createSavings: async (data) => {
    try {
      const response = await apiRequest("POST", "savings/", data);
      return response;
    } catch (error) {
      console.error("Savings service create savings error:", error);
      throw error;
    }
  },

  /**
   * Partially update a savings goal
   * PATCH /api/savings/{id}/
   * Optionally provide 'amount_saved' to create a new payment for this savings goal
   * @param savingsId - UUID of the savings goal
   * @param data - Partial savings data { name?, amount?, icon?, budget?, amount_saved?, note?, payment_method?, payment_timestamp? }
   * @returns Promise with updated savings goal
   */
  updateSavings: async (savingsId, data) => {
    try {
      const response = await apiRequest("PATCH", `savings/${savingsId}/`, data);
      return response;
    } catch (error) {
      console.error("Savings service update savings error:", error);
      throw error;
    }
  },

  /**
   * Delete a savings goal
   * DELETE /api/savings/{id}/
   * Deletes the savings goal and all associated payments (cascade delete)
   * @param savingsId - UUID of the savings goal
   * @returns Promise
   */
  deleteSavings: async (savingsId) => {
    try {
      const response = await apiRequest("DELETE", `savings/${savingsId}/`);
      return response;
    } catch (error) {
      console.error("Savings service delete savings error:", error);
      throw error;
    }
  },
};
