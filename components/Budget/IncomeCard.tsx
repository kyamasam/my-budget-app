import { useBudgetStore } from "@/store/budgetStore";
import { Edit2, Trash2 } from "lucide-react-native";
import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

interface Income {
  name: string;
  amount: number;
  icon: string;
}

interface IncomeCardProps {
  item: Income;
  editingItems: Set<string>;
  toggleEdit: (itemName: string) => void;
}

function IncomeCard({ item, editingItems, toggleEdit }: IncomeCardProps) {
  const { updateIncome, deleteIncome } = useBudgetStore();
  const isEditing = editingItems.has(item.name);
  const [editName, setEditName] = useState(item.name);
  const [editIcon, setEditIcon] = useState(item.icon);
  const [editAmount, setEditAmount] = useState(item.amount.toString());

  const saveChanges = () => {
    const amount = parseFloat(editAmount);

    if (!editName.trim()) {
      Alert.alert("Error", "Income name cannot be empty");
      return;
    }

    if (isNaN(amount) || amount < 0) {
      Alert.alert("Error", "Please enter a valid amount");
      return;
    }

    const newItem: Income = {
      name: editName.trim(),
      icon: editIcon || "💼",
      amount: amount,
    };

    updateIncome(item.id, newItem);
    toggleEdit(item.name);
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Income",
      `Are you sure you want to delete "${item.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteIncome(item.id),
        },
      ]
    );
  };

  if (isEditing) {
    return (
      <View className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-2">
        <View className="flex-row gap-2 mb-2">
          <TextInput
            value={editIcon}
            onChangeText={setEditIcon}
            className="w-10 h-10 border border-gray-200 rounded-lg text-center"
            placeholder="💼"
          />
          <TextInput
            value={editName}
            onChangeText={setEditName}
            className="flex-1 px-3 border border-gray-200 rounded-lg"
            placeholder="Income name"
          />
          <TextInput
            value={editAmount}
            onChangeText={setEditAmount}
            keyboardType="numeric"
            className="w-24 px-3 border border-gray-200 rounded-lg"
            placeholder="0"
          />
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity
            onPress={() => toggleEdit(item.name)}
            className="flex-1 py-2 border border-gray-300 rounded-lg"
            activeOpacity={0.7}
          >
            <Text className="text-center text-gray-600 text-sm">Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={saveChanges}
            className="flex-1 py-2 bg-blue-500 rounded-lg"
            activeOpacity={0.8}
          >
            <Text className="text-center text-white text-sm font-semibold">
              Save
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    // <View className="bg-white rounded-xl px-4 py-3 mb-2 ">
    <View className=" rounded-xl px-4 py-3 mb-2 ">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3 flex-1">
          <Text className="text-xl">{item.icon}</Text>
          <Text className="font-medium text-gray-800 flex-1">{item.name}</Text>
        </View>
        <View className="flex-row items-center gap-3">
          <Text className="text-sm font-semibold text-green-600">
            KES {item.amount.toLocaleString()}
          </Text>
          <View className="flex-row items-center gap-1">
            <TouchableOpacity
              onPress={() => toggleEdit(item.name)}
              className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center"
              activeOpacity={0.7}
            >
              <Edit2 size={12} color="#6b7280" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleDelete}
              className="w-7 h-7 bg-red-100 rounded-full flex items-center justify-center"
              activeOpacity={0.7}
            >
              <Trash2 size={12} color="#dc2626" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

export default IncomeCard;
