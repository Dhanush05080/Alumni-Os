import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Briefcase, UserCog } from 'lucide-react';

const inputClass = "block w-full px-4 py-3 border border-[#DADCE0] rounded-lg text-[#202124] placeholder-[#9AA0A6] text-sm focus:outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20 transition-all";

const InputField = ({ label, name, type = 'text', placeholder = '', required = true, value, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-[#202124] mb-1.5">{label}</label>
    <input type={type} name={name} required={required} value={value} onChange={onChange}
      className={inputClass} placeholder={placeholder}
    />
  </div>
);

const Register = () => {
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', 
    rollNumber: '', branch: '', currentYear: '', careerGoal: '', skillGaps: '',
    graduationYear: '', currentCompany: '', designation: '',
    institution: '', adminCode: ''
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = { ...formData, role };
      if (payload.skillGaps) payload.skillGaps = payload.skillGaps.split(',').map(s => s.trim());
      const res = await fetch('http://localhost:8000/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Registration failed');
      const data = await res.json();
      login(data.user);
      navigate(`/${role}-dashboard`);
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  const roles = [
    { id: 'student', label: 'Student', icon: GraduationCap, color: 'bg-[#1A73E8]' },
    { id: 'alumni', label: 'Alumni', icon: Briefcase, color: 'bg-[#34A853]' },
    { id: 'admin', label: 'Admin', icon: UserCog, color: 'bg-[#EA4335]' },
  ];

  const activeRole = roles.find(r => r.id === role);

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl text-center">
        <Link to="/" className="inline-flex items-center space-x-2 mb-6">
          <div className="w-10 h-10 bg-[#1A73E8] rounded-xl flex items-center justify-center">
            <span className="text-white font-bold">A</span>
          </div>
          <span className="text-2xl font-bold text-[#202124]">AlumniOS</span>
        </Link>
        <h2 className="text-2xl font-bold text-[#202124]">Create your account</h2>
        <p className="mt-2 text-sm text-[#5F6368]">Join the alumni ecosystem</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-6 shadow-sm rounded-2xl border border-[#E8EAED]">
          
          <div className="flex justify-between mb-8 bg-[#F1F3F4] p-1 rounded-full">
            {roles.map((r) => (
              <button key={r.id} type="button" onClick={() => setRole(r.id)}
                className={`flex-1 flex items-center justify-center py-2.5 text-sm font-medium rounded-full transition-all ${
                  role === r.id ? `${r.color} text-white shadow-sm` : 'text-[#5F6368] hover:text-[#202124]'
                }`}
              >
                <r.icon size={16} className="mr-2" />
                {r.label}
              </button>
            ))}
          </div>

          <form className="space-y-4" onSubmit={handleRegister}>
            {error && (
              <div className="bg-[#FCE8E6] border border-[#EA4335]/20 text-[#C5221F] text-sm p-3 rounded-lg">{error}</div>
            )}
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputField label="Full Name" name="name" placeholder="Dhanush Naik" value={formData.name} onChange={handleChange} />
              <InputField label="Email Address" name="email" type="email" placeholder="dhanush@mit.edu" value={formData.email} onChange={handleChange} />
              <InputField label="Password" name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} />
              
              {role === 'student' && (
                <>
                  <InputField label="Roll Number" name="rollNumber" placeholder="CS2021001" value={formData.rollNumber} onChange={handleChange} />
                  <InputField label="Branch" name="branch" placeholder="Computer Science" value={formData.branch} onChange={handleChange} />
                  <InputField label="Current Year" name="currentYear" placeholder="3rd Year" value={formData.currentYear} onChange={handleChange} />
                  <InputField label="Career Goal" name="careerGoal" placeholder="Software Engineer" value={formData.careerGoal} onChange={handleChange} />
                  <div className="sm:col-span-2">
                    <InputField label="Skill Gaps (comma separated)" name="skillGaps" placeholder="System Design, AWS" required={false} value={formData.skillGaps} onChange={handleChange} />
                  </div>
                </>
              )}

              {role === 'alumni' && (
                <>
                  <InputField label="Roll Number" name="rollNumber" placeholder="CS2016001" value={formData.rollNumber} onChange={handleChange} />
                  <InputField label="Graduation Year" name="graduationYear" type="number" placeholder="2020" value={formData.graduationYear} onChange={handleChange} />
                  <InputField label="Branch" name="branch" placeholder="Computer Science" value={formData.branch} onChange={handleChange} />
                  <InputField label="Current Company" name="currentCompany" placeholder="Google" value={formData.currentCompany} onChange={handleChange} />
                  <InputField label="Designation" name="designation" placeholder="Senior SDE" value={formData.designation} onChange={handleChange} />
                </>
              )}

              {role === 'admin' && (
                <>
                  <InputField label="Institution" name="institution" placeholder="MIT Mysore" value={formData.institution} onChange={handleChange} />
                  <InputField label="Admin Code" name="adminCode" placeholder="SECRET-CODE" value={formData.adminCode} onChange={handleChange} />
                </>
              )}
            </div>

            <div className="pt-4">
              <button type="submit" disabled={loading}
                className={`w-full flex justify-center py-3 px-4 rounded-full text-sm font-semibold text-white ${activeRole.color} hover:opacity-90 shadow-sm hover:shadow-md transition-all disabled:opacity-50`}
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#5F6368]">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-[#1A73E8] hover:text-[#174EA6]">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
