import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { HomeScreen } from "../screens/Home/HomeScreen";
import { AddExpenseScreen } from "../screens/Expenses/AddExpenseScreen";
import { ProfileScreen } from "../screens/Profile/ProfileScreen";
import { TabParamList } from "../types/navigation";
import { theme } from "../constants/theme";
import { typography } from "../constants/typography";

const Tab = createBottomTabNavigator<TabParamList>();

export const AppTabs: React.FC = () => (
  <Tab.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: theme.colors.background },
      headerShadowVisible: false,
      headerTitleStyle: { fontFamily: typography.heading, color: theme.colors.textPrimary },
      tabBarStyle: {
        borderTopColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
        height: 64,
        paddingBottom: 8,
      },
      tabBarLabelStyle: { fontFamily: typography.heading, fontSize: 12 },
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.textSecondary,
      tabBarIconStyle: { marginTop: 4 },
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        title: "Home",
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons name={focused ? "home" : "home-outline"} color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="AddExpense"
      component={AddExpenseScreen}
      options={{
        title: "Add Expense",
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={focused ? "add-circle" : "add-circle-outline"}
            color={color}
            size={size}
          />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        title: "Profile",
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons name={focused ? "person" : "person-outline"} color={color} size={size} />
        ),
      }}
    />
  </Tab.Navigator>
);
