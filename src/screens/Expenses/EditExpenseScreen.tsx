import React, { useEffect, useMemo } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppButton } from "../../components/AppButton";
import { AppInput } from "../../components/AppInput";
import { CategorySelector } from "../../components/CategorySelector";
import { EmptyState } from "../../components/EmptyState";
import { ScreenContainer } from "../../components/ScreenContainer";
import { TypeToggle } from "../../components/TypeToggle";
import { expenseCategories, incomeCategories } from "../../constants/categories";
import { theme } from "../../constants/theme";
import { typography } from "../../constants/typography";
import { useExpenses } from "../../context/ExpensesContext";
import { RootStackParamList } from "../../types/navigation";
import { TransactionType } from "../../types/models";
import { formatDateInput, parseDateInput } from "../../utils/date";

type Props = NativeStackScreenProps<RootStackParamList, "EditExpense">;

type ExpenseForm = {
  title: string;
  amount: string;
  date: string;
  type: TransactionType;
  category: string;
};

export const EditExpenseScreen: React.FC<Props> = ({ route, navigation }) => {
  const { getExpenseById, updateExpense, deleteExpense } = useExpenses();
  const expense = getExpenseById(route.params.expenseId);

  const defaultValues = useMemo<ExpenseForm | undefined>(() => {
    if (!expense) {
      return undefined;
    }
    return {
      title: expense.title,
      amount: `${expense.amount}`,
      date: formatDateInput(expense.date),
      type: expense.type,
      category: expense.category,
    };
  }, [expense]);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseForm>({
    defaultValues: defaultValues ?? {
      title: "",
      amount: "",
      date: formatDateInput(new Date().toISOString()),
      type: "expense",
      category: expenseCategories[0]?.label ?? "",
    },
  });

  const selectedType = watch("type");
  const selectedCategory = watch("category");
  const categoryOptions = selectedType === "expense" ? expenseCategories : incomeCategories;

  const onSubmit = async (values: ExpenseForm) => {
    await updateExpense(expense.id, {
      title: values.title,
      amount: Number(values.amount),
      category: values.category,
      type: values.type,
      date: parseDateInput(values.date).toISOString(),
    });
    navigation.goBack();
  };

  const confirmDelete = () => {
    Alert.alert("Delete expense", "This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await deleteExpense(expense.id);
          navigation.goBack();
        },
      },
    ]);
  };

  useEffect(() => {
    if (!categoryOptions.find(option => option.label === selectedCategory)) {
      setValue("category", categoryOptions[0]?.label ?? "");
    }
  }, [categoryOptions, selectedCategory, setValue]);

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  if (!expense) {
    return (
      <ScreenContainer>
        <EmptyState title="Expense not found" description="It may have been removed." />
        <View style={styles.notFoundActions}>
          <AppButton title="Back to home" onPress={() => navigation.goBack()} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scroll>
      <Text style={styles.title}>Edit Expense</Text>
      <Text style={styles.subtitle}>Update details or remove this transaction.</Text>

      <Controller
        control={control}
        name="title"
        rules={{ required: "Title is required" }}
        render={({ field: { onChange, value } }) => (
          <AppInput label="Title" value={value} onChangeText={onChange} error={errors.title?.message} />
        )}
      />

      <Controller
        control={control}
        name="amount"
        rules={{
          required: "Amount is required",
          validate: value => (Number(value) > 0 ? true : "Enter a valid amount"),
        }}
        render={({ field: { onChange, value } }) => (
          <AppInput
            label="Amount"
            value={value}
            onChangeText={onChange}
            keyboardType="decimal-pad"
            error={errors.amount?.message}
          />
        )}
      />

      <Text style={styles.label}>Type</Text>
      <Controller
        control={control}
        name="type"
        render={({ field: { value } }) => (
          <TypeToggle value={value} onChange={next => setValue("type", next)} />
        )}
      />

      <Controller
        control={control}
        name="category"
        rules={{ required: "Category is required" }}
        render={({ field: { value } }) => (
          <CategorySelector
            label="Category"
            options={categoryOptions}
            value={value}
            onChange={next => setValue("category", next)}
          />
        )}
      />

      <Controller
        control={control}
        name="date"
        rules={{
          required: "Date is required",
          pattern: { value: /\d{4}-\d{2}-\d{2}/, message: "Use YYYY-MM-DD" },
        }}
        render={({ field: { onChange, value } }) => (
          <AppInput label="Date" value={value} onChangeText={onChange} error={errors.date?.message} />
        )}
      />

      <AppButton title={isSubmitting ? "Saving..." : "Save changes"} onPress={handleSubmit(onSubmit)} />

      <View style={styles.deleteSection}>
        <AppButton title="Delete expense" variant="danger" onPress={confirmDelete} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: typography.display,
    fontSize: 26,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    marginTop: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
    fontFamily: typography.body,
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  label: {
    fontFamily: typography.heading,
    fontSize: 14,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  deleteSection: {
    marginTop: theme.spacing.lg,
  },
  notFoundActions: {
    marginTop: theme.spacing.lg,
  },
});
