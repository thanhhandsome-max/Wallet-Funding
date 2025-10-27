import { getRecentTransactions, formatCurrency } from '../data/bankingData';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TransactionList() {
  const navigate = useNavigate();
  const recentTransactions = getRecentTransactions(5);

  const getAmountColor = (amount: number) => {
    return amount >= 0 ? 'text-green-700' : 'text-red-700';
  };

  const getTransactionIcon = (type: string, amount: number) => {
    if (amount >= 0) {
      return <div className="w-2 h-2 bg-green-600 rounded-full"></div>;
    } else {
      return <div className="w-2 h-2 bg-red-600 rounded-full"></div>;
    }
  };

  const formatTransactionAmount = (amount: number) => {
    const formatted = formatCurrency(Math.abs(amount));
    return amount >= 0 ? `+${formatted}` : `-${formatted}`;
  };

  return (
    <div className="px-4 pb-24">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Giao dịch gần đây</h2>
        <button 
          onClick={() => navigate('/history')}
          className="text-gray-600 text-sm font-medium flex items-center hover:text-gray-800 transition-colors"
        >
          Xem tất cả
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
      
      <div className="space-y-2">
        {recentTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center space-x-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all duration-200 cursor-pointer"
          >
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
              {getTransactionIcon(transaction.type, transaction.amount)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="font-medium text-gray-900 text-sm mb-1">
                {transaction.title}
              </div>
              <div className="text-xs text-gray-500 leading-relaxed">
                {transaction.description}
              </div>
            </div>
            
            <div className="text-right flex-shrink-0">
              <div className={`font-semibold text-sm ${getAmountColor(transaction.amount)}`}>
                {formatTransactionAmount(transaction.amount)}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Thành công
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}