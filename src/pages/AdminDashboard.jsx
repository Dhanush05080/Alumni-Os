import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';
import NotificationSender from '../components/NotificationSender';
import { supabase } from '../lib/supabase';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { Users, UserCheck, Activity, GraduationCap, Calendar, Briefcase, Bell, ShieldCheck, FileText } from 'lucide-react';

const COLORS = ['#1A73E8', '#34A853', '#EA4335', '#FBBC04', '#9334E6', '#E37400'];

const regData = [
  { name: 'Jan', count: 40 }, { name: 'Feb', count: 65 }, { name: 'Mar', count: 85 },
  { name: 'Apr', count: 120 }, { name: 'May', count: 150 }, { name: 'Jun', count: 180 }
];

const domainData = [
  { name: 'SWE', value: 400 }, { name: 'Product', value: 150 }, { name: 'Data Science', value: 120 },
  { name: 'Consulting', value: 80 }, { name: 'Startup', value: 60 }, { name: 'Higher Ed', value: 37 }
];

const companyData = [
  { name: 'TCS', count: 120 }, { name: 'Infosys', count: 95 }, { name: 'Amazon', count: 65 },
  { name: 'Google', count: 42 }, { name: 'Microsoft', count: 38 }
];

const batchData = [
  { name: '2020', count: 150 }, { name: '2021', count: 180 }, { name: '2022', count: 210 }, { name: '2023', count: 250 }
];

const requestsData = [
  { name: 'Jan', reqs: 45 }, { name: 'Feb', reqs: 82 }, { name: 'Mar', reqs: 150 }, { name: 'Apr', reqs: 180 }
];

