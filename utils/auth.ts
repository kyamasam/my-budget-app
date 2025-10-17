import AsyncStorage from "@react-native-async-storage/async-storage";

// Check if user is authenticated
export const isAuthenticated = async (): Promise<boolean> => {
  try {
    const token = await AsyncStorage.getItem("@user_token");
    return !!token;
  } catch (error) {
    console.error("Error checking authentication:", error);
    return false;
  }
};

// Get user data
export const getUserData = async () => {
  try {
    const userData = await AsyncStorage.getItem("@user_data");
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error("Error getting user data:", error);
    return null;
  }
};

// Logout user
export const logout = async () => {
  try {
    await AsyncStorage.removeItem("@user_token");
    await AsyncStorage.removeItem("@user_data");
    return { success: true };
  } catch (error) {
    console.error("Error logging out:", error);
    return { success: false, error: "Logout failed" };
  }
};

// Login user (store token and data)
export const login = async (token: string, userData: any) => {
  try {
    await AsyncStorage.setItem("@user_token", token);
    await AsyncStorage.setItem("@user_data", JSON.stringify(userData));
    return { success: true };
  } catch (error) {
    console.error("Error storing user data:", error);
    return { success: false, error: "Failed to store user data" };
  }
};
