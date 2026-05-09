import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import AlumniLayout from '../components/AlumniLayout';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Award, Users, Briefcase, Eye, Check, X, Calendar } from 'lucide-react';
import { MOCK_STUDENTS } from '../data/mockData';

const MOCK_REQUESTS = [
  {
    id: 1, student: MOCK_STUDENTS[0], sessionType: 'Video Call', preferredTime: '2025-06-15T18:00',
    message: "Hi, I'd love to chat about transitioning from a service-based role to product management. Your journey looks inspiring!",
    topics: ['Career Advice', 'Interview Prep']
  },
  {
    id: 2, student: MOCK_STUDENTS[1], sessionType: 'Chat', preferredTime: 'Flexible',
    message: "Could you review my resume? I'm applying for FAANG internships soon.",
    topics: ['Resume Review']
  }
];

const AlumniDashboard = () => {
  const { user } = useAuth();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const currentTab = searchParams.get('tab') || 'home';

  const [requests, setRequests] = useState(MOCK_REQUESTS);
  const [toast, setToast] = useState(null);

  const handleAccept = (id) => {
    setRequests(requests.filter(r => r.id !== id));
    setToast("Request accepted! Added to My Sessions.");
    setTimeout(() => setToast(null), 3000);
  };

  const handleDecline = (id) => {
    setRequests(requests.filter(r => r.id !== id));
    setToast("Request declined.");
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AlumniLayout>
      {toast && (
        <div className="fixed bottom-6 right-6 bg-[#202124] text-white px-6 py-3 rounded-lg shadow-lg flex items-center font-medium text-sm z-50">
          <CheckCircle size={18} className="mr-2 text-[#34A853]" /> {toast}
        </div>
      )}

      {currentTab === 'home' && (
        <>
          <div className="glass-card p-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center bg-gradient-to-r from-[#E6F4EA] to-white">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-2xl font-bold text-[#202124]">Welcome back, {user?.name || 'Alumni'}!</h1>
                <CheckCircle className="text-[#34A853]" size={22} />
              </div>
              <p className="text-[#5F6368]">{user?.designation || 'Senior Software Engineer'} @ <span className="text-[#34A853] font-semibold">{user?.currentCompany || 'Google'}</span></p>
            </div>
            <div className="hidden md:flex p-4 bg-white rounded-xl border border-[#E8EAED] items-center mt-4 md:mt-0 shadow-sm">
              <Award className="text-[#FBBC04] mr-3" size={28} />
              <div>
                <div className="text-xs text-[#5F6368]">Mentor Rating</div>
                <div className="font-bold text-[#202124]">4.9/5.0</div>
              </div>
            </div>
          </div>

          <div className="mb-8 rounded-xl p-6 bg-gradient-to-r from-[#FEF7E0] to-[#FEF1E6] border border-[#FBBC04]/30 flex flex-col md:flex-row justify-between items-start md:items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-base font-bold text-[#E37400] mb-1">🌟 Pay It Forward</h3>
              <p className="text-[#202124] text-sm">You've been in the industry for 3 years. <span className="font-bold text-[#E37400]">4 students</span> in Data Science are looking for mentors like you.</p>
            </div>
            <Link to="/alumni-dashboard?tab=requests" className="px-5 py-2.5 bg-[#E37400] text-white font-medium rounded-full shadow-sm hover:bg-[#C56200] transition-colors whitespace-nowrap text-sm">
              View Students
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Sessions Completed', value: '12', icon: Calendar, color: '#1A73E8', bg: '#E8F0FE' },
              { label: 'Students Helped', value: '8', icon: Users, color: '#34A853', bg: '#E6F4EA' },
              { label: 'Opportunities Posted', value: '2', icon: Briefcase, color: '#9334E6', bg: '#F3E8FD' },
              { label: 'Profile Views', value: '145', icon: Eye, color: '#EA4335', bg: '#FCE8E6' },
            ].map((stat, i) => (
              <div key={i} className="glass-card p-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-2" style={{ backgroundColor: stat.bg }}>
                  <stat.icon size={18} style={{ color: stat.color }} />
                </div>
                <div className="text-2xl font-bold text-[#202124]">{stat.value}</div>
                <div className="text-xs text-[#5F6368]">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="glass-card p-6">
            <h2 className="text-base font-semibold text-[#202124] mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {[
                { color: '#34A853', text: <>You successfully referred <span className="text-[#202124] font-medium mx-1">Rahul Sharma</span> to Google.</> },
                { color: '#9334E6', text: <>You completed a mentoring session with <span className="text-[#202124] font-medium mx-1">Priya Nair</span></> },
                { color: '#1A73E8', text: <>Your knowledge base entry <span className="text-[#202124] font-medium mx-1">"Cracking FAANG"</span> received 12 helpful votes.</> },
              ].map((act, i) => (
                <div key={i} className="flex items-start text-sm text-[#5F6368] border-b border-[#F1F3F4] pb-3 last:border-0">
                  <div className="w-2 h-2 rounded-full mr-3 mt-1.5 shrink-0" style={{ backgroundColor: act.color }}></div>
                  {act.text}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {currentTab === 'requests' && (
        <>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[#202124] mb-1">Mentoring Requests</h1>
            <p className="text-[#5F6368] text-sm">Review and accept requests from students looking for your guidance.</p>
          </div>

          {requests.length === 0 ? (
            <div className="text-center py-20 glass-card">
              <CheckCircle size={48} className="mx-auto text-[#34A853] mb-4 opacity-50" />
              <h2 className="text-lg font-bold text-[#202124] mb-2">You're all caught up!</h2>
              <p className="text-[#5F6368] text-sm">No pending mentoring requests.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => (
                <div key={req.id} className="glass-card p-5 flex flex-col md:flex-row justify-between border-l-4 border-l-[#FBBC04]">
                  <div className="flex-1 mb-4 md:mb-0 md:mr-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <img src={`https://ui-avatars.com/api/?name=${req.student.name}&background=E8F0FE&color=1A73E8`} alt={req.student.name} className="w-10 h-10 rounded-full" />
                      <div>
                        <h3 className="font-semibold text-[#202124] text-sm">{req.student.name}</h3>
                        <p className="text-xs text-[#5F6368]">{req.student.currentYear} • {req.student.branch}</p>
                      </div>
                    </div>
                    <p className="text-sm text-[#5F6368] bg-[#F8F9FA] p-3 rounded-lg italic border border-[#E8EAED] mb-3">"{req.message}"</p>
                    <div className="flex flex-wrap gap-1.5">
                      {req.topics.map((t, i) => (
                        <span key={i} className="text-xs bg-[#E8F0FE] text-[#1A73E8] px-2.5 py-1 rounded-full font-medium">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col space-x-2 md:space-x-0 md:space-y-2 justify-center border-t md:border-t-0 md:border-l border-[#E8EAED] pt-3 md:pt-0 md:pl-4 min-w-[120px]">
                    <button onClick={() => handleAccept(req.id)} className="flex-1 md:flex-none py-2 px-3 flex items-center justify-center bg-[#E6F4EA] text-[#137333] rounded-full hover:bg-[#34A853] hover:text-white transition-colors font-medium text-sm">
                      <Check size={16} className="mr-1" /> Accept
                    </button>
                    <button onClick={() => handleDecline(req.id)} className="flex-1 md:flex-none py-2 px-3 flex items-center justify-center bg-[#FCE8E6] text-[#C5221F] rounded-full hover:bg-[#EA4335] hover:text-white transition-colors font-medium text-sm">
                      <X size={16} className="mr-1" /> Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </AlumniLayout>
  );
};

export default AlumniDashboard;