const AdminDashboard = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const tab = searchParams.get('tab') || 'overview';
  
  const [stats, setStats] = useState(null);
  const [isNotifyOpen, setIsNotifyOpen] = useState(false);
  const [liveCompanyData, setLiveCompanyData] = useState(companyData);
  const [liveBatchData, setLiveBatchData] = useState(batchData);
  const [liveDomainData, setLiveDomainData] = useState(domainData);
  const [alumniList, setAlumniList] = useState([]);

  useEffect(() => {
    // Fetch from backend API
    fetch('http://localhost:8000/admin/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));

    // Fetch live data from Supabase
    if (supabase) {
      supabase.from('alumni').select('*').then(({ data }) => {
        if (data && data.length > 0) {
          setAlumniList(data);
          // Build company chart from real data
          const companyCounts = {};
          data.forEach(a => { companyCounts[a.Current_Company] = (companyCounts[a.Current_Company] || 0) + 1; });
          const sorted = Object.entries(companyCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
          if (sorted.length > 0) setLiveCompanyData(sorted.map(([name, count]) => ({ name, count })));
          // Build batch chart
          const batchCounts = {};
          data.forEach(a => { batchCounts[a.Batch_Year] = (batchCounts[a.Batch_Year] || 0) + 1; });
          const batchSorted = Object.entries(batchCounts).sort((a, b) => a[0] - b[0]);
          if (batchSorted.length > 0) setLiveBatchData(batchSorted.map(([name, count]) => ({ name, count })));
          // Build role/domain chart
          const roleCounts = {};
          data.forEach(a => { roleCounts[a.Job_Role] = (roleCounts[a.Job_Role] || 0) + 1; });
          const roleSorted = Object.entries(roleCounts).sort((a, b) => b[1] - a[1]);
          if (roleSorted.length > 0) setLiveDomainData(roleSorted.map(([name, value]) => ({ name, value })));
          // Update stats with live counts
          setStats(prev => ({ ...prev, totalAlumni: data.length }));
        }
      });
      supabase.from('students').select('*').then(({ data }) => {
        if (data && data.length > 0) {
          setStats(prev => ({ ...prev, totalStudents: data.length }));
        }
      });
    }
  }, []);

  return (
    <AdminLayout>
      <div className="mb-8 flex flex-col md:flex-row justify-between md:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#202124] mb-1 capitalize">{tab === 'overview' ? 'Dashboard Overview' : tab.replace('-', ' ') + ' Analytics'}</h1>
          <p className="text-[#5F6368] text-sm">Monitor platform health and engagement metrics.</p>
        </div>
        <button 
          onClick={() => setIsNotifyOpen(true)}
          className="mt-4 md:mt-0 px-5 py-2.5 bg-[#1A73E8] text-white font-medium rounded-full hover:bg-[#174EA6] shadow-sm hover:shadow-md transition-all flex items-center text-sm"
        >
          <Bell size={16} className="mr-2" /> Send Notification
        </button>
      </div>

      {tab === 'overview' && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {[
              { label: 'Total Alumni', value: stats?.totalAlumni || '...', icon: Users, color: '#1A73E8', bg: '#E8F0FE' },
              { label: 'Verified', value: stats?.verifiedAlumni || '...', icon: UserCheck, color: '#34A853', bg: '#E6F4EA' },
              { label: 'Active (Month)', value: stats?.activeThisMonth || '...', icon: Activity, color: '#9334E6', bg: '#F3E8FD' },
              { label: 'Students', value: stats?.totalStudents || '...', icon: GraduationCap, color: '#EA4335', bg: '#FCE8E6' },
              { label: 'Sessions', value: stats?.mentorSessions || '...', icon: Calendar, color: '#FBBC04', bg: '#FEF7E0' },
              { label: 'Opportunities', value: stats?.opportunitiesPosted || '...', icon: Briefcase, color: '#E37400', bg: '#FEF1E6' },
            ].map((stat, i) => (
              <div key={i} className="glass-card p-4">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.bg }}>
                    <stat.icon size={16} style={{ color: stat.color }} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#202124]">{stat.value}</div>
                <div className="text-xs text-[#5F6368] mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#202124] mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link to="/admin-achievements" className="flex items-center p-4 bg-[#F8F9FA] rounded-xl border border-transparent hover:border-[#1A73E8] transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-[#FEF7E0] flex items-center justify-center mr-4">
                    <ShieldCheck size={20} className="text-[#FBBC04]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#202124] text-sm group-hover:text-[#1A73E8]">Verify Pending Badges</h4>
                    <p className="text-xs text-[#5F6368]">12 alumni submitted achievements for review</p>
                  </div>
                </Link>
                <Link to="/admin-reports" className="flex items-center p-4 bg-[#F8F9FA] rounded-xl border border-transparent hover:border-[#1A73E8] transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-[#E8F0FE] flex items-center justify-center mr-4">
                    <FileText size={20} className="text-[#1A73E8]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#202124] text-sm group-hover:text-[#1A73E8]">Generate Reports</h4>
                    <p className="text-xs text-[#5F6368]">Download NAAC or Placement analytics reports</p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#202124] mb-4">Recent Platform Activity</h3>
              <div className="space-y-3">
                {[
                  "Rahul Sharma (Alumni) posted a new Job Opportunity.",
                  "Priya Nair (Alumni) accepted a mentoring request from Amit Kulkarni.",
                  "25 new students registered in the last 24 hours.",
                  "Knowledge base entry 'FAANG Prep' reached 100+ helpful votes.",
                  "System matched 45 students with mentors today."
                ].map((act, i) => (
                  <div key={i} className="flex items-start text-sm text-[#5F6368] border-b border-[#F1F3F4] pb-3 last:border-0">
                    <div className="w-2 h-2 bg-[#1A73E8] rounded-full mr-3 mt-1.5 shrink-0"></div>
                    {act}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === 'alumni' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#202124] mb-6">Alumni Registrations (YTD)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={regData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8EAED" vertical={false} />
                    <XAxis dataKey="name" stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#FFF', borderColor: '#E8EAED', borderRadius: '12px', color: '#202124', fontSize: '13px' }} />
                    <Line type="monotone" dataKey="count" stroke="#1A73E8" strokeWidth={3} dot={{ fill: '#1A73E8', r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#202124] mb-6">Alumni by Domain</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={liveDomainData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={4} dataKey="value">
                      {liveDomainData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#FFF', borderColor: '#E8EAED', borderRadius: '12px' }} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#202124] mb-6">Top Companies</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={liveCompanyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8EAED" vertical={false} />
                    <XAxis dataKey="name" stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#FFF', borderColor: '#E8EAED', borderRadius: '12px' }} />
                    <Bar dataKey="count" fill="#1A73E8" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#202124] mb-6">Alumni by Batch</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={liveBatchData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8EAED" vertical={false} />
                    <XAxis dataKey="name" stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#FFF', borderColor: '#E8EAED', borderRadius: '12px' }} />
                    <Bar dataKey="count" fill="#34A853" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-[#202124]">Alumni Directory</h3>
              <input type="text" placeholder="Search alumni..." className="bg-[#F1F3F4] border-none text-[#202124] text-sm rounded-full px-4 py-2 w-64 focus:ring-2 focus:ring-[#1A73E8]/20" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#5F6368]">
                <thead className="text-xs uppercase bg-[#F8F9FA] text-[#5F6368]">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Name</th>
                    <th className="px-4 py-3">Batch</th>
                    <th className="px-4 py-3">Company</th>
                    <th className="px-4 py-3">Domain</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 rounded-tr-lg">Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  {alumniList.length > 0 ? alumniList.map((a, i) => (
                    <tr key={i} className="border-b border-[#F1F3F4] hover:bg-[#F8F9FA] transition-colors">
                      <td className="px-4 py-3 font-medium text-[#202124] flex items-center">
                        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(a.Alumni_Name)}&background=E8F0FE&color=1A73E8`} className="w-8 h-8 rounded-full mr-3" alt="" />
                        {a.Alumni_Name}
                      </td>
                      <td className="px-4 py-3">{a.Batch_Year}</td>
                      <td className="px-4 py-3">{a.Current_Company}</td>
                      <td className="px-4 py-3">{a.Job_Role}</td>
                      <td className="px-4 py-3"><span className="bg-[#E6F4EA] text-[#137333] px-2 py-1 rounded-full text-xs font-medium">Verified</span></td>
                      <td className="px-4 py-3">{a.LPA}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan="6" className="px-4 py-6 text-center text-[#5F6368]">Loading alumni from database...</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#202124] mb-6">Mentoring Requests (MoM)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={requestsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8EAED" vertical={false} />
                    <XAxis dataKey="name" stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#5F6368" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#FFF', borderColor: '#E8EAED', borderRadius: '12px' }} />
                    <Bar dataKey="reqs" fill="#1A73E8" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6 flex flex-col items-center justify-center relative">
              <h3 className="absolute top-6 left-6 text-sm font-semibold text-[#202124]">Session Completion Rate</h3>
              <div className="w-48 h-48 mt-8">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={[{ name: 'Completed', value: 73 }, { name: 'Pending', value: 27 }]} cx="50%" cy="50%" innerRadius={70} outerRadius={90} startAngle={90} endAngle={-270} dataKey="value" stroke="none">
                      <Cell fill="#34A853" />
                      <Cell fill="#E8EAED" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-4 text-center">
                <span className="text-4xl font-bold text-[#202124]">73%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {isNotifyOpen && <NotificationSender onClose={() => setIsNotifyOpen(false)} />}
    </AdminLayout>
  );
};

export default AdminDashboard;
