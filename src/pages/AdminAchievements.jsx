import { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { ShieldCheck, Check, X, ExternalLink, AlertTriangle } from 'lucide-react';

const mockPending = [
  { id: 1, name: 'Vikram Sharma', batch: '2018', claim: 'Founded Unicorn Startup "TechV"', date: 'Oct 12, 2025', link: 'https://linkedin.com/in/vikram' },
  { id: 2, name: 'Anjali Desai', batch: '2021', claim: 'Accepted into Stanford MS CS', date: 'Oct 14, 2025', link: 'https://linkedin.com/in/anjali' }
];

const mockVerified = [
  { id: 101, icon: '🦄', name: 'Unicorn Founder', alumni: 'Ritesh Agarwal', date: 'Jan 2024', color: 'from-pink-50 to-purple-50', borderColor: 'border-pink-200' },
  { id: 102, icon: '🎯', name: 'FAANG Achiever', alumni: 'Priya Nair', date: 'Mar 2024', color: 'from-blue-50 to-cyan-50', borderColor: 'border-blue-200' },
  { id: 103, icon: '🤝', name: 'Super Mentor', alumni: 'Rahul Sharma', date: 'May 2024', color: 'from-green-50 to-emerald-50', borderColor: 'border-green-200' },
  { id: 104, icon: '🎓', name: 'Higher Ed Scholar', alumni: 'Neha Kulkarni', date: 'Aug 2024', color: 'from-yellow-50 to-orange-50', borderColor: 'border-yellow-200' },
  { id: 105, icon: '📝', name: 'Published Researcher', alumni: 'Arun Verma', date: 'Sep 2024', color: 'from-indigo-50 to-violet-50', borderColor: 'border-indigo-200' },
];

const AdminAchievements = () => {
  const [pending, setPending] = useState(mockPending);
  const [toast, setToast] = useState(null);

  const handleAction = async (id, action) => {
    try {
      const res = await fetch('http://localhost:8000/admin/verify-badge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action })
      });
      if (res.ok) {
        setPending(pending.filter(p => p.id !== id));
        setToast(`Badge ${action}d successfully!`);
        setTimeout(() => setToast(null), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#202124] mb-1 flex items-center">
          <ShieldCheck className="mr-3 text-[#FBBC04]" /> Institution-Verified Badges
        </h1>
        <p className="text-[#5F6368] text-sm">Review alumni claims and issue trust badges to their profiles.</p>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-[#202124] text-white px-6 py-3 rounded-lg shadow-lg flex items-center font-medium text-sm z-50">
          <Check size={18} className="mr-2 text-[#34A853]" /> {toast}
        </div>
      )}

      <div className="mb-10">
        <h2 className="text-base font-semibold text-[#202124] mb-4 flex items-center">
          <AlertTriangle className="mr-2 text-[#FBBC04]" size={18} /> Pending Verification
        </h2>
        {pending.length === 0 ? (
          <div className="glass-card p-8 text-center text-[#5F6368] text-sm">No pending requests. You're all caught up!</div>
        ) : (
          <div className="space-y-3">
            {pending.map(item => (
              <div key={item.id} className="glass-card p-5 flex flex-col md:flex-row justify-between items-start md:items-center border-l-4 border-l-[#FBBC04]">
                <div className="flex-1 mb-3 md:mb-0">
                  <div className="flex items-center mb-1">
                    <h3 className="font-semibold text-[#202124] mr-3">{item.name}</h3>
                    <span className="text-xs bg-[#F1F3F4] text-[#5F6368] px-2 py-0.5 rounded-full">Batch {item.batch}</span>
                  </div>
                  <p className="text-[#1A73E8] font-medium text-sm mb-1">Claim: {item.claim}</p>
                  <div className="flex items-center text-xs text-[#5F6368]">
                    <span className="mr-4">Submitted: {item.date}</span>
                    <a href={item.link} target="_blank" rel="noreferrer" className="flex items-center text-[#1A73E8] hover:underline">
                      Evidence <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                </div>
                <div className="flex space-x-2 w-full md:w-auto">
                  <button onClick={() => handleAction(item.id, 'approve')} className="flex-1 md:flex-none px-4 py-2 bg-[#E6F4EA] text-[#137333] rounded-full hover:bg-[#34A853] hover:text-white transition-colors flex items-center justify-center font-medium text-sm">
                    <Check size={16} className="mr-1" /> Verify
                  </button>
                  <button onClick={() => handleAction(item.id, 'reject')} className="flex-1 md:flex-none px-4 py-2 bg-[#FCE8E6] text-[#C5221F] rounded-full hover:bg-[#EA4335] hover:text-white transition-colors flex items-center justify-center font-medium text-sm">
                    <X size={16} className="mr-1" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-base font-semibold text-[#202124] mb-4 flex items-center">
          <ShieldCheck className="mr-2 text-[#34A853]" size={18} /> Verified Badges
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mockVerified.map(badge => (
            <div key={badge.id} className="glass-card p-5 flex flex-col items-center text-center relative overflow-hidden group">
              <div className={`absolute inset-0 bg-gradient-to-b ${badge.color} opacity-40`}></div>
              <div className={`text-4xl mb-3 bg-white w-16 h-16 flex items-center justify-center rounded-full border-2 ${badge.borderColor} shadow-sm relative z-10`}>
                {badge.icon}
              </div>
              <h3 className="font-semibold text-[#202124] text-sm mb-1 relative z-10">{badge.name}</h3>
              <p className="text-xs text-[#5F6368] mb-3 relative z-10">Awarded to <span className="text-[#1A73E8] font-medium">{badge.alumni}</span></p>
              <div className="mt-auto w-full pt-3 border-t border-[#E8EAED] relative z-10">
                <div className="flex items-center justify-center text-xs text-[#34A853] font-medium">
                  <ShieldCheck size={14} className="mr-1" /> Verified on {badge.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminAchievements;
