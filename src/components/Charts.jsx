import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Charts({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const pieData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">

      <div className="p-4 bg-white/40 backdrop-blur rounded-xl shadow">
        <LineChart width={300} height={200} data={transactions}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#6366f1" />
        </LineChart>
      </div>

      <div className="p-4 bg-white/40 backdrop-blur rounded-xl shadow">
        <PieChart width={300} height={200}>
          <Pie data={pieData} dataKey="value" outerRadius={80}>
            <Cell fill="#22c55e" />
            <Cell fill="#ef4444" />
          </Pie>
        </PieChart>
      </div>

    </div>
  );
}