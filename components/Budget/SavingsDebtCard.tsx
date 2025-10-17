import { ChevronDown, ChevronUp, Edit2, Trash2 } from "lucide-react-native";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

interface PaymentRecord {
  id: string;
  amount: number;
  note: string;
  timestamp: string;
  method?: string;
}

interface Expense {
  name: string;
  budgeted: number;
  spent: number;
  icon: string;
}

interface SavingsDebt {
  name: string;
  amount: number;
  spent?: number;
  icon: string;
  payments?: PaymentRecord[];
}

interface SavingsDebtCardProps {
  item: SavingsDebt;
  type: "savings" | "debts";
  editingItems: Set<string>;
  toggleEdit: (itemName: string) => void;
  updateItem: (
    oldName: string,
    newData: SavingsDebt,
    type: "savings" | "debts"
  ) => void;
  handleDelete: (item: SavingsDebt, type: "savings" | "debts") => void;
  setPaymentCategory: (category: Expense) => void;
  setShowPaymentOptions: (show: boolean) => void;
  setCategoryType: (type: string) => void;
}

function SavingsDebtCard({
  item,
  type,
  editingItems,
  toggleEdit,
  updateItem,
  handleDelete,
  setPaymentCategory,
  setShowPaymentOptions,
  setCategoryType,
}: SavingsDebtCardProps) {
  const isEditing = editingItems.has(item.name);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showActionMenu, setShowActionMenu] = useState(false);

  const [editName, setEditName] = useState(item.name);
  const [editIcon, setEditIcon] = useState(item.icon);
  const [editAmount, setEditAmount] = useState(item.amount.toString());
  const [editSpent, setEditSpent] = useState((item.spent || 0).toString());

  const spent = item.spent || 0;
  const percentage = item.amount > 0 ? (spent / item.amount) * 100 : 0;
  const remaining = item.amount - spent;

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const saveChanges = () => {
    const newItem: SavingsDebt = {
      name: editName,
      icon: editIcon,
      amount: parseFloat(editAmount) || 0,
      spent: parseFloat(editSpent) || 0,
      payments: item.payments || [],
    };
    updateItem(item.id, newItem, type);
  };

  if (isEditing) {
    return (
      <View className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-3">
        <View className="space-y-3">
          <View className="flex-row gap-2">
            <TextInput
              value={editIcon}
              onChangeText={setEditIcon}
              className="w-12 h-12 border border-gray-200 rounded-lg text-center text-xl"
              placeholder="🏦"
            />
            <TextInput
              value={editName}
              onChangeText={setEditName}
              className="flex-1 p-3 border border-gray-200 rounded-lg"
              placeholder="Item name"
            />
          </View>
          <View className="flex-row gap-2">
            <View className="flex-1">
              <Text className="text-xs text-gray-600 mb-1">
                {type === "debts" ? "Total Debt" : "Target Amount"}
              </Text>
              <TextInput
                value={editAmount}
                onChangeText={setEditAmount}
                keyboardType="numeric"
                className="p-3 border border-gray-200 rounded-lg"
                placeholder="0"
              />
            </View>
            <View className="flex-1">
              <Text className="text-xs text-gray-600 mb-1">
                {type === "debts" ? "Paid" : "Current"}
              </Text>
              <TextInput
                value={editSpent}
                onChangeText={setEditSpent}
                keyboardType="numeric"
                className="p-3 border border-gray-200 rounded-lg"
                placeholder="0"
              />
            </View>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={() => toggleEdit(item.name)}
              className="flex-1 p-3 border border-gray-300 rounded-lg"
              activeOpacity={0.7}
            >
              <Text className="text-center text-gray-600">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={saveChanges}
              className="flex-1 p-3 bg-blue-500 rounded-lg"
              activeOpacity={0.8}
            >
              <Text className="text-center text-white font-semibold">Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => {
        const expenseItem: Expense = {
          id: item.id,
          name: item.name,
          icon: item.icon,
          budgeted: item.amount,
          spent: spent,
        };
        setPaymentCategory(expenseItem);
        setCategoryType(type);
        setShowPaymentOptions(true);
      }}
      // className="bg-white rounded-2xl p-4 mb-3 "
      className="rounded-2xl p-4 mb-3"
      activeOpacity={0.7}
    >
      {/* Header */}
      <View className="flex-row justify-between items-center mb-2">
        <View className="flex-row items-center gap-3 flex-1">
          <Text className="text-2xl">{item.icon}</Text>
          <View className="flex-1">
            <View className="flex-row items-center justify-between">
              <Text className="font-semibold text-gray-800 flex-1">
                {item.name}
              </Text>
            </View>
            <Text className="text-xs text-gray-500">
              {type === "debts" ? "Paid" : "Saved"}: KES{" "}
              {spent.toLocaleString()} of {item.amount.toLocaleString()}
            </Text>
          </View>
        </View>
        <View className="flex-row items-center gap-3">
          {item.payments && item.payments.length > 0 && (
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              activeOpacity={0.7}
            >
              {isExpanded ? (
                <ChevronUp size={16} color="#6b7280" />
              ) : (
                <ChevronDown size={16} color="#6b7280" />
              )}
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              const expenseItem: Expense = {
                id: item.id,
                name: item.name,
                icon: item.icon,
                budgeted: item.amount,
                spent: spent,
              };
              setPaymentCategory(expenseItem);
              setCategoryType(type);
              setShowPaymentOptions(true);
            }}
            className="px-3 py-2 bg-blue-500 rounded-full shadow-md"
            activeOpacity={0.8}
          >
            <Text className="text-white text-xs font-semibold">Pay</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              setShowActionMenu(!showActionMenu);
            }}
            className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            activeOpacity={0.7}
          >
            <Text className="text-gray-600 text-lg font-bold">⋮</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Progress Bar */}
      <View className="w-full bg-gray-200 rounded-full h-2 overflow-hidden mb-2">
        <View
          className={`h-full ${
            type === "debts"
              ? percentage > 80
                ? "bg-green-500"
                : percentage > 50
                  ? "bg-yellow-500"
                  : "bg-red-500"
              : percentage > 80
                ? "bg-green-500"
                : percentage > 50
                  ? "bg-yellow-500"
                  : "bg-gray-500"
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </View>

      {/* Action Menu - Minimal Style */}
      {showActionMenu && (
        <View className="mb-2 flex-row items-center justify-end gap-2">
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              setShowActionMenu(false);
              toggleEdit(item.name);
            }}
            className="flex-row items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50"
            activeOpacity={0.7}
          >
            <Edit2 size={14} color="#3b82f6" />
            <Text className="text-blue-600 text-xs font-medium">Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              setShowActionMenu(false);
              handleDelete(item, type);
            }}
            className="flex-row items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50"
            activeOpacity={0.7}
          >
            <Trash2 size={14} color="#dc2626" />
            <Text className="text-red-600 text-xs font-medium">Delete</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Payment History */}
      {isExpanded && item.payments && item.payments.length > 0 && (
        <View className="mt-3 pt-3 border-t border-gray-200">
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            {type === "debts" ? "Payment" : "Contribution"} History (
            {item.payments.length})
          </Text>
          <View className="space-y-2">
            {item.payments
              .slice()
              .reverse()
              .map((payment) => (
                <View
                  key={payment.id}
                  className="flex-row justify-between items-center bg-gray-50 rounded-lg p-3"
                >
                  <View className="flex-1">
                    <Text className="text-sm font-medium text-gray-800">
                      KES {payment.amount.toLocaleString()}
                    </Text>
                    <Text className="text-xs text-gray-500 mt-1">
                      {payment.note}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-xs text-gray-500">
                      {formatDate(payment.timestamp)}
                    </Text>
                    {payment.method && (
                      <Text className="text-xs text-blue-600 capitalize">
                        {payment.method}
                      </Text>
                    )}
                  </View>
                </View>
              ))}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

export default SavingsDebtCard;
