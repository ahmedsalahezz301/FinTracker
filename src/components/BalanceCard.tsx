import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

interface BalanceCardProps {
  balance: number;
  income: number;
  expense: number;
}

export function BalanceCard({ balance, income, expense }: BalanceCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* Total Balance */}
      <div className="bg-card text-card-foreground p-6 rounded-2xl shadow-sm border border-border flex flex-col justify-between">
        <div className="flex items-center gap-2 text-muted-foreground mb-2">
          <Wallet className="w-4 h-4" />
          <h2 className="text-sm font-medium uppercase tracking-wider">Total Balance</h2>
        </div>
        <p className="text-3xl font-bold">{formatCurrency(balance)}</p>
      </div>

      {/* Total Income */}
      <div className="bg-card text-card-foreground p-6 rounded-2xl shadow-sm border border-border flex flex-col justify-between">
        <div className="flex items-center gap-2 text-emerald-500 mb-2">
          <div className="bg-emerald-500/10 p-1 rounded-full">
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Total Income</h2>
        </div>
        <p className="text-2xl font-bold text-emerald-500">{formatCurrency(income)}</p>
      </div>

      {/* Total Expense */}
      <div className="bg-card text-card-foreground p-6 rounded-2xl shadow-sm border border-border flex flex-col justify-between">
        <div className="flex items-center gap-2 text-rose-500 mb-2">
          <div className="bg-rose-500/10 p-1 rounded-full">
            <ArrowDownRight className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Total Expense</h2>
        </div>
        <p className="text-2xl font-bold text-rose-500">{formatCurrency(expense)}</p>
      </div>
    </div>
  );
}
