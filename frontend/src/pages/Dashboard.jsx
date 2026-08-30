import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../App';
import Navbar from '../components/Navbar';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import AnalyticsChart from '../components/AnalyticsChart';
import { Wallet, ArrowUpRight, ArrowDownRight, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { user } = useContext(AuthContext);

  // Setup Authorization headers
  const getHeaders = () => ({
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  });

  // Fetch user transactions
  const fetchTransactions = async () => {
    try {
      const response = await axios.get('/api/transactions', getHeaders());
      setTransactions(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Could not retrieve transactions. Please try refreshing.');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchTransactions();
    }
  }, [user]);

  // Handle adding new transaction
  const handleAddTransaction = async (newTx) => {
    try {
      const response = await axios.post('/api/transactions', newTx, getHeaders());
      // Prepend to top of local state list
      setTransactions((prev) => [response.data, ...prev]);
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving transaction.');
    }
  };

  // Handle transaction deletion
  const handleDeleteTransaction = async (id) => {
    try {
      await axios.delete(`/api/transactions/${id}`, getHeaders());
      // Filter out deleted item from state
      setTransactions((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting transaction.');
    }
  };

  // Compute aggregated stats
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Error Alert Box */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg flex items-center space-x-2 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />
            <span>{error}</span>
            <button onClick={() => setError('')} className="ml-auto text-xs font-semibold text-red-500 hover:underline">
              Dismiss
            </button>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Balance Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Balance</p>
              <h3 className={`text-2xl font-bold mt-1 ${totalBalance >= 0 ? 'text-slate-900' : 'text-red-600'}`}>
                ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
              <Wallet className="h-6 w-6" />
            </div>
          </div>

          {/* Income Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Income</p>
              <h3 className="text-2xl font-bold text-green-600 mt-1">
                +${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="bg-green-50 p-3 rounded-xl text-green-600">
              <ArrowUpRight className="h-6 w-6" />
            </div>
          </div>

          {/* Expenses Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Expenses</p>
              <h3 className="text-2xl font-bold text-red-600 mt-1">
                -${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
            </div>
            <div className="bg-red-50 p-3 rounded-xl text-red-600">
              <ArrowDownRight className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Dashboard Content Grid */}
        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Left Column: Form & Chart */}
            <div className="lg:col-span-1 space-y-6">
              <TransactionForm onAddTransaction={handleAddTransaction} />
              <AnalyticsChart transactions={transactions} />
            </div>

            {/* Right Column: Transaction List */}
            <div className="lg:col-span-2">
              <TransactionList
                transactions={transactions}
                onDeleteTransaction={handleDeleteTransaction}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
