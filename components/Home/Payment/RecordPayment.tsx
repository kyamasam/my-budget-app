import AppleStyleHeader from "@/components/common/AppleStyleHeader";
import { Expense } from "@/interfaces/interfaces";
import { useBudgetStore } from "@/store/budgetStore";
import { useState } from "react";
import {
  Modal,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface RecordPaymentProps {
  showPaymentScreen: boolean;
  setShowPaymentScreen: (show: boolean) => void;
  selectedCategory: Expense | null;
  setSelectedCategory: (category: Expense | null) => void;
  setPaymentAmount: (amount: number) => void;
  note: string;
  setNote: (note: string) => void;
  categoryType: string | null;
}

function RecordPayment({
  showPaymentScreen,
  setShowPaymentScreen,
  selectedCategory,
  setSelectedCategory,
  setPaymentAmount,
  note,
  setNote,
  categoryType,
}: RecordPaymentProps) {
  const [amountText, setAmountText] = useState("");
  const recordPayment = useBudgetStore((state) => state.recordPayment);

  const resetPaymentData = () => {
    setAmountText("");
    setNote("");
  };

  const handleTextChange = (text: string) => {
    // Allow only numbers and one decimal point
    const cleanedText = text.replace(/[^0-9.]/g, "");

    // Prevent multiple decimal points
    const parts = cleanedText.split(".");
    if (parts.length > 2) {
      return;
    }

    setAmountText(cleanedText);
    setPaymentAmount(parseFloat(cleanedText) || 0);
  };

  // Get numeric value for calculations
  const numericAmount = parseFloat(amountText) || 0;

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={showPaymentScreen}
      onRequestClose={() => setShowPaymentScreen(false)}
    >
      <View className="flex-1 bg-white">
        <StatusBar barStyle="dark-content" backgroundColor="white" />

        <AppleStyleHeader
          title="Record Payment"
          subText="Enter payment details below"
          showBackButton={true}
          onBackPress={() => setShowPaymentScreen(false)}
        />

        <ScrollView
          className="flex-1 px-6 py-6"
          showsVerticalScrollIndicator={false}
        >
          {/* Category Info */}
          <View className="bg-blue-50 rounded-2xl p-5 mb-6">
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
              Amount Spent
            </Text>

            <View className="relative">
              <Text className="absolute left-4 top-4 text-2xl text-gray-400 z-10">
                KES
              </Text>
              <TextInput
                value={amountText}
                onChangeText={handleTextChange}
                keyboardType="decimal-pad"
                placeholder="0"
                className="w-full p-4 pl-20 border-2 border-gray-200 rounded-xl text-3xl font-bold"
              />
            </View>
          </View>

          {/* Note */}
          <View className="mb-6">
            <Text className="text-sm text-gray-600 mb-2 font-medium">
              Description
            </Text>
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="What did you spend on? (e.g., Grocery shopping at Naivas)"
              multiline
              numberOfLines={3}
              className="w-full p-4 border-2 border-gray-200 rounded-xl"
              style={{ textAlignVertical: "top" }}
            />
          </View>

          {/* Info Card */}
          <View className="bg-blue-50 rounded-2xl p-4 mb-6">
            <Text className="text-sm text-blue-700 font-medium mb-2">
              📝 Manual Recording
            </Text>
            <Text className="text-xs text-blue-600">
              This will record the expense manually. Make sure you've already
              made the actual payment through your preferred method (cash, card,
              etc.).
            </Text>
          </View>
        </ScrollView>

        {/* Bottom Action */}
        <View className="p-6 bg-white border-t border-gray-200">
          <TouchableOpacity
            onPress={async () => {
              if (selectedCategory && numericAmount > 0 && categoryType) {
                try {
                  const result = await recordPayment(
                    selectedCategory.id,
                    numericAmount,
                    categoryType,
                    note
                  );
                  if (result) {
                    setPaymentAmount(numericAmount);
                    setShowPaymentScreen(false);
                    setSelectedCategory(null);
                    resetPaymentData();
                  } else {
                    console.error("Failed to record payment:", result.error);
                  }
                } catch (error) {
                  console.error("Error recording payment:", error);
                }
              }
            }}
            className="w-full p-5 rounded-2xl bg-blue-500 shadow-lg"
            activeOpacity={0.8}
          >
            <Text className="text-lg font-bold text-center text-white">
              Record Payment
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

export default RecordPayment;
