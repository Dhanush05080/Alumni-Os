import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, PlayCircle, X } from 'lucide-react';

const GuidedTour = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const isDemo = localStorage.getItem('demo_mode') === 'true';
    if (isDemo && !isActive) {
      setIsActive(true);
      setStep(1);
    }
  }, [isActive]);

  const steps = [
    { text: "Welcome to AlumniOS! This is the AI-matched mentor feed. The engine analyzes your career goals to find the best fit.", action: () => navigate('/student-dashboard') },
    { text: "See your compatibility score. It's dynamically calculated based on Domain overlap, Skill gaps, and Seniority.", action: () => navigate('/find-mentors') },
    { text: "Find your Warm Path. We visualize connections to help you get warm introductions rather than sending cold emails.", action: () => navigate('/find-mentors') },
    { text: "Browse career trajectories. See exactly where your seniors ended up 2, 5, and 10 years after graduation.", action: () => navigate('/career-paths') },
    { text: "Now let's switch to the Alumni perspective. Alumni get smart nudges to 'Pay it Forward'.", 
      action: () => {
        login({ id: 1, name: 'Rahul Sharma', email: 'alumni@test.com', role: 'alumni', domain: 'SWE', company: 'Google', graduationYear: 2019 });
        navigate('/alumni-dashboard');
      } 
    },
    { text: "Finally, the Super Admin view. Admins can verify badges and view holistic engagement metrics.", 
      action: () => {
        login({ id: 99, name: 'Super Admin', email: 'admin@test.com', role: 'admin' });
        navigate('/admin-dashboard');
      } 
    }
  ];

  const nextStep = () => {
    if (step < steps.length) {
      steps[step].action();
      setStep(step + 1);
    } else {
      endTour();
    }
  };

  const endTour = () => {
    localStorage.removeItem('demo_mode');
    setIsActive(false);
    setStep(0);
  };

  if (!isActive || step === 0) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md">
      <div className="bg-[#1A73E8] text-white p-6 rounded-2xl shadow-[0_8px_30px_rgba(26,115,232,0.4)] relative">
        <button onClick={endTour} className="absolute top-3 right-3 text-white/60 hover:text-white">
          <X size={20} />
        </button>
        <div className="flex items-center mb-3">
          <PlayCircle size={22} className="mr-2" />
          <h3 className="font-bold">Guided Tour ({step}/{steps.length})</h3>
        </div>
        <p className="text-sm leading-relaxed text-white/90 mb-5">{steps[step - 1].text}</p>
        <div className="flex justify-between items-center">
          <div className="flex space-x-1.5">
            {steps.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i < step ? 'bg-white' : 'bg-white/30'}`}></div>
            ))}
          </div>
          <button 
            onClick={nextStep}
            className="flex items-center px-4 py-2 bg-white text-[#1A73E8] font-bold rounded-full hover:bg-[#E8F0FE] transition-colors text-sm"
          >
            {step === steps.length ? 'Finish' : 'Next'} <ChevronRight size={16} className="ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuidedTour;
