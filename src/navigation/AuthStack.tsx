import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "../screens/Auth/LoginScreen";
import { SignupScreen } from "../screens/Auth/SignupScreen";
import { AuthStackParamList } from "../types/navigation";
import { theme } from "../constants/theme";
import { typography } from "../constants/typography";

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack: React.FC = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: theme.colors.background },
      headerShadowVisible: false,
      headerTitleStyle: { fontFamily: typography.heading, color: theme.colors.textPrimary },
      headerBackTitleVisible: false,
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Sign in" }} />
    <Stack.Screen name="Signup" component={SignupScreen} options={{ title: "Create account" }} />
  </Stack.Navigator>
);
