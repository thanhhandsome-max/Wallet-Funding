import { LogOut, Settings, Bell, Shield, HelpCircle, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';
import { currentUser } from '../data/mockData';

export default function ProfilePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userInfo');
    navigate('/');
  };

  const menuItems = [
    { icon: Settings, label: 'Cài đặt tài khoản', onClick: () => {} },
    { icon: Bell, label: 'Thông báo', onClick: () => {} },
    { icon: Shield, label: 'Bảo mật', onClick: () => {} },
    { icon: HelpCircle, label: 'Trợ giúp', onClick: () => {} },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-black px-6 py-8 text-white">
        <div className="text-center">
          <div className="w-20 h-20 bg-white/10 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            {currentUser.avatar}
          </div>
          <h1 className="text-2xl font-bold mb-1">{currentUser.name}</h1>
          <p className="text-gray-300">Thành viên HTD PAY</p>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-6 space-y-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={item.onClick}
              className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-600" />
                </div>
                <span className="font-medium text-gray-900">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          );
        })}

        {/* Logout Button */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full bg-white hover:bg-red-50 border-red-200 text-red-600 hover:text-red-700 rounded-xl p-4 h-auto justify-start"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <LogOut className="w-5 h-5 text-red-600" />
            </div>
            <span className="font-medium">Đăng xuất</span>
          </div>
        </Button>
      </div>
    </div>
  );
}