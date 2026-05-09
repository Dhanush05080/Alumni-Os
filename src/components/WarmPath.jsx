import { useState, useEffect } from 'react';
import { X, Network, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const WarmPath = ({ targetAlumni, onClose }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [pathData, setPathData] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchWarmPath = async () => {
      try {
        const res = await fetch(`http://localhost:8000/warm-path?studentId=${user?.id || 1}&targetAlumniId=${targetAlumni.id}`);
        if (res.ok) {
          const data = await res.json();
          setPathData(data);
        }
      } catch (err) {
        console.error("Failed to fetch warm path", err);
      } finally {
        setLoading(false);
      }
    };
    if (targetAlumni) fetchWarmPath();
  }, [targetAlumni, user]);

  const handleIntroRequest = () => {
    setToast(`Intro request sent to ${pathData.connector.name}!`);
    setTimeout(() => { setToast(null); onClose(); }, 2000);
  };

  const handleDirectMessage = () => {
    setToast(`Direct message sent to ${targetAlumni.name}!`);
    setTimeout(() => { setToast(null); onClose(); }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
      <div className="bg-white border border-[#E8EAED] rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden relative">
        
        {toast && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#202124] text-white px-4 py-2 rounded-lg shadow flex items-center font-medium text-sm z-10">
            <CheckCircle2 size={16} className="mr-2 text-[#34A853]" /> {toast}
          </div>
        )}

        <div className="flex justify-between items-center p-6 border-b border-[#E8EAED]">
          <h3 className="text-lg font-bold text-[#202124] flex items-center">
            <Network className="text-[#1A73E8] mr-2" size={22} /> 
            Find Your Warm Path to {targetAlumni.name}
          </h3>
          <button onClick={onClose} className="text-[#5F6368] hover:text-[#EA4335] hover:bg-[#F1F3F4] rounded-full p-1 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#1A73E8]"></div>
            </div>
          ) : pathData?.connector ? (
            <>
              <div className="text-center mb-8 text-[#5F6368] text-sm bg-[#E8F0FE] p-3 rounded-xl">
                A warm introduction increases your reply chances by <span className="text-[#1A73E8] font-bold">3x</span>.
              </div>

              <div className="flex items-center justify-between mb-10 relative">
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#E8EAED] -z-10 -translate-y-1/2"></div>

                <div className="flex flex-col items-center bg-white px-2">
                  <img src={`https://ui-avatars.com/api/?name=${user?.name || 'You'}&background=E8F0FE&color=1A73E8`} alt="You" className="w-14 h-14 rounded-full border-2 border-[#E8EAED] mb-2" />
                  <span className="text-[#202124] font-semibold text-sm">You</span>
                </div>

                <div className="flex flex-col items-center bg-white px-2 relative group">
                  <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-[#202124] text-white text-xs py-1 px-3 rounded-full whitespace-nowrap">
                    {pathData.relationship}
                  </div>
                  <img src={pathData.connector.profilePhoto} alt={pathData.connector.name} className="w-16 h-16 rounded-full border-2 border-[#1A73E8] shadow-[0_0_12px_rgba(26,115,232,0.2)] mb-2" />
                  <span className="text-[#1A73E8] font-bold text-sm">{pathData.connector.name}</span>
                  <span className="text-xs text-[#5F6368]">{pathData.connector.company}</span>
                </div>

                <div className="flex flex-col items-center bg-white px-2">
                  <img src={targetAlumni.profilePhoto} alt={targetAlumni.name} className="w-14 h-14 rounded-full border-2 border-[#E8EAED] mb-2" />
                  <span className="text-[#202124] font-semibold text-sm">{targetAlumni.name}</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button onClick={handleIntroRequest} className="flex-1 py-3 flex justify-center items-center bg-[#1A73E8] text-white font-semibold rounded-full hover:bg-[#174EA6] transition-colors text-sm">
                  <Send size={16} className="mr-2" /> Request Intro
                </button>
                <button onClick={handleDirectMessage} className="flex-1 py-3 flex justify-center items-center bg-white border border-[#DADCE0] text-[#5F6368] font-medium rounded-full hover:bg-[#F1F3F4] transition-colors text-sm">
                  <MessageSquare size={16} className="mr-2" /> Direct Message
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-10">
              <Network size={48} className="mx-auto text-[#DADCE0] mb-4" />
              <h4 className="text-base text-[#202124] font-semibold mb-2">No shared connections found.</h4>
              <p className="text-[#5F6368] text-sm mb-6">You can still reach out directly.</p>
              <button onClick={handleDirectMessage} className="w-full py-3 flex justify-center items-center bg-white border border-[#DADCE0] text-[#5F6368] font-medium rounded-full hover:bg-[#F1F3F4] transition-colors text-sm">
                <MessageSquare size={16} className="mr-2" /> Message Directly
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WarmPath;
