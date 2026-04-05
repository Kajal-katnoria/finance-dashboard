export default function Insights({ transactions }) {
  const categoryTotals = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  const highestCategory = Object.keys(categoryTotals).reduce(
    (a, b) => (categoryTotals[a] > categoryTotals[b] ? a : b),
    ""
  );

  return (
    <div className="mt-8 p-6 bg-yellow-100 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-2">Insights</h2>
      <p className="text-lg">
        Highest spending category:{" "}
        <span className="font-bold">{highestCategory}</span>
      </p>
    </div>
  );
}