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

type SignupForm = {
  name: string;
  email: string;
  password: string;
};

export const SignupScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { signup } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    defaultValues: { name: "", email: "", password: "" },
  });

  const onSubmit = async (values: SignupForm) => {
    setFormError(null);
    try {
      await signup(values.name, values.email, values.password);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to sign up.";
      setFormError(message);
    }
  };

  return (
    <ScreenContainer scroll contentStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Track expenses with clarity and confidence.</Text>
      </View>

      {formError ? <Text style={styles.formError}>{formError}</Text> : null}

      <Controller
        control={control}
        name="name"
        rules={{ required: "Name is required", minLength: { value: 2, message: "Enter a valid name" } }}
        render={({ field: { onChange, value } }) => (
          <AppInput label="Name" value={value} onChangeText={onChange} error={errors.name?.message} />
        )}
      />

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
        rules={{ required: "Password is required", minLength: { value: 6, message: "Minimum 6 characters" } }}
        render={({ field: { onChange, value } }) => (
          <AppInput
            label="Password"
            secureTextEntry
            value={value}
            onChangeText={onChange}
            error={errors.password?.message}
          />
        )}
      />

      <AppButton title={isSubmitting ? "Creating..." : "Create account"} onPress={handleSubmit(onSubmit)} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <AppButton title="Sign in" variant="ghost" onPress={() => navigation.navigate("Login")} />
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
