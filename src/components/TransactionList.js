import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions, deleteTransaction }) {
  return (
    <ul>
      {transactions.map(t => (
        <TransactionItem
          key={t.id}
          transaction={t}
          deleteTransaction={deleteTransaction}
        />
      ))}
    </ul>
  );
}
