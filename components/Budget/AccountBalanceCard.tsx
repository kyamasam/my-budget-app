import { ImageBackground, Text, View } from "react-native";

interface AccountBalanceCardProps {
  totalSpent: number;
  totalIncome: number;
  remaining: number;
}

function AccountBalanceCard({
  totalSpent,
  totalIncome,
  remaining,
}: AccountBalanceCardProps) {
  return (
    <View className="rounded-3xl mb-6 mx-2 overflow-hidden">
      <ImageBackground
        source={require("../../assets/images/green-gradient.png")}
        className="p-6"
        resizeMode="cover"
      >
        {/* Main Amount Display */}
        <View className="mb-4">
          <Text className="text-white/80 text-sm font-medium mb-2">
            Balance
          </Text>
          <Text className="text-white text-4xl font-bold mb-1">
            KES {(totalIncome - totalSpent).toLocaleString()}
          </Text>
        </View>

        {/* Progress Bar */}
        <View className="mb-6">
          <View className="h-3 bg-white/20 rounded-full overflow-hidden mb-2">
            <View
              className="h-full bg-red-400 rounded-full"
              style={{
                width: `${Math.min((totalSpent / totalIncome) * 100, 100)}%`,
              }}
            />
          </View>

          {/* Spent vs Remaining Row */}
          <View className="flex-row justify-between items-center">
            <View className="flex-1">
              <View className="flex-row items-center mb-1">
                <View className="w-3 h-3 bg-red-400 rounded-full mr-2" />
                <Text className="text-white/70 text-xs font-medium">Spent</Text>
              </View>
              <Text className="text-white text-xl font-bold">
                KES {totalSpent.toLocaleString()}{" "}
              </Text>
              <Text className="text-white/60 text-xs mt-1">total spent</Text>
            </View>

            <View className="flex-1 items-end">
              <View className="flex-row items-center mb-1">
                <View className="w-3 h-3 bg-white rounded-full mr-2" />
                <Text className="text-white/70 text-xs font-medium">
                  Total Income
                </Text>
              </View>
              <Text className="text-white text-xl font-bold">
                KES {totalIncome.toLocaleString()}
              </Text>
              <Text className="text-white/60 text-xs mt-1">
                {Math.round((remaining / totalIncome) * 100)}% left
              </Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

export default AccountBalanceCard;
