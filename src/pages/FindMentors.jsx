import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import StudentLayout from '../components/StudentLayout';
import WarmPath from '../components/WarmPath';
import { Sparkles, Search, Filter, X, Calendar, MessageSquare, Video, MapPin, CheckCircle2, Network, BookOpen, Star } from 'lucide-react';

const FindMentors = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('ai-match');
  const [mentors, setMentors] = useState([]);
  const [allMentors, setAllMentors] = useState([]);
  const [domainFilter, setDomainFilter] = useState('All Domains');
  const [companySearch, setCompanySearch] = useState('');
  const [skillSearch, setSkillSearch] = useState('');
  const [yearFilter, setYearFilter] = useState('Graduation Year');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [warmPathTarget, setWarmPathTarget] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const payload = {
          studentId: user?.id || 1,
          careerGoal: user?.careerGoal || "Software Engineer",
          skillGaps: user?.skillGaps || ["React", "System Design"]
        };
        const res = await fetch('http://localhost:8000/mentor-match', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          setMentors(data);
        }
      } catch (err) {
        console.error("Failed to fetch match", err);
      }
    };

    const fetchAll = async () => {
      try {
        const res = await fetch('http://localhost:8000/alumni');
        if (res.ok) {
          const data = await res.json();
          setAllMentors(data);
        }
      } catch (err) {
        console.error("Failed to fetch alumni", err);
      }
    };

    if (user) {
      fetchMentors();
      fetchAll();
    }
  }, [user]);

  const openModal = (mentor) => {
    setSelectedMentor(mentor);
    setIsModalOpen(true);
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    setIsModalOpen(false);
    setToast("Mentoring request sent successfully!");
    setTimeout(() => setToast(null), 3000);
  };

  const getScoreColor = (score) => {
    if (score > 70) return 'bg-[#34A853]';
    if (score >= 50) return 'bg-[#FBBC04]';
    return 'bg-[#EA4335]';
  };

  const uniqueDomains = ['All Domains', ...new Set(allMentors.map(m => m.domain).filter(Boolean))];

  const filteredMentors = allMentors.filter(mentor => {
    if (domainFilter !== 'All Domains' && mentor.domain !== domainFilter && !mentor.domain?.includes(domainFilter)) return false;
    if (yearFilter !== 'Graduation Year' && mentor.graduationYear?.toString() !== yearFilter) return false;
    if (companySearch && !mentor.company?.toLowerCase().includes(companySearch.toLowerCase())) return false;
    if (skillSearch) {
      const skills = mentor.skills || [];
      if (!skills.some(s => s.toLowerCase().includes(skillSearch.toLowerCase()))) return false;
    }
    return true;
  });

  return (
    <StudentLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#202124] mb-1">Find Mentors</h1>
        <p className="text-[#5F6368]">Connect with alumni who can guide your career path.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E8EAED] mb-8">
        <button 
          onClick={() => setActiveTab('ai-match')}
          className={`flex items-center px-5 py-3 font-medium text-sm transition-colors ${
            activeTab === 'ai-match' ? 'border-b-2 border-[#1A73E8] text-[#1A73E8]' : 'text-[#5F6368] hover:text-[#202124]'
          }`}
        >
          <Sparkles size={16} className="mr-2" /> AI Match Engine
        </button>
        <button 
          onClick={() => setActiveTab('browse')}
          className={`flex items-center px-5 py-3 font-medium text-sm transition-colors ${
            activeTab === 'browse' ? 'border-b-2 border-[#1A73E8] text-[#1A73E8]' : 'text-[#5F6368] hover:text-[#202124]'
          }`}
        >
          <Search size={16} className="mr-2" /> Browse All
        </button>
      </div>

      {activeTab === 'ai-match' && (
        <div className="space-y-6">
          <div className="p-4 bg-[#E8F0FE] border border-[#1A73E8]/20 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
            <div>
              <h3 className="text-[#202124] font-semibold text-sm">AI Match Profile Active</h3>
              <p className="text-[#5F6368] text-sm mt-1">
                Optimizing for: <span className="text-[#1A73E8] font-medium">{user?.careerGoal || "Software Engineer"}</span> • 
                Skill Gaps: <span className="text-[#1A73E8] font-medium">{(user?.skillGaps || ["React", "System Design"]).join(', ')}</span>
              </p>
            </div>
            <button className="mt-3 md:mt-0 px-4 py-2 text-[#1A73E8] text-sm border border-[#1A73E8] rounded-full hover:bg-[#1A73E8] hover:text-white transition-colors font-medium">
              Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mentors.map((mentor) => (
              <div key={mentor.id} className="glass-card p-5 flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img src={mentor.profilePhoto} alt={mentor.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h3 className="font-semibold text-[#202124] text-sm">{mentor.name}</h3>
                      <p className="text-xs text-[#5F6368]">{mentor.designation} @ {mentor.company}</p>
                    </div>
                  </div>
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white text-xs font-bold ${getScoreColor(mentor.matchScore)}`}>
                    {mentor.matchScore}
                  </div>
                </div>

                <div className="w-full h-1.5 bg-[#E8EAED] rounded-full overflow-hidden mb-4">
                  <div className={`h-full rounded-full ${getScoreColor(mentor.matchScore)}`} style={{ width: `${mentor.matchScore}%` }}></div>
                </div>

                <div className="mb-5 flex-1">
                  <p className="text-[10px] text-[#5F6368] mb-2 uppercase tracking-wider font-semibold">Why Matched</p>
                  <div className="flex flex-wrap gap-1.5">
                    {mentor.matchReasons?.map((reason, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 bg-[#E8F0FE] text-[#1A73E8] rounded-full font-medium">
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <button 
                    onClick={() => setWarmPathTarget(mentor)}
                    className="py-2 bg-white border border-[#DADCE0] text-[#5F6368] text-xs font-medium rounded-full hover:bg-[#F1F3F4] hover:text-[#202124] transition-colors flex items-center justify-center"
                  >
                    <Network size={14} className="mr-1" /> Warm Intro
                  </button>
                  <button 
                    onClick={() => openModal(mentor)}
                    className="py-2 bg-[#1A73E8] text-white text-xs font-medium rounded-full hover:bg-[#174EA6] transition-colors"
                  >
                    Request Mentoring
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'browse' && (
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-8 p-4 glass-card">
            <div className="flex items-center text-[#5F6368] text-sm">
              <Filter size={16} className="mr-2" /> Filters:
            </div>
            <select value={domainFilter} onChange={(e) => setDomainFilter(e.target.value)} className="bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg px-3 py-2 focus:border-[#1A73E8]">
              {uniqueDomains.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <input type="text" value={companySearch} onChange={(e) => setCompanySearch(e.target.value)} placeholder="Search Company..." className="bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg px-3 py-2 focus:border-[#1A73E8]" />
            <input type="text" value={skillSearch} onChange={(e) => setSkillSearch(e.target.value)} placeholder="Search Skills..." className="bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg px-3 py-2 focus:border-[#1A73E8]" />
            <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg px-3 py-2 focus:border-[#1A73E8]">
              <option value="Graduation Year">Graduation Year</option>
              {['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'].map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMentors.map((mentor) => (
              <div key={mentor.id} className="glass-card p-5 flex flex-col h-full">
                <div className="flex items-center space-x-3 mb-4">
                  <img src={mentor.profilePhoto} alt={mentor.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h3 className="font-semibold text-[#202124] text-sm">{mentor.name}</h3>
                    <p className="text-xs text-[#5F6368]">{mentor.designation}</p>
                    <p className="text-xs text-[#1A73E8] font-medium">{mentor.company}</p>
                  </div>
                </div>
                <div className="mb-5 flex-1 text-xs text-[#5F6368] space-y-1.5">
                  <div className="flex items-center"><MapPin size={14} className="mr-2 text-[#9AA0A6]" /> {mentor.location}</div>
                  <div className="flex items-center"><BookOpen size={14} className="mr-2 text-[#9AA0A6]" /> Class of {mentor.graduationYear}</div>
                  <div className="flex items-center text-[#FBBC04]"><Star size={14} className="mr-2" /> {mentor.mentorRating} / 5.0 Rating</div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  <button onClick={() => setWarmPathTarget(mentor)} className="py-2 bg-white border border-[#DADCE0] text-[#5F6368] text-xs font-medium rounded-full hover:bg-[#F1F3F4] transition-colors flex items-center justify-center">
                    <Network size={14} className="mr-1" /> Warm Intro
                  </button>
                  <button onClick={() => openModal(mentor)} className="py-2 bg-[#1A73E8] text-white text-xs font-medium rounded-full hover:bg-[#174EA6] transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
            {filteredMentors.length === 0 && (
              <div className="col-span-full text-center py-10 text-[#5F6368] glass-card">
                No alumni match your specific filters. Try broadening your search.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white border border-[#E8EAED] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-[#E8EAED]">
              <h3 className="text-lg font-bold text-[#202124]">Request Mentoring</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#5F6368] hover:text-[#EA4335] hover:bg-[#F1F3F4] rounded-full p-1 transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleRequestSubmit} className="p-6 space-y-5">
              <div className="flex items-center space-x-3 mb-2">
                <img src={selectedMentor?.profilePhoto} className="w-10 h-10 rounded-full" alt="Mentor" />
                <div>
                  <p className="text-[#202124] font-medium text-sm">{selectedMentor?.name}</p>
                  <p className="text-[#5F6368] text-xs">{selectedMentor?.designation} @ {selectedMentor?.company}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#202124] mb-2">Session Type</label>
                <div className="grid grid-cols-3 gap-3">
                  <div className="border-2 border-[#1A73E8] bg-[#E8F0FE] text-[#1A73E8] p-3 rounded-xl flex flex-col items-center justify-center cursor-pointer">
                    <Video size={20} className="mb-1" />
                    <span className="text-xs font-medium">Video Call</span>
                  </div>
                  <div className="border border-[#DADCE0] bg-white text-[#5F6368] p-3 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-[#1A73E8] transition-colors">
                    <MessageSquare size={20} className="mb-1" />
                    <span className="text-xs font-medium">Chat</span>
                  </div>
                  <div className="border border-[#DADCE0] bg-white text-[#5F6368] p-3 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-[#1A73E8] transition-colors">
                    <MapPin size={20} className="mb-1" />
                    <span className="text-xs font-medium">Campus</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#202124] mb-2">Preferred Date & Time</label>
                <div className="flex items-center bg-white border border-[#DADCE0] rounded-lg px-3 py-2.5">
                  <Calendar size={18} className="text-[#5F6368] mr-2" />
                  <input type="datetime-local" className="bg-transparent text-[#202124] text-sm w-full focus:outline-none focus:ring-0" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#202124] mb-2">Message</label>
                <textarea 
                  rows="3" 
                  className="w-full bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg p-3 focus:outline-none focus:border-[#1A73E8]"
                  placeholder={`Hi ${selectedMentor?.name?.split(' ')[0]}, I'd love to chat about...`}
                  required
                ></textarea>
              </div>

              <div className="pt-2">
                <button type="submit" className="w-full py-3 bg-[#1A73E8] text-white font-semibold rounded-full shadow-sm hover:bg-[#174EA6] hover:shadow-md transition-all">
                  Send Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {warmPathTarget && (
        <WarmPath targetAlumni={warmPathTarget} onClose={() => setWarmPathTarget(null)} />
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 bg-[#202124] text-white px-6 py-3 rounded-lg shadow-lg flex items-center font-medium text-sm z-50">
          <CheckCircle2 size={18} className="mr-2 text-[#34A853]" />
          {toast}
        </div>
      )}

    </StudentLayout>
  );
};

export default FindMentors;
