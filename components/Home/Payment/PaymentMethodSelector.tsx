import { ChevronRight, CreditCard } from "lucide-react-native";
import { Modal, Text, TouchableOpacity, View } from "react-native";

interface Expense {
  name: string;
  budgeted: number;
  spent: number;
  icon: string;
}

type PaymentSource = "mpesa" | "record";

interface PaymentMethodSelectorProps {
  showPaymentOptions: boolean;
  setShowPaymentOptions: (show: boolean) => void;
  paymentCategory: Expense | null;
  setPaymentCategory: (category: Expense | null) => void;
  setSelectedCategory: (category: Expense | null) => void;
  setPaymentSource: (source: PaymentSource) => void;
  setShowPaymentScreen: (show: boolean) => void;
  categoryType: string | null;
  setCategoryType: (type: string | null) => void;
}

function PaymentMethodSelector({
  showPaymentOptions,
  setShowPaymentOptions,
  paymentCategory,
  setPaymentCategory,
  setSelectedCategory,
  setPaymentSource,
  setShowPaymentScreen,
  categoryType,
  setCategoryType,
}: PaymentMethodSelectorProps) {
  return (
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

          <View className="space-y-3">
            <TouchableOpacity
              onPress={() => {
                setShowPaymentOptions(false);
                setSelectedCategory(paymentCategory);
                setPaymentSource("mpesa");
                setShowPaymentScreen(true);
              }}
              className="w-full p-5 bg-green-50 border-2 border-green-500 rounded-2xl flex-row items-center gap-4 shadow-lg"
              activeOpacity={0.9}
            >
              <View className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Text className="text-2xl">📱</Text>
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-lg text-green-700">
                  Pay via M-Pesa
                </Text>
                <Text className="text-sm text-green-600">Send payment now</Text>
              </View>
              <ChevronRight size={20} color="#16a34a" />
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
  );
}

export default PaymentMethodSelector;
