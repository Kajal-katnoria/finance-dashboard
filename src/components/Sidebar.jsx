export default function Sidebar() {
  return (
    <div className="w-60 h-screen bg-gradient-to-b from-gray-900 to-gray-700 text-white p-6 fixed">
      <h2 className="text-2xl font-bold mb-8">💰 Dashboard</h2>

      <ul className="space-y-4">
        <li className="hover:bg-white/10 p-2 rounded cursor-pointer">
          Overview
        </li>
        <li className="hover:bg-white/10 p-2 rounded cursor-pointer">
          Transactions
        </li>
        <li className="hover:bg-white/10 p-2 rounded cursor-pointer">
          Insights
        </li>
      </ul>
    </div>
  );
}