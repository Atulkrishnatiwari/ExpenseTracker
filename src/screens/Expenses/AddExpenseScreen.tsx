import React, { useEffect, useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { AppButton } from "../../components/AppButton";
import { AppInput } from "../../components/AppInput";
import { CategorySelector } from "../../components/CategorySelector";
import { ScreenContainer } from "../../components/ScreenContainer";
import { TypeToggle } from "../../components/TypeToggle";
import { expenseCategories, incomeCategories } from "../../constants/categories";
import { theme } from "../../constants/theme";
import { typography } from "../../constants/typography";
import { useExpenses } from "../../context/ExpensesContext";
import { TransactionType } from "../../types/models";
import { formatDateInput, parseDateInput } from "../../utils/date";

type ExpenseForm = {
  title: string;
  amount: string;
  date: string;
  type: TransactionType;
  category: string;
};

export const AddExpenseScreen: React.FC = () => {
  const { addExpense } = useExpenses();
  const today = useMemo(() => new Date(), []);
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ExpenseForm>({
    defaultValues: {
      title: "",
      amount: "",
      date: formatDateInput(today.toISOString()),
      type: "expense",
      category: expenseCategories[0]?.label ?? "",
    },
  });

  const selectedType = watch("type");
  const selectedCategory = watch("category");
  const categoryOptions = selectedType === "expense" ? expenseCategories : incomeCategories;

  useEffect(() => {
    if (!categoryOptions.find(option => option.label === selectedCategory)) {
      setValue("category", categoryOptions[0]?.label ?? "");
    }
  }, [categoryOptions, selectedCategory, setValue]);

  const onSubmit = async (values: ExpenseForm) => {
    const parsedAmount = Number(values.amount);
    await addExpense({
      title: values.title,
      amount: parsedAmount,
      category: values.category,
      type: values.type,
      date: parseDateInput(values.date).toISOString(),
    });
    reset({
      title: "",
      amount: "",
      date: formatDateInput(new Date().toISOString()),
      type: values.type,
      category: values.category,
    });
  };

  return (
    <ScreenContainer scroll>
      <Text style={styles.title}>Add Expense</Text>
      <Text style={styles.subtitle}>Capture every spend or income with detail.</Text>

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

      <AppButton title={isSubmitting ? "Saving..." : "Save"} onPress={handleSubmit(onSubmit)} />

      <View style={styles.helperBox}>
        <Text style={styles.helperText}>Tip: Use YYYY-MM-DD format for date.</Text>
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
  helperBox: {
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surfaceMuted,
  },
  helperText: {
    fontFamily: typography.body,
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
});
