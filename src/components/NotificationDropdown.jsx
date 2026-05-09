import { useState, useRef, useEffect } from 'react';
import { Bell, Check } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAllAsRead } = useNotifications();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] rounded-full p-2 transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-0.5 right-0.5 h-4 w-4 bg-[#EA4335] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-[380px] bg-white border border-[#E8EAED] rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="flex justify-between items-center px-4 py-3 border-b border-[#E8EAED]">
            <h3 className="font-semibold text-[#202124] text-[15px]">Notifications</h3>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="text-xs text-[#1A73E8] hover:text-[#174EA6] font-medium flex items-center hover:bg-[#E8F0FE] px-2 py-1 rounded-full transition-colors"
              >
                <Check size={12} className="mr-1" /> Mark all read
              </button>
            )}
          </div>
          <div className="max-h-[400px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-sm text-[#5F6368]">
                No notifications yet.
              </div>
            ) : (
              notifications.map((notif) => (
                <div key={notif.id} className={`px-4 py-3 border-b border-[#F1F3F4] flex items-start hover:bg-[#F8F9FA] transition-colors cursor-pointer ${!notif.read ? 'bg-[#E8F0FE]/30' : ''}`}>
                  <span className="mr-3 text-lg mt-0.5">{notif.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm leading-relaxed ${!notif.read ? 'text-[#202124] font-medium' : 'text-[#5F6368]'}`}>
                      {notif.text}
                    </p>
                    <span className="text-xs text-[#9AA0A6] mt-1 block">{notif.time}</span>
                  </div>
                  {!notif.read && <div className="w-2 h-2 bg-[#1A73E8] rounded-full mt-2 ml-2 shrink-0"></div>}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
