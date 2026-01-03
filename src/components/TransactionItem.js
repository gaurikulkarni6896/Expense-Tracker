export default function TransactionItem({ transaction, deleteTransaction }) {
  return (
    <li className={transaction.amount < 0 ? "expense" : "income"}>
      {transaction.text}
      <span>₹{transaction.amount}</span>
      <button onClick={() => deleteTransaction(transaction.id)}>❌</button>
    </li>
  );
}
