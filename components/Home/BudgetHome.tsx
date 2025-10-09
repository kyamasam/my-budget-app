import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import { PieChart, Plus, TrendingUp, Wallet } from "lucide-react-native";
import React from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function BudgetHomeComponent() {
  const router = useRouter();
  const { user, logout } = useAuth();

  // Budget data from your spreadsheet converted to KES
  const monthlyBudget = {
    totalIncome: 218600, // Your total income from the spreadsheet
    totalExpenses: 117200, // Current spent amount
    categories: {
      tithe: { budgeted: 21860, spent: 19000, icon: "🙏" },
      rent: { budgeted: 24000, spent: 30000, icon: "🏠" },
      transport: { budgeted: 17000, spent: 3000, icon: "🚗" },
      groceries: { budgeted: 6000, spent: 7000, icon: "🛒" },
      utilities: { budgeted: 5700, spent: 5900, icon: "⚡" },
      phone: { budgeted: 2000, spent: 1000, icon: "📱" },
      training: { budgeted: 20000, spent: 0, icon: "📚" },
      land: { budgeted: 30000, spent: 30000, icon: "🌍" },
      other: { budgeted: 10000, spent: 5300, icon: "💰" },
    },
  };

  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  const remainingBudget =
    monthlyBudget.totalIncome - monthlyBudget.totalExpenses;
  const budgetPercentage =
    (monthlyBudget.totalExpenses / monthlyBudget.totalIncome) * 100;

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
      },
    ]);
  };

  const quickStats = [
    {
      title: "Balance",
      amount: monthlyBudget.totalExpenses,
      color: "bg-red-500",
      icon: PieChart,
      textColor: "text-red-600",
    },
    {
      title: "Remaining",
      amount: remainingBudget,
      color: remainingBudget >= 0 ? "bg-blue-500" : "bg-orange-500",
      icon: Wallet,
      textColor: remainingBudget >= 0 ? "text-blue-600" : "text-orange-600",
    },
    {
      title: "Total Income",
      amount: monthlyBudget.totalIncome,
      color: "bg-green-500",
      icon: TrendingUp,
      textColor: "text-green-600",
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View className="bg-white px-4 pt-4 pb-4 shadow-sm">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-2xl font-bold text-gray-800">
              Welcome Back
            </Text>
            <Text className="text-gray-600">{user?.name || "Budget User"}</Text>
          </View>
          <TouchableOpacity onPress={handleLogout} className="p-2">
            <Text className="text-blue-600 font-medium">Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-4 py-6"
        showsVerticalScrollIndicator={false}
      >
        {/* Monthly Overview Card */}
        <View className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-6 mb-6 shadow-lg">
          <Text className="text-white text-sm opacity-90 mb-1">
            October 2025 Budget
          </Text>
          <Text className="text-white text-3xl font-bold mb-2">
            {formatCurrency(remainingBudget)}
          </Text>
          <Text className="text-white text-sm opacity-80">
            Available to spend
          </Text>

          {/* Progress indicator */}
          <View className="mt-4">
            <View className="flex-row justify-between mb-2">
              <Text className="text-white text-sm opacity-90">Budget Used</Text>
              <Text className="text-white text-sm opacity-90">
                {budgetPercentage.toFixed(1)}%
              </Text>
            </View>
            <View className="h-2 bg-white bg-opacity-20 rounded-full overflow-hidden">
              <View
                className="h-full bg-white rounded-full"
                style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
              />
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="flex-row gap-3 mb-6">
          {quickStats.map((stat, index) => (
            <View
              key={index}
              className="flex-1 bg-white rounded-2xl p-4 shadow-sm"
            >
              <View
                className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center mb-3`}
              >
                <stat.icon size={20} color="white" />
              </View>
              <Text className="text-xs text-gray-500 mb-1">{stat.title}</Text>
              <Text className={`text-lg font-bold ${stat.textColor}`}>
                {formatCurrency(stat.amount).replace("KES ", "")}
              </Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View className="flex-row gap-3 mb-6">
          <TouchableOpacity
            className="flex-1 bg-blue-600 rounded-2xl p-4 shadow-lg"
            onPress={() => router.push("/(tabs)/budgets")}
            activeOpacity={0.8}
          >
            <View className="flex-row items-center justify-center gap-2">
              <Wallet size={20} color="white" />
              <Text className="text-white font-semibold">View Budget</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-1 bg-green-600 rounded-2xl p-4 shadow-lg"
            onPress={() => router.push("/(tabs)/spend")}
            activeOpacity={0.8}
          >
            <View className="flex-row items-center justify-center gap-2">
              <Plus size={20} color="white" />
              <Text className="text-white font-semibold">Track Spending</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Top Categories This Month */}
        <View className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Top Categories This Month
          </Text>

          <View className="space-y-4">
            {Object.entries(monthlyBudget.categories)
              .sort(([, a], [, b]) => b.spent - a.spent)
              .slice(0, 5)
              .map(([category, data]) => {
                const percentage =
                  data.budgeted > 0 ? (data.spent / data.budgeted) * 100 : 0;
                const isOverBudget =
                  data.spent > data.budgeted && data.budgeted > 0;

                return (
                  <View key={category} className="space-y-2">
                    <View className="flex-row justify-between items-center">
                      <View className="flex-row items-center gap-2">
                        <Text className="text-lg">{data.icon}</Text>
                        <Text className="font-medium text-gray-800 capitalize">
                          {category}
                        </Text>
                      </View>
                      <Text
                        className={`text-sm font-semibold ${
                          isOverBudget ? "text-red-600" : "text-gray-600"
                        }`}
                      >
                        {formatCurrency(data.spent)}
                      </Text>
                    </View>

                    <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <View
                        className={`h-full rounded-full ${
                          percentage > 100
                            ? "bg-red-500"
                            : percentage > 80
                            ? "bg-orange-500"
                            : "bg-green-500"
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </View>

                    <View className="flex-row justify-between">
                      <Text className="text-xs text-gray-500">
                        {percentage.toFixed(1)}% of budget
                      </Text>
                      <Text className="text-xs text-gray-500">
                        {formatCurrency(data.budgeted)} budgeted
                      </Text>
                    </View>
                  </View>
                );
              })}
          </View>
        </View>

        {/* Monthly Summary */}
        <View className="bg-white rounded-2xl p-6 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Monthly Summary
          </Text>

          <View className="space-y-3">
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Incomeadsada</Text>
              <Text className="font-semibold text-green-600">
                {formatCurrency(monthlyBudget.totalIncome)}
              </Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-gray-600">Balance</Text>
              <Text className="font-semibold text-red-600">
                {formatCurrency(monthlyBudget.totalExpenses)}
              </Text>
            </View>

            <View className="flex-row justify-between border-t border-gray-200 pt-3">
              <Text className="font-semibold text-gray-800">Remaining</Text>
              <Text
                className={`font-bold ${
                  remainingBudget >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {formatCurrency(remainingBudget)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
