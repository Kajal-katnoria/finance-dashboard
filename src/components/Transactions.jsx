import { useState } from "react";

export default function Transactions({ transactions }) {
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 bg-white/40 backdrop-blur rounded-xl shadow">
      
      {/* Title + Total Count */}
      <h2 className="text-xl font-semibold mb-2">Transactions</h2>

      <h3 className="mb-4 text-sm text-gray-700">
        Total Transactions: {transactions.length}
      </h3>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by category..."
        className="border p-2 mb-4 w-full rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Category</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr key={t.id} className="text-center border-t">
              <td className="p-2">{t.category}</td>
              <td className="p-2">₹{t.amount}</td>
              <td
                className={`p-2 ${
                  t.type === "income"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {t.type}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Empty Case */}
      {filtered.length === 0 && (
        <p className="text-center mt-4 text-gray-500">
          No transactions found
        </p>
      )}
    </div>
  );
}