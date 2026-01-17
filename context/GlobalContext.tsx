
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  AppState, 
  Transaction, 
  SavingsGoal, 
  UserProfile, 
  Category, 
  TransactionType 
} from '../types';
import { auth, db } from '../services/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { collection, onSnapshot, query, where, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';

interface GlobalContextType extends AppState {
  login: (email: string, username?: string) => Promise<void>;
  logout: () => Promise<void>;
  toggleTheme: () => void;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  undoDeleteTransaction: () => void;
  addGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  deleteGoal: (id: string) => void;
  updateGoal: (id: string, updates: Partial<SavingsGoal>) => void;
  upgradeToPro: () => Promise<void>;
  updateUserProfile: (name: string, avatar: string) => void;
  isUndoAvailable: boolean;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) throw new Error('useGlobal must be used within a GlobalProvider');
  return context;
};

export const GlobalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [isPremium, setIsPremium] = useState(false);
  const [deletedTx, setDeletedTx] = useState<{ tx: Transaction; timeoutId: ReturnType<typeof setTimeout> } | null>(null);

  // Initialize Theme State Lazily
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
       const saved = localStorage.getItem('theme');
       if (saved === 'light' || saved === 'dark') return saved;
       // Default to dark
       if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    }
    return 'dark';
  });

  // Theme Side Effects
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setUserProfile({
          uid: firebaseUser.uid,
          name: firebaseUser.displayName || 'User',
          email: firebaseUser.email || '',
          avatar: firebaseUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${firebaseUser.uid}`
        });
      } else {
        setUserProfile(null);
        setTransactions([]);
        setSavingsGoals([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const login = async (email: string, username?: string) => {
    // In a real app, this would use createUserWithEmailAndPassword or signInWithEmailAndPassword
    // For this demo, we simulate a successful login and set local state
    const mockUser = {
      uid: 'demo-user-' + Math.random().toString(36).substr(2, 9),
      name: username || email.split('@')[0],
      email: email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    };
    setUserProfile(mockUser);
    // Start with empty data for new users
    setTransactions([]);
    setSavingsGoals([]);
  };

  const logout = async () => {
    await auth.signOut();
    setUserProfile(null);
    setTransactions([]);
    setSavingsGoals([]);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx = { ...tx, id: Math.random().toString(36).substr(2, 9) };
    setTransactions(prev => [newTx, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    const txToDelete = transactions.find(t => t.id === id);
    if (!txToDelete) return;

    setTransactions(prev => prev.filter(t => t.id !== id));

    if (deletedTx) clearTimeout(deletedTx.timeoutId);

    const timeoutId = setTimeout(() => {
      setDeletedTx(null);
    }, 5000);

    setDeletedTx({ tx: txToDelete, timeoutId });
  };

  const undoDeleteTransaction = () => {
    if (deletedTx) {
      clearTimeout(deletedTx.timeoutId);
      setTransactions(prev => {
        const newDetails = [...prev, deletedTx.tx];
        return newDetails.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      });
      setDeletedTx(null);
    }
  };

  const addGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    const newGoal = { ...goal, id: Math.random().toString(36).substr(2, 9) };
    setSavingsGoals(prev => [...prev, newGoal]);
  };

  const deleteGoal = (id: string) => {
    setSavingsGoals(prev => prev.filter(g => g.id !== id));
  };

  const updateGoal = (id: string, updates: Partial<SavingsGoal>) => {
    setSavingsGoals(prev => prev.map(g => g.id === id ? { ...g, ...updates } : g));
  };

  const upgradeToPro = async () => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setIsPremium(true);
        resolve();
      }, 2000);
    });
  };

  const updateUserProfile = (name: string, avatar: string) => {
    if (userProfile) {
      setUserProfile({ ...userProfile, name, avatar });
    }
  };

  return (
    <GlobalContext.Provider value={{
      transactions,
      savingsGoals,
      isPremium,
      isAuthenticated: !!userProfile,
      userProfile,
      theme,
      login,
      logout,
      toggleTheme,
      addTransaction,
      deleteTransaction,
      undoDeleteTransaction,
      addGoal,
      deleteGoal,
      updateGoal,
      upgradeToPro,
      updateUserProfile,
      isUndoAvailable: !!deletedTx
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
