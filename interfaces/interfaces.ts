interface PaymentRecord {
  id: string;
  amount: number;
  note: string;
  timestamp: string;
  method?: string;
  categoryName?: string;
  categoryType?: string;
  categoryIcon?: string;
}

interface Expense {
  name: string;
  budgeted: number;
  spent: number;
  icon: string;
  payments: PaymentRecord[];
}

interface SavingsDebt {
  name: string;
  amount: number;
  spent?: number;
  icon: string;
  payments: PaymentRecord[];
}

interface Income {
  name: string;
  amount: number;
  icon: string;
}

interface ExpenseStats {
  spent: number;
  budgeted: number;
}

interface PaymentResult {
  success: boolean;
  category?: string;
  paymentId?: string;
  error?: string;
}

type CategoryType = "fixed" | "variable" | "debts" | "savings";

interface BudgetStore {
  incomeData: Income[];
  savings: SavingsDebt[];
  debts: SavingsDebt[];
  fixedExpenses: Expense[];
  variableExpenses: Expense[];

  addIncome: (income: Income) => void;
  updateIncome: (oldName: string, newIncome: Income) => void;
  deleteIncome: (name: string) => void;

  addSaving: (saving: SavingsDebt) => void;
  updateSaving: (oldName: string, newSaving: SavingsDebt) => void;
  deleteSaving: (name: string) => void;

  addDebt: (debt: SavingsDebt) => void;
  updateDebt: (oldName: string, newDebt: SavingsDebt) => void;
  deleteDebt: (name: string) => void;

  addFixedExpense: (expense: Expense) => void;
  updateFixedExpense: (oldName: string, newExpense: Expense) => void;
  deleteFixedExpense: (name: string) => void;

  addVariableExpense: (expense: Expense) => void;
  updateVariableExpense: (oldName: string, newExpense: Expense) => void;
  deleteVariableExpense: (name: string) => void;

  getTotalIncome: () => number;
  getTotalSavings: () => number;
  getVariableExpensesStats: () => ExpenseStats;
  getSavingsStats: () => ExpenseStats;
  getFixedExpensesStats: () => ExpenseStats;
  getDebtStats: () => ExpenseStats;
  getTotalDebts: () => number;
  getTotalBudgeted: () => number;
  getTotalSpent: () => number;
  getTotalSpentFromPayments: () => number;
  getTotalPaymentCount: () => number;
  getRecentPayments: (limit?: number) => PaymentRecord[];
  getRemaining: () => number;

  recordPayment: (
    expenseName: string,
    amount: number,
    categoryType: CategoryType,
    note?: string
  ) => Promise<PaymentResult>;

  deletePayment: (
    paymentId: string,
    categoryType: CategoryType,
    expenseName: string
  ) => PaymentResult;

  updatePayment: (
    paymentId: string,
    categoryType: CategoryType,
    expenseName: string,
    updatedPaymentData: Partial<PaymentRecord>
  ) => PaymentResult;

  resetBudget: () => void;
}

type PaymentMethod = "paybill" | "till" | "pochi";

interface PaymentData {
  note: string;
  method: PaymentMethod;
  paybillNumber: string;
  accountNumber: string;
  tillNumber: string;
  pochiNumber: string;
}

export type {
  BudgetStore,
  CategoryType,
  Expense,
  ExpenseStats,
  Income,
  PaymentData,
  PaymentMethod,
  PaymentRecord,
  PaymentResult,
  SavingsDebt
};
