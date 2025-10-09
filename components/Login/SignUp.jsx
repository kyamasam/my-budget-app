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
import { useAuth } from "../../contexts/AuthContext";

export default function SignUpComponent() {
  const router = useRouter();
  const { login } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    const userData = {
      name: fullName.trim(),
      email: email.trim(),
      monthlyIncome: 0,
    };

    const result = await login(userData);

    if (result.success) {
      router.replace('/(tabs)');
    } else {
      Alert.alert('Error', result.error || 'Sign up failed');
    }

    setIsLoading(false);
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
          {/* Sign Up Card */}
          <View className="bg-white rounded-3xl p-8 shadow-lg">
            {/* Illustration */}
            <View className="items-center mb-8">
              <View className="w-48 h-40 bg-blue-50 rounded-2xl items-center justify-center mb-6 relative">
                {/* Small decorative elements */}
                <View className="absolute top-4 left-6 w-6 h-6 bg-blue-500 rounded items-center justify-center">
                  <Text className="text-white text-xs">📊</Text>
                </View>
                <View className="absolute top-8 right-8 w-6 h-6 bg-green-400 rounded items-center justify-center">
                  <Text className="text-white text-xs">%</Text>
                </View>
                <View className="absolute bottom-8 left-8 w-6 h-6 bg-red-400 rounded items-center justify-center">
                  <Text className="text-white text-xs">✖</Text>
                </View>

                {/* Main character illustration */}
                <View className="items-center">
                  <View className="w-16 h-16 bg-yellow-400 rounded-full mb-2 items-center justify-center">
                    <Text className="text-2xl">👩</Text>
                  </View>
                  <View className="w-12 h-8 bg-yellow-300 rounded-full">
                    <Text className="text-center text-xs mt-1">💼</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Sign Up Title */}
            <View className="items-center mb-6">
              <Text className="text-2xl font-bold text-gray-800 mb-2">Sign Up</Text>
              <Text className="text-gray-500 text-center">Use proper information to continue</Text>
            </View>

            {/* Sign Up Form */}
            <View className="space-y-4">
              {/* Full Name Input */}
              <View className="relative">
                <View className="absolute left-4 top-4 z-10">
                  <Text className="text-gray-400 text-lg">👤</Text>
                </View>
                <TextInput
                  className="border border-gray-200 rounded-xl pl-12 pr-4 py-4 text-gray-800 bg-gray-50"
                  placeholder="Full name"
                  placeholderTextColor="#9CA3AF"
                  value={fullName}
                  onChangeText={setFullName}
                  autoCapitalize="words"
                />
              </View>

              {/* Email Input */}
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

              {/* Password Input */}
              <View className="relative">
                <View className="absolute left-4 top-4 z-10">
                  <Text className="text-gray-400 text-lg">🔒</Text>
                </View>
                <TextInput
                  className="border border-gray-200 rounded-xl pl-12 pr-12 py-4 text-gray-800 bg-gray-50"
                  placeholder="Password"
                  placeholderTextColor="#9CA3AF"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
                <TouchableOpacity className="absolute right-4 top-4">
                  <Text className="text-gray-400 text-lg">👁</Text>
                </TouchableOpacity>
              </View>

              {/* Terms and Conditions */}
              <View className="mt-4">
                <Text className="text-gray-500 text-sm text-center">
                  By signing up, you are agree to our{' '}
                  <Text className="text-blue-500">Terms & Conditions</Text>
                  {' '}and{' '}
                  <Text className="text-blue-500">Privacy Policy</Text>
                </Text>
              </View>

              {/* Create Account Button */}
              <TouchableOpacity
                className={`rounded-xl py-4 mt-6 ${
                  isLoading ? 'bg-gray-400' : 'bg-blue-500'
                }`}
                onPress={handleSignUp}
                disabled={isLoading}
              >
                <Text className="text-white text-center text-lg font-semibold">
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Text>
              </TouchableOpacity>

              {/* Sign In Link */}
              <View className="items-center mt-6">
                <Text className="text-gray-500 text-sm">
                  Already have an Account?{' '}
                  <TouchableOpacity onPress={() => router.back()}>
                    <Text className="text-blue-500 font-medium">Sign in</Text>
                  </TouchableOpacity>
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}