import React, { useState, useRef } from 'react';
import { 
  Trophy, 
  Users, 
  UserCheck, 
  UserPlus,
  GraduationCap, 
  FileText, 
  CreditCard, 
  ChevronRight, 
  ChevronLeft, 
  PlusCircle, 
  Trash2, 
  ShieldCheck,
  Building,
  History,
  Info,
  CheckCircle2,
  Camera,
  Stethoscope,
  Wrench,
  HandMetal,
  MapPin,
  Heart,
  Instagram,
  Activity,
  Calendar,
  Upload,
  User as UserIcon
} from 'lucide-react';

export default function Stepper({ step }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [teamData, setTeamData] = useState({
    sport_id: '1',
    university_name: '',
    team_nickname: '',
    city: '',
    officials: {
      manager: [{ name: '', phone: '' }],
      coach: [{ name: '', phone: '', license: '' }],
      assistantCoach: [],
      goalkeeperCoach: [],
      medis: [],
      media: [],
      utility: []
    },
    players: [],
    history: []
  });

  const steps = [
    { title: 'Identitas Tim', icon: <Building size={20} /> },
    { title: 'Staf Official', icon: <UserCheck size={20} /> },
    { title: 'Roster Pemain', icon: <Users size={20} /> },
    { title: 'Histori & Berkas', icon: <History size={20} /> },
    { title: 'Review', icon: <CreditCard size={20} /> }
  ];

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const updateTeamInfo = (field, value) => {
    setTeamData({ ...teamData, [field]: value });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: return <StepTeamInfo teamData={teamData} updateTeamInfo={updateTeamInfo} />;
      case 1: return <StepOfficials teamData={teamData} setTeamData={setTeamData} />;
      case 2: return <StepRoster teamData={teamData} setTeamData={setTeamData} />;
      case 3: return <StepHistory teamData={teamData} setTeamData={setTeamData} />;
      case 4: return <StepReview teamData={teamData} />;
      default: return null;
    }
  };

  return (
      <div className="bg-white border-b overflow-x-auto">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between py-4 min-w-[600px]">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                currentStep >= i ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-400'
              }`}>
                {currentStep > i ? <CheckCircle2 size={16} /> : i + 1}
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${currentStep >= i ? 'text-slate-800' : 'text-slate-400'}`}>
                {s.title}
              </span>
              {i < steps.length - 1 && <div className="w-8 h-px bg-slate-200 mx-2" />}
            </div>
          ))}
        </div>
      </div>
  )
}
