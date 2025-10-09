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
  SavingsDebt
} from "../interfaces/interfaces";

export const useBudgetStore = create<BudgetStore>()(
  persist(
    (set, get) => ({

      incomeData: [
        { name: "Primary Income", amount: 199000, icon: "💼" },
        { name: "Secondary Income", amount: 19600, icon: "💰" },
        { name: "Other Income", amount: 0, icon: "💸" },
      ],

      savings: [
        {
          name: "Primary",
          amount: 10000,
          spent: 0,
          icon: "🏦",
          payments: [],
        },
        {
          name: "Savings Sacco",
          amount: 0,
          spent: 0,
          icon: "🏦",
          payments: [],
        },
        { name: "Savings MMF", amount: 0, spent: 0, icon: "💰", payments: [] },
      ],

      debts: [
        {
          name: "Debt 1 - Sacco",
          amount: 42000,
          spent: 0,
          icon: "💳",
          payments: [],
        },
        {
          name: "Debt 2 - KCB",
          amount: 18725,
          spent: 0,
          icon: "💳",
          payments: [],
        },
        {
          name: "Debt 3 - Dad",
          amount: 33000,
          spent: 0,
          icon: "👨",
          payments: [],
        },
        {
          name: "Debt 4 - Dad",
          amount: 30000,
          spent: 0,
          icon: "💳",
          payments: [],
        },
      ],

      fixedExpenses: [
        {
          name: "Tithe",
          budgeted: 21860,
          spent: 19000,
          icon: "🙏",
          payments: [
            {
              id: "1",
              amount: 19000,
              note: "Monthly tithe",
              timestamp: "2025-10-01T10:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Rent",
          budgeted: 24000,
          spent: 30000,
          icon: "🏠",
          payments: [
            {
              id: "2",
              amount: 30000,
              note: "October rent",
              timestamp: "2025-10-01T09:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Internet",
          budgeted: 3000,
          spent: 0,
          icon: "📡",
          payments: [],
        },
        {
          name: "Total Transport",
          budgeted: 17000,
          spent: 3000,
          icon: "🚗",
          payments: [
            {
              id: "3",
              amount: 3000,
              note: "Weekly transport",
              timestamp: "2025-10-05T08:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Offering",
          budgeted: 1000,
          spent: 0,
          icon: "💝",
          payments: [],
        },
      ],

      variableExpenses: [
        {
          name: "Household expenses",
          budgeted: 0,
          spent: 0,
          icon: "🏡",
          payments: [],
        },
        {
          name: "House Deposit",
          budgeted: 0,
          spent: 10000,
          icon: "🏦",
          payments: [
            {
              id: "4",
              amount: 10000,
              note: "House deposit payment",
              timestamp: "2025-10-02T14:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Water",
          budgeted: 900,
          spent: 1600,
          icon: "💧",
          payments: [
            {
              id: "5",
              amount: 1600,
              note: "Water bill",
              timestamp: "2025-10-03T11:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Electricity",
          budgeted: 1000,
          spent: 1000,
          icon: "⚡",
          payments: [
            {
              id: "6",
              amount: 1000,
              note: "Electricity bill",
              timestamp: "2025-10-04T12:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Gas",
          budgeted: 3300,
          spent: 3300,
          icon: "🔥",
          payments: [
            {
              id: "7",
              amount: 3300,
              note: "Gas refill",
              timestamp: "2025-10-05T13:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Garbage",
          budgeted: 500,
          spent: 500,
          icon: "🗑️",
          payments: [
            {
              id: "8",
              amount: 500,
              note: "Garbage collection",
              timestamp: "2025-10-06T07:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Shopping & Groceries",
          budgeted: 6000,
          spent: 7000,
          icon: "🛒",
          payments: [
            {
              id: "9",
              amount: 7000,
              note: "Grocery shopping",
              timestamp: "2025-10-07T15:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Phone Bill",
          budgeted: 2000,
          spent: 1000,
          icon: "📱",
          payments: [
            {
              id: "10",
              amount: 1000,
              note: "Phone bill",
              timestamp: "2025-10-08T10:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Olivia Training",
          budgeted: 20000,
          spent: 0,
          icon: "📚",
          payments: [],
        },
        {
          name: "Land",
          budgeted: 30000,
          spent: 30000,
          icon: "🌍",
          payments: [
            {
              id: "11",
              amount: 30000,
              note: "Land payment",
              timestamp: "2025-10-09T16:00:00Z",
              method: "manual",
            },
          ],
        },
        { name: "Giving", budgeted: 5000, spent: 0, icon: "🎁", payments: [] },
        {
          name: "Marriage Dinner",
          budgeted: 5000,
          spent: 0,
          icon: "💑",
          payments: [],
        },
        {
          name: "Laundry",
          budgeted: 3800,
          spent: 3800,
          icon: "👕",
          payments: [
            {
              id: "12",
              amount: 3800,
              note: "Laundry service",
              timestamp: "2025-10-10T09:00:00Z",
              method: "manual",
            },
          ],
        },
        {
          name: "Healing Program",
          budgeted: 1700,
          spent: 0,
          icon: "💊",
          payments: [],
        },
        {
          name: "Hair & Barber",
          budgeted: 1100,
          spent: 0,
          icon: "💇",
          payments: [],
        },
        {
          name: "Olivia Exams",
          budgeted: 7000,
          spent: 7000,
          icon: "📝",
          payments: [
            {
              id: "13",
              amount: 7000,
              note: "Exam fees",
              timestamp: "2025-10-11T14:00:00Z",
              method: "manual",
            },
          ],
        },
      ],

      addIncome: (income: Income) => {
        set((state) => ({
          incomeData: [...state.incomeData, income],
        }));
      },

      updateIncome: (oldName: string, newIncome: Income) => {
        set((state) => ({
          incomeData: state.incomeData.map((item) =>
            item.name === oldName ? newIncome : item
          ),
        }));
      },

      deleteIncome: (name: string) => {
        set((state) => ({
          incomeData: state.incomeData.filter((item) => item.name !== name),
        }));
      },

      addSaving: (saving: SavingsDebt) => {
        set((state) => ({
          savings: [...state.savings, saving],
        }));
      },

      updateSaving: (oldName: string, newSaving: SavingsDebt) => {
        set((state) => ({
          savings: state.savings.map((item) =>
            item.name === oldName ? newSaving : item
          ),
        }));
      },

      deleteSaving: (name: string) => {
        set((state) => ({
          savings: state.savings.filter((item) => item.name !== name),
        }));
      },

      addDebt: (debt: SavingsDebt) => {
        set((state) => ({
          debts: [...state.debts, debt],
        }));
      },

      updateDebt: (oldName: string, newDebt: SavingsDebt) => {
        set((state) => ({
          debts: state.debts.map((item) =>
            item.name === oldName ? newDebt : item
          ),
        }));
      },

      deleteDebt: (name: string) => {
        set((state) => ({
          debts: state.debts.filter((item) => item.name !== name),
        }));
      },

      addFixedExpense: (expense: Expense) => {
        set((state) => ({
          fixedExpenses: [...state.fixedExpenses, expense],
        }));
      },

      updateFixedExpense: (oldName: string, newExpense: Expense) => {
        set((state) => ({
          fixedExpenses: state.fixedExpenses.map((item) =>
            item.name === oldName ? newExpense : item
          ),
        }));
      },

      deleteFixedExpense: (name: string) => {
        set((state) => ({
          fixedExpenses: state.fixedExpenses.filter(
            (item) => item.name !== name
          ),
        }));
      },

      addVariableExpense: (expense: Expense) => {
        set((state) => ({
          variableExpenses: [...state.variableExpenses, expense],
        }));
      },

      updateVariableExpense: (oldName: string, newExpense: Expense) => {
        set((state) => ({
          variableExpenses: state.variableExpenses.map((item) =>
            item.name === oldName ? newExpense : item
          ),
        }));
      },

      deleteVariableExpense: (name: string) => {
        set((state) => ({
          variableExpenses: state.variableExpenses.filter(
            (item) => item.name !== name
          ),
        }));
      },

      getTotalIncome: (): number => {
        const { incomeData } = get();
        return incomeData.reduce((sum, income) => sum + income.amount, 0);
      },

      getTotalSavings: (): number => {
        const { savings } = get();
        return savings.reduce((sum, saving) => sum + saving.amount, 0);
      },

      getVariableExpensesStats: (): ExpenseStats => {
        const { variableExpenses } = get();
        return {
          spent: variableExpenses.reduce((sum, expense) => sum + expense.spent, 0),
          budgeted: variableExpenses.reduce((sum, expense) => sum + expense.budgeted, 0),
        };
      },

      getSavingsStats: (): ExpenseStats => {
        const { savings } = get();
        return {
          spent: savings.reduce((sum, saving) => sum + (saving.spent || 0), 0),
          budgeted: savings.reduce((sum, saving) => sum + saving.amount, 0),
        };
      },

      getFixedExpensesStats: (): ExpenseStats => {
        const { fixedExpenses } = get();
        return {
          spent: fixedExpenses.reduce((sum, expense) => sum + expense.spent, 0),
          budgeted: fixedExpenses.reduce((sum, expense) => sum + expense.budgeted, 0),
        };
      },

      getDebtStats: (): ExpenseStats => {
        const { debts } = get();
        return {
          spent: debts.reduce((sum, debt) => sum + (debt.spent || 0), 0),
          budgeted: debts.reduce((sum, debt) => sum + debt.amount, 0),
        };
      },

      getTotalDebts: (): number => {
        const { debts } = get();
        return debts.reduce((sum, debt) => sum + debt.amount, 0);
      },

      getTotalBudgeted: (): number => {
        const { fixedExpenses, variableExpenses } = get();
        const fixedBudgeted = fixedExpenses.reduce(
          (sum, exp) => sum + exp.budgeted,
          0
        );
        const variableBudgeted = variableExpenses.reduce(
          (sum, exp) => sum + exp.budgeted,
          0
        );
        return fixedBudgeted + variableBudgeted;
      },

      getTotalSpent: (): number => {
        const { fixedExpenses, variableExpenses } = get();
        const fixedSpent = fixedExpenses.reduce(
          (sum, exp) => sum + exp.spent,
          0
        );
        const variableSpent = variableExpenses.reduce(
          (sum, exp) => sum + exp.spent,
          0
        );
        return fixedSpent + variableSpent;
      },

      getTotalSpentFromPayments: (): number => {
        const { fixedExpenses, variableExpenses, debts, savings } = get();

        const fixedSpent = fixedExpenses.reduce((sum, exp) => {
          const paymentsSum =
            exp.payments?.reduce(
              (paySum, payment) => paySum + payment.amount,
              0
            ) || 0;
          return sum + paymentsSum;
        }, 0);

        const variableSpent = variableExpenses.reduce((sum, exp) => {
          const paymentsSum =
            exp.payments?.reduce(
              (paySum, payment) => paySum + payment.amount,
              0
            ) || 0;
          return sum + paymentsSum;
        }, 0);

        const debtsPaid = debts.reduce((sum, debt) => {
          const paymentsSum =
            debt.payments?.reduce(
              (paySum, payment) => paySum + payment.amount,
              0
            ) || 0;
          return sum + paymentsSum;
        }, 0);

        const savingsUsed = savings.reduce((sum, saving) => {
          const paymentsSum =
            saving.payments?.reduce(
              (paySum, payment) => paySum + payment.amount,
              0
            ) || 0;
          return sum + paymentsSum;
        }, 0);

        return fixedSpent + variableSpent + debtsPaid + savingsUsed;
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

      getRemaining: (): number => {
        const totalIncome = get().getTotalIncome();
        const totalSpent = get().getTotalSpent();
        return totalIncome - totalSpent;
      },

      recordPayment: async (
        expenseName: string,
        amount: number,
        categoryType: CategoryType,
        note: string = ""
      ): Promise<PaymentResult> => {
        const { fixedExpenses, variableExpenses, debts, savings } = get();

        console.log(
          "Recording payment for:",
          expenseName,
          "Type:",
          categoryType,
          "Note:",
          note
        );

        const paymentRecord: PaymentRecord = {
          id: `payment_${Date.now()}_${Math.random()
            .toString(36)
            .substr(2, 9)}`,
          amount: amount,
          note: note || "Payment recorded",
          timestamp: new Date().toISOString(),
          method: "manual",
        };

        console.log("Payment record created:", paymentRecord);

        switch (categoryType) {
          case "fixed":
            const fixedExpenseIndex = fixedExpenses.findIndex(
              (exp) => exp.name === expenseName
            );
            if (fixedExpenseIndex !== -1) {
              set((state) => ({
                fixedExpenses: state.fixedExpenses.map((expense, index) =>
                  index === fixedExpenseIndex
                    ? {
                        ...expense,
                        spent: expense.spent + amount,
                        payments: [...(expense.payments || []), paymentRecord],
                      }
                    : expense
                ),
              }));

              return {
                success: true,
                category: "fixed",
                paymentId: paymentRecord.id,
              };
            }
            break;

          case "variable":
            const variableExpenseIndex = variableExpenses.findIndex(
              (exp) => exp.name === expenseName
            );
            if (variableExpenseIndex !== -1) {
              set((state) => ({
                variableExpenses: state.variableExpenses.map((expense, index) =>
                  index === variableExpenseIndex
                    ? {
                        ...expense,
                        spent: expense.spent + amount,
                        payments: [...(expense.payments || []), paymentRecord],
                      }
                    : expense
                ),
              }));

              return {
                success: true,
                category: "variable",
                paymentId: paymentRecord.id,
              };
            }
            break;

          case "debts":
            const debtIndex = debts.findIndex(
              (debt) => debt.name === expenseName
            );
            if (debtIndex !== -1) {
              set((state) => ({
                debts: state.debts.map((debt, index) =>
                  index === debtIndex
                    ? {
                        ...debt,
                        spent: (debt.spent || 0) + amount,
                        payments: [...(debt.payments || []), paymentRecord],
                      }
                    : debt
                ),
              }));

              return {
                success: true,
                category: "debts",
                paymentId: paymentRecord.id,
              };
            }
            break;

          case "savings":
            const savingIndex = savings.findIndex(
              (saving) => saving.name === expenseName
            );
            console.log("Found saving index:", savingIndex);
            console.log("savings", savings);

            if (savingIndex !== -1) {
              set((state) => ({
                savings: state.savings.map((saving, index) =>
                  index === savingIndex
                    ? {
                        ...saving,
                        spent: parseFloat(String(saving.spent || 0)) + amount,
                        payments: [...(saving.payments || []), paymentRecord],
                      }
                    : saving
                ),
              }));

              return {
                success: true,
                category: "savings",
                paymentId: paymentRecord.id,
              };
            }
            break;

          default:
            return { success: false, error: "Invalid category type" };
        }

        return {
          success: false,
          error: `Item "${expenseName}" not found in ${categoryType}`,
        };
      },

      deletePayment: (
        paymentId: string,
        categoryType: CategoryType,
        expenseName: string
      ): PaymentResult => {
        switch (categoryType) {
          case "fixed":
            set((state) => ({
              fixedExpenses: state.fixedExpenses.map((expense) => {
                if (expense.name === expenseName) {
                  const paymentToDelete = expense.payments.find(
                    (p) => p.id === paymentId
                  );
                  if (paymentToDelete) {
                    return {
                      ...expense,
                      spent: expense.spent - paymentToDelete.amount,
                      payments: expense.payments.filter(
                        (p) => p.id !== paymentId
                      ),
                    };
                  }
                }
                return expense;
              }),
            }));
            break;

          case "variable":
            set((state) => ({
              variableExpenses: state.variableExpenses.map((expense) => {
                if (expense.name === expenseName) {
                  const paymentToDelete = expense.payments.find(
                    (p) => p.id === paymentId
                  );
                  if (paymentToDelete) {
                    return {
                      ...expense,
                      spent: expense.spent - paymentToDelete.amount,
                      payments: expense.payments.filter(
                        (p) => p.id !== paymentId
                      ),
                    };
                  }
                }
                return expense;
              }),
            }));
            break;

          case "debts":
            set((state) => ({
              debts: state.debts.map((debt) => {
                if (debt.name === expenseName) {
                  const paymentToDelete = debt.payments.find(
                    (p) => p.id === paymentId
                  );
                  if (paymentToDelete) {
                    return {
                      ...debt,
                      spent: (debt.spent || 0) - paymentToDelete.amount,
                      payments: debt.payments.filter((p) => p.id !== paymentId),
                    };
                  }
                }
                return debt;
              }),
            }));
            break;

          case "savings":
            set((state) => ({
              savings: state.savings.map((saving) => {
                if (saving.name === expenseName) {
                  const paymentToDelete = saving.payments.find(
                    (p) => p.id === paymentId
                  );
                  if (paymentToDelete) {
                    return {
                      ...saving,
                      spent: (saving.spent || 0) - paymentToDelete.amount,
                      payments: saving.payments.filter(
                        (p) => p.id !== paymentId
                      ),
                    };
                  }
                }
                return saving;
              }),
            }));
            break;

          default:
            return { success: false, error: "Invalid category type" };
        }

        return { success: true };
      },

      updatePayment: (
        paymentId: string,
        categoryType: CategoryType,
        expenseName: string,
        updatedPaymentData: Partial<PaymentRecord>
      ): PaymentResult => {
        switch (categoryType) {
          case "fixed":
            set((state) => ({
              fixedExpenses: state.fixedExpenses.map((expense) => {
                if (expense.name === expenseName) {
                  const paymentIndex = expense.payments.findIndex(
                    (p) => p.id === paymentId
                  );
                  if (paymentIndex !== -1) {
                    const oldPayment = expense.payments[paymentIndex];
                    const amountDiff =
                      (updatedPaymentData.amount || oldPayment.amount) - oldPayment.amount;
                    const updatedPayments = [...expense.payments];
                    updatedPayments[paymentIndex] = {
                      ...oldPayment,
                      ...updatedPaymentData,
                    };

                    return {
                      ...expense,
                      spent: expense.spent + amountDiff,
                      payments: updatedPayments,
                    };
                  }
                }
                return expense;
              }),
            }));
            break;

          case "variable":
            set((state) => ({
              variableExpenses: state.variableExpenses.map((expense) => {
                if (expense.name === expenseName) {
                  const paymentIndex = expense.payments.findIndex(
                    (p) => p.id === paymentId
                  );
                  if (paymentIndex !== -1) {
                    const oldPayment = expense.payments[paymentIndex];
                    const amountDiff =
                      (updatedPaymentData.amount || oldPayment.amount) - oldPayment.amount;
                    const updatedPayments = [...expense.payments];
                    updatedPayments[paymentIndex] = {
                      ...oldPayment,
                      ...updatedPaymentData,
                    };

                    return {
                      ...expense,
                      spent: expense.spent + amountDiff,
                      payments: updatedPayments,
                    };
                  }
                }
                return expense;
              }),
            }));
            break;

          case "debts":
            set((state) => ({
              debts: state.debts.map((debt) => {
                if (debt.name === expenseName) {
                  const paymentIndex = debt.payments.findIndex(
                    (p) => p.id === paymentId
                  );
                  if (paymentIndex !== -1) {
                    const oldPayment = debt.payments[paymentIndex];
                    const amountDiff =
                      (updatedPaymentData.amount || oldPayment.amount) - oldPayment.amount;
                    const updatedPayments = [...debt.payments];
                    updatedPayments[paymentIndex] = {
                      ...oldPayment,
                      ...updatedPaymentData,
                    };

                    return {
                      ...debt,
                      spent: (debt.spent || 0) + amountDiff,
                      payments: updatedPayments,
                    };
                  }
                }
                return debt;
              }),
            }));
            break;

          case "savings":
            set((state) => ({
              savings: state.savings.map((saving) => {
                if (saving.name === expenseName) {
                  const paymentIndex = saving.payments.findIndex(
                    (p) => p.id === paymentId
                  );
                  if (paymentIndex !== -1) {
                    const oldPayment = saving.payments[paymentIndex];
                    const amountDiff =
                      (updatedPaymentData.amount || oldPayment.amount) - oldPayment.amount;
                    const updatedPayments = [...saving.payments];
                    updatedPayments[paymentIndex] = {
                      ...oldPayment,
                      ...updatedPaymentData,
                    };

                    return {
                      ...saving,
                      spent: (saving.spent || 0) + amountDiff,
                      payments: updatedPayments,
                    };
                  }
                }
                return saving;
              }),
            }));
            break;

          default:
            return { success: false, error: "Invalid category type" };
        }

        return { success: true };
      },

      resetBudget: () => {
        set({
          incomeData: [],
          savings: [],
          debts: [],
          fixedExpenses: [],
          variableExpenses: [],
        });
      },
    }),
    {
      name: "budget-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        incomeData: state.incomeData,
        savings: state.savings,
        debts: state.debts,
        fixedExpenses: state.fixedExpenses,
        variableExpenses: state.variableExpenses,
      }),
    }
  )
);