
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: 'ADMIN' | 'STAFF' | 'GUEST';
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role }) => {
  const adminItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'rooms', label: 'Room Management', icon: '🏨' },
    { id: 'bookings', label: 'Reservations', icon: '📅' },
    { id: 'analytics', label: 'AI Analytics', icon: '🧠' },
    { id: 'staff', label: 'Staff/Ops', icon: '👷' },
  ];

  const guestItems = [
    { id: 'book', label: 'Book a Room', icon: '✨' },
    { id: 'my-bookings', label: 'My Stays', icon: '🧳' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  const items = role === 'ADMIN' ? adminItems : guestItems;

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0 z-20">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">L</div>
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">LuminaSmart</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id 
              ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm' 
              : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
          <img src="https://picsum.photos/seed/user/100" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="User" />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">Alex Rivera</p>
            <p className="text-xs text-slate-500 uppercase tracking-wider">{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
