import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, User, Inbox, PlusSquare, BookOpen, Calendar, LogOut, Search, Menu, X, HelpCircle } from 'lucide-react';
import NotificationDropdown from './NotificationDropdown';

const AlumniLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Home', icon: Home, path: '/alumni-dashboard' },
    { label: 'My Profile', icon: User, path: '/profile/1' },
    { label: 'Mentoring Requests', icon: Inbox, path: '/alumni-dashboard' },
    { label: 'Post Opportunity', icon: PlusSquare, path: '/post-opportunity' },
    { label: 'Knowledge Base', icon: BookOpen, path: '/knowledge-base' },
    { label: 'My Sessions', icon: Calendar, path: '/my-sessions' },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#202124] font-sans overflow-hidden">
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/30 z-20 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      <div className={`w-[260px] bg-white border-r border-[#E8EAED] flex flex-col fixed md:relative h-full z-30 transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="px-6 py-5 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#34A853] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-bold text-[#202124]">AlumniOS</span>
          </Link>
          <button className="md:hidden text-[#5F6368]" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="flex-1 px-3 space-y-1 mt-2 overflow-y-auto">
          {navItems.map((item, idx) => {
            const active = location.pathname === item.path.split('?')[0];
            return (
              <Link key={idx} to={item.path} onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  active ? 'bg-[#E6F4EA] text-[#137333]' : 'text-[#5F6368] hover:bg-[#F1F3F4] hover:text-[#202124]'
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
            <HelpCircle size={20} className="mr-3" /> Help & feedback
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
              <input type="text" placeholder="Search AlumniOS..." className="bg-transparent border-none focus:outline-none focus:ring-0 focus:shadow-none text-sm ml-3 w-full text-[#202124] placeholder-[#5F6368]" />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <NotificationDropdown />
            <div className="w-px h-8 bg-[#E8EAED] mx-1"></div>
            <div className="flex items-center space-x-3 cursor-pointer group">
              <img src={`https://ui-avatars.com/api/?name=${user?.name || 'Alumni'}&background=E6F4EA&color=137333&bold=true`} alt="Avatar" className="w-9 h-9 rounded-full ring-2 ring-transparent group-hover:ring-[#E6F4EA] transition-all" />
              <span className="text-sm font-medium text-[#202124] hidden md:block">{user?.name || 'Alumni'}</span>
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

export default AlumniLayout;
