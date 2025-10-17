import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function ForgetPasswordComponent() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    setIsLoading(true);

    // Simulate OTP sending
    setTimeout(() => {
      Alert.alert('Success', 'OTP has been sent to your email address');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <View className="flex-1 bg-gray-100">
      <StatusBar barStyle="dark-content" backgroundColor="#f3f4f6" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="mx-6">
          {/* Forget Password Card */}
          <View className="bg-white rounded-3xl p-8 shadow-lg">
            {/* Illustration */}
            <View className="items-center mb-8">
              <View className="w-48 h-40 bg-gray-50 rounded-2xl items-center justify-center mb-6 relative">
                {/* Decorative elements */}
                <View className="absolute top-6 right-8 w-3 h-3 bg-yellow-400 rounded-full" />
                <View className="absolute top-8 left-6 w-4 h-4 border-2 border-blue-300 rounded-full" />
                <View className="absolute bottom-8 right-6 w-2 h-2 bg-green-400 rounded-full" />
                <View className="absolute bottom-6 left-8 w-1 h-1 bg-red-400 rounded-full" />

                {/* Main character illustration */}
                <View className="items-center">
                  {/* Hair/Head */}
                  <View className="w-20 h-16 bg-black rounded-t-full mb-1" />

                  {/* Face */}
                  <View className="w-16 h-16 bg-pink-200 rounded-full items-center justify-center mb-2 relative">
                    {/* Glasses */}
                    <View className="absolute top-4 w-12 h-6 border-2 border-black rounded-full bg-transparent" />
                    <View className="absolute top-4 left-2 w-4 h-6 border-2 border-black rounded-full bg-white" />
                    <View className="absolute top-4 right-2 w-4 h-6 border-2 border-black rounded-full bg-white" />
                  </View>

                  {/* Body */}
                  <View className="w-20 h-16 bg-yellow-400 rounded-t-3xl items-center justify-center mb-2">
                    <Text className="text-black text-xs">👕</Text>
                  </View>

                  {/* Laptop */}
                  <View className="w-16 h-10 bg-gray-300 rounded-lg items-center justify-center">
                    <View className="w-12 h-8 bg-gray-100 rounded items-center justify-center">
                      <View className="w-2 h-2 bg-gray-400 rounded-full" />
                    </View>
                  </View>
                </View>
              </View>
            </View>

            {/* Forget Password Title */}
            <View className="items-center mb-8">
              <Text className="text-2xl font-bold text-gray-800 mb-3">Forget Password</Text>
              <Text className="text-gray-500 text-center leading-5">
                Don&apos;t worry it happens. Please enter the address{'\n'}associate with your account
              </Text>
            </View>

            {/* Email Input */}
            <View className="mb-8">
              <View className="relative">
                <View className="absolute left-4 top-4 z-10">
                  <Text className="text-gray-400 text-lg">✉️</Text>
                </View>
                <TextInput
                  className="border border-gray-200 rounded-xl pl-12 pr-4 py-4 text-gray-800 bg-gray-50"
                  placeholder="Email address"
                  placeholderTextColor="#9CA3AF"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Send OTP Button */}
            <TouchableOpacity
              className={`rounded-xl py-4 mb-8 ${
                isLoading ? 'bg-gray-400' : 'bg-blue-500'
              }`}
              onPress={handleSendOTP}
              disabled={isLoading}
            >
              <Text className="text-white text-center text-lg font-semibold">
                {isLoading ? 'Sending OTP...' : 'Send OTP'}
              </Text>
            </TouchableOpacity>

            {/* Sign In Link */}
            <View className="items-center">
              <Text className="text-gray-500 text-sm">
                You remember you password?{' '}
                {/* <TouchableOpacity onPress={() => router.back()}>
                  <Text className="text-blue-500 font-medium">Sign in</Text>
                </TouchableOpacity> */}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}