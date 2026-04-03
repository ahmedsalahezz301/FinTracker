import { Trash2 } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency, formatDate, cn } from '../utils/formatters';

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

export function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const isIncome = transaction.type === 'income';

  return (
    <div className="group flex items-center justify-between p-4 bg-background border border-border rounded-xl hover:shadow-sm transition-all">
      <div className="flex items-center gap-4">
        <div
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold',
            isIncome ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
          )}
        >
          {transaction.category.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-foreground">{transaction.title}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
            <span>{transaction.category}</span>
            <span>•</span>
            <span>{formatDate(transaction.date)}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <span
          className={cn(
            'font-semibold',
            isIncome ? 'text-emerald-500' : 'text-foreground'
          )}
        >
          {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
        </span>
        <button
          onClick={() => onDelete(transaction.id)}
          className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
          aria-label="Delete transaction"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
