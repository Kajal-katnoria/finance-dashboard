import { useState, useEffect } from "react";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import AddTransaction from "./components/AddTransaction";
import Sidebar from "./components/Sidebar";

const initialData = [
  { id: 1, amount: 500, category: "Food", type: "expense" },
  { id: 2, amount: 2000, category: "Salary", type: "income" },
  { id: 3, amount: 800, category: "Travel", type: "expense" },
];

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("data");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [dark, setDark] = useState(false);

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div
      className={
        dark
          ? "flex bg-gradient-to-br from-gray-900 to-gray-800 text-white min-h-screen"
          : "flex bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 min-h-screen"
      }
    >
      <Sidebar />

      <div className="ml-60 w-full p-6 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">
              Kajal’s Finance Dashboard
            </h1>
            <p className="text-sm opacity-70">
              {new Date().toDateString()}
            </p>
          </div>

          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 bg-black text-white rounded"
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <p className="text-lg">Welcome back, Kajal 👋</p>

        <AddTransaction setTransactions={setTransactions} />

        <SummaryCards transactions={transactions} />
        <Charts transactions={transactions} />
        <Transactions transactions={transactions} />
        <Insights transactions={transactions} />
      </div>
    </div>
  );
}