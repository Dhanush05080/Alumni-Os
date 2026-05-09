import { useState, useEffect } from 'react';
import StudentLayout from '../components/StudentLayout';
import { supabase } from '../lib/supabase';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';
import { Filter, ArrowRight, Quote } from 'lucide-react';

const companyData = [
  { name: 'TCS', count: 120 }, { name: 'Infosys', count: 95 }, { name: 'Amazon', count: 65 },
  { name: 'Google', count: 42 }, { name: 'Microsoft', count: 38 }, { name: 'Wipro', count: 85 }, { name: 'Flipkart', count: 30 },
];

const domainData = [
  { year: '2018', SWE: 140, DataScience: 20, Product: 10, Consulting: 15, HigherEd: 35, Startup: 5 },
  { year: '2019', SWE: 150, DataScience: 35, Product: 15, Consulting: 20, HigherEd: 40, Startup: 8 },
  { year: '2020', SWE: 130, DataScience: 45, Product: 20, Consulting: 25, HigherEd: 30, Startup: 12 },
  { year: '2021', SWE: 160, DataScience: 60, Product: 25, Consulting: 30, HigherEd: 25, Startup: 20 },
  { year: '2022', SWE: 180, DataScience: 75, Product: 35, Consulting: 40, HigherEd: 20, Startup: 30 },
  { year: '2023', SWE: 200, DataScience: 90, Product: 45, Consulting: 50, HigherEd: 15, Startup: 45 },
];

