import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card } from '../../components/Card';
import { ScreenContainer } from '../../components/ScreenContainer';
import { SectionHeader } from '../../components/SectionHeader';
import { TransactionItem } from '../../components/TransactionItem';
import { EmptyState } from '../../components/EmptyState';
import { theme } from '../../constants/theme';
import { typography } from '../../constants/typography';
import { useExpenses } from '../../context/ExpensesContext';
import { useExpensesStats } from '../../hooks/useExpensesStats';
import { formatCurrency } from '../../utils/format';
import { RootStackParamList } from '../../types/navigation';

export const HomeScreen: React.FC = () => {
  const { expenses } = useExpenses();
  const stats = useExpensesStats(expenses);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <ScreenContainer contentStyle={styles.screenContent}>
      <FlatList
        data={expenses}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TransactionItem
            expense={item}
            onPress={() =>
              navigation.navigate('EditExpense', { expenseId: item.id })
            }
          />
        )}
        ListHeaderComponent={
          <View>
            <Card style={styles.balanceCard}>
              <Text style={styles.balanceLabel}>Total Balance</Text>
              <Text style={styles.balanceValue}>
                {formatCurrency(stats.balance)}
              </Text>
              <View style={styles.statsRow}>
                <View style={styles.statBlock}>
                  <Text style={styles.statLabel}>Income</Text>
                  <Text style={styles.statValuePositive}>
                    {formatCurrency(stats.income)}
                  </Text>
                </View>
                <View style={styles.statBlock}>
                  <Text style={styles.statLabel}>Expenses</Text>
                  <Text style={styles.statValueNegative}>
                    {formatCurrency(stats.expenseTotal)}
                  </Text>
                </View>
              </View>
            </Card>
            <View style={styles.section}>
              <SectionHeader title="Transactions" />
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="No transactions yet"
            description="Start by adding an income or expense to see it here."
          />
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  balanceCard: {
    marginBottom: theme.spacing.lg,
  },
  balanceLabel: {
    fontFamily: typography.body,
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  balanceValue: {
    fontFamily: typography.display,
    fontSize: 32,
    color: theme.colors.textPrimary,
    marginTop: theme.spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.lg,
    marginTop: theme.spacing.lg,
  },
  statBlock: {
    flex: 1,
  },
  statLabel: {
    fontFamily: typography.body,
    fontSize: 13,
    color: theme.colors.textSecondary,
  },
  statValuePositive: {
    fontFamily: typography.heading,
    fontSize: 18,
    color: theme.colors.income,
  },
  statValueNegative: {
    fontFamily: typography.heading,
    fontSize: 18,
    color: theme.colors.expense,
  },
  section: {
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  listContent: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  screenContent: {
    padding: 0,
  },
  separator: {
    height: theme.spacing.xs,
  },
});
