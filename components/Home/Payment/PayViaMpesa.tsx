import AppleStyleHeader from "@/components/common/AppleStyleHeader";
import { Expense, PaymentData } from "@/interfaces/interfaces";
import { useState } from "react";
import {
  Modal,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type PaymentMethod = "paybill" | "till" | "pochi";

interface PayViaMpesaProps {
  showPaymentScreen: boolean;
  setShowPaymentScreen: (show: boolean) => void;
  selectedCategory: Expense | null;
  setSelectedCategory: (category: Expense | null) => void;
  setPaymentAmount: (amount: number) => void;
  paymentData: PaymentData;
  setPaymentData: React.Dispatch<React.SetStateAction<PaymentData>>;
}

function PayViaMpesa({
  showPaymentScreen,
  setShowPaymentScreen,
  selectedCategory,
  setSelectedCategory,
  paymentData,
  setPaymentAmount,
  setPaymentData,
}: PayViaMpesaProps) {
  const updatePaymentData = <K extends keyof PaymentData>(
    field: K,
    value: PaymentData[K]
  ) => {
    setPaymentData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const [amountText, setAmountText] = useState("");

  // Known merchants for lookup
  const knownPaybills = {
    "400200": "Equity Bank",
    "888880": "KCB Bank",
    "444444": "Standard Chartered",
    "222222": "Cooperative Bank",
  };

  const knownTills = {
    "123456": "Naivas Supermarket",
    "789012": "Java House",
    "345678": "Shell Petrol Station",
  };

  const getMerchantName = (): string | null => {
    if (paymentData.method === "paybill" && paymentData.paybillNumber) {
      return (
        knownPaybills[
          paymentData.paybillNumber as keyof typeof knownPaybills
        ] || null
      );
    }
    if (paymentData.method === "till" && paymentData.tillNumber) {
      return (
        knownTills[paymentData.tillNumber as keyof typeof knownTills] || null
      );
    }
    return null;
  };

  const resetPaymentData = () => {
    setAmountText("");
    setPaymentData({
      note: "",
      method: "paybill",
      paybillNumber: "",
      accountNumber: "",
      tillNumber: "",
      pochiNumber: "",
    });
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={showPaymentScreen && !!selectedCategory}
      onRequestClose={() => setShowPaymentScreen(false)}
    >
      <SafeAreaView className="flex-1 bg-white">
        <AppleStyleHeader
          title="Pay via M-Pesa"
          subText="Enter your payment details below"
          onBackPress={() => setShowPaymentScreen(false)}
          showBackButton={true}
        />

        {/* Content */}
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
              Amount
            </Text>
            <View className="relative">
              <Text className="absolute left-4 top-4 text-2xl text-gray-400 z-10">
                KES
              </Text>
              <TextInput
                value={amountText}
                onChangeText={(value) => {
                  setAmountText(value);
                  const numValue = parseFloat(value) || 0;
                  setPaymentAmount(numValue);
                }}
                placeholder="0"
                keyboardType="decimal-pad"
                className="w-full p-4 pl-20 border-2 border-gray-200 rounded-xl text-3xl font-bold"
              />
            </View>
          </View>

          {/* Payment Method */}
          <View className="mb-6">
            <Text className="text-sm text-gray-600 mb-2 font-medium">
              Payment Method
            </Text>
            <View className="gap-2">
              {[
                {
                  key: "paybill" as PaymentMethod,
                  title: "Paybill",
                  desc: "Business number + account",
                },
                {
                  key: "till" as PaymentMethod,
                  title: "Till Number",
                  desc: "Buy goods and services",
                },
                {
                  key: "pochi" as PaymentMethod,
                  title: "Pochi la Biashara",
                  desc: "Mobile number",
                },
              ].map((method) => (
                <TouchableOpacity
                  key={method.key}
                  onPress={() => updatePaymentData("method", method.key)}
                  className={`w-full p-4 rounded-xl border-2 flex-row justify-between items-center ${
                    paymentData.method === method.key
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 bg-white"
                  }`}
                  activeOpacity={0.7}
                >
                  <View>
                    <Text className="font-semibold text-gray-800">
                      {method.title}
                    </Text>
                    <Text className="text-sm text-gray-500">{method.desc}</Text>
                  </View>
                  {paymentData.method === method.key && (
                    <View className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Text className="text-white text-xs">✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Payment Details based on method */}
          <View className="mb-6">
            {paymentData.method === "paybill" && (
              <View className="gap-4">
                <View>
                  <Text className="text-sm text-gray-600 mb-2 font-medium">
                    Paybill Number
                  </Text>
                  <TextInput
                    value={paymentData.paybillNumber}
                    onChangeText={(value) =>
                      updatePaymentData("paybillNumber", value)
                    }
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
                    value={paymentData.accountNumber}
                    onChangeText={(value) =>
                      updatePaymentData("accountNumber", value)
                    }
                    placeholder="Account number"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl"
                  />
                </View>
                {getMerchantName() && (
                  <View className="bg-green-50 p-3 rounded-xl">
                    <Text className="text-sm text-green-700 font-medium">
                      ✓ {getMerchantName()}
                    </Text>
                  </View>
                )}
              </View>
            )}

            {paymentData.method === "till" && (
              <View className="gap-4">
                <View>
                  <Text className="text-sm text-gray-600 mb-2 font-medium">
                    Till Number
                  </Text>
                  <TextInput
                    value={paymentData.tillNumber}
                    onChangeText={(value) =>
                      updatePaymentData("tillNumber", value)
                    }
                    placeholder="5133079"
                    keyboardType="numeric"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl"
                  />
                </View>
                {getMerchantName() && (
                  <View className="bg-green-50 p-3 rounded-xl">
                    <Text className="text-sm text-green-700 font-medium">
                      ✓ {getMerchantName()}
                    </Text>
                  </View>
                )}
              </View>
            )}

            {paymentData.method === "pochi" && (
              <View>
                <Text className="text-sm text-gray-600 mb-2 font-medium">
                  Mobile Number
                </Text>
                <TextInput
                  value={paymentData.pochiNumber}
                  onChangeText={(value) =>
                    updatePaymentData("pochiNumber", value)
                  }
                  placeholder="0712 345 678"
                  keyboardType="phone-pad"
                  className="w-full p-4 border-2 border-gray-200 rounded-xl"
                />
              </View>
            )}
          </View>

          {/* Note */}
          <View className="mb-6">
            <Text className="text-sm text-gray-600 mb-2 font-medium">
              Note (Optional)
            </Text>
            <TextInput
              value={paymentData.note}
              onChangeText={(value) => updatePaymentData("note", value)}
              placeholder="Add a note about this payment..."
              multiline
              numberOfLines={3}
              className="w-full p-4 border-2 border-gray-200 rounded-xl"
              style={{ textAlignVertical: "top" }}
            />
          </View>
        </ScrollView>

        {/* Bottom Action */}
        <View className="p-6 bg-white border-t border-gray-200">
          <TouchableOpacity
            onPress={() => {
              // Handle payment
              setShowPaymentScreen(false);
              setSelectedCategory(null);
              resetPaymentData();
            }}
            className="w-full p-5 rounded-2xl bg-green-500 shadow-lg"
            activeOpacity={0.8}
          >
            <Text className="text-lg font-bold text-center text-white">
              Send M-Pesa Payment
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

export default PayViaMpesa;
