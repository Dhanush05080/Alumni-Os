import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Award, ChevronRight, TrendingUp, Users, Briefcase } from 'lucide-react';
import { MOCK_OPPORTUNITIES } from '../data/mockData';
import StudentLayout from '../components/StudentLayout';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [topMentors, setTopMentors] = useState([]);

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
          setTopMentors(data.slice(0, 3));
        }
      } catch (err) {
        console.error("Failed to fetch mentors", err);
      }
    };
    if (user) {
      fetchMentors();
    }
  }, [user]);

  return (
    <StudentLayout>
      {/* Welcome Card */}
      <div className="glass-card p-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center bg-gradient-to-r from-[#E8F0FE] to-white">
        <div>
          <h1 className="text-2xl font-bold text-[#202124] mb-2">Welcome back, {user?.name || 'Student'}! 👋</h1>
          <p className="text-[#5F6368]">Your journey to becoming a <span className="text-[#1A73E8] font-semibold">{user?.careerGoal || 'Software Engineer'}</span> is looking great.</p>
        </div>
        <div className="hidden md:flex p-4 bg-white rounded-xl border border-[#E8EAED] items-center mt-4 md:mt-0 shadow-sm">
          <Award className="text-[#FBBC04] mr-3" size={28} />
          <div>
            <div className="text-xs text-[#5F6368] font-medium">Current Rank</div>
            <div className="font-bold text-[#202124]">Top 15%</div>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="glass-card p-5 flex items-center space-x-4">
          <div className="w-12 h-12 bg-[#E8F0FE] rounded-xl flex items-center justify-center">
            <Users className="text-[#1A73E8]" size={24} />
          </div>
          <div>
            <div className="text-sm text-[#5F6368]">Mentors Matched</div>
            <div className="text-2xl font-bold text-[#202124]">{topMentors.length > 0 ? topMentors.length + 12 : 0}</div>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center space-x-4">
          <div className="w-12 h-12 bg-[#F3E8FD] rounded-xl flex items-center justify-center">
            <TrendingUp className="text-[#9334E6]" size={24} />
          </div>
          <div>
            <div className="text-sm text-[#5F6368]">Sessions Completed</div>
            <div className="text-2xl font-bold text-[#202124]">3</div>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center space-x-4">
          <div className="w-12 h-12 bg-[#E6F4EA] rounded-xl flex items-center justify-center">
            <Briefcase className="text-[#34A853]" size={24} />
          </div>
          <div>
            <div className="text-sm text-[#5F6368]">Opportunities Matched</div>
            <div className="text-2xl font-bold text-[#202124]">{MOCK_OPPORTUNITIES.length}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Top AI Mentors */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-lg font-bold text-[#202124]">Top AI Recommended Mentors</h2>
            <Link to="/find-mentors" className="text-sm text-[#1A73E8] hover:text-[#174EA6] font-medium flex items-center">
              View all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="space-y-3">
            {topMentors.map((mentor, idx) => (
              <div key={idx} className="glass-card p-4 flex items-center justify-between cursor-pointer group">
                <div className="flex items-center space-x-4">
                  <img src={mentor.profilePhoto} alt={mentor.name} className="w-11 h-11 rounded-full" />
                  <div>
                    <h4 className="text-[#202124] font-semibold group-hover:text-[#1A73E8] transition-colors text-sm">{mentor.name}</h4>
                    <p className="text-xs text-[#5F6368]">{mentor.designation} at {mentor.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end space-x-2 mb-1">
                    <span className="text-xs text-[#5F6368]">Match</span>
                    <span className="text-sm font-bold text-[#1A73E8]">{mentor.matchScore}%</span>
                  </div>
                  <div className="w-24 h-1.5 bg-[#E8EAED] rounded-full overflow-hidden">
                    <div className="h-full bg-[#1A73E8] rounded-full" style={{ width: `${mentor.matchScore}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Opportunities */}
        <div>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-lg font-bold text-[#202124]">Recent Opportunities</h2>
          </div>
          <div className="space-y-3">
            {MOCK_OPPORTUNITIES.slice(0, 3).map((job, idx) => (
              <div key={idx} className="glass-card p-4 border-l-4 border-l-[#1A73E8]">
                <h4 className="text-[#202124] font-semibold text-sm mb-1">{job.title}</h4>
                <p className="text-xs text-[#5F6368] mb-3">{job.company} • {job.location}</p>
                <button className="text-xs text-white bg-[#1A73E8] px-4 py-1.5 rounded-full hover:bg-[#174EA6] font-medium transition-colors">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default StudentDashboard;
