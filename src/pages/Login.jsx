import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Briefcase, UserCog } from 'lucide-react';

const Login = () => {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    if (localStorage.getItem('demo_mode') === 'true') {
      setEmail('student@test.com');
      setPassword('pass123');
      setRole('student');
      setTimeout(() => {
        document.getElementById('login-btn').click();
      }, 500);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });

      if (!res.ok) {
        throw new Error('Invalid credentials');
      }

      const data = await res.json();
      login(data.user);
      navigate(`/${role}-dashboard`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { id: 'student', label: 'Student', icon: GraduationCap, color: 'bg-[#1A73E8]', lightColor: 'bg-[#E8F0FE] text-[#1A73E8]' },
    { id: 'alumni', label: 'Alumni', icon: Briefcase, color: 'bg-[#34A853]', lightColor: 'bg-[#E6F4EA] text-[#34A853]' },
    { id: 'admin', label: 'Admin', icon: UserCog, color: 'bg-[#EA4335]', lightColor: 'bg-[#FCE8E6] text-[#EA4335]' },
  ];

  const activeRole = roles.find(r => r.id === role);

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center space-x-2 mb-8">
          <div className="w-10 h-10 bg-[#1A73E8] rounded-xl flex items-center justify-center">
            <span className="text-white font-bold">A</span>
          </div>
          <span className="text-2xl font-bold text-[#202124]">AlumniOS</span>
        </Link>
        <h2 className="text-2xl font-bold text-[#202124]">
          Sign in to your account
        </h2>
        <p className="mt-2 text-sm text-[#5F6368]">Choose your role and enter your credentials</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-sm rounded-2xl border border-[#E8EAED]">
          
          <div className="flex justify-between mb-8 bg-[#F1F3F4] p-1 rounded-full">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`flex-1 flex items-center justify-center py-2.5 text-sm font-medium rounded-full transition-all ${
                  role === r.id ? `${r.color} text-white shadow-sm` : 'text-[#5F6368] hover:text-[#202124]'
                }`}
              >
                <r.icon size={16} className="mr-2" />
                {r.label}
              </button>
            ))}
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            {error && (
              <div className="bg-[#FCE8E6] border border-[#EA4335]/20 text-[#C5221F] text-sm p-3 rounded-lg">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-4 py-3 border border-[#DADCE0] rounded-lg text-[#202124] placeholder-[#9AA0A6] text-sm focus:outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20 transition-all"
                placeholder={`${role}@test.com`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#202124] mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full px-4 py-3 border border-[#DADCE0] rounded-lg text-[#202124] placeholder-[#9AA0A6] text-sm focus:outline-none focus:border-[#1A73E8] focus:ring-2 focus:ring-[#1A73E8]/20 transition-all"
                placeholder="pass123"
              />
            </div>

            <div>
              <button
                id="login-btn"
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center py-3 px-4 rounded-full text-sm font-semibold text-white ${activeRole.color} hover:opacity-90 shadow-sm hover:shadow-md transition-all disabled:opacity-50`}
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#5F6368]">
              Don't have an account?{' '}
              <Link to="/register" className="font-medium text-[#1A73E8] hover:text-[#174EA6]">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
