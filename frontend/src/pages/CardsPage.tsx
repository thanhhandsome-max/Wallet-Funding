import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import BankCard from '../components/BankCard';
import BottomNavigation from '../components/BottomNavigation';

const bankCards = [
  {
    id: '1',
    cardNumber: '1111 2222 333 9012',
    holderName: 'NGUYEN VAN A',
    expiryDate: '12/28',
    balance: 15750000,
    bankName: 'MB Bank',
    cardType: 'visa' as const,
    cardLevel: 'platinum' as const
  },
  {
    id: '2',
    cardNumber: '1111 2222 333 5678',
    holderName: 'NGUYEN VAN A',
    expiryDate: '06/27',
    balance: 8500000,
    bankName: 'Techcombank',
    cardType: 'visa' as const,
    cardLevel: 'gold' as const
  },
  {
    id: '3',
    cardNumber: '1111 2222 333 3456',
    holderName: 'NGUYEN VAN A',
    expiryDate: '09/26',
    balance: 12300000,
    bankName: 'Vietcombank',
    cardType: 'mastercard' as const,
    cardLevel: 'platinum' as const
  }
];

export default function CardsPage() {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-black px-6 py-8 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/')}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <div className="text-xl font-bold">Quản lý thẻ</div>
              <div className="text-sm opacity-80">Thẻ ghi nợ & tín dụng</div>
            </div>
          </div>
          <button 
            onClick={() => setShowBalance(!showBalance)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            {showBalance ? <Eye className="w-6 h-6" /> : <EyeOff className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Cards List */}
      <div className="px-4 py-6 space-y-6">
        {bankCards.map((card) => (
          <BankCard
            key={card.id}
            cardNumber={card.cardNumber}
            holderName={card.holderName}
            expiryDate={card.expiryDate}
            balance={card.balance}
            bankName={card.bankName}
            cardType={card.cardType}
            cardLevel={card.cardLevel}
          />
        ))}

        {/* Add New Card */}
        <Card className="border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors cursor-pointer">
          <CardContent className="p-8 text-center">
            <Plus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <div className="text-gray-600 font-medium mb-2">Đăng ký thẻ mới</div>
            <div className="text-sm text-gray-500">Thẻ ghi nợ, tín dụng hoặc thẻ tiết kiệm</div>
          </CardContent>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
}