import {
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CreditCard,
  Edit3,
  Home,
  Mail,
  Plus,
  Save,
  Users,
  Wallet,
  X,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Expense {
  name: string;
  budgeted: number;
  spent: number;
  icon: string;
}

interface Income {
  income1: number;
  income2: number;
  otherIncome: number;
  total: number;
}

interface SavingsDebt {
  name: string;
  amount: number;
  icon: string;
}

const BudgetApp = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Expense | null>(
    null
  );
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [paymentCategory, setPaymentCategory] = useState<Expense | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 9, 1)); // October 2025
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [invitePermission, setInvitePermission] = useState("view");
  const [showPaymentScreen, setShowPaymentScreen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentNote, setPaymentNote] = useState("");
  const [paymentSource, setPaymentSource] = useState("mpesa");
  const [paymentMethod, setPaymentMethod] = useState("paybill"); // paybill, till, pochi
  const [paybillNumber, setPaybillNumber] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [tillNumber, setTillNumber] = useState("");
  const [pochiNumber, setPochiNumber] = useState("");
  const [merchantName, setMerchantName] = useState("");
  const [showGeneralPayment, setShowGeneralPayment] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<Expense[]>([]);
  const [categoryAmounts, setCategoryAmounts] = useState<
    Record<string, number>
  >({});
  const [editingExpense, setEditingExpense] = useState<string | null>(null);
  const [editingBudgeted, setEditingBudgeted] = useState("");
  const [editingSpent, setEditingSpent] = useState("");
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({});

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

  const handleCategoryToggle = (category: Expense) => {
    if (selectedCategories.find((c) => c.name === category.name)) {
      setSelectedCategories(
        selectedCategories.filter((c) => c.name !== category.name)
      );
      const newAmounts = { ...categoryAmounts };
      delete newAmounts[category.name];
      setCategoryAmounts(newAmounts);
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleCategoryAmountChange = (categoryName: string, amount: string) => {
    setCategoryAmounts({
      ...categoryAmounts,
      [categoryName]: parseFloat(amount) || 0,
    });
  };

  const getTotalSelectedAmount = () => {
    return Object.values(categoryAmounts).reduce((sum, amt) => sum + amt, 0);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense.name);
    setEditingBudgeted(expense.budgeted.toString());
    setEditingSpent(expense.spent.toString());
  };

  const handleSaveExpense = (expenseName: string) => {
    // Update the expense in the respective array
    const budgeted = parseFloat(editingBudgeted) || 0;
    const spent = parseFloat(editingSpent) || 0;

    // You would typically update your state/backend here
    console.log(
      "Saving expense:",
      expenseName,
      "budgeted:",
      budgeted,
      "spent:",
      spent
    );

    setEditingExpense(null);
    setEditingBudgeted("");
    setEditingSpent("");
  };

  const toggleSection = (sectionName: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionName]: !prev[sectionName],
    }));
  };

  const getMerchantName = (number: string, type: "paybill" | "till") => {
    // Mock merchant lookup - in real app, this would be an API call
    const merchants: Record<string, Record<string, string>> = {
      paybill: {
        "400200": "Equity Bank",
        "400222": "KCB Bank",
        "888880": "Safaricom",
        "300300": "Co-operative Bank",
      },
      till: {
        "5133079": "Carrefour Supermarket",
        "5926906": "Java House",
        "8888888": "Naivas Supermarket",
        "7777777": "Nakumatt Holdings",
      },
    };
    return merchants[type]?.[number] || "";
  };

  // Sample data based on your budget
  const incomeData: Income = {
    income1: 199000,
    income2: 19600,
    otherIncome: 0,
    total: 218600,
  };

  const savings: SavingsDebt[] = [
    { name: "Savings Sacco", amount: 0, icon: "🏦" },
    { name: "Savings MMF", amount: 0, icon: "💰" },
  ];

  const debts: SavingsDebt[] = [
    { name: "Debt 1 - Sacco", amount: 42000, icon: "💳" },
    { name: "Debt 2 - KCB", amount: 18725, icon: "💳" },
    { name: "Debt 3 - Dad", amount: 33000, icon: "👨" },
    { name: "Debt 4 - Dad", amount: 30000, icon: "💳" },
  ];

  const fixedExpenses: Expense[] = [
    { name: "Tithe", budgeted: 21860, spent: 19000, icon: "🙏" },
    { name: "Rent", budgeted: 24000, spent: 30000, icon: "🏠" },
    { name: "Internet", budgeted: 3000, spent: 0, icon: "📡" },
    { name: "Total Transport", budgeted: 17000, spent: 3000, icon: "🚗" },
    { name: "Offering", budgeted: 1000, spent: 0, icon: "💝" },
  ];

  const variableExpenses: Expense[] = [
    { name: "Household expenses", budgeted: 0, spent: 0, icon: "🏡" },
    { name: "House Deposit", budgeted: 0, spent: 10000, icon: "🏦" },
    { name: "Water", budgeted: 900, spent: 1600, icon: "💧" },
    { name: "Electricity", budgeted: 1000, spent: 1000, icon: "⚡" },
    { name: "Gas", budgeted: 3300, spent: 3300, icon: "🔥" },
    { name: "Garbage", budgeted: 500, spent: 500, icon: "🗑️" },
    { name: "Shopping & Groceries", budgeted: 6000, spent: 7000, icon: "🛒" },
    { name: "Phone Bill", budgeted: 2000, spent: 1000, icon: "📱" },
    { name: "Olivia Training", budgeted: 20000, spent: 0, icon: "📚" },
    { name: "Land", budgeted: 30000, spent: 30000, icon: "🌍" },
    { name: "Giving", budgeted: 5000, spent: 0, icon: "🎁" },
    { name: "Marriage Dinner", budgeted: 5000, spent: 0, icon: "💑" },
    { name: "Laundry", budgeted: 3800, spent: 3800, icon: "👕" },
    { name: "Healing Program", budgeted: 1700, spent: 0, icon: "💊" },
    { name: "Hair & Barber", budgeted: 1100, spent: 0, icon: "💇" },
    { name: "Olivia Exams", budgeted: 7000, spent: 7000, icon: "📝" },
  ];

  const totalBudgeted = 66860 + 87300;
  const totalSpent = 52000 + 65200;
  const remaining = incomeData.total - totalSpent;
  const totalSavings = savings.reduce((sum, s) => sum + s.amount, 0);
  const totalDebts = debts.reduce((sum, d) => sum + d.amount, 0);

  const getProgressColor = (spent: number, budgeted: number) => {
    if (budgeted === 0) return "bg-gray-300";
    const percentage = (spent / budgeted) * 100;
    if (percentage > 100) return "bg-red-500";
    if (percentage > 80) return "bg-orange-500";
    return "bg-green-500";
  };

  const ExpenseCard = ({
    expense,
    type,
  }: {
    expense: Expense;
    type: string;
  }) => {
    const percentage =
      expense.budgeted > 0 ? (expense.spent / expense.budgeted) * 100 : 0;
    const isOverBudget =
      expense.spent > expense.budgeted && expense.budgeted > 0;
    const isEditing = editingExpense === expense.name;

    return (
      <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
        <View className="flex-row justify-between items-start mb-3">
          <TouchableOpacity
            onPress={() => !isEditing && setSelectedCategory(expense)}
            className="flex-row items-center gap-3 flex-1"
            activeOpacity={isEditing ? 1 : 0.7}
            disabled={isEditing}
          >
            <Text className="text-2xl">{expense.icon}</Text>
            <View className="flex-1">
              <View className="flex-row items-center justify-between mb-1">
                <Text className="font-semibold text-gray-800 flex-1">
                  {expense.name}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    if (isEditing) {
                      handleSaveExpense(expense.name);
                    } else {
                      handleEditExpense(expense);
                    }
                  }}
                  className={`p-2 rounded-full shadow-sm ${
                    isEditing ? "bg-green-500" : "bg-gray-400"
                  }`}
                  activeOpacity={0.8}
                >
                  {isEditing ? (
                    <Save size={14} color="white" />
                  ) : (
                    <Edit3 size={14} color="white" />
                  )}
                </TouchableOpacity>
              </View>
              {isEditing ? (
                <View className="flex-row gap-2 mt-1">
                  <View className="flex-1">
                    <Text className="text-xs text-gray-500 mb-1">Budgeted</Text>
                    <TextInput
                      value={editingBudgeted}
                      onChangeText={setEditingBudgeted}
                      placeholder="0"
                      keyboardType="numeric"
                      className="border border-gray-300 rounded-lg px-2 py-1 text-xs"
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-xs text-gray-500 mb-1">Spent</Text>
                    <TextInput
                      value={editingSpent}
                      onChangeText={setEditingSpent}
                      placeholder="0"
                      keyboardType="numeric"
                      className="border border-gray-300 rounded-lg px-2 py-1 text-xs"
                    />
                  </View>
                </View>
              ) : (
                <Text className="text-xs text-gray-500">
                  KES {expense.spent.toLocaleString()} of{" "}
                  {expense.budgeted.toLocaleString()}
                </Text>
              )}
            </View>
          </TouchableOpacity>
          {!isEditing && (
            <View
              className={`items-end ml-2 ${
                isOverBudget ? "text-red-600" : "text-gray-600"
              }`}
            >
              <Text
                className={`font-bold text-sm ${
                  isOverBudget ? "text-red-600" : "text-gray-600"
                }`}
              >
                {expense.budgeted > 0 ? Math.round(percentage) : 0}%
              </Text>
              <Text className="text-xs">
                {expense.budgeted - expense.spent > 0 ? "+" : ""}
                {(expense.budgeted - expense.spent).toLocaleString()}
              </Text>
            </View>
          )}
        </View>

        {!isEditing && (
          <>
            <View className="w-full bg-gray-200 rounded-full h-2 overflow-hidden mb-3">
              <View
                className={`h-full ${getProgressColor(
                  expense.spent,
                  expense.budgeted
                )}`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              />
            </View>

            <TouchableOpacity
              onPress={() => {
                setPaymentCategory(expense);
                setShowPaymentOptions(true);
              }}
              className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg"
              activeOpacity={0.8}
            >
              <Text className="text-white text-lg font-bold text-center">
                Pay
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    );
  };

  const OverviewTab = () => (
    <ScrollView className="pb-24" showsVerticalScrollIndicator={false}>
      {/* Spending Overview Card */}
      <View className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 mb-6 shadow-lg">
        <Text className="text-sm text-white opacity-90 mb-1">
          Monthly Overview
        </Text>
        <Text className="text-sm text-white opacity-80 mb-4">
          Income: KES {incomeData.total.toLocaleString()}
        </Text>

        <View className="flex-row gap-4">
          <View className="flex-1">
            <Text className="text-sm text-white opacity-90 mb-1">Spent</Text>
            <Text className="text-3xl font-bold text-white">
              {totalSpent.toLocaleString()}
            </Text>
            <Text className="text-xs text-white opacity-80 mt-1">
              {Math.round((totalSpent / incomeData.total) * 100)}% of income
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-sm text-white opacity-90 mb-1">
              Remaining
            </Text>
            <Text className="text-3xl font-bold text-white">
              {remaining.toLocaleString()}
            </Text>
            <Text className="text-xs text-white opacity-80 mt-1">
              {Math.round((remaining / incomeData.total) * 100)}% left
            </Text>
          </View>
        </View>
      </View>

      {/* Savings & Debts Section */}
      <View className="mb-6">
        <TouchableOpacity
          onPress={() => toggleSection("savingsDebts")}
          className="flex-row items-center justify-between mb-3 px-1"
          activeOpacity={0.7}
        >
          <Text className="text-lg font-bold text-gray-800">
            Savings & Debts
          </Text>
          {collapsedSections.savingsDebts ? (
            <ChevronDown size={20} color="#374151" />
          ) : (
            <ChevronUp size={20} color="#374151" />
          )}
        </TouchableOpacity>

        {!collapsedSections.savingsDebts && (
          <>
            {/* Savings */}
            <View className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="font-semibold text-green-600 text-sm">
                  SAVINGS
                </Text>
                <Text className="font-bold text-green-600">
                  KES {totalSavings.toLocaleString()}
                </Text>
              </View>
              {savings.map((saving, idx) => (
                <View
                  key={idx}
                  className="flex-row justify-between items-center py-2 border-t border-gray-100 first:border-t-0"
                >
                  <View className="flex-row items-center gap-2 flex-1">
                    <Text className="text-lg">{saving.icon}</Text>
                    <Text className="text-gray-700 flex-1">{saving.name}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        // Handle edit saving
                        console.log("Edit saving:", saving.name);
                      }}
                      className="p-1.5 rounded-full shadow-sm bg-gray-400 mr-2"
                      activeOpacity={0.8}
                    >
                      <Edit3 size={12} color="white" />
                    </TouchableOpacity>
                  </View>
                  <Text className="font-semibold text-gray-800">
                    {saving.amount.toLocaleString()}
                  </Text>
                </View>
              ))}
            </View>

            {/* Debts */}
            <View className="bg-white rounded-2xl p-4 shadow-sm">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="font-semibold text-red-600 text-sm">
                  DEBTS
                </Text>
                <Text className="font-bold text-red-600">
                  KES {totalDebts.toLocaleString()}
                </Text>
              </View>
              {debts.map((debt, idx) => (
                <View
                  key={idx}
                  className="flex-row justify-between items-center py-2 border-t border-gray-100 first:border-t-0"
                >
                  <View className="flex-row items-center gap-2 flex-1">
                    <Text className="text-lg">{debt.icon}</Text>
                    <Text className="text-gray-700 flex-1">{debt.name}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        // Handle edit debt
                        console.log("Edit debt:", debt.name);
                      }}
                      className="p-1.5 rounded-full shadow-sm bg-gray-400 mr-2"
                      activeOpacity={0.8}
                    >
                      <Edit3 size={12} color="white" />
                    </TouchableOpacity>
                  </View>
                  <Text className="font-semibold text-gray-800">
                    {debt.amount.toLocaleString()}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}
      </View>

      {/* Fixed Expenses */}
      <View className="mb-6">
        <TouchableOpacity
          onPress={() => toggleSection("fixedExpenses")}
          className="flex-row items-center justify-between mb-3 px-1"
          activeOpacity={0.7}
        >
          <Text className="text-lg font-bold text-gray-800">
            Fixed Expenses
          </Text>
          {collapsedSections.fixedExpenses ? (
            <ChevronDown size={20} color="#374151" />
          ) : (
            <ChevronUp size={20} color="#374151" />
          )}
        </TouchableOpacity>
        {!collapsedSections.fixedExpenses && (
          <>
            {fixedExpenses.map((expense, idx) => (
              <ExpenseCard key={idx} expense={expense} type="fixed" />
            ))}
          </>
        )}
      </View>

      {/* Variable Expenses */}
      <View>
        <TouchableOpacity
          onPress={() => toggleSection("variableExpenses")}
          className="flex-row items-center justify-between mb-3 px-1"
          activeOpacity={0.7}
        >
          <Text className="text-lg font-bold text-gray-800">
            Variable Expenses
          </Text>
          {collapsedSections.variableExpenses ? (
            <ChevronDown size={20} color="#374151" />
          ) : (
            <ChevronUp size={20} color="#374151" />
          )}
        </TouchableOpacity>
        {!collapsedSections.variableExpenses && (
          <>
            {variableExpenses.map((expense, idx) => (
              <ExpenseCard key={idx} expense={expense} type="variable" />
            ))}
          </>
        )}
      </View>
    </ScrollView>
  );

  const WalletTab = () => (
    <ScrollView className="pb-24" showsVerticalScrollIndicator={false}>
      <View className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl p-6 mb-6 shadow-lg">
        <Text className="text-sm text-white opacity-90 mb-1">
          Available Balance
        </Text>
        <Text className="text-4xl font-bold text-white mb-2">
          KES {remaining.toLocaleString()}
        </Text>
        <Text className="text-sm text-white opacity-80">October 2025</Text>
      </View>

      <Text className="text-lg font-bold text-gray-800 mb-3 px-1">
        Payment Sources
      </Text>

      <View className="space-y-3 mb-6">
        <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm flex-row justify-between items-center">
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Wallet color="#2563eb" size={24} />
            </View>
            <View>
              <Text className="font-semibold text-gray-800">Main Account</Text>
              <Text className="text-sm text-gray-500">
                Primary income source
              </Text>
            </View>
          </View>
          <ChevronRight color="#9ca3af" size={20} />
        </TouchableOpacity>

        <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm flex-row justify-between items-center">
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CreditCard color="#16a34a" size={24} />
            </View>
            <View>
              <Text className="font-semibold text-gray-800">
                Savings - Sacco
              </Text>
              <Text className="text-sm text-gray-500">Emergency fund</Text>
            </View>
          </View>
          <ChevronRight color="#9ca3af" size={20} />
        </TouchableOpacity>

        <TouchableOpacity className="bg-white rounded-2xl p-4 shadow-sm flex-row justify-between items-center">
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <CreditCard color="#ea580c" size={24} />
            </View>
            <View>
              <Text className="font-semibold text-gray-800">Savings - MMF</Text>
              <Text className="text-sm text-gray-500">Money market fund</Text>
            </View>
          </View>
          <ChevronRight color="#9ca3af" size={20} />
        </TouchableOpacity>
      </View>

      <Text className="text-lg font-bold text-gray-800 mb-3 px-1">Debts</Text>
      <View className="space-y-3">
        {debts.map((debt, idx) => (
          <View key={idx} className="bg-white rounded-2xl p-4 shadow-sm">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="font-semibold text-gray-800">{debt.name}</Text>
                <Text className="text-sm text-gray-500">
                  Outstanding balance
                </Text>
              </View>
              <View className="items-end">
                <Text className="font-bold text-red-600">
                  KES {debt.amount.toLocaleString()}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View className="bg-white px-6 py-4 shadow-sm">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-2xl font-bold text-gray-800">Budget</Text>
            <View className="flex-row items-center gap-3 mt-1">
              <TouchableOpacity
                onPress={() => changeMonth(-1)}
                className="w-7 h-7 flex items-center justify-center rounded-full"
                activeOpacity={0.7}
              >
                <ChevronLeft size={18} color="#6b7280" />
              </TouchableOpacity>
              <View className="min-w-[120px] items-center">
                <Text className="text-sm text-gray-600 font-medium">
                  {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => changeMonth(1)}
                className="w-7 h-7 flex items-center justify-center rounded-full"
                activeOpacity={0.7}
              >
                <ChevronRight size={18} color="#6b7280" />
              </TouchableOpacity>
            </View>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={() => setShowInviteModal(true)}
              className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center shadow-sm"
              activeOpacity={0.8}
            >
              <Users size={20} color="#7c3aed" />
            </TouchableOpacity>
            <TouchableOpacity className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Calendar size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Content */}
      <View className="flex-1 px-4 pt-4">
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "wallet" && <WalletTab />}
      </View>

      {/* Bottom Navigation */}
      <View className="bg-white border-t border-gray-200 px-6 py-3">
        <View className="flex-row justify-around items-center">
          <TouchableOpacity
            onPress={() => setActiveTab("overview")}
            className={`flex items-center gap-1 p-2 ${
              activeTab === "overview" ? "" : ""
            }`}
            activeOpacity={0.7}
          >
            <Home
              size={24}
              color={activeTab === "overview" ? "#3b82f6" : "#9ca3af"}
            />
            <Text
              className={`text-xs font-medium ${
                activeTab === "overview" ? "text-blue-500" : "text-gray-400"
              }`}
            >
              Overview
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowGeneralPayment(true)}
            className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-lg -mt-6"
            activeOpacity={0.8}
          >
            <Plus size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActiveTab("wallet")}
            className={`flex items-center gap-1 p-2 ${
              activeTab === "wallet" ? "" : ""
            }`}
            activeOpacity={0.7}
          >
            <Wallet
              size={24}
              color={activeTab === "wallet" ? "#3b82f6" : "#9ca3af"}
            />
            <Text
              className={`text-xs font-medium ${
                activeTab === "wallet" ? "text-blue-500" : "text-gray-400"
              }`}
            >
              Wallet
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Payment Options Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showPaymentOptions && !!paymentCategory}
        onRequestClose={() => setShowPaymentOptions(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl p-6">
            <View className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></View>
            <Text className="text-xl font-bold mb-2">
              {paymentCategory?.name}
            </Text>
            <Text className="text-sm text-gray-500 mb-6">
              Choose payment method
            </Text>

            <View>
              <TouchableOpacity
                onPress={() => {
                  setShowPaymentOptions(false);
                  setSelectedCategory(paymentCategory);
                  setPaymentSource("mpesa");
                  setShowPaymentScreen(true);
                }}
                className="w-full p-5 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex-row items-center gap-4 shadow-lg mb-3"
                activeOpacity={0.9}
              >
                <View className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                  <Text className="text-2xl">📱</Text>
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-lg text-white">
                    Pay via M-Pesa
                  </Text>
                  <Text className="text-sm text-white opacity-90">
                    Send payment now
                  </Text>
                </View>
                <ChevronRight size={20} color="white" />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowPaymentOptions(false);
                  setSelectedCategory(paymentCategory);
                  setPaymentSource("record");
                  setShowPaymentScreen(true);
                }}
                className="w-full p-5 bg-white border-2 border-gray-200 rounded-2xl flex-row items-center gap-4"
                activeOpacity={0.9}
              >
                <View className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                  <CreditCard size={24} color="#6b7280" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-lg text-gray-800">
                    Record Payment
                  </Text>
                  <Text className="text-sm text-gray-500">
                    Paid elsewhere, just track it
                  </Text>
                </View>
                <ChevronRight size={20} color="#9ca3af" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => {
                setShowPaymentOptions(false);
                setPaymentCategory(null);
              }}
              className="w-full p-4 mt-4"
              activeOpacity={0.7}
            >
              <Text className="text-gray-600 font-semibold text-center">
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Payment Screen Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={showPaymentScreen && !!selectedCategory}
        onRequestClose={() => setShowPaymentScreen(false)}
      >
        <SafeAreaView className="flex-1 bg-white">
          <StatusBar barStyle="dark-content" backgroundColor="white" />

          {/* Header */}
          <View className="bg-white px-6 py-4 shadow-sm flex-row justify-between items-center">
            <TouchableOpacity
              onPress={() => {
                setShowPaymentScreen(false);
                setSelectedCategory(null);
                setPaymentAmount("");
                setPaymentNote("");
              }}
              activeOpacity={0.7}
            >
              <Text className="text-blue-500 font-semibold">Cancel</Text>
            </TouchableOpacity>
            <Text className="text-lg font-bold text-gray-800">
              {paymentSource === "mpesa" ? "Pay via M-Pesa" : "Record Payment"}
            </Text>
            <View className="w-16"></View>
          </View>

          {/* Content */}
          <ScrollView
            className="flex-1 px-6 py-6"
            showsVerticalScrollIndicator={false}
          >
            {/* Category Info */}
            <View className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-5 mb-6">
              <View className="flex-row items-center gap-3 mb-2">
                <Text className="text-3xl">{selectedCategory?.icon}</Text>
                <View className="flex-1">
                  <Text className="font-bold text-gray-800 text-lg">
                    {selectedCategory?.name}
                  </Text>
                  <Text className="text-sm text-gray-600">
                    Budget: KES {selectedCategory?.budgeted.toLocaleString()} |
                    Spent: KES {selectedCategory?.spent.toLocaleString()}
                  </Text>
                </View>
              </View>
              <Text className="text-sm text-gray-600">
                Remaining:{" "}
                <Text className="font-semibold">
                  KES{" "}
                  {selectedCategory &&
                    (
                      selectedCategory.budgeted - selectedCategory.spent
                    ).toLocaleString()}
                </Text>
              </Text>
            </View>

            {/* Amount Input */}
            <View className="mb-6">
              <Text className="text-sm text-gray-600 mb-2 font-medium">
                Amount
              </Text>
              <View className="relative">
                <Text className="absolute left-4 top-4 text-2xl text-gray-400">
                  KES
                </Text>
                <TextInput
                  value={paymentAmount}
                  onChangeText={setPaymentAmount}
                  placeholder="0.00"
                  keyboardType="numeric"
                  className="w-full p-4 pl-20 border-2 border-gray-200 rounded-xl text-3xl font-bold"
                />
              </View>
            </View>

            {/* Payment Method (only for M-Pesa) */}
            {paymentSource === "mpesa" && (
              <View className="mb-6">
                <Text className="text-sm text-gray-600 mb-2 font-medium">
                  Payment Method
                </Text>
                <View className="space-y-2">
                  {[
                    {
                      key: "paybill",
                      title: "Paybill",
                      desc: "Business number + account",
                    },
                    {
                      key: "till",
                      title: "Till Number",
                      desc: "Buy goods and services",
                    },
                    {
                      key: "pochi",
                      title: "Pochi la Biashara",
                      desc: "Mobile number",
                    },
                  ].map((method) => (
                    <TouchableOpacity
                      key={method.key}
                      onPress={() => {
                        setPaymentMethod(method.key);
                        if (method.key === "paybill") {
                          setMerchantName(
                            getMerchantName(paybillNumber, "paybill")
                          );
                        } else if (method.key === "till") {
                          setMerchantName(getMerchantName(tillNumber, "till"));
                        }
                      }}
                      className={`w-full p-4 rounded-xl border-2 flex-row justify-between items-center ${
                        paymentMethod === method.key
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200 bg-white"
                      }`}
                      activeOpacity={0.7}
                    >
                      <View>
                        <Text className="font-semibold text-gray-800">
                          {method.title}
                        </Text>
                        <Text className="text-sm text-gray-500">
                          {method.desc}
                        </Text>
                      </View>
                      {paymentMethod === method.key && (
                        <View className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <Check size={16} color="white" />
                        </View>
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Payment Details based on method */}
            {paymentSource === "mpesa" && (
              <View className="mb-6">
                {paymentMethod === "paybill" && (
                  <View className="space-y-4">
                    <View>
                      <Text className="text-sm text-gray-600 mb-2 font-medium">
                        Paybill Number
                      </Text>
                      <TextInput
                        value={paybillNumber}
                        onChangeText={(text) => {
                          setPaybillNumber(text);
                          setMerchantName(getMerchantName(text, "paybill"));
                        }}
                        placeholder="400200"
                        keyboardType="numeric"
                        className="w-full p-4 border-2 border-gray-200 rounded-xl"
                      />
                    </View>
                    <View>
                      <Text className="text-sm text-gray-600 mb-2 font-medium">
                        Account Number
                      </Text>
                      <TextInput
                        value={accountNumber}
                        onChangeText={setAccountNumber}
                        placeholder="Account number"
                        className="w-full p-4 border-2 border-gray-200 rounded-xl"
                      />
                    </View>
                    {merchantName && (
                      <View className="bg-green-50 p-3 rounded-xl">
                        <Text className="text-sm text-green-700 font-medium">
                          ✓ {merchantName}
                        </Text>
                      </View>
                    )}
                  </View>
                )}

                {paymentMethod === "till" && (
                  <View className="space-y-4">
                    <View>
                      <Text className="text-sm text-gray-600 mb-2 font-medium">
                        Till Number
                      </Text>
                      <TextInput
                        value={tillNumber}
                        onChangeText={(text) => {
                          setTillNumber(text);
                          setMerchantName(getMerchantName(text, "till"));
                        }}
                        placeholder="5133079"
                        keyboardType="numeric"
                        className="w-full p-4 border-2 border-gray-200 rounded-xl"
                      />
                    </View>
                    {merchantName && (
                      <View className="bg-green-50 p-3 rounded-xl">
                        <Text className="text-sm text-green-700 font-medium">
                          ✓ {merchantName}
                        </Text>
                      </View>
                    )}
                  </View>
                )}

                {paymentMethod === "pochi" && (
                  <View>
                    <Text className="text-sm text-gray-600 mb-2 font-medium">
                      Mobile Number
                    </Text>
                    <TextInput
                      value={pochiNumber}
                      onChangeText={setPochiNumber}
                      placeholder="0712 345 678"
                      keyboardType="phone-pad"
                      className="w-full p-4 border-2 border-gray-200 rounded-xl"
                    />
                  </View>
                )}
              </View>
            )}

            {/* Note */}
            <View className="mb-6">
              <Text className="text-sm text-gray-600 mb-2 font-medium">
                Note (Optional)
              </Text>
              <TextInput
                value={paymentNote}
                onChangeText={setPaymentNote}
                placeholder="Add a note about this payment..."
                multiline
                numberOfLines={3}
                className="w-full p-4 border-2 border-gray-200 rounded-xl"
                style={{ textAlignVertical: "top" }}
              />
            </View>

            {/* Payment Summary */}
            {paymentAmount && (
              <View className="bg-gray-50 rounded-2xl p-4 mb-6">
                <Text className="text-sm text-gray-600 mb-2">
                  Payment Summary
                </Text>
                <View className="space-y-2">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-gray-700">Amount:</Text>
                    <Text className="text-2xl font-bold text-gray-800">
                      KES {parseFloat(paymentAmount || "0").toLocaleString()}
                    </Text>
                  </View>
                  {paymentSource === "mpesa" && (
                    <View className="pt-2 border-t border-gray-200">
                      <Text className="text-sm text-gray-600 mb-1">
                        Payment Details:
                      </Text>
                      {paymentMethod === "paybill" && (
                        <View>
                          <Text className="text-sm text-gray-700">
                            Paybill: {paybillNumber}
                          </Text>
                          <Text className="text-sm text-gray-700">
                            Account: {accountNumber}
                          </Text>
                          {merchantName && (
                            <Text className="text-sm text-green-600 font-medium">
                              {merchantName}
                            </Text>
                          )}
                        </View>
                      )}
                      {paymentMethod === "till" && (
                        <View>
                          <Text className="text-sm text-gray-700">
                            Till: {tillNumber}
                          </Text>
                          {merchantName && (
                            <Text className="text-sm text-green-600 font-medium">
                              {merchantName}
                            </Text>
                          )}
                        </View>
                      )}
                      {paymentMethod === "pochi" && (
                        <Text className="text-sm text-gray-700">
                          Mobile: {pochiNumber}
                        </Text>
                      )}
                    </View>
                  )}
                </View>
              </View>
            )}
          </ScrollView>

          {/* Bottom Action */}
          <View className="p-6 bg-white border-t border-gray-200">
            <TouchableOpacity
              disabled={!paymentAmount}
              onPress={() => {
                // Handle payment
                setShowPaymentScreen(false);
                setSelectedCategory(null);
                setPaymentAmount("");
                setPaymentNote("");
              }}
              className={`w-full p-5 rounded-2xl ${
                paymentAmount
                  ? paymentSource === "mpesa"
                    ? "bg-green-500 shadow-lg"
                    : "bg-blue-500 shadow-lg"
                  : "bg-gray-200"
              }`}
              activeOpacity={paymentAmount ? 0.8 : 1}
            >
              <Text
                className={`text-lg font-bold text-center ${
                  paymentAmount ? "text-white" : "text-gray-400"
                }`}
              >
                {paymentSource === "mpesa"
                  ? "Send M-Pesa Payment"
                  : "Record Payment"}
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>

      {/* General Payment Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={showGeneralPayment}
        onRequestClose={() => setShowGeneralPayment(false)}
      >
        <SafeAreaView className="flex-1 bg-white">
          <StatusBar barStyle="dark-content" backgroundColor="white" />

          {/* Header */}
          <View className="bg-white px-6 py-4 shadow-sm flex-row justify-between items-center">
            <TouchableOpacity
              onPress={() => {
                setShowGeneralPayment(false);
                setSelectedCategories([]);
                setCategoryAmounts({});
              }}
              activeOpacity={0.7}
            >
              <Text className="text-blue-500 font-semibold">Cancel</Text>
            </TouchableOpacity>
            <Text className="text-lg font-bold text-gray-800">
              Allocate Payment
            </Text>
            <TouchableOpacity
              disabled={
                selectedCategories.length === 0 ||
                getTotalSelectedAmount() === 0
              }
              onPress={() => {
                // Handle payment allocation
                setShowGeneralPayment(false);
                setSelectedCategories([]);
                setCategoryAmounts({});
              }}
              activeOpacity={0.7}
            >
              <Text
                className={`font-semibold ${
                  selectedCategories.length > 0 && getTotalSelectedAmount() > 0
                    ? "text-blue-500"
                    : "text-gray-300"
                }`}
              >
                Done
              </Text>
            </TouchableOpacity>
          </View>

          {/* Total Amount Summary */}
          <View className="bg-gradient-to-br from-blue-500 to-blue-600 px-6 py-5">
            <Text className="text-sm text-white opacity-90 mb-1">
              Total Payment Amount
            </Text>
            <Text className="text-4xl font-bold text-white">
              KES {getTotalSelectedAmount().toLocaleString()}
            </Text>
            <Text className="text-sm text-white opacity-80 mt-1">
              {selectedCategories.length}{" "}
              {selectedCategories.length === 1 ? "category" : "categories"}{" "}
              selected
            </Text>
          </View>

          {/* Content */}
          <ScrollView
            className="flex-1 px-6 py-6"
            showsVerticalScrollIndicator={false}
          >
            <Text className="text-sm text-gray-600 mb-4">
              Select categories and enter amounts to allocate your payment
            </Text>

            {/* All Categories */}
            <View className="space-y-3">
              {[...fixedExpenses, ...variableExpenses].map((expense, idx) => {
                const isSelected = selectedCategories.find(
                  (c) => c.name === expense.name
                );
                const amount = categoryAmounts[expense.name] || "";

                return (
                  <View
                    key={idx}
                    className={`bg-white rounded-2xl p-4 border-2 ${
                      isSelected
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200"
                    }`}
                  >
                    <View className="flex-row items-center gap-3 mb-2">
                      <TouchableOpacity
                        onPress={() => handleCategoryToggle(expense)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          isSelected
                            ? "bg-blue-500 border-blue-500"
                            : "border-gray-300 bg-white"
                        }`}
                        activeOpacity={0.7}
                      >
                        {isSelected && <Check size={16} color="white" />}
                      </TouchableOpacity>
                      <Text className="text-xl">{expense.icon}</Text>
                      <View className="flex-1">
                        <Text className="font-semibold text-gray-800">
                          {expense.name}
                        </Text>
                        <Text className="text-xs text-gray-500">
                          Budget: {expense.budgeted.toLocaleString()} | Spent:{" "}
                          {expense.spent.toLocaleString()}
                        </Text>
                      </View>
                    </View>

                    {isSelected && (
                      <View className="mt-3 pl-9">
                        <TextInput
                          value={amount.toString()}
                          onChangeText={(value) =>
                            handleCategoryAmountChange(expense.name, value)
                          }
                          placeholder="Enter amount"
                          keyboardType="numeric"
                          className="w-full p-3 border border-gray-200 rounded-xl text-lg font-semibold"
                        />
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Invite Partner Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showInviteModal}
        onRequestClose={() => setShowInviteModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-center items-center p-6">
          <View className="bg-white w-full max-w-md rounded-3xl p-6">
            <View className="flex-row justify-between items-center mb-6">
              <View className="flex-row items-center gap-3">
                <View className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users size={24} color="#7c3aed" />
                </View>
                <View>
                  <Text className="text-xl font-bold text-gray-800">
                    Invite Partner
                  </Text>
                  <Text className="text-sm text-gray-500">
                    Share your budget
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                onPress={() => setShowInviteModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                activeOpacity={0.7}
              >
                <X size={18} color="#6b7280" />
              </TouchableOpacity>
            </View>

            <View className="mb-4">
              <Text className="text-sm text-gray-600 mb-2 font-medium">
                Email Address
              </Text>
              <View className="relative">
                <TextInput
                  value={inviteEmail}
                  onChangeText={setInviteEmail}
                  placeholder="partner@example.com"
                  keyboardType="email-address"
                  className="w-full p-4 pl-12 border border-gray-200 rounded-xl"
                />
                <Mail
                  size={20}
                  color="#9ca3af"
                  style={{ position: "absolute", left: 16, top: 16 }}
                />
              </View>
            </View>

            <View className="mb-6">
              <Text className="text-sm text-gray-600 mb-3 font-medium">
                Access Level
              </Text>
              <View className="space-y-2">
                {[
                  {
                    key: "view",
                    title: "View Only",
                    desc: "Can see the budget but not edit",
                  },
                  {
                    key: "edit",
                    title: "Can Edit",
                    desc: "Can view and add expenses",
                  },
                  {
                    key: "admin",
                    title: "Full Access",
                    desc: "Can edit budget and manage settings",
                  },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.key}
                    onPress={() => setInvitePermission(option.key)}
                    className={`w-full p-4 rounded-xl border-2 flex-row justify-between items-center ${
                      invitePermission === option.key
                        ? "border-purple-500 bg-purple-50"
                        : "border-gray-200 bg-white"
                    }`}
                    activeOpacity={0.7}
                  >
                    <View>
                      <Text className="font-semibold text-gray-800">
                        {option.title}
                      </Text>
                      <Text className="text-sm text-gray-500">
                        {option.desc}
                      </Text>
                    </View>
                    {invitePermission === option.key && (
                      <View className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                        <Check size={16} color="white" />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setShowInviteModal(false)}
                className="flex-1 p-4 border border-gray-300 rounded-xl"
                activeOpacity={0.7}
              >
                <Text className="font-semibold text-gray-700 text-center">
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleInvite}
                disabled={!inviteEmail}
                className={`flex-1 p-4 rounded-xl ${
                  inviteEmail ? "bg-purple-600" : "bg-gray-300"
                }`}
                activeOpacity={inviteEmail ? 0.8 : 1}
              >
                <Text
                  className={`font-semibold text-center ${
                    inviteEmail ? "text-white" : "text-gray-400"
                  }`}
                >
                  Send Invite
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Category Details Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={!!selectedCategory && !showPaymentScreen}
        onRequestClose={() => setSelectedCategory(null)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl p-6">
            <View className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></View>
            <View className="flex-row items-center gap-3 mb-6">
              <Text className="text-3xl">{selectedCategory?.icon}</Text>
              <View>
                <Text className="text-xl font-bold">
                  {selectedCategory?.name}
                </Text>
                <Text className="text-sm text-gray-500">
                  View expense details
                </Text>
              </View>
            </View>

            <View className="bg-gray-50 rounded-2xl p-4 space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Budgeted:</Text>
                <Text className="font-semibold">
                  KES {selectedCategory?.budgeted.toLocaleString()}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Spent:</Text>
                <Text className="font-semibold">
                  KES {selectedCategory?.spent.toLocaleString()}
                </Text>
              </View>
              <View className="flex-row justify-between pt-2 border-t border-gray-200">
                <Text className="text-gray-600">Remaining:</Text>
                <Text
                  className={`font-bold ${
                    selectedCategory &&
                    selectedCategory.budgeted - selectedCategory.spent > 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  KES{" "}
                  {selectedCategory &&
                    (
                      selectedCategory.budgeted - selectedCategory.spent
                    ).toLocaleString()}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => setSelectedCategory(null)}
              className="w-full p-4 mt-6"
              activeOpacity={0.7}
            >
              <Text className="text-gray-600 font-semibold text-center">
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default BudgetApp;
