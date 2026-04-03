/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Header } from './components/Header';
import { BalanceCard } from './components/BalanceCard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { ExpenseChart } from './components/ExpenseChart';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Transaction } from './types';

export default function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('fintrack_transactions', []);
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('fintrack_theme', false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleAddTransaction = (newTransactionData: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...newTransactionData,
      id: crypto.randomUUID(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const { balance, income, expense } = transactions.reduce(
    (acc, curr) => {
      if (curr.type === 'income') {
        acc.income += curr.amount;
        acc.balance += curr.amount;
      } else {
        acc.expense += curr.amount;
        acc.balance -= curr.amount;
      }
      return acc;
    },
    { balance: 0, income: 0, expense: 0 }
  );

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        
        <main>
          <BalanceCard balance={balance} income={income} expense={expense} />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
              <TransactionForm onAddTransaction={handleAddTransaction} />
              <ExpenseChart transactions={transactions} />
            </div>
            
            <div className="lg:col-span-2">
              <TransactionList 
                transactions={transactions} 
                onDelete={handleDeleteTransaction} 
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
