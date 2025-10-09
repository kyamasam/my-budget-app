import { ChevronRight, CreditCard, Wallet } from "lucide-react-native";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface SavingsDebt {
  name: string;
  amount: number;
  icon: string;
}

export default function SpendTab() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 9, 1)); // October 2025

  // Sample data
  const incomeData = {
    income1: 199000,
    income2: 19600,
    otherIncome: 0,
    total: 218600,
  };

  const debts: SavingsDebt[] = [
    { name: "Debt 1 - Sacco", amount: 42000, icon: "💳" },
    { name: "Debt 2 - KCB", amount: 18725, icon: "💳" },
    { name: "Debt 3 - Dad", amount: 33000, icon: "👨" },
    { name: "Debt 4 - Dad", amount: 30000, icon: "💳" },
  ];

  const totalSpent = 52000 + 65200;
  const remaining = incomeData.total - totalSpent;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View className="bg-white px-6 py-4 shadow-sm">
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-2xl font-bold text-gray-800">My Spend</Text>
            <Text className="text-sm text-gray-600 font-medium">
              October {currentMonth.getFullYear()}
            </Text>
          </View>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        className="flex-1 px-4 pt-4 pb-24"
        showsVerticalScrollIndicator={false}
      >
        {/* Available Balance Card */}
        <View className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl p-6 mb-6 shadow-lg">
          <Text className="text-sm text-white opacity-90 mb-1">
            Available Balance
          </Text>
          <Text className="text-4xl font-bold text-white mb-2">
            KES {remaining.toLocaleString()}
          </Text>
          <Text className="text-sm text-white opacity-80">October 2025</Text>
        </View>

        {/* Payment Sources */}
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
                <Text className="font-semibold text-gray-800">
                  Main Account
                </Text>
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
                <Text className="font-semibold text-gray-800">
                  Savings - MMF
                </Text>
                <Text className="text-sm text-gray-500">Money market fund</Text>
              </View>
            </View>
            <ChevronRight color="#9ca3af" size={20} />
          </TouchableOpacity>
        </View>

        {/* Debts Section */}
        <Text className="text-lg font-bold text-gray-800 mb-3 px-1">
          Outstanding Debts
        </Text>
        <View className="space-y-3">
          {debts.map((debt, idx) => (
            <View key={idx} className="bg-white rounded-2xl p-4 shadow-sm">
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="font-semibold text-gray-800">
                    {debt.name}
                  </Text>
                  <Text className="text-sm text-gray-500">
                    Outstanding balance
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="font-bold text-red-600">
                    KES {debt.amount.toLocaleString()}
                  </Text>
                  <TouchableOpacity className="mt-2 px-3 py-1 bg-red-100 rounded-full">
                    <Text className="text-red-600 text-xs font-semibold">
                      Pay Now
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Transactions */}
        <Text className="text-lg font-bold text-gray-800 mb-3 px-1 mt-6">
          Recent Transactions
        </Text>
        <View className="space-y-3">
          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Text className="text-lg">🙏</Text>
                </View>
                <View>
                  <Text className="font-semibold text-gray-800">Tithe</Text>
                  <Text className="text-sm text-gray-500">Oct 15, 2025</Text>
                </View>
              </View>
              <Text className="font-bold text-green-600">-KES 19,000</Text>
            </View>
          </View>

          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Text className="text-lg">🏠</Text>
                </View>
                <View>
                  <Text className="font-semibold text-gray-800">Rent</Text>
                  <Text className="text-sm text-gray-500">Oct 1, 2025</Text>
                </View>
              </View>
              <Text className="font-bold text-red-600">-KES 30,000</Text>
            </View>
          </View>

          <View className="bg-white rounded-2xl p-4 shadow-sm">
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Text className="text-lg">🛒</Text>
                </View>
                <View>
                  <Text className="font-semibold text-gray-800">
                    Shopping & Groceries
                  </Text>
                  <Text className="text-sm text-gray-500">Oct 12, 2025</Text>
                </View>
              </View>
              <Text className="font-bold text-red-600">-KES 7,000</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
