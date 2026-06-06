const transactions = [
  { category: "їжа", amount: 500 },
  { category: "транспорт", amount: 100 },
  { category: "їжа", amount: 1000 },
  { category: "розваги", amount: 300 },
  { category: "транспорт", amount: 200 }
];

const aggregateExpenses = (transactions) => {
  return transactions.reduce((acc, transaction) => {
    acc[transaction.category] =
      (acc[transaction.category] || 0) + transaction.amount;
    return acc;
  }, {});
};

console.log(aggregateExpenses(transactions));