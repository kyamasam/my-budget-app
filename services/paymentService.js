// services/paymentService.js
import { apiRequest } from "./api";

export const paymentService = {
  /**
   * Create a payment
   * POST /api/payments/
   * @param data - Payment data { amount, note, timestamp, payment_for, method, expense|savings|debt }
   * payment_for: "expenses" | "savings" | "debt"
   * Must include corresponding field: expense (for expenses), savings (for savings), debt (for debt)
   * @returns Promise with created payment
   */
  createPayment: async (data) => {
    try {
      const response = await apiRequest("POST", "payments/", data);
      return response;
    } catch (error) {
      console.error("Payment service create payment error:", error);
      throw error;
    }
  },

  /**
   * Delete a payment
   * DELETE /api/payments/{id}/
   * The spent amount on the related object will be automatically decreased
   * @param paymentId - UUID of the payment
   * @returns Promise
   */
  deletePayment: async (paymentId) => {
    try {
      const response = await apiRequest("DELETE", `payments/${paymentId}/`);
      return response;
    } catch (error) {
      console.error("Payment service delete payment error:", error);
      throw error;
    }
  },
};
