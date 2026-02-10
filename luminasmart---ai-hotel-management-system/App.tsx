
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import AdminDashboard from './pages/AdminDashboard';
import BookingFlow from './pages/BookingFlow';
import AIChatbot from './components/AIChatbot';
import { CURRENT_USER } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState(CURRENT_USER.role === 'ADMIN' ? 'dashboard' : 'book');
  const [role, setRole] = useState(CURRENT_USER.role);

  const toggleRole = () => {
    const newRole = role === 'ADMIN' ? 'GUEST' : 'ADMIN';
    setRole(newRole);
    // Reset to a default tab for the new role
    setActiveTab(newRole === 'ADMIN' ? 'dashboard' : 'book');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'book':
        return <BookingFlow />;
      case 'rooms':
        return (
          <div className="animate-fade-in bg-white p-12 rounded-[40px] border border-slate-200 text-center">
            <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">🏨</div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Inventory Management</h2>
            <p className="text-slate-500 max-w-md mx-auto mb-8">System view for room blocks, cleaning status, and technical maintenance logs.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['Active Rooms: 42', 'Under Maintenance: 2', 'Needs Cleaning: 5'].map((stat, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl font-bold text-slate-600 border border-slate-100">{stat}</div>
              ))}
            </div>
          </div>
        );
      case 'bookings':
      case 'my-bookings':
        return (
          <div className="animate-fade-in space-y-6">
            <h2 className="text-2xl font-bold">Booking Records</h2>
            <div className="bg-white rounded-[32px] overflow-hidden border border-slate-200">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Guest</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Room</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[1, 2, 3].map(i => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold">Guest #{i}01</td>
                      <td className="px-6 py-4">Suite {i}05</td>
                      <td className="px-6 py-4 text-sm text-slate-500">Oct {10+i}-15, 2023</td>
                      <td className="px-6 py-4"><span className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-1 rounded-full font-bold uppercase">Confirmed</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return (
          <div className="p-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
             <h2 className="text-2xl font-bold text-slate-400">View Coming Soon</h2>
             <p className="text-slate-300">We are polishing the {activeTab} module.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 opacity-40">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-indigo-100 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-[120px]"></div>
      </div>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={role} />

      <main className="flex-1 ml-64 p-8 relative min-h-screen flex flex-col">
        <header className="flex justify-between items-center mb-10 sticky top-0 bg-slate-50/60 backdrop-blur-xl z-30 py-4 -mx-8 px-8 border-b border-slate-200/50">
           <div className="flex items-center gap-4">
             <div className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-bold uppercase tracking-widest border border-indigo-200">
                Branch: Maldives Resort
             </div>
             <div className="hidden sm:block px-3 py-1 bg-slate-200 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Currency: USD ($)
             </div>
           </div>
           <div className="flex items-center gap-4">
             <button 
               onClick={toggleRole}
               className="text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-white"
             >
               Switch to {role === 'ADMIN' ? 'Guest' : 'Admin'}
             </button>
             <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-lg shadow-sm cursor-pointer hover:shadow-md transition-all active:scale-95">
               🔔
             </div>
             <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-lg shadow-sm cursor-pointer hover:shadow-md transition-all active:scale-95">
               ⚙️
             </div>
           </div>
        </header>

        <div className="flex-1">
          {renderContent()}
        </div>

        <AIChatbot />
        
        <footer className="mt-20 py-8 border-t border-slate-200 text-center text-slate-400 text-xs">
          © 2023 LuminaSmart AI Hotel Systems. All rights reserved.
        </footer>
      </main>
    </div>
  );
};

export default App;
