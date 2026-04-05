import { motion } from "framer-motion";

export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const cardStyle =
    "p-6 rounded-2xl backdrop-blur-lg bg-white/40 border border-white/30 shadow-xl hover:shadow-2xl transition duration-300";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        className={cardStyle}
      >
        <h2>💰 Balance</h2>
        <p className="text-2xl font-bold">₹{balance}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        className={cardStyle}
      >
        <h2>📈 Income</h2>
        <p className="text-2xl font-bold text-green-500">
          ₹{income}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        className={cardStyle}
      >
        <h2>📉 Expenses</h2>
        <p className="text-2xl font-bold text-red-500">
          ₹{expense}
        </p>
      </motion.div>

    </div>
  );
}