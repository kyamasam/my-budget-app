import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useAuth } from "../../contexts/AuthContext";

export default function LoginComponent() {
  const router = useRouter();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    // For demo purposes, we'll create user data from username
    const userData = {
      name: username.trim(),
      email: `${username.trim().toLowerCase()}@example.com`,
      monthlyIncome: 0,
    };

    const result = await login(userData);

    if (result.success) {
      router.replace('/(tabs)');
    } else {
      Alert.alert('Error', result.error || 'Login failed');
    }

    setIsLoading(false);
  };

  const handleSocialLogin = (provider) => {
    Alert.alert('Social Login', `${provider} login coming soon!`);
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
          {/* Login Card */}
          <View className="bg-white rounded-3xl p-8 shadow-lg">
            {/* Illustration Placeholder */}
            <View className="items-center mb-8">
              <View className="w-48 h-32 bg-blue-100 rounded-2xl items-center justify-center mb-6">
                <View className="w-20 h-20 bg-blue-500 rounded-full items-center justify-center">
                  <Text className="text-white text-2xl font-bold">💰</Text>
                </View>
              </View>
            </View>

            {/* Sign In Title */}
            <View className="items-center mb-6">
              <Text className="text-2xl font-bold text-gray-800 mb-2">Sign In</Text>
              <Text className="text-gray-500 text-center">Enter valid user name & password to continue</Text>
            </View>

            {/* Login Form */}
            <View className="space-y-4">
              {/* Username Input */}
              <View className="relative">
                <View className="absolute left-4 top-4 z-10">
                  <Text className="text-gray-400 text-lg">👤</Text>
                </View>
                <TextInput
                  className="border border-gray-200 rounded-xl pl-12 pr-4 py-4 text-gray-800 bg-gray-50"
                  placeholder="User name"
                  placeholderTextColor="#9CA3AF"
                  value={username}
                  onChangeText={setUsername}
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

              {/* Forgot Password */}
              <TouchableOpacity
                className="self-end mt-2"
                onPress={() => router.push('/forget-password')}
              >
                <Text className="text-blue-500 text-sm">Forget password</Text>
              </TouchableOpacity>

              {/* Login Button */}
              <TouchableOpacity
                className={`rounded-xl py-4 mt-6 ${
                  isLoading ? 'bg-gray-400' : 'bg-blue-500'
                }`}
                onPress={handleLogin}
                disabled={isLoading}
              >
                <Text className="text-white text-center text-lg font-semibold">
                  {isLoading ? 'Signing in...' : 'Login'}
                </Text>
              </TouchableOpacity>

              {/* Or Continue With */}
              <View className="items-center my-6">
                <Text className="text-gray-400 text-sm">Or Continue with</Text>
              </View>

              {/* Social Login Buttons */}
              <View className="flex-row space-x-4">
                <TouchableOpacity
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-3 items-center"
                  onPress={() => handleSocialLogin('Google')}
                >
                  <Text className="text-gray-600 font-medium">G Google</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-3 items-center"
                  onPress={() => handleSocialLogin('Facebook')}
                >
                  <Text className="text-gray-600 font-medium">f Facebook</Text>
                </TouchableOpacity>
              </View>

              {/* Sign Up Link */}
              <View className="items-center mt-6">
                <Text className="text-gray-500 text-sm">
                  Haven&apos;t any account?
                  <TouchableOpacity onPress={() => router.push('/sign-up')}>
                    <Text className="text-blue-500 font-medium"> Sign up</Text>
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