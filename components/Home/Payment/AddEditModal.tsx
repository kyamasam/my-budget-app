import { EMOJI_OPTIONS } from "@/utils/constants";
import React, { useEffect } from "react";
import {
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface AddEditModalProps {
  showAddEditModal: boolean;
  setShowAddEditModal: (show: boolean) => void;
  modalType: "savings" | "debts" | "fixed" | "variable" | "income";
  formData: {
    name: string;
    amount: string;
    icon: string;
    budgeted: string;
  };
  setFormData: (data: any) => void;
  handleSave: () => void;
}

export default function AddEditModal({
  showAddEditModal,
  setShowAddEditModal,
  modalType,
  formData,
  setFormData,
  handleSave,
}: AddEditModalProps) {
  const getTitle = () => {
    switch (modalType) {
      case "savings":
        return "Add Savings";
      case "debts":
        return "Add Debt";
      case "fixed":
        return "Add Fixed Expense";
      case "variable":
        return "Add Variable Expense";
      case "income":
        return "Add Income";
    }
  };
  useEffect(() => {
    setFormData({ ...formData, icon: EMOJI_OPTIONS[modalType]?.[0] });
  }, []);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showAddEditModal}
      onRequestClose={() => setShowAddEditModal(false)}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View className="bg-white rounded-t-3xl p-6 max-h-[90%]">
          <View className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text className="text-xl font-bold mb-6">{getTitle()}</Text>

            <View className="space-y-4">
              {/* Name Input */}
              <View>
                <Text className="text-gray-700 font-medium mb-2">Name</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3"
                  placeholder="Enter name"
                  value={formData.name}
                  onChangeText={(text) =>
                    setFormData({ ...formData, name: text })
                  }
                />
              </View>

              {/* Icon Selector */}
              <View>
                <Text className="text-gray-700 font-medium mb-2">Icon</Text>
                <View className="flex-row flex-wrap gap-2">
                  {EMOJI_OPTIONS[modalType].map((emoji) => (
                    <TouchableOpacity
                      key={emoji}
                      className={`w-12 h-12 rounded-xl border-2 items-center justify-center ${
                        formData.icon === emoji
                          ? "bg-blue-50 border-blue-500"
                          : "bg-gray-50 border-gray-200"
                      }`}
                      onPress={() => setFormData({ ...formData, icon: emoji })}
                      activeOpacity={0.7}
                    >
                      <Text className="text-2xl">{emoji}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {!formData.icon && (
                  <Text className="text-red-500 text-xs mt-1">
                    Please select an icon
                  </Text>
                )}
              </View>

              {/* Amount Input */}
              <View>
                <Text className="text-gray-700 font-medium mb-2">
                  {modalType === "income"
                    ? "Amount Earned"
                    : modalType === "savings" || modalType === "debts"
                    ? "Amount"
                    : "Spent Amount"}
                </Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChangeText={(text) =>
                    setFormData({ ...formData, amount: text })
                  }
                  keyboardType="numeric"
                />
              </View>

              {/* Budgeted Input (only for expenses) */}
              {(modalType === "fixed" || modalType === "variable") && (
                <View>
                  <Text className="text-gray-700 font-medium mb-2">
                    Budgeted Amount
                  </Text>
                  <TextInput
                    className="border border-gray-300 rounded-lg px-4 py-3"
                    placeholder="Enter budgeted amount"
                    value={formData.budgeted}
                    onChangeText={(text) =>
                      setFormData({ ...formData, budgeted: text })
                    }
                    keyboardType="numeric"
                  />
                </View>
              )}

              {/* Action Buttons */}
              <View className="flex-row gap-3 mt-6">
                <TouchableOpacity
                  className="flex-1 border-2 border-gray-300 rounded-full py-3.5"
                  onPress={() => setShowAddEditModal(false)}
                  activeOpacity={0.7}
                >
                  <Text className="text-gray-600 text-center font-semibold text-base">
                    Cancel
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-1 bg-blue-500 rounded-full py-3.5 shadow-sm"
                  onPress={handleSave}
                  activeOpacity={0.8}
                >
                  <Text className="text-white text-center font-semibold text-base">
                    Save
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
