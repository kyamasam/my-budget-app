interface PaymentRecord {
  id: string;
  amount: number;
  note: string;
  timestamp: string;
  method?: string;
  mpesa_paybill?: string;
  mpesa_paybill_account?: string;
  mpesa_confirmation_code?: string;
  categoryName?: string;
  categoryType?: string;
  categoryIcon?: string;
}

interface Expense {
  id: string;
  name: string;
  budgeted: number;
  spent: number;
  icon: string;
  type: "fixed" | "variable";
  payments: PaymentRecord[];
  created_at?: string;
  updated_at?: string;
}

interface SavingsDebt {
  id: string;
  name: string;
  amount: number;
  spent?: number;
  remaining?: number;
  icon: string;
  payments: PaymentRecord[];
  created_at?: string;
  updated_at?: string;
}

interface Income {
  id: string;
  name: string;
  amount: number;
  icon: string;
  created_at?: string;
  updated_at?: string;
}

interface Budget {
  id: string;
  month: number;
  year: number;
  created_at: string;
  updated_at: string;
  incomes: Income[];
  savings: SavingsDebt[];
  debts: SavingsDebt[];
  fixed_expenses: Expense[];
  variable_expenses: Expense[];
  total_income: string;
  total_allocated: string;
  remaining_to_allocate: string;
}

interface BudgetCreateRequest {
  month: number;
  year: number;
}

type BudgetListResponse = Budget[];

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
  // State
  currentMonth: number;
  currentYear: number;
  currentBudgetId: string | null;
  incomeData: Income[];
  savings: SavingsDebt[];
  debts: SavingsDebt[];
  fixedExpenses: Expense[];
  variableExpenses: Expense[];
  isLoading: boolean;

  // Budget initialization and management
  initializeBudget: () => Promise<Budget>;
  refreshBudget: () => Promise<void>;

  // Income methods
  addIncome: (
    income: Omit<Income, "id" | "created_at" | "updated_at">
  ) => Promise<Income>;
  updateIncome: (
    incomeId: string,
    newIncome: Partial<Income>
  ) => Promise<Income>;
  deleteIncome: (incomeId: string) => Promise<void>;

  // Savings methods
  addSaving: (
    saving: Omit<
      SavingsDebt,
      "id" | "spent" | "payments" | "created_at" | "updated_at"
    >
  ) => Promise<SavingsDebt>;
  updateSaving: (
    savingId: string,
    newSaving: Partial<SavingsDebt>
  ) => Promise<SavingsDebt>;
  deleteSaving: (savingId: string) => Promise<void>;

  // Debt methods
  addDebt: (
    debt: Omit<
      SavingsDebt,
      "id" | "spent" | "payments" | "created_at" | "updated_at"
    >
  ) => Promise<SavingsDebt>;
  updateDebt: (
    debtId: string,
    newDebt: Partial<SavingsDebt>
  ) => Promise<SavingsDebt>;
  deleteDebt: (debtId: string) => Promise<void>;

  // Fixed expense methods
  addFixedExpense: (
    expense: Omit<
      Expense,
      "id" | "spent" | "payments" | "type" | "created_at" | "updated_at"
    >
  ) => Promise<Expense>;
  updateFixedExpense: (
    expenseId: string,
    newExpense: Partial<Expense>
  ) => Promise<Expense>;
  deleteFixedExpense: (expenseId: string) => Promise<void>;

  // Variable expense methods
  addVariableExpense: (
    expense: Omit<
      Expense,
      "id" | "spent" | "payments" | "type" | "created_at" | "updated_at"
    >
  ) => Promise<Expense>;
  updateVariableExpense: (
    expenseId: string,
    newExpense: Partial<Expense>
  ) => Promise<Expense>;
  deleteVariableExpense: (expenseId: string) => Promise<void>;

  // Calculation methods
  getTotalIncome: () => number;
  getTotalSavings: () => number;
  getTotalDebts: () => number;
  getTotalBudgeted: () => number;
  getTotalSpent: () => number;
  getVariableExpensesStats: () => ExpenseStats;
  getSavingsStats: () => ExpenseStats;
  getFixedExpensesStats: () => ExpenseStats;
  getDebtStats: () => ExpenseStats;
  getTotalPaymentCount: () => number;
  getRecentPayments: (limit?: number) => PaymentRecord[];
  getRemaining: () => number;

  // Payment methods
  recordPayment: (
    itemId: string,
    amount: number,
    categoryType: CategoryType,
    note?: string,
    method?: string
  ) => Promise<PaymentResult>;

  deletePayment: (
    paymentId: string,
    categoryType: CategoryType
  ) => Promise<PaymentResult>;

  // Month management methods
  filterPaymentsByCurrentMonth: (payments: PaymentRecord[]) => PaymentRecord[];
  setCurrentMonth: (month: number, year?: number) => Promise<void>;
  getCurrentMonth: () => number;
  getCurrentYear: () => number;
  getMonthName: () => string;
  changeMonth: (direction: number) => Promise<void>;

  resetBudget: () => void;
}

type PaymentMethod = "mpesa" | "manual";

interface PaymentData {
  note: string;
  method: PaymentMethod;
  paybillNumber?: string;
  accountNumber?: string;
  tillNumber?: string;
  pochiNumber?: string;
}

// API Request/Response types
interface CreateIncomeRequest {
  name: string;
  amount: number;
  icon: string;
  budget: string;
}

interface CreateSavingsRequest {
  name: string;
  amount: number;
  icon: string;
  budget: string;
  amount_saved?: number;
  note?: string;
  payment_method?: PaymentMethod;
  payment_timestamp?: string;
}

interface CreateDebtRequest {
  name: string;
  amount: number;
  icon: string;
  budget: string;
  amount_paid?: number;
  note?: string;
  payment_method?: PaymentMethod;
  payment_timestamp?: string;
}

interface CreateExpenseRequest {
  name: string;
  budgeted: number;
  icon: string;
  type: "fixed" | "variable";
  budget: string;
}

interface CreatePaymentRequest {
  amount: number;
  note: string;
  timestamp: string;
  payment_for: "expenses" | "savings" | "debt";
  method: PaymentMethod;
  expense?: string;
  savings?: string;
  debt?: string;
  mpesa_paybill?: string;
  mpesa_paybill_account?: string;
  mpesa_confirmation_code?: string;
}

export type {
  Budget,
  BudgetCreateRequest,
  BudgetListResponse,
  BudgetStore,
  CategoryType,
  CreateDebtRequest,
  CreateExpenseRequest,
  CreateIncomeRequest,
  CreatePaymentRequest,
  CreateSavingsRequest,
  Expense,
  ExpenseStats,
  Income,
  PaymentData,
  PaymentMethod,
  PaymentRecord,
  PaymentResult,
  SavingsDebt,
};
