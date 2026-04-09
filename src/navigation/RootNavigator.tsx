import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { enableScreens } from "react-native-screens";
import { AuthStack } from "./AuthStack";
import { AppTabs } from "./AppTabs";
import { RootStackParamList } from "../types/navigation";
import { useAuth } from "../context/AuthContext";
import { Loader } from "../components/Loader";
import { EditExpenseScreen } from "../screens/Expenses/EditExpenseScreen";
import { theme } from "../constants/theme";
import { typography } from "../constants/typography";

const Stack = createNativeStackNavigator<RootStackParamList>();

enableScreens();

export const RootNavigator: React.FC = () => {
  const { user, initializing } = useAuth();

  if (initializing) {
    return <Loader />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.background },
          headerShadowVisible: false,
          headerTitleStyle: { fontFamily: typography.heading, color: theme.colors.textPrimary },
          headerBackTitleVisible: false,
        }}
      >
        {user ? (
          <>
            <Stack.Screen name="App" component={AppTabs} options={{ headerShown: false }} />
            <Stack.Screen
              name="EditExpense"
              component={EditExpenseScreen}
              options={{ title: "Edit", presentation: "modal" }}
            />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
