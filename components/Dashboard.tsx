
import React, { useState } from 'react';
import { useGlobal } from '../context/GlobalContext';
import GlassCard from './GlassCard';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Plus, Target, TrendingUp, Pencil, Trash2, X } from 'lucide-react';
import { Category, SavingsGoal } from '../types';

export default function Dashboard() {
  const { userProfile, transactions, savingsGoals, addGoal, deleteGoal, updateGoal } = useGlobal();
  
  // Modal State
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);

  // Form State
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalCurrent, setGoalCurrent] = useState('');
  const [goalColor, setGoalColor] = useState('#10b981');

  // Stats Calculation
  const totalIncome = transactions.filter(t => t.type === 'INCOME').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'EXPENSE').reduce((acc, t) => acc + t.amount, 0);
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(0) : 0;

  // Chart Data Preparation
  const chartData = transactions
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(t => ({
      date: new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      amount: t.type === 'INCOME' ? t.amount : -t.amount
    }))
    .reduce((acc: any[], curr) => {
      const lastBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0;
      acc.push({ ...curr, balance: lastBalance + curr.amount });
      return acc;
    }, []);

  // Category Allocation Data
  const expensesByCategory = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));
  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];
  const PALETTE = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

  // Handlers
  const handleOpenAdd = () => {
    setEditingGoal(null);
    setGoalName('');
    setGoalTarget('');
    setGoalCurrent('0');
    setGoalColor(PALETTE[0]);
    setIsGoalModalOpen(true);
  };

  const handleOpenEdit = (goal: SavingsGoal) => {
    setEditingGoal(goal);
    setGoalName(goal.name);
    setGoalTarget(goal.target.toString());
    setGoalCurrent(goal.current.toString());
    setGoalColor(goal.color);
    setIsGoalModalOpen(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalName || !goalTarget) return;

    const payload = {
      name: goalName,
      target: parseFloat(goalTarget),
      current: parseFloat(goalCurrent) || 0,
      color: goalColor
    };

    if (editingGoal) {
      updateGoal(editingGoal.id, payload);
    } else {
      addGoal(payload);
    }
    setIsGoalModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-24 md:pb-0 animate-fadeInUp">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Welcome back, {userProfile?.name.split(' ')[0]}</h1>
          <p className="text-slate-500 dark:text-slate-400">Here's your financial overview</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
          <TrendingUp size={16} />
          <span className="font-bold">{savingsRate}% Saved</span>
        </div>
      </div>

      {/* Net Worth Chart */}
      <GlassCard className="p-6 h-80">
        <h3 className="text-lg font-bold mb-4">Net Worth Growth</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', color: '#fff' }} 
              itemStyle={{ color: '#10b981' }}
            />
            <Area type="monotone" dataKey="balance" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Allocation */}
        <GlassCard className="p-6 h-72">
          <h3 className="text-lg font-bold mb-2">Expense Allocation</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                 contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Savings Goals */}
        <GlassCard className="p-6 h-72 overflow-y-auto">
          <div className="flex justify-between items-center mb-4 sticky top-0 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md py-2 z-10 -mx-2 px-2 rounded-t-lg">
            <h3 className="text-lg font-bold">Savings Goals</h3>
            <button 
              onClick={handleOpenAdd}
              className="p-1.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-emerald-500 hover:text-white transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
          
          <div className="space-y-4">
            {savingsGoals.map(goal => (
              <div key={goal.id} className="group relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-bold text-slate-700 dark:text-slate-200">{goal.name}</span>
                  <div className="flex items-center gap-2">
                     <span className="font-medium text-slate-500">${goal.current} / ${goal.target}</span>
                     {/* Action Buttons */}
                     <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleOpenEdit(goal)}
                          className="p-1 text-slate-400 hover:text-blue-500"
                        >
                          <Pencil size={14} />
                        </button>
                        <button 
                          onClick={() => deleteGoal(goal.id)}
                          className="p-1 text-slate-400 hover:text-red-500"
                        >
                          <Trash2 size={14} />
                        </button>
                     </div>
                  </div>
                </div>
                <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%`, backgroundColor: goal.color }}
                  />
                </div>
              </div>
            ))}
            {savingsGoals.length === 0 && (
              <div className="text-center text-slate-400 py-8">
                <Target className="mx-auto mb-2 opacity-50" />
                <p className="text-sm">No goals yet. Start saving!</p>
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Goal Modal */}
      {isGoalModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <GlassCard className="w-full max-w-md p-6 animate-fadeInUp">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold dark:text-white">
                {editingGoal ? 'Edit Goal' : 'New Goal'}
              </h3>
              <button onClick={() => setIsGoalModalOpen(false)}><X className="dark:text-white" /></button>
            </div>
            <form onSubmit={handleSaveGoal} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-500 mb-1">Goal Name</label>
                <input 
                  type="text" 
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                  className="w-full bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white focus:outline-none focus:border-emerald-500"
                  placeholder="e.g. New Car"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-500 mb-1">Target ($)</label>
                  <input 
                    type="number" 
                    value={goalTarget}
                    onChange={(e) => setGoalTarget(e.target.value)}
                    className="w-full bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white focus:outline-none focus:border-emerald-500"
                    placeholder="5000"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-500 mb-1">Current ($)</label>
                  <input 
                    type="number" 
                    value={goalCurrent}
                    onChange={(e) => setGoalCurrent(e.target.value)}
                    className="w-full bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white focus:outline-none focus:border-emerald-500"
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-slate-500 mb-2">Color Tag</label>
                <div className="flex gap-2 flex-wrap">
                  {PALETTE.map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setGoalColor(color)}
                      className={`w-8 h-8 rounded-full transition-transform ${goalColor === color ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-slate-900' : 'hover:scale-110'}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg transition-colors shadow-lg shadow-emerald-500/30"
              >
                {editingGoal ? 'Update Goal' : 'Create Goal'}
              </button>
            </form>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
