import { useState } from 'react';
import { ArrowLeft, Phone, Mail, Shield, Settings, CreditCard, PiggyBank, TrendingUp, FileText, LogOut, Edit, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';
import { currentUser, bankCards, savingsAccounts, loanAccounts, investments, formatCurrency } from '../data/bankingData';
import BottomNavigation from '../components/BottomNavigation';

export default function ProfilePage() {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);

  const handleLogout = () => {
    // Xóa thông tin đăng nhập khỏi localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userInfo');
    // Chuyển hướng về trang chủ
    navigate('/');
  };

  const menuItems = [
    {
      icon: CreditCard,
      title: 'Quản lý thẻ',
      description: `${bankCards.length} thẻ đang hoạt động`,
      action: () => navigate('/cards')
    },
    {
      icon: PiggyBank,
      title: 'Sổ tiết kiệm',
      description: `${savingsAccounts.length} sổ tiết kiệm`,
      action: () => {}
    },
    {
      icon: TrendingUp,
      title: 'Đầu tư',
      description: `${investments.length} sản phẩm đầu tư`,
      action: () => {}
    },
    {
      icon: FileText,
      title: 'Hợp đồng vay',
      description: `${loanAccounts.length} khoản vay`,
      action: () => {}
    },
    {
      icon: Shield,
      title: 'Bảo mật',
      description: 'Cài đặt bảo mật tài khoản',
      action: () => {}
    },
    {
      icon: Settings,
      title: 'Cài đặt',
      description: 'Tùy chỉnh ứng dụng',
      action: () => {}
    }
  ];

  const totalSavings = savingsAccounts.reduce((sum, account) => sum + account.balance, 0);
  const totalInvestments = investments.reduce((sum, investment) => sum + investment.currentValue, 0);
  const totalLoans = loanAccounts.reduce((sum, loan) => sum + loan.remainingAmount, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-24 overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-black px-6 py-8 text-white sticky top-0 z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/wallet')}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <div className="text-xl font-bold">Cá nhân</div>
              <div className="text-sm opacity-80">Thông tin tài khoản</div>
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

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Profile Info */}
        <div className="px-4 -mt-6 relative z-10">
          <Card className="shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-6">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-gray-700 text-white text-lg font-bold">
                    {currentUser.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h2 className="text-xl font-bold text-gray-900">{currentUser.name}</h2>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>{currentUser.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>{currentUser.email}</span>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="mb-6" />

              {/* Account Summary */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Tài khoản chính</div>
                  <div className="font-bold text-gray-900">
                    {showBalance ? formatCurrency(currentUser.balance || 0) : '••••••••• VNĐ'}
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Số tài khoản</div>
                  <div className="font-mono text-gray-900">
                    {showBalance ? currentUser.accountNumber : '••••••••••'}
                  </div>
                </div>
              </div>

              {/* Financial Summary */}
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <PiggyBank className="w-5 h-5 text-green-600 mx-auto mb-1" />
                  <div className="text-xs text-green-600 mb-1">Tiết kiệm</div>
                  <div className="text-sm font-semibold text-green-700">
                    {showBalance ? formatCurrency(totalSavings) : '•••••'}
                  </div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                  <div className="text-xs text-blue-600 mb-1">Đầu tư</div>
                  <div className="text-sm font-semibold text-blue-700">
                    {showBalance ? formatCurrency(totalInvestments) : '•••••'}
                  </div>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <FileText className="w-5 h-5 text-red-600 mx-auto mb-1" />
                  <div className="text-xs text-red-600 mb-1">Nợ vay</div>
                  <div className="text-sm font-semibold text-red-700">
                    {showBalance ? formatCurrency(totalLoans) : '•••••'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Menu Items */}
        <div className="px-4 py-6 space-y-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer" onClick={item.action}>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">{item.title}</div>
                      <div className="text-sm text-gray-500">{item.description}</div>
                    </div>
                    <div className="text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {/* Logout */}
          <Card 
            className="border-red-200 hover:shadow-md transition-shadow cursor-pointer" 
            onClick={handleLogout}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <LogOut className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-red-600">Đăng xuất</div>
                  <div className="text-sm text-gray-500">Thoát khỏi tài khoản</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}