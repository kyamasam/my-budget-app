import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  BudgetStore,
  CategoryType,
  Expense,
  ExpenseStats,
  Income,
  PaymentRecord,
  PaymentResult,
  SavingsDebt,
} from "../interfaces/interfaces";

// Import services
import { budgetService } from "@/services/budgetService";
import { debtsService } from "@/services/debtsService";
import { expenseService } from "@/services/expenseService";
import { incomeService } from "@/services/incomeService";
import { paymentService } from "@/services/paymentService";
import { savingsService } from "@/services/savingsService";

// Month constants
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const useBudgetStore = create<BudgetStore>()(
  persist(
    (set, get) => ({
      // Current selected month (0-11)
      currentMonth: new Date().getMonth(),
      currentYear: new Date().getFullYear(),

      // Budget ID for the current month/year
      currentBudgetId: null,

      // Data arrays
      incomeData: [],
      savings: [],
      debts: [],
      fixedExpenses: [],
      variableExpenses: [],

      // Loading state
      isLoading: false,

      /**
       * Initialize budget for current month/year
       * Fetches or creates budget and loads all data
       */
      initializeBudget: async () => {
        const { currentMonth, currentYear } = get();
        set({ isLoading: true });

        try {
          // Get or create budget for current month/year
          const budget = await budgetService.getOrCreateBudget(
            currentMonth,
            currentYear
          );

          // Set budget data in store
          set({
            currentBudgetId: budget.id,
            incomeData: budget.incomes || [],
            savings: budget.savings || [],
            debts: budget.debts || [],
            fixedExpenses: budget.fixed_expenses || [],
            variableExpenses: budget.variable_expenses || [],
            isLoading: false,
          });

          return budget;
        } catch (error) {
          console.error("Error initializing budget:", error);
          set({ isLoading: false });
          throw error;
        }
      },

      /**
       * Refresh budget data from API
       */
      refreshBudget: async () => {
        const { currentBudgetId } = get();
        if (!currentBudgetId) {
          await get().initializeBudget();
          return;
        }

        set({ isLoading: true });

        try {
          const budgets = await budgetService.getBudgets();
          const budget = budgets.find((b) => b.id === currentBudgetId);

          if (budget) {
            set({
              incomeData: budget.incomes || [],
              savings: budget.savings || [],
              debts: budget.debts || [],
              fixedExpenses: budget.fixed_expenses || [],
              variableExpenses: budget.variable_expenses || [],
              isLoading: false,
            });
          }
        } catch (error) {
          console.error("Error refreshing budget:", error);
          set({ isLoading: false });
          throw error;
        }
      },

      // ============ INCOME METHODS ============

      addIncome: async (
        income: Omit<Income, "id" | "created_at" | "updated_at">
      ) => {
        let { currentBudgetId } = get();
        if (!currentBudgetId) {
          await get().initializeBudget();
          currentBudgetId = get().currentBudgetId;
        }

        try {
          const createdIncome = await incomeService.createIncome({
            ...income,
            budget: currentBudgetId,
          });

          set((state) => ({
            incomeData: [...state.incomeData, createdIncome],
          }));

          return createdIncome;
        } catch (error) {
          console.error("Error adding income:", error);
          throw error;
        }
      },

      updateIncome: async (incomeId: string, newIncome: Partial<Income>) => {
        try {
          const updatedIncome = await incomeService.updateIncome(
            incomeId,
            newIncome
          );

          set((state) => ({
            incomeData: state.incomeData.map((item) =>
              item.id === incomeId ? { ...item, ...updatedIncome } : item
            ),
          }));

          return updatedIncome;
        } catch (error) {
          console.error("Error updating income:", error);
          throw error;
        }
      },

      deleteIncome: async (incomeId: string) => {
        try {
          await incomeService.deleteIncome(incomeId);

          set((state) => ({
            incomeData: state.incomeData.filter((item) => item.id !== incomeId),
          }));
        } catch (error) {
          console.error("Error deleting income:", error);
          throw error;
        }
      },

      // ============ SAVINGS METHODS ============

      addSaving: async (
        saving: Omit<
          SavingsDebt,
          "id" | "spent" | "payments" | "created_at" | "updated_at"
        >
      ) => {
        let { currentBudgetId } = get();
        if (!currentBudgetId) {
          await get().initializeBudget();
          currentBudgetId = get().currentBudgetId;
        }

        try {
          const createdSaving = await savingsService.createSavings({
            ...saving,
            budget: currentBudgetId,
          });

          set((state) => ({
            savings: [...state.savings, createdSaving],
          }));

          return createdSaving;
        } catch (error) {
          console.error("Error adding saving:", error);
          throw error;
        }
      },

      updateSaving: async (
        savingId: string,
        newSaving: Partial<SavingsDebt>
      ) => {
        try {
          const updatedSaving = await savingsService.updateSavings(
            savingId,
            newSaving
          );

          set((state) => ({
            savings: state.savings.map((item) =>
              item.id === savingId ? { ...item, ...updatedSaving } : item
            ),
          }));

          return updatedSaving;
        } catch (error) {
          console.error("Error updating saving:", error);
          throw error;
        }
      },

      deleteSaving: async (savingId: string) => {
        try {
          await savingsService.deleteSavings(savingId);

          set((state) => ({
            savings: state.savings.filter((item) => item.id !== savingId),
          }));
        } catch (error) {
          console.error("Error deleting saving:", error);
          throw error;
        }
      },

      // ============ DEBT METHODS ============

      addDebt: async (
        debt: Omit<
          SavingsDebt,
          "id" | "spent" | "payments" | "created_at" | "updated_at"
        >
      ) => {
        let { currentBudgetId } = get();
        if (!currentBudgetId) {
          await get().initializeBudget();
          currentBudgetId = get().currentBudgetId;
        }

        try {
          const createdDebt = await debtsService.createDebt({
            ...debt,
            budget: currentBudgetId,
          });

          set((state) => ({
            debts: [...state.debts, createdDebt],
          }));

          return createdDebt;
        } catch (error) {
          console.error("Error adding debt:", error);
          throw error;
        }
      },

      updateDebt: async (debtId: string, newDebt: Partial<SavingsDebt>) => {
        try {
          const updatedDebt = await debtsService.updateDebt(debtId, newDebt);

          set((state) => ({
            debts: state.debts.map((item) =>
              item.id === debtId ? { ...item, ...updatedDebt } : item
            ),
          }));

          return updatedDebt;
        } catch (error) {
          console.error("Error updating debt:", error);
          throw error;
        }
      },

      deleteDebt: async (debtId: string) => {
        try {
          await debtsService.deleteDebt(debtId);

          set((state) => ({
            debts: state.debts.filter((item) => item.id !== debtId),
          }));
        } catch (error) {
          console.error("Error deleting debt:", error);
          throw error;
        }
      },

      // ============ EXPENSE METHODS ============

      addFixedExpense: async (
        expense: Omit<
          Expense,
          "id" | "spent" | "payments" | "type" | "created_at" | "updated_at"
        >
      ) => {
        let { currentBudgetId } = get();
        if (!currentBudgetId) {
          await get().initializeBudget();
          currentBudgetId = get().currentBudgetId;
        }

        try {
          const createdExpense = await expenseService.createExpense({
            ...expense,
            type: "fixed",
            budget: currentBudgetId,
          });

          set((state) => ({
            fixedExpenses: [...state.fixedExpenses, createdExpense],
          }));

          return createdExpense;
        } catch (error) {
          console.error("Error adding fixed expense:", error);
          throw error;
        }
      },

      updateFixedExpense: async (
        expenseId: string,
        newExpense: Partial<Expense>
      ) => {
        try {
          const updatedExpense = await expenseService.updateExpense(
            expenseId,
            newExpense
          );

          set((state) => ({
            fixedExpenses: state.fixedExpenses.map((item) =>
              item.id === expenseId ? { ...item, ...updatedExpense } : item
            ),
          }));

          return updatedExpense;
        } catch (error) {
          console.error("Error updating fixed expense:", error);
          throw error;
        }
      },

      deleteFixedExpense: async (expenseId: string) => {
        try {
          await expenseService.deleteExpense(expenseId);

          set((state) => ({
            fixedExpenses: state.fixedExpenses.filter(
              (item) => item.id !== expenseId
            ),
          }));
        } catch (error) {
          console.error("Error deleting fixed expense:", error);
          throw error;
        }
      },

      addVariableExpense: async (
        expense: Omit<
          Expense,
          "id" | "spent" | "payments" | "type" | "created_at" | "updated_at"
        >
      ) => {
        let { currentBudgetId } = get();
        if (!currentBudgetId) {
          await get().initializeBudget();
          currentBudgetId = get().currentBudgetId;
        }

        try {
          const createdExpense = await expenseService.createExpense({
            ...expense,
            type: "variable",
            budget: currentBudgetId,
          });

          set((state) => ({
            variableExpenses: [...state.variableExpenses, createdExpense],
          }));

          return createdExpense;
        } catch (error) {
          console.error("Error adding variable expense:", error);
          throw error;
        }
      },

      updateVariableExpense: async (
        expenseId: string,
        newExpense: Partial<Expense>
      ) => {
        try {
          const updatedExpense = await expenseService.updateExpense(
            expenseId,
            newExpense
          );

          set((state) => ({
            variableExpenses: state.variableExpenses.map((item) =>
              item.id === expenseId ? { ...item, ...updatedExpense } : item
            ),
          }));

          return updatedExpense;
        } catch (error) {
          console.error("Error updating variable expense:", error);
          throw error;
        }
      },

      deleteVariableExpense: async (expenseId: string) => {
        try {
          await expenseService.deleteExpense(expenseId);

          set((state) => ({
            variableExpenses: state.variableExpenses.filter(
              (item) => item.id !== expenseId
            ),
          }));
        } catch (error) {
          console.error("Error deleting variable expense:", error);
          throw error;
        }
      },

      // ============ PAYMENT METHODS ============

      recordPayment: async (
        itemId: string,
        amount: number,
        categoryType: CategoryType,
        note: string = "",
        method: string = "manual"
      ): Promise<PaymentResult> => {
        try {
          const paymentData = {
            amount,
            note: note || "Payment recorded",
            timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
            method,
          };

          // Determine payment_for value and related object field based on category type
          console.log(
            "Payment debug - categoryType:",
            categoryType,
            "itemId:",
            itemId
          );
          if (categoryType === "fixed" || categoryType === "variable") {
            (paymentData as any).payment_for = "expenses";
            (paymentData as any).expense = itemId;
          } else if (categoryType === "savings") {
            (paymentData as any).payment_for = "savings";
            (paymentData as any).savings = itemId;
          } else if (categoryType === "debts") {
            (paymentData as any).payment_for = "debt";
            (paymentData as any).debt = itemId;
          }
          console.log("Payment debug - final paymentData:", paymentData);

          const createdPayment =
            await paymentService.createPayment(paymentData);

          // Refresh budget to get updated data
          await get().refreshBudget();

          return {
            success: true,
            category: categoryType,
            paymentId: createdPayment.id,
          };
        } catch (error) {
          console.error("Error recording payment:", error);
          return {
            success: false,
            error: error.message || "Failed to record payment",
          };
        }
      },

      deletePayment: async (
        paymentId: string,
        categoryType: CategoryType
      ): Promise<PaymentResult> => {
        try {
          await paymentService.deletePayment(paymentId);

          // Refresh budget to get updated data
          await get().refreshBudget();

          return { success: true };
        } catch (error) {
          console.error("Error deleting payment:", error);
          return {
            success: false,
            error: error.message || "Failed to delete payment",
          };
        }
      },

      // ============ CALCULATION METHODS ============

      getTotalIncome: (): number => {
        const { incomeData } = get();
        return incomeData.reduce(
          (sum, income) => sum + Number(income.amount),
          0
        );
      },

      getTotalSavings: (): number => {
        const { savings } = get();
        return savings.reduce((sum, saving) => sum + Number(saving.amount), 0);
      },

      getTotalDebts: (): number => {
        const { debts } = get();
        return debts.reduce((sum, debt) => sum + Number(debt.amount), 0);
      },

      getTotalBudgeted: (): number => {
        const { fixedExpenses, variableExpenses } = get();
        const fixedBudgeted = fixedExpenses.reduce(
          (sum, exp) => sum + Number(exp.budgeted),
          0
        );
        const variableBudgeted = variableExpenses.reduce(
          (sum, exp) => sum + Number(exp.budgeted),
          0
        );
        return fixedBudgeted + variableBudgeted;
      },

      getTotalSpent: (): number => {
        const store = get();
        const { fixedExpenses, variableExpenses } = store;
        const fixedSpent = fixedExpenses.reduce((sum, exp) => {
          const monthlyPayments = store.filterPaymentsByCurrentMonth(
            exp.payments || []
          );
          return (
            sum +
            monthlyPayments.reduce(
              (paySum: number, payment: PaymentRecord) =>
                paySum + Number(payment.amount),
              0
            )
          );
        }, 0);
        const variableSpent = variableExpenses.reduce((sum, exp) => {
          const monthlyPayments = store.filterPaymentsByCurrentMonth(
            exp.payments || []
          );
          return (
            sum +
            monthlyPayments.reduce(
              (paySum: number, payment: PaymentRecord) =>
                paySum + Number(payment.amount),
              0
            )
          );
        }, 0);
        return fixedSpent + variableSpent;
      },

      getFixedExpensesStats: (): ExpenseStats => {
        const store = get();
        const { fixedExpenses } = store;
        return {
          spent: fixedExpenses.reduce((sum, expense) => {
            const monthlyPayments = store.filterPaymentsByCurrentMonth(
              expense.payments || []
            );
            return (
              sum +
              monthlyPayments.reduce(
                (paySum: number, payment: PaymentRecord) =>
                  paySum + Number(payment.amount),
                0
              )
            );
          }, 0),
          budgeted: fixedExpenses.reduce(
            (sum, expense) => sum + Number(expense.budgeted),
            0
          ),
        };
      },

      getVariableExpensesStats: (): ExpenseStats => {
        const store = get();
        const { variableExpenses } = store;
        return {
          spent: variableExpenses.reduce((sum, expense) => {
            const monthlyPayments = store.filterPaymentsByCurrentMonth(
              expense.payments || []
            );
            return (
              sum +
              monthlyPayments.reduce(
                (paySum: number, payment: PaymentRecord) =>
                  paySum + Number(payment.amount),
                0
              )
            );
          }, 0),
          budgeted: variableExpenses.reduce(
            (sum, expense) => sum + Number(expense.budgeted),
            0
          ),
        };
      },

      getSavingsStats: (): ExpenseStats => {
        const store = get();
        const { savings } = store;
        return {
          spent: savings.reduce((sum, saving) => {
            const monthlyPayments = store.filterPaymentsByCurrentMonth(
              saving.payments || []
            );
            return (
              sum +
              monthlyPayments.reduce(
                (paySum: number, payment: PaymentRecord) =>
                  paySum + Number(payment.amount),
                0
              )
            );
          }, 0),
          budgeted: savings.reduce(
            (sum, saving) => sum + Number(saving.amount),
            0
          ),
        };
      },

      getDebtStats: (): ExpenseStats => {
        const store = get();
        const { debts } = store;
        return {
          spent: debts.reduce((sum, debt) => {
            const monthlyPayments = store.filterPaymentsByCurrentMonth(
              debt.payments || []
            );
            return (
              sum +
              monthlyPayments.reduce(
                (paySum: number, payment: PaymentRecord) =>
                  paySum + Number(payment.amount),
                0
              )
            );
          }, 0),
          budgeted: debts.reduce((sum, debt) => sum + Number(debt.amount), 0),
        };
      },

      getRemaining: (): number => {
        const totalIncome = get().getTotalIncome();
        const totalSpent = get().getTotalSpent();
        return totalIncome - totalSpent;
      },

      getTotalPaymentCount: (): number => {
        const { fixedExpenses, variableExpenses, debts, savings } = get();

        const fixedCount = fixedExpenses.reduce(
          (sum, exp) => sum + (exp.payments?.length || 0),
          0
        );
        const variableCount = variableExpenses.reduce(
          (sum, exp) => sum + (exp.payments?.length || 0),
          0
        );
        const debtCount = debts.reduce(
          (sum, debt) => sum + (debt.payments?.length || 0),
          0
        );
        const savingCount = savings.reduce(
          (sum, saving) => sum + (saving.payments?.length || 0),
          0
        );

        return fixedCount + variableCount + debtCount + savingCount;
      },

      getRecentPayments: (limit: number = 10): PaymentRecord[] => {
        const { fixedExpenses, variableExpenses, debts, savings } = get();

        const allPayments: PaymentRecord[] = [];

        fixedExpenses.forEach((exp) => {
          exp.payments?.forEach((payment) => {
            allPayments.push({
              ...payment,
              categoryName: exp.name,
              categoryType: "fixed",
              categoryIcon: exp.icon,
            });
          });
        });

        variableExpenses.forEach((exp) => {
          exp.payments?.forEach((payment) => {
            allPayments.push({
              ...payment,
              categoryName: exp.name,
              categoryType: "variable",
              categoryIcon: exp.icon,
            });
          });
        });

        debts.forEach((debt) => {
          debt.payments?.forEach((payment) => {
            allPayments.push({
              ...payment,
              categoryName: debt.name,
              categoryType: "debts",
              categoryIcon: debt.icon,
            });
          });
        });

        savings.forEach((saving) => {
          saving.payments?.forEach((payment) => {
            allPayments.push({
              ...payment,
              categoryName: saving.name,
              categoryType: "savings",
              categoryIcon: saving.icon,
            });
          });
        });

        return allPayments
          .sort(
            (a, b) =>
              new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
          )
          .slice(0, limit);
      },

      // ============ MONTH MANAGEMENT ============

      filterPaymentsByCurrentMonth: (
        payments: PaymentRecord[]
      ): PaymentRecord[] => {
        const { currentMonth, currentYear } = get();
        return payments.filter((payment) => {
          const paymentDate = new Date(payment.timestamp);
          return (
            paymentDate.getMonth() === currentMonth &&
            paymentDate.getFullYear() === currentYear
          );
        });
      },

      setCurrentMonth: async (month: number, year?: number) => {
        const { currentYear } = get();
        let newMonth = month;
        let newYear = year || currentYear;

        // Handle month overflow/underflow
        if (newMonth > 11) {
          newMonth = 0;
          newYear += 1;
        } else if (newMonth < 0) {
          newMonth = 11;
          newYear -= 1;
        }

        set({ currentMonth: newMonth, currentYear: newYear });

        // Initialize budget for new month/year
        await get().initializeBudget();
      },

      getCurrentMonth: (): number => {
        return get().currentMonth;
      },

      getCurrentYear: (): number => {
        return get().currentYear;
      },

      getMonthName: (): string => {
        const { currentMonth } = get();
        return MONTHS[currentMonth];
      },

      changeMonth: async (direction: number) => {
        const { currentMonth, currentYear } = get();
        let newMonth = currentMonth + direction;
        let newYear = currentYear;

        // Handle month overflow/underflow
        if (newMonth > 11) {
          newMonth = 0;
          newYear += 1;
        } else if (newMonth < 0) {
          newMonth = 11;
          newYear -= 1;
        }

        set({ currentMonth: newMonth, currentYear: newYear });

        // Initialize budget for new month/year
        await get().initializeBudget();
      },

      resetBudget: () => {
        set({
          incomeData: [],
          savings: [],
          debts: [],
          fixedExpenses: [],
          variableExpenses: [],
          currentBudgetId: null,
        });
      },
    }),
    {
      name: "budget-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        currentMonth: state.currentMonth,
        currentYear: state.currentYear,
        currentBudgetId: state.currentBudgetId,
      }),
    }
  )
);
