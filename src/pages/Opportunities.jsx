import { useState, useEffect } from 'react';
import StudentLayout from '../components/StudentLayout';
import { useAuth } from '../context/AuthContext';
import { MOCK_OPPORTUNITIES } from '../data/mockData';
import { Search, MapPin, Briefcase, Filter, ExternalLink, CheckCircle2 } from 'lucide-react';

const Opportunities = () => {
  const { user } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [filterType, setFilterType] = useState('All');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const enhancedOpps = MOCK_OPPORTUNITIES.map(opp => {
      let score = 50;
      if (user) {
        if (opp.domain && user.careerGoal?.toLowerCase().includes(opp.domain.toLowerCase())) score += 25;
        const userSkills = user.skillGaps?.map(s => s.toLowerCase()) || [];
        const matchCount = opp.skillsRequired?.filter(s => userSkills.includes(s.toLowerCase())).length || 0;
        score += matchCount * 10;
        if (score > 98) score = 98;
      }
      return { ...opp, matchScore: score };
    }).sort((a, b) => b.matchScore - a.matchScore);
    setOpportunities(enhancedOpps);
  }, [user]);

  const filteredOpps = filterType === 'All' ? opportunities : opportunities.filter(o => o.type === filterType);

  const handleApply = (opp) => {
    if (opp.applyLink) {
      window.open(opp.applyLink, '_blank');
    } else {
      setToast(`Application sent for ${opp.title} at ${opp.company}!`);
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <StudentLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#202124] mb-1">Opportunities</h1>
        <p className="text-[#5F6368] text-sm">Jobs, internships, and collaborations posted exclusively by alumni.</p>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-[#202124] text-white px-6 py-3 rounded-lg shadow-lg flex items-center font-medium text-sm z-50">
          <CheckCircle2 size={18} className="mr-2 text-[#34A853]" /> {toast}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5F6368]" />
          <input type="text" placeholder="Search roles or companies..." className="w-full bg-[#F1F3F4] border-none text-[#202124] rounded-full py-3 pl-11 pr-4 text-sm focus:ring-2 focus:ring-[#1A73E8]/20 hover:bg-[#E8EAED] transition-all" />
        </div>
        <div className="flex items-center space-x-2">
          <Filter size={16} className="text-[#5F6368]" />
          {['All', 'Job', 'Internship', 'Project'].map(type => (
            <button key={type} onClick={() => setFilterType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                filterType === type ? 'bg-[#E8F0FE] text-[#1A73E8] border-[#1A73E8]/30' : 'bg-white text-[#5F6368] border-[#DADCE0] hover:bg-[#F1F3F4]'
              }`}
            >{type}</button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredOpps.map(opp => (
          <div key={opp.id} className="glass-card p-5 flex flex-col md:flex-row md:items-center justify-between group">
            <div className="flex-1 mb-4 md:mb-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="text-base font-semibold text-[#202124] group-hover:text-[#1A73E8] transition-colors">{opp.title}</h3>
                {opp.matchScore >= 80 && (
                  <span className="bg-[#E6F4EA] text-[#137333] px-2.5 py-0.5 rounded-full text-xs font-bold">{opp.matchScore}% Match</span>
                )}
                <span className="bg-[#F1F3F4] text-[#5F6368] px-2 py-0.5 rounded-full text-xs">{opp.type}</span>
              </div>
              <div className="text-[#202124] font-medium text-sm mb-2">{opp.company}</div>
              <div className="flex flex-wrap items-center text-xs text-[#5F6368] gap-4">
                <div className="flex items-center"><MapPin size={14} className="mr-1" /> {opp.location}</div>
                <div className="flex items-center"><Briefcase size={14} className="mr-1" /> {opp.duration || 'Full-time'}</div>
              </div>
            </div>
            <div className="flex flex-col items-start md:items-end md:ml-6">
              <button onClick={() => handleApply(opp)} className="px-5 py-2 bg-[#1A73E8] text-white font-medium rounded-full hover:bg-[#174EA6] transition-colors text-sm flex items-center">
                {opp.applyLink ? <><ExternalLink size={14} className="mr-1.5" /> Apply Ext.</> : 'Apply Now'}
              </button>
            </div>
          </div>
        ))}
        {filteredOpps.length === 0 && (
          <div className="text-center py-12 text-[#5F6368] glass-card text-sm">No opportunities found.</div>
        )}
      </div>
    </StudentLayout>
  );
};

export default Opportunities;
