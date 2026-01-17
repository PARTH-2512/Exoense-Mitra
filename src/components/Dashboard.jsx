import { useContext } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { context } from '../context/MainContextApi.jsx';

const Dashboard = () => {
  const { allexpense, deleteExpense } = useContext(context);
  const expenses = allexpense || [];

  // Aggregate by category
  const categoryData = Object.values(
    expenses.reduce((acc, item) => {
      acc[item.category] = acc[item.category] || {
        name: item.category,
        value: 0,
        type: item.type
      };
      acc[item.category].value += Number(item.price);
      return acc;
    }, {})
  );

  // Find max value for color intensity scaling
  const maxCategoryValue = Math.max(...categoryData.map(c => c.value), 1);

  // Color function
  const getColorByValue = (value, max, type) => {
    const intensity = value / max; // 0 → 1

    if (type === "expense") {
      return `rgba(239, 68, 68, ${0.4 + intensity * 0.6})`; // red shades
    }

    return `rgba(34, 197, 94, ${0.4 + intensity * 0.6})`; // green shades
  };

  // Income vs Expense totals
  const typeData = [
    {
      name: "Income",
      value: expenses
        .filter(e => e.type === "income")
        .reduce((sum, e) => sum + Number(e.price), 0),
      fill: "rgba(34, 197, 94, 0.8)"
    },
    {
      name: "Expense",
      value: expenses
        .filter(e => e.type === "expense")
        .reduce((sum, e) => sum + Number(e.price), 0),
      fill: "rgba(239, 68, 68, 0.8)"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Financial Dashboard</h1>
          <p className="text-gray-600">Visualize your income and expenses at a glance</p>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Pie Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Spending by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={100}>
                  {categoryData.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={getColorByValue(entry.value, maxCategoryValue, entry.type)}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Income vs Expenses</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={typeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {typeData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Table */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">All Transactions</h2>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-200">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Sr No.</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Time</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.length > 0 ? expenses.map((item, index) => (
                    <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{index + 1}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">₹{item.price}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{item.description}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{item.date}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{item.time}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{item.category}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          item.type === 'income' 
                            ? 'text-green-700 bg-green-100' 
                            : 'text-red-700 bg-red-100'
                        }`}>
                          {item.type}
                        </span>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan='7' className='px-6 py-8 text-center text-gray-500'>No transactions recorded yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
