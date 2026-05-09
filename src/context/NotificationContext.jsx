import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      return;
    }

    const saved = localStorage.getItem(`notifications_${user.role}`);
    if (saved) {
      setNotifications(JSON.parse(saved));
    } else {
      // Auto-generate mock notifications based on role
      let mocks = [];
      if (user.role === 'student') {
        mocks = [
          { id: 1, type: 'mentoring', text: 'Alumni Ravi Kumar accepted your mentoring request', read: false, time: '2 mins ago', icon: '🔔' },
          { id: 2, type: 'opportunity', text: 'New opportunity matches your profile: SDE Intern at Flipkart (92% match)', read: false, time: '1 hour ago', icon: '💼' },
          { id: 3, type: 'session', text: 'Reminder: Session with Priya Sharma tomorrow at 3 PM', read: true, time: '5 hours ago', icon: '⏰' }
        ];
      } else if (user.role === 'alumni') {
        mocks = [
          { id: 4, type: 'badge', text: "Your 'FAANG Achiever' badge has been verified!", read: false, time: '10 mins ago', icon: '🏅' },
          { id: 5, type: 'knowledge', text: 'Knowledge Base updated: 3 new entries in Interview Prep', read: false, time: '1 day ago', icon: '🎓' }
        ];
      } else if (user.role === 'admin') {
        mocks = [
          { id: 6, type: 'system', text: 'System backup completed successfully.', read: false, time: '1 hour ago', icon: '🛡️' }
        ];
      }
      setNotifications(mocks);
      localStorage.setItem(`notifications_${user.role}`, JSON.stringify(mocks));
    }
  }, [user]);

  const markAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    if (user) localStorage.setItem(`notifications_${user.role}`, JSON.stringify(updated));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAllAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
