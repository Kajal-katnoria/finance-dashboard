import { useState } from "react";

export default function AddTransaction({ setTransactions }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("expense");

  const handleAdd = () => {
    if (!amount || !category) return;

    setTransactions(prev => [
      ...prev,
      {
        id: Date.now(),
        amount: Number(amount),
        category,
        type,
      },
    ]);

    setAmount("");
    setCategory("");
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow">
      <h2 className="font-semibold mb-2">Add Transaction</h2>

      <input
        placeholder="Amount"
        className="border p-2 m-1"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        placeholder="Category"
        className="border p-2 m-1"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <select
        className="border p-2 m-1"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button
        onClick={handleAdd}
        className="bg-green-500 text-white px-4 py-2 rounded m-1"
      >
        Add
      </button>
    </div>
  );
}