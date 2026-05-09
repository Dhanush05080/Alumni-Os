import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, BarChart2, Users, Award, FileText, Bell, LogOut, Search, Menu, X, Settings } from 'lucide-react';
import NotificationDropdown from './NotificationDropdown';

const AdminLayout = ({ children }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Overview', icon: LayoutDashboard, path: '/admin-dashboard' },
    { label: 'Alumni Analytics', icon: BarChart2, path: '/admin-dashboard?tab=alumni' },
    { label: 'Student Engagement', icon: Users, path: '/admin-dashboard?tab=students' },
    { label: 'Achievements', icon: Award, path: '/admin-achievements' },
    { label: 'Reports', icon: FileText, path: '/admin-reports' },
    { label: 'Notifications', icon: Bell, path: '/admin-reports?tab=notifications' },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#202124] font-sans overflow-hidden">
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/30 z-20 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      <div className={`w-[260px] bg-white border-r border-[#E8EAED] flex flex-col fixed md:relative h-full z-30 transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="px-6 py-5 border-b border-[#E8EAED] flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#EA4335] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-bold text-[#202124]">AlumniOS</span>
            <span className="text-[10px] bg-[#FCE8E6] text-[#C5221F] px-1.5 py-0.5 rounded font-bold uppercase">Admin</span>
          </Link>
          <button className="md:hidden text-[#5F6368]" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item, idx) => {
            const active = location.pathname === item.path.split('?')[0] && 
                           (item.path.includes('?') ? location.search === '?' + item.path.split('?')[1] : location.search === '');
            return (
              <Link key={idx} to={item.path} onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  active ? 'bg-[#FCE8E6] text-[#C5221F]' : 'text-[#5F6368] hover:bg-[#F1F3F4] hover:text-[#202124]'
                }`}
              >
                <item.icon size={20} className="mr-3" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-[#E8EAED]">
          <button className="flex items-center w-full text-sm text-[#5F6368] px-4 py-2 rounded-full hover:bg-[#F1F3F4]">
            <Settings size={20} className="mr-3" /> Settings
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-[#E8EAED] flex items-center justify-between px-4 md:px-6 z-10 shrink-0">
          <div className="flex items-center">
            <button className="md:hidden text-[#5F6368] hover:text-[#202124] mr-4" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <Menu size={24} />
            </button>
            <div className="hidden md:flex items-center bg-[#F1F3F4] rounded-full px-4 py-2 w-[360px] hover:bg-[#E8EAED] hover:shadow-sm transition-all">
              <Search size={18} className="text-[#5F6368]" />
              <input type="text" placeholder="Search platform..." className="bg-transparent border-none focus:outline-none focus:ring-0 focus:shadow-none text-sm ml-3 w-full text-[#202124] placeholder-[#5F6368]" />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <NotificationDropdown />
            <div className="w-px h-8 bg-[#E8EAED] mx-1"></div>
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-[#FCE8E6] text-[#EA4335] flex items-center justify-center font-bold text-sm">
                A
              </div>
              <span className="text-sm font-medium text-[#202124] hidden md:block">Super Admin</span>
              <button onClick={handleLogout} className="text-[#5F6368] hover:text-[#EA4335] transition-colors">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 md:p-8 relative bg-[#F8F9FA]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
