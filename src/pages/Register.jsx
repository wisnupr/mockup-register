import { useState } from "react"
import Team from "../components/form/Team"
import Official from "../components/form/Official"
import Players from "../components/form/Players"
import Dokumen from "../components/form/Dokumen"
import Review from "../components/form/Review"
import Finis from "../components/form/Finis"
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
  History as HistoryIcon,
  Info,
  CheckCircle2,
  Camera,
  Stethoscope,
  Wrench,
  HandMetal,
  MapPin,
  Activity,
  Calendar,
  Upload,
  User as UserIcon,
  Medal,
  Printer,
  Home,
  Briefcase,
  Smartphone,
  Award,
  BookOpen,
  Thermometer,
  Zap,
  AlertTriangle,
  Heart,
  Plus,
  ClipboardList,
  Star,
  CheckCircle,
  FileCheck
} from 'lucide-react';

export default function Register() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false); 
  
  const [teamData, setTeamData] = useState({
    sport_id: '1',
    university_name: '',
    team_nickname: '',
    city: '',
    history: [], 
    officials: {
      manager: [], coach: [], assistantCoach: [], goalkeeperCoach: [], medis: [], media: [], utility: []
    },
    players: [],
  });

  const steps = [
    { title: 'Identitas Tim', icon: <Building size={20} /> },
    { title: 'Staf Official', icon: <UserCheck size={20} /> },
    { title: 'Roster Pemain', icon: <Users size={20} /> },
    { title: 'Berkas Dokumen', icon: <FileText size={20} /> },
    { title: 'Review', icon: <CreditCard size={20} /> }
  ];

  const nextStep = () => {
    if (currentStep === 2 && teamData.players.length === 0) return;
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  };
  
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));
  const handleSubmit = () => setIsSubmitted(true);
  const updateTeamInfo = (field, value) => setTeamData({ ...teamData, [field]: value });

  const addTeamHistory = (newItem) => {
    setTeamData({ ...teamData, history: [...teamData.history, { ...newItem, id: Date.now() }] });
  };

  const removeTeamHistory = (id) => {
    setTeamData({ ...teamData, history: teamData.history.filter(h => h.id !== id) });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: return (
        <Team 
          teamData={teamData} 
          updateTeamInfo={updateTeamInfo} 
          addTeamHistory={addTeamHistory}
          removeTeamHistory={removeTeamHistory}
        />
      );
      case 1: return <Official teamData={teamData} setTeamData={setTeamData} />;
      case 2: return <Players teamData={teamData} setTeamData={setTeamData} />;
      case 3: return <Dokumen teamData={teamData} />;
      case 4: return <Review teamData={teamData} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Navbar */}
      <nav className="bg-slate-900 text-white pt-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Trophy size={24} />
            </div>
            <div>
              <h1 className="font-black text-lg uppercase tracking-tight leading-none text-white">Portal Manajer</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Liga Mahasiswa Multi-Sport</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-500 uppercase">Sesi Aktif</p>
              <p className="text-sm font-bold text-blue-400">Pendaftaran Musim 2026</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center font-bold text-white">M</div>
          </div>
        </div>

        {/* navbar */}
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
        </nav>
      
      

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-6 md:p-10 text-slate-900">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
          {isSubmitted ? (
            <SuccessState teamData={teamData} />
          ) : (
            <div className="p-8 md:p-12">
              {renderStepContent()}

              <div className="mt-12 flex justify-between items-center border-t pt-8">
                <button onClick={prevStep} disabled={currentStep === 0} className={`flex items-center gap-2 font-bold text-sm transition ${currentStep === 0 ? 'text-slate-200 cursor-not-allowed' : 'text-slate-400 hover:text-slate-900'}`}>
                  <ChevronLeft size={20} /> Kembali
                </button>
                
                <button 
                  onClick={currentStep === steps.length - 1 ? handleSubmit : nextStep}
                  disabled={currentStep === 2 && teamData.players.length === 0}
                  className={`${currentStep === steps.length - 1 ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'} text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg transition transform hover:-translate-y-0.5 active:translate-y-0 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none text-white`}
                >
                  {currentStep === steps.length - 1 ? 'Kirim Pendaftaran' : 'Lanjutkan'} <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
const SuccessState = ({ teamData }) => (
  <div className="py-16 px-8 text-center animate-in zoom-in duration-700 text-slate-800">
    <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-8 shadow-2xl shadow-emerald-100"><CheckCircle2 size={56} /></div>
    <h2 className="text-4xl font-black italic mb-4 leading-none text-slate-800 uppercase">Pendaftaran Sukses!</h2>
    <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed mb-10 text-slate-500 font-medium">Tim <b>{teamData.team_nickname}</b> telah terdaftar. ID: #REG-2026-X992.</p>
    <div className="flex gap-4 justify-center text-slate-800">
       <button onClick={() => window.location.reload()} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest text-white">Beranda</button>
       <button className="border border-slate-200 px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest text-slate-500">Cetak Bukti</button>
    </div>
  </div>
);