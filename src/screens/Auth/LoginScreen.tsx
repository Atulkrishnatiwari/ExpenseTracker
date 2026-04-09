import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { AppButton } from "../../components/AppButton";
import { AppInput } from "../../components/AppInput";
import { ScreenContainer } from "../../components/ScreenContainer";
import { theme } from "../../constants/theme";
import { typography } from "../../constants/typography";
import { AuthStackParamList } from "../../types/navigation";
import { useAuth } from "../../context/AuthContext";

type LoginForm = {
  email: string;
  password: string;
};

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { login } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginForm) => {
    setFormError(null);
    try {
      await login(values.email, values.password);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to login.";
      setFormError(message);
    }
  };

  return (
    <ScreenContainer scroll contentStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to keep tracking your expenses.</Text>
      </View>

      {formError ? <Text style={styles.formError}>{formError}</Text> : null}

      <Controller
        control={control}
        name="email"
        rules={{
          required: "Email is required",
          pattern: { value: /\S+@\S+\.\S+/, message: "Enter a valid email" },
        }}
        render={({ field: { onChange, value } }) => (
          <AppInput
            label="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            value={value}
            onChangeText={onChange}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <AppInput label="Password" secureTextEntry value={value} onChangeText={onChange} />
        )}
      />

      <AppButton title={isSubmitting ? "Signing in..." : "Sign in"} onPress={handleSubmit(onSubmit)} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>New here?</Text>
        <AppButton title="Create account" variant="ghost" onPress={() => navigation.navigate("Signup")} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: theme.spacing.xxl,
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    fontFamily: typography.display,
    fontSize: 28,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    marginTop: theme.spacing.xs,
    fontFamily: typography.body,
    fontSize: 15,
    color: theme.colors.textSecondary,
  },
  formError: {
    color: theme.colors.danger,
    fontFamily: typography.body,
    marginBottom: theme.spacing.md,
  },
  footer: {
    marginTop: theme.spacing.lg,
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  footerText: {
    fontFamily: typography.body,
    color: theme.colors.textSecondary,
  },
});
