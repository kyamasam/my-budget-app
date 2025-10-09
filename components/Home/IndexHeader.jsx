import { Bell } from "lucide-react-native";
import {
    Image,
    Text,
    TouchableOpacity,
    View
} from "react-native";
function IndexHeader() {
    return (
        <View className="bg-white px-6 py-2 border-b border-gray-300">
            {/* Top Row with logo, notification and profile */}
            <View className="flex-row justify-between items-center mb-6">
                <Image
                    source={require("../../assets/images/akiba-colored.png")}
                    className="w-20 h-8"
                    resizeMode="contain"
                />
                <View className="flex-row gap-3">
                    <TouchableOpacity className="w-10 h-10 flex items-center justify-center">
                        <Bell size={24} color="#6b7280" />
                    </TouchableOpacity>
                    <TouchableOpacity className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                        <Text className="text-white font-bold text-sm">FM</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default IndexHeader
