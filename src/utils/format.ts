import { TransactionType } from "../types/models";

export const formatCurrency = (value: number) =>
  value.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });

export const formatAmountWithSign = (value: number, type: TransactionType) => {
  const sign = type === "expense" ? "-" : "+";
  return `${sign}${formatCurrency(value)}`;
};
