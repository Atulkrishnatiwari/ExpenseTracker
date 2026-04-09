import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { ExpensesProvider } from './src/context/ExpensesContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { theme } from './src/constants/theme';

const App = () => (
  <GestureHandlerRootView style={styles.container}>
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={theme.colors.background}
      />
      <AuthProvider>
        <ExpensesProvider>
          <RootNavigator />
        </ExpensesProvider>
      </AuthProvider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});

export default App;
