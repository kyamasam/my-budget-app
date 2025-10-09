import { Plus } from "lucide-react-native";
import React, { useState } from "react";

import ExpenseCard from "@/components/Budget/ExpenseCard";
import SavingsDebtCard from "@/components/Budget/SavingsDebtCard";
import AddEditModal from "@/components/Home/Payment/AddEditModal";
import PaymentMethodSelector from "@/components/Home/Payment/PaymentMethodSelector";
import PayViaMpesa from "@/components/Home/Payment/PayViaMpesa";
import RecordPayment from "@/components/Home/Payment/RecordPayment";
import { useBudgetStore } from "@/store/budgetStore";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import AccountBalanceCard from "@/components/Budget/AccountBalanceCard";
import IncomeCard from "@/components/Budget/IncomeCard";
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
  } = useBudgetStore();

  const [selectedCategory, setSelectedCategory] = useState<Expense | null>(
    null
  );
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [paymentCategory, setPaymentCategory] = useState<Expense | null>(null);
  const [categoryType, setCategoryType] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 9, 1)); // October 2025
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

  const months = [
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

  const changeMonth = (direction: number) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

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
              deleteSaving(item.name);
            } else if (type === "debts") {
              deleteDebt(item.name);
            } else if (type === "fixed") {
              deleteFixedExpense(item.name);
            } else if (type === "variable") {
              deleteVariableExpense(item.name);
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

  return (
    <SafeAreaView className="flex-1 bg-app-surface">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <IndexHeader />

      {/* Content */}
      <ScrollView
        className="flex-1 px-4 pt-4 pb-24"
        showsVerticalScrollIndicator={false}
      >
        {/* Account Balance Card */}
        <AccountBalanceCard
          totalSpent={totalSpent}
          totalIncome={totalIncome}
          remaining={remaining}
        />
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3 px-1">
            <Text className="font-semibold w-10/12 text-app-primary-700 text-sm">
              💰 INCOME - Total: KES {totalIncome.toLocaleString()}
            </Text>
            {incomeData.length > 0 && (
              <TouchableOpacity
                onPress={() => openAddModal("income")}
                className="w-8 h-8 bg-app-primary-100 rounded-full flex items-center justify-center"
              >
                <Plus size={16} color="#388E3C" />
              </TouchableOpacity>
            )}
          </View>

          {incomeData.length === 0 ? (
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
          ) : (
            incomeData.map((income, idx) => (
              <IncomeCard
                key={idx}
                item={income}
                editingItems={editingItems}
                toggleEdit={toggleEdit}
                updateItem={updateItem}
                handleDelete={handleDelete}
              />
            ))
          )}
        </View>
        {/* Savings */}
        <View className="mb-3">
          <View className="flex-row justify-between items-center mb-3 px-1">
            <Text className="font-semibold w-10/12 text-app-success-700 text-sm">
              💰 SAVINGS - Budgeted: KES{" "}
              {savingsStats.budgeted?.toLocaleString() || 0} | Saved: KES{" "}
              {savingsStats.spent?.toLocaleString() || 0}
            </Text>
            {savings.length > 0 && (
              <TouchableOpacity
                onPress={() => openAddModal("savings")}
                className="w-8 h-8 bg-app-success-100 rounded-full flex items-center justify-center"
                activeOpacity={0.7}
              >
                <Plus size={16} color="#388E3C" />
              </TouchableOpacity>
            )}
          </View>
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
            savings.map((saving: any, idx: number) => (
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
            ))
          )}
        </View>
        {/* Debts */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="font-semibold w-10/12 text-app-danger-700 text-sm">
              💳 DEBTS - Budgeted: KES{" "}
              {debtStats.budgeted?.toLocaleString() || 0} | Paid: KES{" "}
              {debtStats.spent?.toLocaleString() || 0}
            </Text>
            {debts.length > 0 && (
              <TouchableOpacity
                onPress={() => openAddModal("debts")}
                className="w-8 h-8 bg-app-danger-100 rounded-full flex items-center justify-center"
                activeOpacity={0.7}
              >
                <Plus size={16} color="#E64A19" />
              </TouchableOpacity>
            )}
          </View>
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
                <Text className="text-white font-medium text-sm">Add Debt</Text>
              </TouchableOpacity>
            </View>
          ) : (
            debts.map((debt: any, idx: number) => (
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
            ))
          )}
        </View>
        {/* Fixed Expenses */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3 px-1">
            <Text className="text-sm font-bold w-10/12 text-app-text-primary">
              📌 Fixed Expenses - Budgeted: KES{" "}
              {fixedExpensesStats.budgeted?.toLocaleString() || 0} | Spent: KES{" "}
              {fixedExpensesStats.spent?.toLocaleString() || 0}
            </Text>

            {fixedExpenses.length > 0 && (
              <TouchableOpacity
                onPress={() => openAddModal("fixed")}
                className="w-8 h-8 bg-app-accent-100 rounded-full flex items-center justify-center"
                activeOpacity={0.7}
              >
                <Plus size={16} color="#1976D2" />
              </TouchableOpacity>
            )}
          </View>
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
            fixedExpenses.map((expense: any, idx: number) => (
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
            ))
          )}
        </View>
        {/* Variable Expenses */}
        <View>
          <View className="flex-row  justify-between items-center mb-3 px-1">
            <Text className="text-sm w-10/12 font-bold text-app-text-primary">
              📊 Variable Expenses - Budgeted: KES{" "}
              {variableExpensesStats.budgeted?.toLocaleString() || 0} | Spent:
              KES {variableExpensesStats.spent?.toLocaleString() || 0}
            </Text>
            {variableExpenses.length > 0 && (
              <TouchableOpacity
                onPress={() => openAddModal("variable")}
                className="w-8 h-8 bg-app-accent-100 rounded-full flex items-center justify-center"
                activeOpacity={0.7}
              >
                <Plus size={16} color="#1976D2" />
              </TouchableOpacity>
            )}
          </View>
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
            variableExpenses.map((expense: any, idx: number) => (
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
            ))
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
