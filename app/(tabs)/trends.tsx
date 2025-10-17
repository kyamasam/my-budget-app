import { useBudgetStore } from "@/store/budgetStore";
import React, { useState } from "react";
import {
  Dimensions,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Path, Rect } from "react-native-svg";

const { width: screenWidth } = Dimensions.get("window");

export default function TrendsTab() {
  const {
    getTotalIncome,
    getTotalSpent,
    getRemaining,
    fixedExpenses,
    variableExpenses,
    savings,
    debts,
    getTotalSavings,
    getTotalDebts,
    getFixedExpensesStats,
    getVariableExpensesStats,
  } = useBudgetStore();

  const [showGeneralPie, setShowGeneralPie] = useState(true);
  const [showPlansPie, setShowPlansPie] = useState(true);

  const totalIncome = getTotalIncome();
  const totalSpent = getTotalSpent();
  const remaining = getRemaining();
  const totalSavings = getTotalSavings();
  const totalDebts = getTotalDebts();
  const fixedStats = getFixedExpensesStats();
  const variableStats = getVariableExpensesStats();

  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  // Custom Simple Pie Chart Component
  const SimplePieChart = ({
    data,
    centerX = 100,
    centerY = 100,
    radius = 80,
  }) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = 0;

    return (
      <Svg height="200" width="200" viewBox="0 0 200 200">
        {data.map((item, index) => {
          const percentage = item.value / total;
          const angle = percentage * 2 * Math.PI;

          const x1 = centerX + radius * Math.cos(currentAngle);
          const y1 = centerY + radius * Math.sin(currentAngle);
          const x2 = centerX + radius * Math.cos(currentAngle + angle);
          const y2 = centerY + radius * Math.sin(currentAngle + angle);

          const largeArc = angle > Math.PI ? 1 : 0;

          const pathData = [
            `M ${centerX} ${centerY}`,
            `L ${x1} ${y1}`,
            `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
            "Z",
          ].join(" ");

          currentAngle += angle;

          return (
            <Path
              key={index}
              d={pathData}
              fill={item.color}
              stroke="#fff"
              strokeWidth="2"
            />
          );
        })}
        <Circle
          cx={centerX}
          cy={centerY}
          r="30"
          fill="#fff"
          stroke="#E5E7EB"
          strokeWidth="1"
        />
      </Svg>
    );
  };

  // Custom Bar Chart Component
  const SimpleBarChart = ({ data, height = 120 }) => {
    const maxValue = Math.max(...data.map((item) => item.value));
    const barWidth = 40;
    const barSpacing = 20;
    const chartWidth = data.length * (barWidth + barSpacing) - barSpacing;

    return (
      <Svg
        height={height + 20}
        width={chartWidth}
        viewBox={`0 0 ${chartWidth} ${height + 20}`}
      >
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * height;
          const x = index * (barWidth + barSpacing);
          const y = height - barHeight;

          return (
            <Rect
              key={index}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill={item.color}
              rx="4"
            />
          );
        })}
      </Svg>
    );
  };

  // General breakdown data from store
  const generalBreakdownData = [
    { value: totalDebts, color: "#EF4444", label: "Debt" },
    { value: fixedStats.spent, color: "#3B82F6", label: "Fixed Expenses" },
    {
      value: variableStats.spent,
      color: "#F59E0B",
      label: "Variable Expenses",
    },
    { value: totalSavings, color: "#10B981", label: "Savings" },
  ].filter((item) => item.value > 0);

  // All plans breakdown data from store
  const allPlansData = [
    ...fixedExpenses.map((expense) => ({
      value: expense.spent,
      color: "#3B82F6",
      label: expense.name,
    })),
    ...variableExpenses.map((expense) => ({
      value: expense.spent,
      color: "#F59E0B",
      label: expense.name,
    })),
    ...savings.map((saving) => ({
      value: saving.amount,
      color: "#10B981",
      label: saving.name,
    })),
    ...debts.map((debt) => ({
      value: debt.amount,
      color: "#EF4444",
      label: debt.name,
    })),
  ].filter((item) => item.value > 0);

  // Bar chart data from store
  const barChartData = [
    { value: fixedStats.spent, label: "Fixed", color: "#3B82F6" },
    { value: variableStats.spent, label: "Variable", color: "#F59E0B" },
    { value: totalSavings, label: "Savings", color: "#10B981" },
    { value: totalDebts, label: "Debt", color: "#EF4444" },
  ].filter((item) => item.value > 0);

  return (
    <SafeAreaView className="flex-1 bg-app-surface">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        className="flex-1 px-4 pt-6 pb-24"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-app-text-primary mb-2">
            Financial Summary
          </Text>
        </View>

        {/* Total Performance Card */}
        <View className="bg-white rounded-2xl p-6 mb-6  border border-app-border">
          <View className="flex-row items-center mb-4">
            <View className="w-10 h-10 bg-app-primary-100 rounded-full items-center justify-center mr-3">
              <Text className="text-xl">📊</Text>
            </View>
            <Text className="text-lg font-semibold text-app-text-primary">
              Total Performance
            </Text>
          </View>

          <View className="mb-4">
            <Text className="text-2xl font-bold text-app-text-primary">
              {formatCurrency(totalSpent)} / {formatCurrency(totalIncome)}
            </Text>
            <Text
              className={`text-sm mt-1 ${remaining >= 0 ? "text-app-success" : "text-app-danger"}`}
            >
              {formatCurrency(Math.abs(remaining))}{" "}
              {remaining >= 0 ? "remaining" : "over budget"}
            </Text>
          </View>
        </View>

        {/* General Breakdown */}
        <View className="bg-white rounded-2xl p-6 mb-6  border border-app-border">
          <Text className="text-lg font-semibold text-app-warning mb-4">
            General Breakdown
          </Text>

          {/* Pie/Bar Toggle Buttons */}
          <View className="flex-row mb-4">
            <View className="bg-app-gray-100 rounded-lg p-1 flex-row">
              <TouchableOpacity
                onPress={() => setShowGeneralPie(true)}
                className={`rounded-md px-4 py-2 mr-1 ${showGeneralPie ? "bg-white" : "bg-transparent"}`}
              >
                <Text
                  className={`text-sm font-medium ${showGeneralPie ? "text-app-text-primary" : "text-app-text-secondary"}`}
                >
                  Pie
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setShowGeneralPie(false)}
                className={`rounded-md px-4 py-2 ${!showGeneralPie ? "bg-white" : "bg-transparent"}`}
              >
                <Text
                  className={`text-sm font-medium ${!showGeneralPie ? "text-app-text-primary" : "text-app-text-secondary"}`}
                >
                  Bar
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Chart Display */}
          {generalBreakdownData.length > 0 && (
            <View className="items-center mb-4">
              {showGeneralPie ? (
                <SimplePieChart data={generalBreakdownData} />
              ) : (
                <SimpleBarChart data={generalBreakdownData} />
              )}

              {/* Legend */}
              <View className="mt-4 w-full">
                <View className="flex-row flex-wrap justify-between">
                  {generalBreakdownData.map((item, index) => (
                    <View
                      key={index}
                      className="flex-row items-center mb-2 w-1/2"
                    >
                      <View
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: item.color }}
                      />
                      <Text className="text-sm text-app-text-secondary">
                        {formatCurrency(item.value)} {item.label}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          )}
        </View>

        {/* All Plans Breakdown */}
        <View className="bg-white rounded-2xl p-6 mb-6  border border-app-border">
          <Text className="text-lg font-semibold text-app-warning mb-4">
            All Plans Breakdown
          </Text>

          {/* Pie/Bar Toggle Buttons */}
          <View className="flex-row mb-4">
            <View className="bg-app-gray-100 rounded-lg p-1 flex-row">
              <TouchableOpacity
                onPress={() => setShowPlansPie(true)}
                className={`rounded-md px-4 py-2 mr-1 ${showPlansPie ? "bg-white" : "bg-transparent"}`}
              >
                <Text
                  className={`text-sm font-medium ${showPlansPie ? "text-app-text-primary" : "text-app-text-secondary"}`}
                >
                  Pie
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setShowPlansPie(false)}
                className={`rounded-md px-4 py-2 ${!showPlansPie ? "bg-white" : "bg-transparent"}`}
              >
                <Text
                  className={`text-sm font-medium ${!showPlansPie ? "text-app-text-primary" : "text-app-text-secondary"}`}
                >
                  Bar
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Chart Display */}
          {allPlansData.length > 0 && (
            <View className="items-center mb-4">
              {showPlansPie ? (
                <SimplePieChart data={allPlansData} />
              ) : (
                <SimpleBarChart data={allPlansData} />
              )}

              {/* Legend */}
              <View className="mt-4 w-full">
                <View className="flex-row flex-wrap justify-between">
                  {allPlansData.slice(0, 6).map((item, index) => (
                    <View
                      key={index}
                      className="flex-row items-center mb-2 w-1/2"
                    >
                      <View
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: item.color }}
                      />
                      <Text className="text-sm text-app-text-secondary">
                        {item.label} {formatCurrency(item.value)}
                      </Text>
                    </View>
                  ))}
                  {allPlansData.length > 6 && (
                    <View className="flex-row items-center mb-2 w-1/2">
                      <View className="w-3 h-3 bg-gray-400 rounded-full mr-2" />
                      <Text className="text-sm text-app-text-secondary">
                        +{allPlansData.length - 6} more
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Bar Chart Section */}
        <View className="bg-white rounded-2xl p-6  border border-app-border">
          <Text className="text-lg font-semibold text-app-warning mb-4">
            Spending Overview
          </Text>
          {barChartData.length > 0 && (
            <View className="items-center">
              <SimpleBarChart data={barChartData} height={140} />

              {/* Bar Chart Labels */}
              <View className="flex-row justify-around mt-4 w-full">
                {barChartData.map((item, index) => (
                  <View key={index} className="items-center flex-1">
                    <Text className="text-xs text-app-text-secondary">
                      {item.label}
                    </Text>
                    <Text className="text-xs font-medium text-app-text-primary">
                      {formatCurrency(item.value)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
