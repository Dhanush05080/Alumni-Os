import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, UserCog, Network, Target, Trophy, Map, BookOpen, Star, PlayCircle, ArrowRight, Shield } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-white text-[#202124] font-sans">
      {/* Navigation */}
      <nav className="w-full flex justify-between items-center px-6 lg:px-12 py-4 border-b border-[#E8EAED] bg-white sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#1A73E8] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="text-xl font-bold text-[#202124]">AlumniOS</span>
        </div>
        <div className="flex items-center space-x-3">
          <Link to="/login" className="px-5 py-2.5 text-sm text-[#1A73E8] font-medium rounded-full hover:bg-[#E8F0FE] transition-colors">
            Sign in
          </Link>
          <Link to="/register" className="px-5 py-2.5 text-sm text-white font-medium bg-[#1A73E8] rounded-full hover:bg-[#174EA6] hover:shadow-md transition-all">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-24 pb-20">
        <div className="inline-flex items-center bg-[#E8F0FE] text-[#1A73E8] text-sm font-medium px-4 py-2 rounded-full mb-8">
          <Shield size={16} className="mr-2" />
          Built for SIH 2025 — Problem ID SIH25042
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-[#202124] mb-6 tracking-tight leading-tight">
          Your Institution's <br /> <span className="text-[#1A73E8]">Career Intelligence OS</span>
        </h1>
        <p className="max-w-2xl text-lg text-[#5F6368] mb-10 leading-relaxed">
          Connect students with verified alumni, unlock career opportunities, and build a powerful networking ecosystem with AI-driven insights.
        </p>
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
          <Link to="/login" className="px-8 py-4 bg-[#1A73E8] text-white font-semibold rounded-full shadow-md hover:bg-[#174EA6] hover:shadow-lg transition-all flex items-center justify-center">
            Get Started <ArrowRight size={20} className="ml-2" />
          </Link>
          <button 
            onClick={() => {
              localStorage.setItem('demo_mode', 'true');
              window.location.href = '/login';
            }}
            className="px-8 py-4 bg-white border-2 border-[#DADCE0] text-[#5F6368] font-semibold rounded-full hover:bg-[#F8F9FA] hover:border-[#1A73E8] hover:text-[#1A73E8] transition-all flex items-center justify-center"
          >
            <PlayCircle size={20} className="mr-2" /> Play Demo
          </button>
        </div>
      </section>

      {/* Roles Section */}
      <section className="px-6 lg:px-12 py-20 bg-[#F8F9FA]">
        <h2 className="text-3xl font-bold text-center text-[#202124] mb-4">Who is AlumniOS for?</h2>
        <p className="text-center text-[#5F6368] mb-16 max-w-xl mx-auto">Three distinct experiences, one unified platform</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          <div className="glass-card p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-[#E8F0FE] rounded-2xl flex items-center justify-center mb-6">
              <GraduationCap size={32} className="text-[#1A73E8]" />
            </div>
            <h3 className="text-lg font-bold text-[#202124] mb-3">Students</h3>
            <p className="text-[#5F6368] text-sm leading-relaxed">Find mentors, apply for referrals, and bridge your skill gaps before graduation.</p>
          </div>

          <div className="glass-card p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-[#E6F4EA] rounded-2xl flex items-center justify-center mb-6">
              <Briefcase size={32} className="text-[#34A853]" />
            </div>
            <h3 className="text-lg font-bold text-[#202124] mb-3">Alumni</h3>
            <p className="text-[#5F6368] text-sm leading-relaxed">Give back to your alma mater, hire top talent, and expand your professional network.</p>
          </div>

          <div className="glass-card p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-[#FCE8E6] rounded-2xl flex items-center justify-center mb-6">
              <UserCog size={32} className="text-[#EA4335]" />
            </div>
            <h3 className="text-lg font-bold text-[#202124] mb-3">Administrators</h3>
            <p className="text-[#5F6368] text-sm leading-relaxed">Track placement metrics, verify profiles, and manage the institution's legacy.</p>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 lg:px-12 py-20">
        <h2 className="text-3xl font-bold text-center text-[#202124] mb-4">Powerful Features</h2>
        <p className="text-center text-[#5F6368] mb-16 max-w-xl mx-auto">Everything you need to build a thriving alumni ecosystem</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { icon: Network, title: "AI Mentor Matching", desc: "Smart algorithm connecting students with the right alumni mentors based on skills and goals.", color: "text-[#1A73E8]", bg: "bg-[#E8F0FE]" },
            { icon: Target, title: "Opportunity Board", desc: "Exclusive job postings and referrals available only through your verified network.", color: "text-[#EA4335]", bg: "bg-[#FCE8E6]" },
            { icon: Trophy, title: "Verified Badges", desc: "Institution-verified achievement badges that build trust and credibility.", color: "text-[#FBBC04]", bg: "bg-[#FEF7E0]" },
            { icon: Map, title: "Career Heatmaps", desc: "Visualize career trajectories of alumni to make informed decisions.", color: "text-[#34A853]", bg: "bg-[#E6F4EA]" },
            { icon: BookOpen, title: "Knowledge Base", desc: "Crowdsourced wisdom from real mentoring sessions, searchable and filterable.", color: "text-[#9334E6]", bg: "bg-[#F3E8FD]" },
            { icon: Star, title: "Warm Introductions", desc: "Find connection paths to any alumni through shared contacts.", color: "text-[#E37400]", bg: "bg-[#FEF1E6]" },
          ].map((feature, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-[#E8EAED] bg-white hover:shadow-md hover:border-[#DADCE0] transition-all group">
              <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon size={24} className={feature.color} />
              </div>
              <h4 className="text-base font-semibold text-[#202124] mb-2">{feature.title}</h4>
              <p className="text-[#5F6368] text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full text-center py-8 border-t border-[#E8EAED] text-[#5F6368] text-sm bg-[#F8F9FA]">
        &copy; {new Date().getFullYear()} AlumniOS. Built for SIH 2025 — Problem Statement SIH25042.
      </footer>
    </div>
  );
};

export default Landing;
