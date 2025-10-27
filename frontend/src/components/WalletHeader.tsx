import { Bell, Search, Menu } from 'lucide-react';
import { currentUser } from '.././data/mockData';

export default function WalletHeader() {
  return (
    <div className="bg-gradient-to-r from-gray-800 to-black px-6 py-8 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 bg-white/10 border border-white/20 rounded-full flex items-center justify-center font-bold text-sm">
            {currentUser.avatar}
          </div>
          <div>
            <div className="text-xl font-bold mb-1">HTD PAY</div>
            <div className="text-sm opacity-80">Chào mừng, {currentUser.name}</div>
          </div>
        </div>
        <div className="flex items-center space-x-5">
          <Search className="w-6 h-6 opacity-70 hover:opacity-100 cursor-pointer" />
          <Bell className="w-6 h-6 opacity-70 hover:opacity-100 cursor-pointer" />
          <Menu className="w-6 h-6 opacity-70 hover:opacity-100 cursor-pointer" />
        </div>
      </div>
    </div>
  );
}