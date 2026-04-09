export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
  EditExpense: { expenseId: string };
};

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type TabParamList = {
  Home: undefined;
  AddExpense: undefined;
  Profile: undefined;
};
