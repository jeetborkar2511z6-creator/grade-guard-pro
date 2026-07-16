import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { Shield, Bell, Settings, LogOut, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function DashboardLayout() {
  const { currentUser, logout } = useAppStore();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white flex flex-col">
      {/* Top Navbar */}
      <header className="h-20 glass-panel-neon border-b border-[#00f3ff]/20 px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Grade Guard Pro Logo" className="w-10 h-10 object-contain rounded-lg" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement?.insertAdjacentHTML('afterbegin', '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00f3ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/></svg>'); }} />
          <div>
            <h1 className="text-xl font-display font-bold text-glow tracking-wide">GRADE GUARD PRO</h1>
            <p className="text-xs text-electric-cyan font-mono tracking-widest">{currentUser.role} PORTAL</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-gray-400 hover:text-white transition-colors relative">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></span>
          </button>
          
          <div className="flex items-center gap-3 border-l border-white/10 pl-6">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold">{currentUser.name}</p>
              <p className="text-xs text-gray-400">{currentUser.email}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue to-deep-purple p-[2px]">
              <div className="w-full h-full bg-[#090914] rounded-full flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-white" />
              </div>
            </div>
            
            <button onClick={handleLogout} className="ml-4 text-gray-400 hover:text-red-400 transition-colors" title="Secure Logout">
              <LogOut className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 relative">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-cyan/5 rounded-full blur-[150px] pointer-events-none" />
        
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-white/5 text-center text-xs text-gray-600 font-mono">
        © 2026 GRADE GUARD PRO • ENCRYPTED ACADEMIC LEDGER • SECURE INSTANCE v4.2.0
      </footer>
    </div>
  );
}