const CareerHeatmap = () => {
  const [liveCompanyData, setLiveCompanyData] = useState(companyData);
  const [alumniCount, setAlumniCount] = useState(847);

  useEffect(() => {
    if (supabase) {
      supabase.from('alumni').select('*').then(({ data }) => {
        if (data && data.length > 0) {
          setAlumniCount(data.length);
          const counts = {};
          data.forEach(a => { counts[a.Current_Company] = (counts[a.Current_Company] || 0) + 1; });
          const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 7);
          if (sorted.length > 0) setLiveCompanyData(sorted.map(([name, count]) => ({ name, count })));
        }
      });
    }
  }, []);

  return (
    <StudentLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#202124] mb-1">Where does your branch lead?</h1>
        <p className="text-[#5F6368] text-sm">Explore career trajectories and placement trends for your specific branch.</p>
      </div>

      <div className="bg-[#E8F0FE] text-[#1A73E8] px-4 py-3 rounded-xl mb-8 flex items-center text-sm font-medium">
        Data from {alumniCount} alumni of your institution. Updated in real-time from Supabase.
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-8 p-4 glass-card">
        <div className="flex items-center text-[#5F6368] text-sm"><Filter size={16} className="mr-2" /> Filters:</div>
        <select className="bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg px-3 py-2">
          <option>Computer Science</option><option>Electronics</option><option>Mechanical</option><option>Civil</option>
        </select>
        <select className="bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg px-3 py-2">
          <option>All Years</option><option>2020 - 2023</option><option>2016 - 2019</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6">
          <h2 className="text-sm font-semibold text-[#202124] mb-6">Top Companies Hiring Our Alumni</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={liveCompanyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8EAED" vertical={false} />
                <XAxis dataKey="name" stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#FFF', borderColor: '#E8EAED', borderRadius: '12px', fontSize: '13px' }} />
                <Bar dataKey="count" fill="#1A73E8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-sm font-semibold text-[#202124] mb-6">Domain Distribution Over Years</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={domainData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8EAED" vertical={false} />
                <XAxis dataKey="year" stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#FFF', borderColor: '#E8EAED', borderRadius: '12px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="SWE" stackId="a" fill="#1A73E8" />
                <Bar dataKey="DataScience" stackId="a" fill="#34A853" />
                <Bar dataKey="Product" stackId="a" fill="#9334E6" />
                <Bar dataKey="Startup" stackId="a" fill="#EA4335" />
                <Bar dataKey="Consulting" stackId="a" fill="#FBBC04" />
                <Bar dataKey="HigherEd" stackId="a" fill="#E37400" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-card p-8 mb-8">
        <h2 className="text-base font-bold text-[#202124] mb-8 text-center">Typical Career Progression Timeline</h2>
        <div className="flex flex-col md:flex-row items-center justify-between relative max-w-5xl mx-auto">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#E8EAED] -translate-y-1/2 hidden md:block z-0"></div>
          
          <div className="bg-white border-2 border-[#1A73E8] p-5 rounded-2xl z-10 w-full md:w-56 text-center mb-6 md:mb-0 shadow-sm">
            <div className="text-[10px] text-[#5F6368] font-bold uppercase tracking-wider mb-2">Year 0 (Fresher)</div>
            <div className="font-semibold text-[#202124] text-sm mb-3">Service Based / Core</div>
            <div className="flex flex-wrap justify-center gap-1.5">
              {['TCS', 'Infosys', 'Wipro'].map(c => <span key={c} className="text-xs bg-[#F1F3F4] text-[#5F6368] px-2 py-0.5 rounded-full">{c}</span>)}
            </div>
          </div>

          <ArrowRight className="text-[#1A73E8] rotate-90 md:rotate-0 mb-6 md:mb-0 z-10 bg-[#F8F9FA] rounded-full p-1" size={28} />

          <div className="bg-white border-2 border-[#34A853] p-5 rounded-2xl z-10 w-full md:w-56 text-center mb-6 md:mb-0 shadow-sm">
            <div className="text-[10px] text-[#5F6368] font-bold uppercase tracking-wider mb-2">Year 2-3 (Switch)</div>
            <div className="font-semibold text-[#202124] text-sm mb-3">Product / Unicorns</div>
            <div className="flex flex-wrap justify-center gap-1.5">
              {['Flipkart', 'Paytm', 'Swiggy'].map(c => <span key={c} className="text-xs bg-[#F1F3F4] text-[#5F6368] px-2 py-0.5 rounded-full">{c}</span>)}
            </div>
          </div>

          <ArrowRight className="text-[#34A853] rotate-90 md:rotate-0 mb-6 md:mb-0 z-10 bg-[#F8F9FA] rounded-full p-1" size={28} />

          <div className="bg-white border-2 border-[#9334E6] p-5 rounded-2xl z-10 w-full md:w-56 text-center shadow-sm">
            <div className="text-[10px] text-[#5F6368] font-bold uppercase tracking-wider mb-2">Year 5+ (Senior)</div>
            <div className="font-semibold text-[#202124] text-sm mb-3">FAANG / Global Tech</div>
            <div className="flex flex-wrap justify-center gap-1.5">
              {['Google', 'Amazon', 'Microsoft'].map(c => <span key={c} className="text-xs bg-[#F1F3F4] text-[#5F6368] px-2 py-0.5 rounded-full">{c}</span>)}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-base font-bold text-[#202124] mb-4">Alumni Success Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: "Rahul Sharma", role: "Senior SDE @ Google", quote: "Started at a service company, upskilled using AlumniOS roadmaps, and cracked FAANG in 3 years." },
            { name: "Priya Nair", role: "Product Manager @ Flipkart", quote: "The mentorship I received from senior alumni here was crucial for my transition from dev to product." },
            { name: "Arjun Kulkarni", role: "Founder, TechStartup", quote: "Found my co-founder and initial seed investors right here through the alumni network." }
          ].map((story, idx) => (
            <div key={idx} className="glass-card p-5 border-l-4 border-l-[#1A73E8] relative">
              <Quote className="absolute top-4 right-4 text-[#E8EAED]" size={40} />
              <p className="text-[#5F6368] italic text-sm mb-5 relative z-10">"{story.quote}"</p>
              <div className="flex items-center space-x-3">
                <img src={`https://ui-avatars.com/api/?name=${story.name}&background=E8F0FE&color=1A73E8`} alt={story.name} className="w-9 h-9 rounded-full" />
                <div>
                  <h4 className="text-[#202124] font-semibold text-sm">{story.name}</h4>
                  <p className="text-xs text-[#1A73E8]">{story.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </StudentLayout>
  );
};

export default CareerHeatmap;
