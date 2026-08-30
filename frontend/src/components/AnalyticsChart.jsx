import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f97316', // orange
  '#64748b'  // slate (for other)
];

export default function AnalyticsChart({ transactions }) {
  // Aggregate expenses by category
  const expenseData = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, current) => {
      const existing = acc.find((item) => item.name === current.category);
      if (existing) {
        existing.value += Math.abs(current.amount);
      } else {
        acc.push({ name: current.category, value: Math.abs(current.amount) });
      }
      return acc;
    }, []);

  const totalExpense = expenseData.reduce((sum, item) => sum + item.value, 0);

  // Formatting chart label (Only show label if percentage > 5% to prevent overlap)
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return percent > 0.05 ? (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" className="text-xs font-semibold">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    ) : null;
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col h-full">
      <div className="border-b border-slate-100 pb-3 mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Expense Breakdown</h3>
        <p className="text-xs text-slate-500 mt-0.5">Distribution of spending across categories</p>
      </div>

      {expenseData.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-slate-400 text-sm py-12">
          No expenses recorded to analyze.
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomizedLabel}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`$${value.toFixed(2)}`, 'Total Spent']}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="w-full mt-4 border-t border-slate-100 pt-4 text-sm space-y-2">
            <div className="flex justify-between font-semibold text-slate-950">
              <span>Total Expenses</span>
              <span className="text-red-600">${totalExpense.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
