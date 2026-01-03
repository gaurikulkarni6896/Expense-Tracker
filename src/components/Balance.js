export default function Balance({ transactions = [] }) {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="balance">
      <h3>Balance</h3>
      <h1>₹{total}</h1>
    </div>
  );
}
