
import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import GlassCard from './GlassCard';
import { ArrowDownLeft, ArrowUpRight, Trash2, Plus, X, Undo2 } from 'lucide-react';
import { Category, TransactionType } from '../types';

export default function Transactions() {
  const { transactions, addTransaction, deleteTransaction, isUndoAvailable, undoDeleteTransaction } = useGlobal();
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState<'ALL' | 'INCOME' | 'EXPENSE'>('ALL');

  // Form State
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>(Category.OTHER);
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;
    
    addTransaction({
      amount: parseFloat(amount),
      description,
      category,
      type,
      date: new Date().toISOString()
    });
    
    // Reset and close
    setAmount('');
    setDescription('');
    setShowAddModal(false);
  };

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'ALL') return true;
    return t.type === filter;
  });

  return (
    <div className="h-full relative pb-24 md:pb-0 animate-fadeInUp">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold dark:text-white">Activity</h2>
        <div className="flex gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          {['ALL', 'INCOME', 'EXPENSE'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                filter === f 
                ? 'bg-white dark:bg-slate-700 shadow text-emerald-600 dark:text-emerald-400' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredTransactions.map(tx => (
          <GlassCard key={tx.id} className="p-4 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full ${
                tx.type === TransactionType.INCOME 
                  ? 'bg-emerald-500/10 text-emerald-500' 
                  : 'bg-red-500/10 text-red-500'
              }`}>
                {tx.type === TransactionType.INCOME ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
              </div>
              <div>
                <p className="font-bold dark:text-white">{tx.description}</p>
                <p className="text-xs text-slate-500">{new Date(tx.date).toLocaleDateString()} • {tx.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`font-bold ${
                tx.type === TransactionType.INCOME ? 'text-emerald-500' : 'text-slate-900 dark:text-white'
              }`}>
                {tx.type === TransactionType.INCOME ? '+' : '-'}${tx.amount.toFixed(2)}
              </span>
              <button 
                onClick={() => deleteTransaction(tx.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </GlassCard>
        ))}
        {filteredTransactions.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            No transactions found.
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      <button 
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 md:bottom-8 right-6 md:right-8 w-14 h-14 bg-emerald-500 text-white rounded-full shadow-lg hover:bg-emerald-600 hover:scale-110 transition-all flex items-center justify-center z-50"
      >
        <Plus size={24} />
      </button>

      {/* Undo Toast */}
      {isUndoAvailable && (
        <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <button 
            onClick={undoDeleteTransaction}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full shadow-xl hover:bg-slate-800"
          >
            <Undo2 size={16} /> Undo Delete
          </button>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <GlassCard className="w-full max-w-md p-6 animate-fadeInUp">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold dark:text-white">Add Transaction</h3>
              <button onClick={() => setShowAddModal(false)}><X className="dark:text-white" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-500 mb-1">Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    type="button" 
                    onClick={() => setType(TransactionType.EXPENSE)}
                    className={`p-2 rounded-lg border ${type === TransactionType.EXPENSE ? 'border-red-500 bg-red-500/10 text-red-500' : 'border-slate-200 dark:border-slate-700 text-slate-500'}`}
                  >
                    Expense
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setType(TransactionType.INCOME)}
                    className={`p-2 rounded-lg border ${type === TransactionType.INCOME ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500' : 'border-slate-200 dark:border-slate-700 text-slate-500'}`}
                  >
                    Income
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-500 mb-1">Amount</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white focus:outline-none focus:border-emerald-500"
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-slate-500 mb-1">Description</label>
                <input 
                  type="text" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white focus:outline-none focus:border-emerald-500"
                  placeholder="e.g. Weekly Groceries"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-slate-500 mb-1">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white focus:outline-none focus:border-emerald-500 [&>option]:text-slate-900"
                >
                  {Object.values(Category).map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg transition-colors shadow-lg shadow-emerald-500/30"
              >
                Add Transaction
              </button>
            </form>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
