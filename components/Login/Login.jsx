import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function LoginComponent() {
  const router = useRouter();

  const [username, setUsername] = useState('admin@gmail.com');
  const [password, setPassword] = useState('123456');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    // Validation
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Replace this with your actual API call
      // Example API call structure:
      /*
      const response = await fetch('YOUR_API_ENDPOINT/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        await AsyncStorage.setItem("@user_token", data.token);
        await AsyncStorage.setItem("@user_data", JSON.stringify(data.user));
        router.replace("/(tabs)");
      } else {
        Alert.alert('Error', data.message || 'Invalid credentials');
      }
      */

      // For demo/testing: Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Accept any non-empty username/password for demo
      // Remove this in production!
      if (username.trim() && password.trim()) {
        // Store user token
        const dummyToken = `token_${Date.now()}`;
        await AsyncStorage.setItem("@user_token", dummyToken);

        // Store user data
        const userData = {
          id: "1",
          username: username.trim(),
          email: `${username.trim()}@example.com`,
          first_name: username.trim(),
          last_name: "User"
        };
        await AsyncStorage.setItem("@user_data", JSON.stringify(userData));

        // Navigate to tabs
        // router.replace("(tabs)");
        console.log("going to tabs")
        router.replace('/');


      } else {
        Alert.alert('Error', 'Invalid username or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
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
            {/* Logo/Illustration */}
            <View className="items-center mb-8">
              <View className="w-48 h-32 bg-blue-100 rounded-2xl items-center justify-center mb-6">
                <View className="w-20 h-20 bg-blue-500 rounded-full items-center justify-center">
                  <Text className="text-white text-3xl font-bold">💰</Text>
                </View>
              </View>
              <Text className="text-2xl font-bold text-gray-800 mb-2">Welcome Back</Text>
              <Text className="text-gray-500 text-center">Sign in to continue to MyPay</Text>
            </View>

            {/* Login Form */}
            <View>
              {/* Username Input */}
              <View className="mb-4">
                <Text className="text-gray-700 font-medium mb-2">Username</Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <Text className="text-gray-400 text-lg">👤</Text>
                  </View>
                  <TextInput
                    className="border border-gray-200 rounded-xl pl-12 pr-4 py-4 text-gray-800 bg-gray-50"
                    placeholder="Enter your username"
                    placeholderTextColor="#9CA3AF"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    editable={!isLoading}
                    autoComplete="username"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View className="mb-2">
                <Text className="text-gray-700 font-medium mb-2">Password</Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <Text className="text-gray-400 text-lg">🔒</Text>
                  </View>
                  <TextInput
                    className="border border-gray-200 rounded-xl pl-12 pr-12 py-4 text-gray-800 bg-gray-50"
                    placeholder="Enter your password"
                    placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    editable={!isLoading}
                    autoComplete="password"
                  />
                  <TouchableOpacity
                    className="absolute right-4 top-4"
                    onPress={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    <Text className="text-gray-400 text-lg">
                      {showPassword ? '👁️' : '👁'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Forgot Password */}
              <TouchableOpacity
                className="self-end mt-2 mb-6"
                onPress={() => router.push('/forget-password')}
                disabled={isLoading}
              >
                <Text className="text-blue-500 text-sm font-medium">Forgot password?</Text>
              </TouchableOpacity>

              {/* Login Button */}
              <TouchableOpacity
                className={`rounded-xl py-4 ${isLoading ? 'bg-gray-400' : 'bg-blue-500'
                  }`}
                onPress={handleLogin}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                {isLoading ? (
                  <View className="flex-row justify-center items-center">
                    <ActivityIndicator color="white" size="small" />
                    <Text className="text-white text-center text-lg font-semibold ml-2">
                      Signing in...
                    </Text>
                  </View>
                ) : (
                  <Text className="text-white text-center text-lg font-semibold">
                    Login
                  </Text>
                )}
              </TouchableOpacity>

              {/* Or Continue With */}
              <View className="flex-row items-center my-6">
                <View className="flex-1 h-px bg-gray-300" />
                <Text className="text-gray-400 text-sm mx-4">Or continue with</Text>
                <View className="flex-1 h-px bg-gray-300" />
              </View>

              {/* Social Login Buttons */}
              <View className="flex-row gap-3">
                <TouchableOpacity
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-3 items-center flex-row justify-center"
                  onPress={() => handleSocialLogin('Google')}
                  disabled={isLoading}
                  activeOpacity={0.7}
                >
                  <Text className="text-2xl mr-2">G</Text>
                  <Text className="text-gray-700 font-medium">Google</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-3 items-center flex-row justify-center"
                  onPress={() => handleSocialLogin('Facebook')}
                  disabled={isLoading}
                  activeOpacity={0.7}
                >
                  <Text className="text-2xl mr-2">f</Text>
                  <Text className="text-gray-700 font-medium">Facebook</Text>
                </TouchableOpacity>
              </View>

              {/* Sign Up Link */}
              <View className="items-center mt-8">
                <View className="flex-row items-center">
                  <Text className="text-gray-500 text-sm">
                    Don't have an account?{' '}
                  </Text>
                  <TouchableOpacity
                    onPress={() => router.push('/sign-up')}
                    disabled={isLoading}
                  >
                    <Text className="text-blue-500 font-semibold text-sm">Sign up</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Footer */}
          <Text className="text-center text-gray-400 text-xs mt-6">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}