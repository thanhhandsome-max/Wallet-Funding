import { useState } from 'react';
import { quickActions } from '../data/mockData';
import { 
  ArrowLeftRight, 
  Receipt, 
  Smartphone, 
  PiggyBank, 
  Banknote, 
  Shield, 
  TrendingUp, 
  Clock,
  CreditCard
} from 'lucide-react';
import TransferModal from './TransferModal';
import ServiceModal from './ServiceModals';
import BankTopupModal from './BankTopupModal';
import { useNavigate } from 'react-router-dom';

export default function QuickActions() {
  const navigate = useNavigate();
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [transferType, setTransferType] = useState<'transfer' | 'topup' | null>(null);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [serviceType, setServiceType] = useState<'savings' | 'loan' | 'insurance' | 'investment' | null>(null);
  const [bankTopupModalOpen, setBankTopupModalOpen] = useState(false);

  const getIcon = (title: string) => {
    switch (title) {
      case 'Chuyển khoản':
        return <ArrowLeftRight className="w-5 h-5 text-white" />;
      case 'Thanh toán hóa đơn':
        return <Receipt className="w-5 h-5 text-white" />;
      case 'Nạp tiền điện thoại':
        return <Smartphone className="w-5 h-5 text-white" />;
      case 'Nạp tiền':
        return <CreditCard className="w-5 h-5 text-white" />;
      case 'Mở sổ tiết kiệm':
        return <PiggyBank className="w-5 h-5 text-white" />;
      case 'Vay tín dụng':
        return <Banknote className="w-5 h-5 text-white" />;
      case 'Mua bảo hiểm':
        return <Shield className="w-5 h-5 text-white" />;
      case 'Đầu tư chứng khoán':
        return <TrendingUp className="w-5 h-5 text-white" />;
      case 'Lịch sử giao dịch':
        return <Clock className="w-5 h-5 text-white" />;
      default:
        return <div className="w-5 h-5 bg-white/20 rounded"></div>;
    }
  };

  const handleActionClick = (title: string) => {
    switch (title) {
      case 'Chuyển khoản':
        setTransferType('transfer');
        setTransferModalOpen(true);
        break;
      case 'Nạp tiền điện thoại':
        setTransferType('topup');
        setTransferModalOpen(true);
        break;
      case 'Nạp tiền':
        setBankTopupModalOpen(true);
        break;
      case 'Mở sổ tiết kiệm':
        setServiceType('savings');
        setServiceModalOpen(true);
        break;
      case 'Vay tín dụng':
        setServiceType('loan');
        setServiceModalOpen(true);
        break;
      case 'Mua bảo hiểm':
        setServiceType('insurance');
        setServiceModalOpen(true);
        break;
      case 'Đầu tư chứng khoán':
        setServiceType('investment');
        setServiceModalOpen(true);
        break;
      case 'Lịch sử giao dịch':
        navigate('/history');
        break;
      case 'Thanh toán hóa đơn':
        alert('Chức năng thanh toán hóa đơn sẽ được cập nhật sớm!');
        break;
      default:
        break;
    }
  };

  return (
    <>
      <div className="px-4 py-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Dịch vụ ngân hàng</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => handleActionClick(action.title)}
              className="flex flex-col items-center p-4 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md group"
            >
              <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                {getIcon(action.title)}
              </div>
              <span className="text-xs text-gray-700 text-center leading-tight font-medium">
                {action.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <TransferModal 
        isOpen={transferModalOpen}
        onClose={() => {
          setTransferModalOpen(false);
          setTransferType(null);
        }}
        type={transferType}
      />

      <ServiceModal
        isOpen={serviceModalOpen}
        onClose={() => {
          setServiceModalOpen(false);
          setServiceType(null);
        }}
        type={serviceType}
      />

      <BankTopupModal
        isOpen={bankTopupModalOpen}
        onClose={() => setBankTopupModalOpen(false)}
      />
    </>
  );
}