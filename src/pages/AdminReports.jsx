import { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { FileText, Download, CheckCircle2, FileBarChart, PieChart, Users, BookOpen } from 'lucide-react';

const AdminReports = () => {
  const [formData, setFormData] = useState({ type: 'NAAC Report', fromDate: '2025-01-01', toDate: '2025-12-31' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleDownload = (format) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setToast(`Report generated: ${formData.type.replace(' ', '_')}_${formData.fromDate}.${format}`);
      setTimeout(() => setToast(null), 4000);
    }, 1500);
  };

  const reportTemplates = [
    { name: 'NAAC Accreditation', desc: 'Alumni progression and placement stats for NAAC criteria 5.2.', icon: FileBarChart, color: '#1A73E8', bg: '#E8F0FE' },
    { name: 'Placement Analytics', desc: 'Top hiring companies, median salaries, domain distribution.', icon: PieChart, color: '#9334E6', bg: '#F3E8FD' },
    { name: 'Mentoring Activity', desc: 'Session logs, student satisfaction, and active mentors.', icon: Users, color: '#34A853', bg: '#E6F4EA' },
    { name: 'Knowledge Base Export', desc: 'All verified crowdsourced insights for archival.', icon: BookOpen, color: '#E37400', bg: '#FEF1E6' },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#202124] mb-1 flex items-center">
          <FileText className="mr-3 text-[#1A73E8]" /> Generate Reports
        </h1>
        <p className="text-[#5F6368] text-sm">Export platform data for accreditation, meetings, or archival.</p>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-[#202124] text-white px-6 py-3 rounded-lg shadow-lg flex items-center font-medium text-sm z-50">
          <CheckCircle2 size={18} className="mr-2 text-[#34A853]" /> {toast}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-[#202124] mb-4">Configuration</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#5F6368] mb-1.5">Report Type</label>
                <select name="type" value={formData.type} onChange={handleChange} className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm">
                  <option>NAAC Report</option>
                  <option>Placement Report</option>
                  <option>Mentoring Activity</option>
                  <option>Alumni Engagement</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5F6368] mb-1.5">Date Range</label>
                <div className="flex items-center space-x-2">
                  <input type="date" name="fromDate" value={formData.fromDate} onChange={handleChange} className="flex-1 bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg py-2.5 px-3" />
                  <span className="text-[#5F6368] text-xs">to</span>
                  <input type="date" name="toDate" value={formData.toDate} onChange={handleChange} className="flex-1 bg-white border border-[#DADCE0] text-[#202124] text-sm rounded-lg py-2.5 px-3" />
                </div>
              </div>
              <div className="pt-2 space-y-2">
                <button onClick={() => handleDownload('pdf')} disabled={loading} className="w-full py-2.5 bg-[#EA4335] text-white font-medium rounded-full hover:bg-[#C5221F] transition-colors flex items-center justify-center text-sm disabled:opacity-50">
                  {loading ? 'Generating...' : <><Download size={16} className="mr-2" /> Download PDF</>}
                </button>
                <button onClick={() => handleDownload('xlsx')} disabled={loading} className="w-full py-2.5 bg-[#34A853] text-white font-medium rounded-full hover:bg-[#1E8E3E] transition-colors flex items-center justify-center text-sm disabled:opacity-50">
                  {loading ? 'Generating...' : <><Download size={16} className="mr-2" /> Download Excel</>}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="glass-card p-6 h-full min-h-[400px] flex flex-col">
            <h3 className="text-sm font-semibold text-[#202124] mb-4">Preview: {formData.type}</h3>
            <div className="flex-1 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-8 font-mono text-sm text-[#5F6368] overflow-y-auto">
              <div className="text-center mb-8 border-b border-[#E8EAED] pb-4">
                <h2 className="text-lg text-[#202124] font-bold uppercase mb-2">Maharaja Institute of Technology, Mysore</h2>
                <p>Report: {formData.type} | Period: {formData.fromDate} to {formData.toDate}</p>
              </div>
              <div className="space-y-6 opacity-80">
                <div>
                  <h4 className="text-[#1A73E8] mb-2 font-bold">1. Executive Summary</h4>
                  <div className="h-3 bg-[#E8EAED] rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-[#E8EAED] rounded w-5/6 mb-2"></div>
                  <div className="h-3 bg-[#E8EAED] rounded w-2/3"></div>
                </div>
                <div>
                  <h4 className="text-[#1A73E8] mb-2 font-bold">2. Data Summary</h4>
                  <table className="w-full text-left text-xs">
                    <thead><tr className="border-b border-[#E8EAED] text-[#202124]"><th className="py-2">Metric</th><th>Count</th><th>Trend</th></tr></thead>
                    <tbody>
                      <tr className="border-b border-[#F1F3F4]"><td className="py-2">Registrations</td><td>124</td><td className="text-[#34A853]">+12%</td></tr>
                      <tr className="border-b border-[#F1F3F4]"><td className="py-2">Active Sessions</td><td>89</td><td className="text-[#34A853]">+5%</td></tr>
                      <tr><td className="py-2">Referrals</td><td>34</td><td className="text-[#34A853]">+2%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-base font-semibold text-[#202124] mb-4">Report Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reportTemplates.map((tpl, i) => (
            <div key={i} className="glass-card p-5 cursor-pointer group" onClick={() => setFormData({...formData, type: tpl.name})}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform" style={{ backgroundColor: tpl.bg }}>
                <tpl.icon size={22} style={{ color: tpl.color }} />
              </div>
              <h4 className="font-medium text-[#202124] text-sm mb-1">{tpl.name}</h4>
              <p className="text-xs text-[#5F6368] leading-relaxed">{tpl.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminReports;
