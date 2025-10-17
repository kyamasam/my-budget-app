import { useUserStore } from "@/store/userStore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Bell, LogOut } from "lucide-react-native";
import { useEffect } from "react";
import {
    Alert,
    Image,
    Text,
    TouchableOpacity,
    View
} from "react-native";

function IndexHeader() {
    const router = useRouter();
    const { user, fetchUser } = useUserStore();

    // Debug logs
    console.log("User data:", user);
    console.log("Username:", user?.username);

    useEffect(() => {
        // Only fetch if user is null/undefined AND we haven't tried fetching yet
        if (!user) {
            const retrieveUserInfo = async () => {
                await fetchUser();
                // Don't log here - user won't be updated yet due to closure
            };
            retrieveUserInfo();
        }
    }, [user, fetchUser]); // ✅ Include dependencies

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: async () => {
                        await AsyncStorage.removeItem("@user_token");
                        await AsyncStorage.removeItem("@user_data");
                        router.replace("/login");
                    },
                },
            ]
        );
    };

    return (
        <View className="bg-white px-6 py-2 border-b border-gray-300">
            <View className="flex-row justify-between items-center">
                <Image
                    source={require("../../assets/images/icons/akiba-logo-dark.png")}
                    className="w-20 h-8"
                    resizeMode="contain"
                />

                {/* Show username or loading state */}
                <Text className="text-gray-600">
                    {user?.username || "Loading..."}
                </Text>

                <View className="flex-row gap-3">
                    <TouchableOpacity className="w-10 h-10 flex items-center justify-center">
                        <Bell size={24} color="#6b7280" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={handleLogout}
                        className="w-10 h-10 flex items-center justify-center"
                    >
                        <LogOut size={24} color="#6b7280" />
                    </TouchableOpacity>
                    <TouchableOpacity className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                        <Text className="text-white font-bold text-sm">
                            {user?.username ? user.username.charAt(0).toUpperCase() : "?"}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

export default IndexHeader;