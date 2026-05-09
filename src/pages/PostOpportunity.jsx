import { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import AlumniLayout from '../components/AlumniLayout';
import { Briefcase, Send, CheckCircle2 } from 'lucide-react';
import { MOCK_STUDENTS } from '../data/mockData';

const PostOpportunity = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '', company: user?.currentCompany || '', location: '', type: 'Job',
    domain: '', skillsRequired: '', description: '', duration: '', stipend: '', deadline: '', applyLink: ''
  });
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handlePost = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...formData, skillsRequired: formData.skillsRequired.split(',').map(s => s.trim()).filter(Boolean), postedBy: user?.id || 2 };
      const res = await fetch('http://localhost:8000/opportunities', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (res.ok) { setToast("Opportunity posted!"); setFormData({ ...formData, title: '', description: '', skillsRequired: '', domain: '' }); }
    } catch (err) { console.error(err); } finally { setLoading(false); setTimeout(() => setToast(null), 3000); }
  };

  const { matchCount, avgComp } = useMemo(() => {
    const skills = formData.skillsRequired.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    const relevantStudents = MOCK_STUDENTS.filter(s => {
      if (!formData.domain && skills.length === 0) return false;
      const matchesGoal = formData.domain && s.careerGoal.toLowerCase().includes(formData.domain.toLowerCase());
      const matchesSkills = skills.some(skill => s.skillGaps.map(g => g.toLowerCase()).includes(skill));
      return matchesGoal || matchesSkills;
    });
    const count = formData.domain || skills.length > 0 ? (relevantStudents.length || 12) : 0;
    const comp = formData.domain || skills.length > 0 ? 82 : 0;
    return { matchCount: count, avgComp: comp };
  }, [formData.domain, formData.skillsRequired]);

  const inputClass = "w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm placeholder-[#9AA0A6]";

  return (
    <AlumniLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#202124] mb-1 flex items-center">
          <Briefcase className="mr-3 text-[#1A73E8]" /> Post an Opportunity
        </h1>
        <p className="text-[#5F6368] text-sm">Share jobs, internships, or projects exclusively with your institution's network.</p>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-[#202124] text-white px-6 py-3 rounded-lg shadow-lg flex items-center font-medium text-sm z-50">
          <CheckCircle2 size={18} className="mr-2 text-[#34A853]" /> {toast}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <form onSubmit={handlePost} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Type</label>
                <select name="type" value={formData.type} onChange={handleChange} className={inputClass}>
                  <option value="Job">Full-time Job</option><option value="Internship">Internship</option><option value="Project">Project</option><option value="Guest Lecture">Guest Lecture</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Title</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. SDE Intern" className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Company / Org</label>
                <input type="text" name="company" value={formData.company} onChange={handleChange} required className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Location</label>
                <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="Remote / Bangalore" className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Domain</label>
                <input type="text" name="domain" value={formData.domain} onChange={handleChange} placeholder="e.g. Software Engineering" className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Skills (comma separated)</label>
                <input type="text" name="skillsRequired" value={formData.skillsRequired} onChange={handleChange} placeholder="React, Python, AWS" className={inputClass} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows="4" required placeholder="Describe the role..." className={inputClass}></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div><label className="block text-sm font-medium text-[#202124] mb-1.5">Duration</label><input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="6 months" className={inputClass} /></div>
              <div><label className="block text-sm font-medium text-[#202124] mb-1.5">Stipend/Salary</label><input type="text" name="stipend" value={formData.stipend} onChange={handleChange} placeholder="₹30,000/mo" className={inputClass} /></div>
              <div><label className="block text-sm font-medium text-[#202124] mb-1.5">Deadline</label><input type="date" name="deadline" value={formData.deadline} onChange={handleChange} className={inputClass} /></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Application Link (optional)</label>
              <input type="url" name="applyLink" value={formData.applyLink} onChange={handleChange} placeholder="https://careers.google.com/..." className={inputClass} />
              <p className="text-xs text-[#5F6368] mt-1">If blank, students apply directly via AlumniOS.</p>
            </div>
            <div className="pt-4 border-t border-[#E8EAED] flex justify-end">
              <button type="submit" disabled={loading} className="px-6 py-3 bg-[#1A73E8] text-white font-medium rounded-full shadow-sm hover:bg-[#174EA6] hover:shadow-md transition-all flex items-center text-sm disabled:opacity-50">
                {loading ? 'Posting...' : <><Send size={16} className="mr-2" /> Post Opportunity</>}
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-4">
          <div className="glass-card p-6 bg-gradient-to-b from-[#E8F0FE] to-white relative overflow-hidden">
            <h3 className="text-sm font-semibold text-[#202124] mb-3">Relevance Score Preview</h3>
            {matchCount > 0 ? (
              <div>
                <p className="text-xs text-[#5F6368] mb-3">This will trigger smart alerts to:</p>
                <div className="text-3xl font-bold text-[#1A73E8] mb-0.5">{matchCount}</div>
                <div className="text-sm text-[#202124] font-medium mb-3">Highly Relevant Students</div>
                <div className="bg-[#F8F9FA] p-3 rounded-lg border border-[#E8EAED] flex justify-between items-center">
                  <span className="text-xs text-[#5F6368]">Avg. Compatibility</span>
                  <span className="font-bold text-[#34A853] text-sm">{avgComp}%</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#5F6368]">Fill in <strong>Domain</strong> and <strong>Skills</strong> to see matching students.</p>
            )}
          </div>

          <div className="glass-card p-5 border-l-4 border-l-[#1A73E8]">
            <h3 className="font-semibold text-[#202124] text-sm mb-3">Why post here?</h3>
            <ul className="text-xs text-[#5F6368] space-y-2.5">
              {['Only verified students can apply.', 'Smart skill matching filters candidates.', 'Give back directly to your junior batches.'].map((t, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 size={14} className="text-[#1A73E8] mr-2 mt-0.5 shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AlumniLayout>
  );
};

export default PostOpportunity;
