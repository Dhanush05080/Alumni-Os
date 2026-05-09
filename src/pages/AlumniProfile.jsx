import StudentLayout from '../components/StudentLayout';
import AlumniLayout from '../components/AlumniLayout';
import { useAuth } from '../context/AuthContext';
import { MapPin, Briefcase, Award, MessageSquare, ShieldCheck, GraduationCap } from 'lucide-react';

const AlumniProfile = () => {
  const { user } = useAuth();
  const Layout = user?.role === 'alumni' ? AlumniLayout : StudentLayout;

  const profile = {
    name: 'Rahul Sharma', role: 'Senior Software Engineer', company: 'Google', location: 'Bangalore, India', verified: true,
    badges: [
      { icon: '🎯', name: 'FAANG Achiever', color: 'text-[#1A73E8]', bg: 'bg-[#E8F0FE]' },
      { icon: '🤝', name: 'Super Mentor', color: 'text-[#34A853]', bg: 'bg-[#E6F4EA]' }
    ],
    skills: ['System Design', 'React', 'Go', 'Distributed Systems'],
    domain: 'Software Engineering',
    timeline: [
      { type: 'job', title: 'Senior Software Engineer', org: 'Google', period: '2023 - Present', desc: 'Working on Google Cloud distributed systems.' },
      { type: 'job', title: 'SDE II', org: 'Flipkart', period: '2020 - 2023', desc: 'Scaled checkout pipeline to 10k TPS during Big Billion Days.' },
      { type: 'job', title: 'Software Engineer', org: 'TCS', period: '2019 - 2020', desc: 'Began career as fresher. Built internal enterprise tools.' },
      { type: 'edu', title: 'B.Tech Computer Science', org: 'Maharaja Institute of Technology, Mysore', period: '2015 - 2019', desc: 'Graduated 8.5 CGPA. President of Coding Club.' }
    ],
    knowledgeEntries: [
      { topic: 'How to crack Amazon SDE interviews', summary: 'Focus on LeetCode Mediums and Leadership Principles...', votes: 142 },
      { topic: 'Transitioning from Service to Product', summary: 'Build 2 full stack projects and open source contributions...', votes: 215 }
    ]
  };

  return (
    <Layout>
      <div className="h-40 rounded-2xl bg-gradient-to-r from-[#E8F0FE] via-[#F3E8FD] to-[#E6F4EA] relative mb-20 overflow-visible">
        <div className="absolute -bottom-12 left-8 flex items-end">
          <img src="https://ui-avatars.com/api/?name=Rahul+S&background=E8F0FE&color=1A73E8&size=128" alt="Profile" className="w-28 h-28 rounded-full border-4 border-white shadow-lg bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div>
            <h1 className="text-2xl font-bold text-[#202124] flex items-center mb-1">
              {profile.name}
              {profile.verified && <ShieldCheck className="text-[#1A73E8] ml-2" size={22} />}
            </h1>
            <p className="text-base text-[#5F6368] mb-1">{profile.role} @ <span className="text-[#1A73E8] font-medium">{profile.company}</span></p>
            <div className="flex items-center text-sm text-[#5F6368] mb-4">
              <MapPin size={16} className="mr-1" /> {profile.location}
            </div>
            {user?.role === 'student' && (
              <button className="w-full py-3 bg-[#1A73E8] text-white font-semibold rounded-full shadow-sm hover:bg-[#174EA6] hover:shadow-md transition-all flex justify-center items-center text-sm">
                <MessageSquare size={16} className="mr-2" /> Request Mentoring
              </button>
            )}
          </div>

          <div className="glass-card p-5">
            <h3 className="text-xs font-bold text-[#5F6368] uppercase tracking-wider mb-3">Achievements</h3>
            <div className="flex flex-wrap gap-2">
              {profile.badges.map((b, i) => (
                <div key={i} className={`flex items-center ${b.bg} px-3 py-2 rounded-full`}>
                  <span className="text-base mr-1.5">{b.icon}</span>
                  <span className={`text-xs font-semibold ${b.color}`}>{b.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-5">
            <h3 className="text-xs font-bold text-[#5F6368] uppercase tracking-wider mb-3">Skills & Expertise</h3>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {profile.skills.map((s, i) => (
                <span key={i} className="text-xs bg-[#F1F3F4] text-[#202124] px-2.5 py-1 rounded-full">{s}</span>
              ))}
            </div>
            <div className="text-xs">
              <span className="text-[#5F6368]">Domain:</span> <span className="text-[#1A73E8] font-medium">{profile.domain}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <h2 className="text-base font-bold text-[#202124] mb-6">Career Trajectory</h2>
            <div className="relative border-l-2 border-[#E8EAED] ml-4 space-y-6">
              {profile.timeline.map((item, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className={`absolute -left-[21px] top-0.5 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white ${item.type === 'job' ? 'bg-[#E8F0FE] text-[#1A73E8]' : 'bg-[#E6F4EA] text-[#34A853]'}`}>
                    {item.type === 'job' ? <Briefcase size={16} /> : <GraduationCap size={16} />}
                  </div>
                  <div className="text-xs font-medium text-[#1A73E8] mb-0.5">{item.period}</div>
                  <h3 className="text-sm font-semibold text-[#202124]">{item.title}</h3>
                  <div className="text-xs text-[#5F6368] font-medium mb-1">{item.org}</div>
                  <p className="text-xs text-[#5F6368]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-base font-bold text-[#202124] mb-4 flex items-center">
              <Award className="mr-2 text-[#FBBC04]" size={20} /> Knowledge Contributions
            </h2>
            <div className="space-y-3">
              {profile.knowledgeEntries.map((k, i) => (
                <div key={i} className="bg-[#F8F9FA] border border-[#E8EAED] p-4 rounded-xl">
                  <h4 className="font-semibold text-[#202124] text-sm mb-1">{k.topic}</h4>
                  <p className="text-xs text-[#5F6368] mb-2">"{k.summary}"</p>
                  <div className="text-xs text-[#34A853] font-medium">{k.votes} Helpful Votes</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AlumniProfile;
