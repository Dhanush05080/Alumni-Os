import { useState } from 'react';
import StudentLayout from '../components/StudentLayout';
import AlumniLayout from '../components/AlumniLayout';
import { useAuth } from '../context/AuthContext';
import { MOCK_SESSIONS } from '../data/mockData';
import { Calendar, Video, MessageSquare, Star, PlayCircle, CheckCircle2 } from 'lucide-react';

const MySessions = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [toast, setToast] = useState(null);
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  const Layout = user?.role === 'alumni' ? AlumniLayout : StudentLayout;

  const userSessions = MOCK_SESSIONS.filter(s => 
    (user?.role === 'student' && s.studentId === user.id) ||
    (user?.role === 'alumni' && s.alumniId === user.id)
  );

  // Add mock sessions for demo purposes
  const mockSessions = [
    { id: 'ms1', studentId: user?.id, alumniId: 1, studentName: 'Dhanush Naik', alumniName: 'Rahul Sharma', status: 'upcoming', scheduledAt: '2025-06-20T14:00:00', type: 'Video Call', topics: ['Career Advice', 'System Design'] },
    { id: 'ms2', studentId: user?.id, alumniId: 2, studentName: 'Dhanush Naik', alumniName: 'Priya Nair', status: 'completed', scheduledAt: '2025-05-15T10:00:00', type: 'Video Call', topics: ['Interview Prep'], rating: 5, feedback: 'Incredibly helpful session!' },
    { id: 'ms3', studentId: user?.id, alumniId: 3, studentName: 'Dhanush Naik', alumniName: 'Amit Kulkarni', status: 'completed', scheduledAt: '2025-04-10T16:00:00', type: 'Chat', topics: ['Resume Review'], rating: null, feedback: null },
  ];

  const allSessions = [...mockSessions, ...userSessions];
  const filteredSessions = allSessions.filter(s => s.status === activeTab);

  const handleJoin = () => {
    setToast("Connecting to secure video room...");
    setTimeout(() => setToast(null), 3000);
  };

  const openRating = (session) => { setSelectedSession(session); setRatingModalOpen(true); };
  const submitRating = (e) => { e.preventDefault(); setRatingModalOpen(false); setToast("Feedback submitted!"); setTimeout(() => setToast(null), 3000); };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#202124] mb-1">My Sessions</h1>
        <p className="text-[#5F6368] text-sm">Manage your mentoring calls and review past feedback.</p>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-[#202124] text-white px-6 py-3 rounded-lg shadow-lg flex items-center font-medium text-sm z-50">
          <CheckCircle2 size={18} className="mr-2 text-[#34A853]" /> {toast}
        </div>
      )}

      <div className="flex border-b border-[#E8EAED] mb-8">
        {['upcoming', 'completed', 'cancelled'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`flex items-center px-5 py-3 font-medium text-sm transition-colors capitalize ${
              activeTab === tab ? 'border-b-2 border-[#1A73E8] text-[#1A73E8]' : 'text-[#5F6368] hover:text-[#202124]'
            }`}
          >
            {tab} ({allSessions.filter(s => s.status === tab).length})
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredSessions.length === 0 ? (
          <div className="text-center py-12 text-[#5F6368] glass-card text-sm">No {activeTab} sessions.</div>
        ) : (
          filteredSessions.map(session => (
            <div key={session.id} className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between border-l-4 border-l-[#1A73E8]">
              <div className="flex-1 mb-4 md:mb-0">
                <div className="flex items-center text-xs text-[#5F6368] mb-2 gap-3">
                  <span className="flex items-center"><Calendar size={14} className="mr-1" /> {new Date(session.scheduledAt).toLocaleString()}</span>
                  <span className="flex items-center bg-[#F1F3F4] px-2 py-0.5 rounded-full text-[#202124]">
                    {session.type === 'Video Call' ? <Video size={12} className="mr-1" /> : <MessageSquare size={12} className="mr-1" />}
                    {session.type}
                  </span>
                </div>
                <h3 className="font-semibold text-[#202124] text-sm mb-1">
                  {user?.role === 'alumni' ? `Session with ${session.studentName}` : `Session with ${session.alumniName}`}
                </h3>
                <p className="text-xs text-[#5F6368] mb-2">Topics: {session.topics?.join(', ')}</p>
                {session.status === 'completed' && session.rating && (
                  <div className="flex items-center text-xs">
                    <div className="flex text-[#FBBC04]">{[...Array(session.rating)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}</div>
                    <span className="text-[#5F6368] ml-2">"{session.feedback}"</span>
                  </div>
                )}
              </div>
              <div className="flex space-x-2">
                {activeTab === 'upcoming' && (
                  <>
                    <button className="px-4 py-2 border border-[#DADCE0] text-[#5F6368] rounded-full hover:bg-[#F1F3F4] text-sm font-medium transition-colors">Reschedule</button>
                    <button onClick={handleJoin} className="px-5 py-2 bg-[#1A73E8] text-white font-medium rounded-full hover:bg-[#174EA6] text-sm flex items-center transition-colors">
                      <PlayCircle size={16} className="mr-1.5" /> Join Call
                    </button>
                  </>
                )}
                {activeTab === 'completed' && !session.rating && user?.role === 'student' && (
                  <button onClick={() => openRating(session)} className="px-5 py-2 border border-[#FBBC04] text-[#E37400] font-medium rounded-full hover:bg-[#FEF7E0] text-sm flex items-center transition-colors">
                    <Star size={14} className="mr-1.5" /> Rate Session
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {ratingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white border border-[#E8EAED] rounded-2xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-[#202124] mb-2">Rate your session</h3>
            <p className="text-[#5F6368] text-sm mb-6">How was your session with {selectedSession?.alumniName}?</p>
            <form onSubmit={submitRating} className="space-y-4">
              <div className="flex justify-center space-x-2 text-[#FBBC04] mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} size={32} className="hover:fill-current cursor-pointer" />)}
              </div>
              <textarea rows="3" placeholder="Leave feedback..." className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-3 text-sm" required></textarea>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setRatingModalOpen(false)} className="px-4 py-2 text-[#5F6368] hover:text-[#202124] text-sm font-medium">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-[#1A73E8] text-white font-medium rounded-full hover:bg-[#174EA6] text-sm">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default MySessions;
