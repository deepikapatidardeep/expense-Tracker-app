import React, { useContext } from 'react';
import { AuthContext } from '../App';
import { LogOut, Wallet } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Wallet className="h-8 w-8 text-blue-600 mr-2" />
            <span className="text-xl font-bold text-slate-900 tracking-tight">Pro Expense Tracker</span>
          </div>
          {user && (
            <div className="flex items-center space-x-4">
              <span className="text-slate-600 font-medium hidden sm:inline">
                Welcome, <span className="text-blue-600 font-semibold">{user.name}</span>
              </span>
              <button
                onClick={logout}
                className="flex items-center px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-150"
              >
                <LogOut className="h-4 w-4 mr-1.5" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
