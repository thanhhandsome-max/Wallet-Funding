import { Eye, EyeOff, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import TransferModal from './TransferModal';
import BankTopupModal from './BankTopupModal';

export default function BalanceCard() {
  const [showBalance, setShowBalance] = useState(true);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [bankTopupModalOpen, setBankTopupModalOpen] = useState(false);
  
  const balance = 24500000000;
  const accountNumber = "111111111";

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
  };

  const handleTransferClick = () => {
    setTransferModalOpen(true);
  };

  const handleTopupClick = () => {
    setBankTopupModalOpen(true);
  };

  return (
    <>
      {/* Account Balance Card */}
      <div className="bg-gradient-to-br from-gray-100 to-white mx-4 -mt-6 rounded-2xl p-6 shadow-xl border border-gray-200 relative z-10 mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm text-gray-600 font-medium">Tài khoản thanh toán</div>
          <button 
            onClick={() => setShowBalance(!showBalance)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            {showBalance ? <Eye className="w-4 h-4 text-gray-600" /> : <EyeOff className="w-4 h-4 text-gray-600" />}
          </button>
        </div>
        
        <div className="text-xs text-gray-500 mb-4">STK: {accountNumber}</div>
        
        <div className="text-3xl font-bold text-gray-900 mb-6">
          {showBalance ? formatCurrency(balance) : '••••••••• VNĐ'}
        </div>
        
        <div className="flex space-x-3">
          <Button 
            onClick={handleTransferClick}
            variant="outline" 
            className="flex-1 bg-white hover:bg-gray-50 text-gray-700 border-gray-300 rounded-xl py-3 font-medium"
          >
            <ArrowUpRight className="w-4 h-4 mr-2" />
            Chuyển tiền
          </Button>
          <Button 
            onClick={handleTopupClick}
            variant="outline" 
            className="flex-1 bg-white hover:bg-gray-50 text-gray-700 border-gray-300 rounded-xl py-3 font-medium"
          >
            <ArrowDownLeft className="w-4 h-4 mr-2" />
            Nạp tiền
          </Button>
        </div>
      </div>

      <TransferModal 
        isOpen={transferModalOpen}
        onClose={() => setTransferModalOpen(false)}
        type="transfer"
      />

      <BankTopupModal
        isOpen={bankTopupModalOpen}
        onClose={() => setBankTopupModalOpen(false)}
      />
    </>
  );
}