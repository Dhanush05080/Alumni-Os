import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import StudentLayout from '../components/StudentLayout';
import AlumniLayout from '../components/AlumniLayout';
import { Search, ThumbsUp, MessageSquarePlus, X, CheckCircle2 } from 'lucide-react';

const KnowledgeBase = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const categories = ["All", "Interview Prep", "Career Switching", "FAANG", "Higher Education", "Startup", "Salary Negotiation", "Career Advice"];

  const fetchKnowledge = async () => {
    try {
      const url = new URL('http://localhost:8000/knowledge-base');
      if (search) url.searchParams.append('search', search);
      if (activeCategory && activeCategory !== 'All') url.searchParams.append('category', activeCategory);
      const res = await fetch(url);
      if (res.ok) { const data = await res.json(); setEntries(data); }
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => fetchKnowledge(), 300);
    return () => clearTimeout(delayDebounce);
  }, [search, activeCategory]);

  const handleVote = (id) => {
    setEntries(entries.map(e => e.id === id ? { ...e, votes: e.votes + 1, voted: true } : e));
  };

  const handlePostKnowledge = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const payload = { topic: formData.get('topic'), summary: formData.get('summary'), category: formData.get('category'), tags: [formData.get('category')] };
    try {
      const res = await fetch('http://localhost:8000/knowledge-base', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (res.ok) { setIsModalOpen(false); setToast("Insight shared!"); fetchKnowledge(); setTimeout(() => setToast(null), 3000); }
    } catch (err) { console.error(err); }
  };

  const Layout = user?.role === 'alumni' ? AlumniLayout : StudentLayout;

  return (
    <Layout>
      {toast && (
        <div className="fixed bottom-6 right-6 bg-[#202124] text-white px-6 py-3 rounded-lg shadow-lg flex items-center font-medium text-sm z-50">
          <CheckCircle2 size={18} className="mr-2 text-[#34A853]" /> {toast}
        </div>
      )}

      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#202124] mb-1">Knowledge Base</h1>
          <p className="text-[#5F6368] text-sm">Crowdsourced wisdom from 1,000+ completed mentoring sessions.</p>
        </div>
        {user?.role === 'alumni' && (
          <button onClick={() => setIsModalOpen(true)} className="px-5 py-2.5 bg-[#1A73E8] text-white font-medium rounded-full hover:bg-[#174EA6] transition-colors flex items-center text-sm shadow-sm">
            <MessageSquarePlus size={16} className="mr-2" /> Share Insight
          </button>
        )}
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#5F6368]" />
        <input
          type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          className="block w-full pl-12 pr-4 py-4 bg-[#F1F3F4] rounded-full text-[#202124] placeholder-[#5F6368] text-base focus:ring-2 focus:ring-[#1A73E8]/20 hover:bg-[#E8EAED] transition-all border-none"
          placeholder="What do alumni say about..."
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              activeCategory === cat ? 'bg-[#E8F0FE] text-[#1A73E8] border-[#1A73E8]/30' : 'bg-white text-[#5F6368] border-[#DADCE0] hover:bg-[#F1F3F4]'
            }`}
          >{cat}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {entries.length > 0 ? entries.map((entry) => (
          <div key={entry.id} className="glass-card p-5 flex flex-col h-full">
            <h3 className="font-semibold text-[#202124] mb-2 text-sm leading-snug">{entry.topic}</h3>
            <p className="text-[#5F6368] mb-4 flex-1 text-sm leading-relaxed">"{entry.summary}"</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {entry.tags.map(tag => (
                <span key={tag} className="text-xs bg-[#E8F0FE] text-[#1A73E8] px-2.5 py-1 rounded-full font-medium">{tag}</span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#F1F3F4]">
              <div className="text-xs text-[#5F6368] italic">— {entry.alumni}</div>
              <button onClick={() => !entry.voted && handleVote(entry.id)}
                className={`flex items-center text-xs px-3 py-1.5 rounded-full transition-colors ${
                  entry.voted ? 'bg-[#E6F4EA] text-[#137333]' : 'bg-[#F1F3F4] text-[#5F6368] hover:bg-[#E8EAED]'
                }`}
              >
                <ThumbsUp size={14} className={`mr-1.5 ${entry.voted ? 'fill-current' : ''}`} /> {entry.votes} Helpful
              </button>
            </div>
          </div>
        )) : (
          <div className="col-span-1 md:col-span-2 text-center py-12 text-[#5F6368] text-sm">No knowledge entries found.</div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white border border-[#E8EAED] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-[#E8EAED]">
              <h3 className="text-lg font-bold text-[#202124]">Share Session Insight</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#5F6368] hover:text-[#EA4335] hover:bg-[#F1F3F4] rounded-full p-1"><X size={20} /></button>
            </div>
            <form onSubmit={handlePostKnowledge} className="p-6 space-y-4">
              <div className="bg-[#E8F0FE] p-4 rounded-xl text-sm text-[#202124]">
                Summarize key advice from a recent session. Your name will be anonymized.
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Topic / Question</label>
                <input type="text" name="topic" required placeholder="e.g. How to ace the behavioral round" className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Category</label>
                <select name="category" className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm">
                  {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1.5">Your Advice</label>
                <textarea name="summary" required rows="4" placeholder="Summarize the core advice..." className="w-full bg-white border border-[#DADCE0] text-[#202124] rounded-lg p-2.5 text-sm"></textarea>
              </div>
              <button type="submit" className="w-full py-3 bg-[#1A73E8] text-white font-semibold rounded-full hover:bg-[#174EA6] shadow-sm transition-all">Publish Anonymously</button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default KnowledgeBase;
