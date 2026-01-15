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
    <div className="p-6 space-y-10">

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Pie Chart */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Category Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={120}>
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
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Income vs Expense</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={typeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value">
                {typeData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full text-center border">
          <thead className="bg-gray-100">
            <tr>
              <th>Sr No.</th>
              <th>Price</th>
              <th>Description</th>
              <th>Date</th>
              <th>Time</th>
              <th>Category</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((item, index) => (
              <tr key={item.id} className="border-t">
                <td>{index + 1}</td>
                <td>₹{item.price}</td>
                <td>{item.description}</td>
                <td>{item.date}</td>
                <td>{item.time}</td>
                <td>{item.category}</td>
                <td className={item.type === "income" ? "text-green-600" : "text-red-600"}>
                  {item.type}
                </td>
                
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Dashboard;
