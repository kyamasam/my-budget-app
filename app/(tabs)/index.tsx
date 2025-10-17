import { ChevronDown, ChevronUp, Plus } from "lucide-react-native";
import React, { useEffect, useState } from "react";

import ExpenseCard from "@/components/Budget/ExpenseCard";
import IncomeCard from "@/components/Budget/IncomeCard";
import SavingsDebtCard from "@/components/Budget/SavingsDebtCard";
import AddEditModal from "@/components/Home/Payment/AddEditModal";
import PaymentMethodSelector from "@/components/Home/Payment/PaymentMethodSelector";
import PayViaMpesa from "@/components/Home/Payment/PayViaMpesa";
import RecordPayment from "@/components/Home/Payment/RecordPayment";
import { useBudgetStore } from "@/store/budgetStore";
import {
  Alert,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AccountBalanceCard from "@/components/Budget/AccountBalanceCard";
import IndexHeader from "@/components/Home/IndexHeader";
import {
  Expense,
  Income,
  PaymentData,
  SavingsDebt,
} from "@/interfaces/interfaces";
export default function BudgetsTab() {
  // Use budget store for data persistence
  const {
    currentMonth,
    currentYear,
    incomeData,
    savings,
    debts,
    fixedExpenses,
    variableExpenses,
    addIncome,
    addSaving,
    updateSaving,
    deleteSaving,
    addDebt,
    updateDebt,
    deleteDebt,
    addFixedExpense,
    updateFixedExpense,
    deleteFixedExpense,
    addVariableExpense,
    updateVariableExpense,
    deleteVariableExpense,
    getTotalIncome,
    getTotalSavings,
    getTotalDebts,
    getTotalSpent,
    getRemaining,
    getSavingsStats,
    getDebtStats,
    getFixedExpensesStats,
    getVariableExpensesStats,
    getMonthName,
    changeMonth,
    setCurrentMonth,
    initializeBudget,
  } = useBudgetStore();

  // Set current month and initialize budget on component load
  useEffect(() => {
    const now = new Date();
    setCurrentMonth(now.getMonth(), now.getFullYear());
    initializeBudget();
  }, [setCurrentMonth, initializeBudget]);

  const [selectedCategory, setSelectedCategory] = useState<Expense | null>(
    null
  );
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [paymentCategory, setPaymentCategory] = useState<Expense | null>(null);
  const [categoryType, setCategoryType] = useState<string | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [invitePermission, setInvitePermission] = useState("view");
  const [showPaymentScreen, setShowPaymentScreen] = useState(false);

  const [paymentSource, setPaymentSource] = useState("mpesa");

  const [selectedCategories, setSelectedCategories] = useState<Expense[]>([]);
  const [categoryAmounts, setCategoryAmounts] = useState<
    Record<string, number>
  >({});
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentNote, setPaymentNote] = useState<string>("");
  const [paymentData, setPaymentData] = useState<PaymentData>({
    note: "",
    method: "paybill",
    paybillNumber: "",
    accountNumber: "",
    tillNumber: "",
    pochiNumber: "",
  });

  // Modal states for add/edit functionality
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [modalType, setModalType] = useState<
    "savings" | "debts" | "fixed" | "variable" | "income"
  >("fixed");
  const [editingItems, setEditingItems] = useState<Set<string>>(new Set());
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    icon: "",
    budgeted: "",
  });

  // Section visibility states
  const [sectionsExpanded, setSectionsExpanded] = useState({
    income: true,
    savings: true,
    debts: true,
    fixed: true,
    variable: true,
  });

  const handleInvite = () => {
    console.log("Inviting:", inviteEmail, "with permission:", invitePermission);
    setShowInviteModal(false);
    setInviteEmail("");
    setInvitePermission("view");
  };

  // Add/Edit/Delete functions
  const openAddModal = (
    type: "savings" | "income" | "debts" | "fixed" | "variable"
  ) => {
    setModalType(type);
    setFormData({ name: "", amount: "", icon: "", budgeted: "" });
    setShowAddEditModal(true);
  };

  const toggleEdit = (itemName: string) => {
    const newEditingItems = new Set(editingItems);
    if (newEditingItems.has(itemName)) {
      newEditingItems.delete(itemName);
    } else {
      newEditingItems.add(itemName);
    }
    setEditingItems(newEditingItems);
  };

  const updateItem = (
    oldName: string,
    newData: any,
    type: "savings" | "debts" | "fixed" | "variable"
  ) => {
    if (type === "savings") {
      updateSaving(oldName, newData);
    } else if (type === "debts") {
      updateDebt(oldName, newData);
    } else if (type === "fixed") {
      updateFixedExpense(oldName, newData);
    } else if (type === "variable") {
      updateVariableExpense(oldName, newData);
    }

    const newEditingItems = new Set(editingItems);
    newEditingItems.delete(oldName);
    setEditingItems(newEditingItems);
  };

  const handleSave = () => {
    if (!formData.name || !formData.icon) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    const amount = parseFloat(formData.amount) || 0;
    const budgeted = parseFloat(formData.budgeted) || 0;

    if (modalType === "income") {
      const newItem: Income = {
        name: formData.name,
        amount,
        icon: formData.icon,
      };
      addIncome(newItem);
    } else if (modalType === "savings") {
      const newItem: SavingsDebt = {
        name: formData.name,
        amount,
        icon: formData.icon,
        payments: [],
      };
      addSaving(newItem);
    } else if (modalType === "debts") {
      const newItem: SavingsDebt = {
        name: formData.name,
        amount,
        icon: formData.icon,
        payments: [],
      };
      addDebt(newItem);
    } else if (modalType === "fixed") {
      const newItem: Expense = {
        name: formData.name,
        budgeted,
        spent: amount,
        icon: formData.icon,
        payments: [],
      };
      addFixedExpense(newItem);
    } else if (modalType === "variable") {
      const newItem: Expense = {
        name: formData.name,
        budgeted,
        spent: amount,
        icon: formData.icon,
        payments: [],
      };
      addVariableExpense(newItem);
    }

    setShowAddEditModal(false);
    setFormData({ name: "", amount: "", icon: "", budgeted: "" });
  };

  const handleDelete = (
    item: any,
    type: "savings" | "debts" | "fixed" | "variable"
  ) => {
    Alert.alert(
      "Delete Item",
      `Are you sure you want to delete "${item.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            if (type === "savings") {
              deleteSaving(item.id);
            } else if (type === "debts") {
              deleteDebt(item.id);
            } else if (type === "fixed") {
              deleteFixedExpense(item.id);
            } else if (type === "variable") {
              deleteVariableExpense(item.id);
            }
          },
        },
      ]
    );
  };

  // Get computed values from store
  const totalIncome = getTotalIncome();
  const totalSpent = getTotalSpent();
  const remaining = getRemaining();
  const totalSavings = getTotalSavings();
  const totalDebts = getTotalDebts();

  // Get stats for each category
  const savingsStats = getSavingsStats();
  const debtStats = getDebtStats();
  const fixedExpensesStats = getFixedExpensesStats();
  const variableExpensesStats = getVariableExpensesStats();

  const getProgressColor = (spent: number, budgeted: number) => {
    if (budgeted === 0) return "bg-app-gray-300";
    const percentage = (spent / budgeted) * 100;
    if (percentage > 100) return "bg-app-danger";
    if (percentage > 80) return "bg-app-warning";
    return "bg-app-success";
  };

  const toggleSection = (section: keyof typeof sectionsExpanded) => {
    setSectionsExpanded((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <SafeAreaView className="flex-1 bg-app-surface">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <IndexHeader />

      {/* Month Switcher */}
      <View className="px-4 pt-2 pb-3">
        <View className="bg-white rounded-xl  p-3">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={() => changeMonth(-1)}
              className="w-9 h-9 bg-app-primary-light rounded-full items-center justify-center"
              activeOpacity={0.7}
            >
              <ChevronDown
                size={20}
                color="#388E3C"
                style={{ transform: [{ rotate: "90deg" }] }}
              />
            </TouchableOpacity>

            <View className="flex-1 items-center px-3">
              <Text className="text-lg font-bold text-app-text-primary">
                {getMonthName()} {currentYear}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => changeMonth(1)}
              className="w-9 h-9 bg-app-primary-light rounded-full items-center justify-center"
              activeOpacity={0.7}
            >
              <ChevronDown
                size={20}
                color="#388E3C"
                style={{ transform: [{ rotate: "-90deg" }] }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
      >
        {/* Account Balance Card */}
        <AccountBalanceCard
          totalSpent={totalSpent}
          totalIncome={totalIncome}
          remaining={remaining}
        />
        <View className="mb-6">
          <TouchableOpacity
            onPress={() => toggleSection("income")}
            className="flex-row justify-between items-center mb-3 px-1"
            activeOpacity={0.7}
          >
            <View className="flex-row items-center gap-2 flex-1">
              <Text className="font-semibold text-app-primary-700 text-md">
                💰 INCOME - Total: KES {totalIncome.toLocaleString()}
              </Text>
              {sectionsExpanded.income ? (
                <ChevronUp size={16} color="#388E3C" />
              ) : (
                <ChevronDown size={16} color="#388E3C" />
              )}
            </View>
            {incomeData.length > 0 && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation();
                  openAddModal("income");
                }}
                className="w-8 h-8 bg-app-primary-100 rounded-full flex items-center justify-center"
              >
                <Plus size={16} color="#388E3C" />
              </TouchableOpacity>
            )}
          </TouchableOpacity>

          <View style={{ display: sectionsExpanded.income ? "flex" : "none" }}>
            {incomeData.length === 0 && (
              <View className="w-full py-6 bg-app-background border-2 border-dashed border-app-border rounded-2xl items-center">
                <View className="w-12 h-12 bg-app-primary-50 rounded-full items-center justify-center mb-2">
                  <Text className="text-xl">💼</Text>
                </View>
                <Text className="text-app-text-secondary font-medium mb-1">
                  No Income yet
                </Text>
                <Text className="text-app-text-tertiary text-xs mb-3 text-center px-4">
                  Add the your monthly income
                </Text>
                <TouchableOpacity
                  onPress={() => openAddModal("income")}
                  className="px-5 py-2 bg-app-primary rounded-full flex-row items-center gap-2"
                  activeOpacity={0.8}
                >
                  <Plus size={14} color="white" />
                  <Text className="text-white font-medium text-sm">
                    Add Income
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            {incomeData.length > 0 && (
              <View className="bg-white rounded-2xl  p-4">
                {incomeData.map((income, idx) => (
                  <IncomeCard
                    key={idx}
                    item={income}
                    editingItems={editingItems}
                    toggleEdit={toggleEdit}
                  />
                ))}
              </View>
            )}
          </View>
        </View>
        {/* Savings */}
        <View className="mb-3">
          <View className="bg-app-success-light rounded-xl p-3">
            <View className="flex-row items-start justify-between gap-2">
              <TouchableOpacity
                onPress={() => toggleSection("savings")}
                className="flex-1"
                activeOpacity={0.7}
              >
                {/* Title Row */}
                <View className="flex-row text-lg items-center gap-2 mb-1.5">
                  <Text className="">💰</Text>
                  <Text className="font-bold  text-lg text-app-success-dark uppercase">
                    SAVINGS
                  </Text>
                  {sectionsExpanded.savings ? (
                    <ChevronUp size={14} color="#16a34a" />
                  ) : (
                    <ChevronDown size={14} color="#16a34a" />
                  )}
                </View>

                {/* Stats Row */}
                <View className="flex-row flex-wrap  gap-x-3 ">
                  <Text className="text-sm text-app-success-dark">
                    <Text className="font-medium">Budgeted: </Text>
                    <Text className="font-bold">
                      KES {savingsStats.budgeted?.toLocaleString() || 0}
                    </Text>
                  </Text>
                  <Text className="text-sm text-app-success-dark">
                    <Text className="font-medium">Saved: </Text>
                    <Text className="font-bold">
                      KES {savingsStats.spent?.toLocaleString() || 0}
                    </Text>
                  </Text>
                </View>
              </TouchableOpacity>

              {/* Add Button */}
              {savings.length > 0 && (
                <TouchableOpacity
                  onPress={() => openAddModal("savings")}
                  className="w-8 h-8 bg-app-success-100 rounded-full items-center justify-center"
                  activeOpacity={0.7}
                >
                  <Plus size={14} color="#16a34a" />
                </TouchableOpacity>
              )}
            </View>
          </View>
          {sectionsExpanded.savings && (
            <View className="min-h-[120px]">
              {savings.length === 0 ? (
                <View className="w-full py-6 bg-app-background border-2 border-dashed border-app-border rounded-2xl items-center">
                  <View className="w-12 h-12 bg-app-success-50 rounded-full items-center justify-center mb-2">
                    <Text className="text-xl">💰</Text>
                  </View>
                  <Text className="text-app-text-secondary font-medium mb-1">
                    No savings yet
                  </Text>
                  <Text className="text-app-text-tertiary text-xs mb-3 text-center px-4">
                    Add the savings you want to track for this month
                  </Text>
                  <TouchableOpacity
                    onPress={() => openAddModal("savings")}
                    className="px-5 py-2 bg-app-success rounded-full flex-row items-center gap-2"
                    activeOpacity={0.8}
                  >
                    <Plus size={14} color="white" />
                    <Text className="text-white font-medium text-sm">
                      Add Savings
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View className="bg-white rounded-2xl  p-4">
                  {savings.map((saving: any, idx: number) => (
                    <SavingsDebtCard
                      key={idx}
                      item={saving}
                      type="savings"
                      editingItems={editingItems}
                      toggleEdit={toggleEdit}
                      updateItem={updateItem}
                      handleDelete={handleDelete}
                      setPaymentCategory={setPaymentCategory}
                      setShowPaymentOptions={setShowPaymentOptions}
                      setCategoryType={setCategoryType}
                    />
                  ))}
                </View>
              )}
            </View>
          )}
        </View>
        {/* Debts */}
        <View className="mb-6">
          <View className="bg-app-danger-light rounded-xl p-3 ">
            <View className="flex-row items-start justify-between gap-2">
              <TouchableOpacity
                onPress={() => toggleSection("debts")}
                className="flex-1"
                activeOpacity={0.7}
              >
                <View className="flex-row items-center gap-2 mb-1.5">
                  <Text className="text-base">💳</Text>
                  <Text className="font-bold text-lg text-app-danger-dark uppercase">
                    DEBTS
                  </Text>
                  {sectionsExpanded.debts ? (
                    <ChevronUp size={14} color="#E64A19" />
                  ) : (
                    <ChevronDown size={14} color="#E64A19" />
                  )}
                </View>

                <View className="flex-row flex-wrap gap-x-3 ">
                  <Text className="text-sm text-app-danger-dark">
                    <Text className="font-medium">Budgeted: </Text>
                    <Text className="font-bold">
                      KES {debtStats.budgeted?.toLocaleString() || 0}
                    </Text>
                  </Text>
                  <Text className="text-sm text-app-danger-dark">
                    <Text className="font-medium">Paid: </Text>
                    <Text className="font-bold">
                      KES {debtStats.spent?.toLocaleString() || 0}
                    </Text>
                  </Text>
                </View>
              </TouchableOpacity>

              {debts.length > 0 && (
                <TouchableOpacity
                  onPress={() => openAddModal("debts")}
                  className="w-8 h-8 bg-app-danger-100 rounded-full items-center justify-center"
                  activeOpacity={0.7}
                >
                  <Plus size={14} color="#E64A19" />
                </TouchableOpacity>
              )}
            </View>
          </View>
          {sectionsExpanded.debts && (
            <View className="min-h-[120px]">
              {debts.length === 0 ? (
                <View className="w-full py-6 bg-app-background border-2 border-dashed border-app-border rounded-2xl items-center">
                  <View className="w-12 h-12 bg-app-danger-50 rounded-full items-center justify-center mb-2">
                    <Text className="text-xl">💳</Text>
                  </View>
                  <Text className="text-app-text-secondary font-medium mb-1">
                    No debts tracked
                  </Text>
                  <Text className="text-app-text-tertiary text-xs mb-3 text-center px-4">
                    Add debts you're paying off this month
                  </Text>
                  <TouchableOpacity
                    onPress={() => openAddModal("debts")}
                    className="px-5 py-2 bg-app-danger rounded-full flex-row items-center gap-2"
                    activeOpacity={0.8}
                  >
                    <Plus size={14} color="white" />
                    <Text className="text-white font-medium text-sm">
                      Add Debt
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View className="bg-white rounded-2xl  p-4">
                  {debts.map((debt: any, idx: number) => (
                    <SavingsDebtCard
                      key={idx}
                      item={debt}
                      type="debts"
                      editingItems={editingItems}
                      toggleEdit={toggleEdit}
                      updateItem={updateItem}
                      handleDelete={handleDelete}
                      setPaymentCategory={setPaymentCategory}
                      setShowPaymentOptions={setShowPaymentOptions}
                      setCategoryType={setCategoryType}
                    />
                  ))}
                </View>
              )}
            </View>
          )}
        </View>
        {/* Fixed Expenses */}
        <View className="mb-6">
          <View className="bg-app-accent-light rounded-xl p-3 ">
            <View className="flex-row items-start justify-between gap-2">
              <TouchableOpacity
                onPress={() => toggleSection("fixed")}
                className="flex-1"
                activeOpacity={0.7}
              >
                <View className="flex-row items-center gap-2 mb-1.5">
                  <Text className="text-base">📌</Text>
                  <Text className="font-bold text-md text-app-accent-dark uppercase">
                    Fixed Expenses
                  </Text>
                  {sectionsExpanded.fixed ? (
                    <ChevronUp size={14} color="#1976D2" />
                  ) : (
                    <ChevronDown size={14} color="#1976D2" />
                  )}
                </View>

                <View className="flex-row flex-wrap gap-x-3 ">
                  <Text className="text-sm text-app-accent-dark">
                    <Text className="font-medium">Budgeted: </Text>
                    <Text className="font-bold">
                      KES {fixedExpensesStats.budgeted?.toLocaleString() || 0}
                    </Text>
                  </Text>
                  <Text className="text-sm text-app-accent-dark">
                    <Text className="font-medium">Spent: </Text>
                    <Text className="font-bold">
                      KES {fixedExpensesStats.spent?.toLocaleString() || 0}
                    </Text>
                  </Text>
                </View>
              </TouchableOpacity>

              {fixedExpenses.length > 0 && (
                <TouchableOpacity
                  onPress={() => openAddModal("fixed")}
                  className="w-8 h-8 bg-app-accent-100 rounded-full items-center justify-center"
                  activeOpacity={0.7}
                >
                  <Plus size={14} color="#1976D2" />
                </TouchableOpacity>
              )}
            </View>
          </View>
          {sectionsExpanded.fixed && (
            <View className="min-h-[120px]">
              {fixedExpenses.length === 0 ? (
                <View className="w-full py-6 bg-app-background border-2 border-dashed border-app-border rounded-2xl items-center">
                  <View className="w-12 h-12 bg-app-accent-50 rounded-full items-center justify-center mb-2">
                    <Text className="text-sm">📌</Text>
                  </View>
                  <Text className="text-app-text-secondary font-medium mb-1">
                    No fixed expenses
                  </Text>
                  <Text className="text-app-text-tertiary text-xs mb-3 text-center px-4">
                    Add recurring expenses like rent and bills
                  </Text>
                  <TouchableOpacity
                    onPress={() => openAddModal("fixed")}
                    className="px-5 py-2 bg-app-accent rounded-full flex-row items-center gap-2"
                    activeOpacity={0.8}
                  >
                    <Plus size={14} color="white" />
                    <Text className="text-white font-medium text-sm">
                      Add Fixed Expense
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View className="bg-white rounded-2xl  p-4">
                  {fixedExpenses.map((expense: any, idx: number) => (
                    <ExpenseCard
                      key={idx}
                      expense={expense}
                      type="fixed"
                      editingItems={editingItems}
                      toggleEdit={toggleEdit}
                      updateItem={updateItem}
                      handleDelete={handleDelete}
                      setPaymentCategory={setPaymentCategory}
                      setShowPaymentOptions={setShowPaymentOptions}
                      setCategoryType={setCategoryType}
                      getProgressColor={getProgressColor}
                    />
                  ))}
                </View>
              )}
            </View>
          )}
        </View>
        {/* Variable Expenses */}
        <View>
          <View className="bg-app-accent-light rounded-xl p-3 ">
            <View className="flex-row items-start justify-between gap-2">
              <TouchableOpacity
                onPress={() => toggleSection("variable")}
                className="flex-1"
                activeOpacity={0.7}
              >
                <View className="flex-row items-center gap-2 mb-1.5">
                  <Text className="text-base">📊</Text>
                  <Text className="font-bold text-md text-app-accent-dark uppercase">
                    Variable Expenses
                  </Text>
                  {sectionsExpanded.variable ? (
                    <ChevronUp size={14} color="#1976D2" />
                  ) : (
                    <ChevronDown size={14} color="#1976D2" />
                  )}
                </View>

                <View className="flex-row flex-wrap gap-x-3 ml-6">
                  <Text className="text-sm text-app-accent-dark">
                    <Text className="font-medium">Budgeted: </Text>
                    <Text className="font-bold">
                      KES{" "}
                      {variableExpensesStats.budgeted?.toLocaleString() || 0}
                    </Text>
                  </Text>
                  <Text className="text-sm text-app-accent-dark">
                    <Text className="font-medium">Spent: </Text>
                    <Text className="font-bold">
                      KES {variableExpensesStats.spent?.toLocaleString() || 0}
                    </Text>
                  </Text>
                </View>
              </TouchableOpacity>

              {variableExpenses.length > 0 && (
                <TouchableOpacity
                  onPress={() => openAddModal("variable")}
                  className="w-8 h-8 bg-app-accent-100 rounded-full items-center justify-center"
                  activeOpacity={0.7}
                >
                  <Plus size={14} color="#1976D2" />
                </TouchableOpacity>
              )}
            </View>
          </View>
          {sectionsExpanded.variable && (
            <View className="min-h-[120px]">
              {variableExpenses.length === 0 ? (
                <View className="w-full py-6 bg-app-background border-2 border-dashed border-app-border rounded-2xl items-center">
                  <View className="w-12 h-12 bg-app-accent-50 rounded-full items-center justify-center mb-2">
                    <Text className="text-xl">📊</Text>
                  </View>
                  <Text className="text-app-text-secondary font-medium mb-1">
                    No variable expenses
                  </Text>
                  <Text className="text-app-text-tertiary text-xs mb-3 text-center px-4">
                    Add flexible expenses like groceries and entertainment
                  </Text>
                  <TouchableOpacity
                    onPress={() => openAddModal("variable")}
                    className="px-5 py-2 bg-app-accent rounded-full flex-row items-center gap-2"
                    activeOpacity={0.8}
                  >
                    <Plus size={14} color="white" />
                    <Text className="text-white font-medium text-sm">
                      Add Variable Expense
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View className="bg-white rounded-2xl  p-4">
                  {variableExpenses.map((expense: any, idx: number) => (
                    <ExpenseCard
                      key={idx}
                      expense={expense}
                      type="variable"
                      editingItems={editingItems}
                      toggleEdit={toggleEdit}
                      updateItem={updateItem}
                      handleDelete={handleDelete}
                      setPaymentCategory={setPaymentCategory}
                      setShowPaymentOptions={setShowPaymentOptions}
                      setCategoryType={setCategoryType}
                      getProgressColor={getProgressColor}
                    />
                  ))}
                </View>
              )}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Add/Edit Modal Component */}
      <AddEditModal
        showAddEditModal={showAddEditModal}
        setShowAddEditModal={setShowAddEditModal}
        modalType={modalType}
        formData={formData}
        setFormData={setFormData}
        handleSave={handleSave}
      />

      {/* Payment Method Selector Component */}
      <PaymentMethodSelector
        showPaymentOptions={showPaymentOptions}
        setShowPaymentOptions={setShowPaymentOptions}
        paymentCategory={paymentCategory}
        setPaymentCategory={setPaymentCategory}
        setSelectedCategory={setSelectedCategory}
        setPaymentSource={setPaymentSource}
        setShowPaymentScreen={setShowPaymentScreen}
        categoryType={categoryType}
        setCategoryType={setCategoryType}
      />
      {paymentSource === "mpesa" ? (
        <PayViaMpesa
          showPaymentScreen={showPaymentScreen}
          setShowPaymentScreen={setShowPaymentScreen}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          paymentData={paymentData}
          setPaymentData={setPaymentData}
          setPaymentAmount={setPaymentAmount}
        />
      ) : (
        <RecordPayment
          showPaymentScreen={showPaymentScreen}
          setShowPaymentScreen={setShowPaymentScreen}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          setPaymentAmount={setPaymentAmount}
          note={paymentNote}
          setNote={setPaymentNote}
          categoryType={categoryType}
        />
      )}
    </SafeAreaView>
  );
}
