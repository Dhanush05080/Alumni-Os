import { useState } from 'react';
import { X, Send, AlertCircle, CheckCircle2 } from 'lucide-react';

const NotificationSender = ({ onClose }) => {
  const [formData, setFormData] = useState({ target: 'All Alumni', subTarget: '', channel: 'Both', title: '', body: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/admin/notify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
      if (res.ok) {
        setToast("Notification sent successfully!");
        setTimeout(() => { setToast(null); onClose(); }, 2000);
      }
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  let audienceSize = 847;
  if (formData.target === 'All Students') audienceSize = 1240;
  else if (formData.target === 'By Batch') audienceSize = 120;
  else if (formData.target === 'By Domain') audienceSize = 250;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
      <div className="bg-white border border-[#E8EAED] rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden relative">
        {toast && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#202124] text-white px-4 py-2 rounded-lg shadow flex items-center font-medium text-sm z-10">
            <CheckCircle2 size={16} className="mr-2 text-[#34A853]" /> {toast}
          </div>
        )}
        <div className="flex justify-between items-center p-6 border-b border-[#E8EAED]">
          <h3 className="text-lg font-bold text-[#202124] flex items-center"><Send className="text-[#1A73E8] mr-2" size={22} /> Send Bulk Notification</h3>
          <button onClick={onClose} className="text-[#5F6368] hover:text-[#EA4335] hover:bg-[#F1F3F4] rounded-full p-1 transition-colors"><X size={20} /></button>
        </div>
        <form onSubmit={handleSend} className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block text-xs font-medium text-[#5F6368] mb-1.5">Target Group</label>
              <select name="target" value={formData.target} onChange={handleChange} className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm">
                <option>All Alumni</option><option>By Batch</option><option>By Domain</option><option>All Students</option>
              </select>
            </div>
            {formData.target === 'By Batch' && (
              <div>
                <label className="block text-xs font-medium text-[#5F6368] mb-1.5">Batch</label>
                <select name="subTarget" value={formData.subTarget} onChange={handleChange} className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm">
                  <option value="">-- Select --</option><option>2023</option><option>2022</option><option>2021</option>
                </select>
              </div>
            )}
            {formData.target === 'By Domain' && (
              <div>
                <label className="block text-xs font-medium text-[#5F6368] mb-1.5">Domain</label>
                <select name="subTarget" value={formData.subTarget} onChange={handleChange} className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm">
                  <option value="">-- Select --</option><option>SWE</option><option>Product</option><option>Startup</option>
                </select>
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-[#5F6368] mb-1.5">Channel</label>
              <select name="channel" value={formData.channel} onChange={handleChange} className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm">
                <option>Both</option><option>In-App</option><option>Email</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs font-medium text-[#5F6368] mb-1.5">Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm" />
          </div>
          <div className="mb-4">
            <label className="block text-xs font-medium text-[#5F6368] mb-1.5">Message</label>
            <textarea name="body" value={formData.body} onChange={handleChange} required rows="4" className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm"></textarea>
          </div>
          <div className="bg-[#E8F0FE] p-4 rounded-xl mb-5 flex items-start">
            <AlertCircle className="text-[#1A73E8] mr-3 shrink-0" size={18} />
            <p className="text-sm text-[#202124]">This will reach approximately <span className="font-bold text-[#1A73E8]">{audienceSize} users</span>.</p>
          </div>
          <div className="flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-5 py-2.5 border border-[#DADCE0] text-[#5F6368] rounded-full hover:bg-[#F1F3F4] text-sm font-medium transition-colors">Cancel</button>
            <button type="submit" disabled={loading || !formData.title || !formData.body} className="px-5 py-2.5 bg-[#1A73E8] text-white font-medium rounded-full hover:bg-[#174EA6] transition-colors text-sm disabled:opacity-50">
              {loading ? 'Sending...' : 'Send Broadcast'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NotificationSender;
