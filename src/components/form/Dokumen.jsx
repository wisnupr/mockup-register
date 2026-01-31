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


export default function Dokumen({}) {
  return (
  <div className="space-y-10 animate-in fade-in duration-500 text-slate-800">
    <h2 className="text-2xl font-black italic uppercase text-slate-800">Berkas Digital Tim</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-slate-800">
      <FileCard title="Surat Rekomendasi" subtitle="Format PDF (Ditandatangani Biro Kemahasiswaan)" icon={<Building size={20}/>} />
      <FileCard title="KTP Kolektif" subtitle="Format ZIP/PDF (Scan KTP Seluruh Pemain)" icon={<CreditCard size={20}/>} />
      <FileCard title="KTM Kolektif" subtitle="Format ZIP/PDF (Scan KTM Seluruh Pemain)" icon={<Users size={20}/>} />
    </div>
  </div>
);
};
const FileCard = ({ title, subtitle, icon }) => (
  <div className="p-6 border-2 border-dashed border-slate-200 rounded-3xl flex items-center gap-4 hover:border-blue-400 bg-white cursor-pointer group transition shadow-sm text-slate-800">
    <div className="bg-slate-50 p-3 rounded-2xl text-slate-400 group-hover:text-blue-500 transition-all text-slate-400">{icon}</div>
    <div className="text-slate-800"><p className="text-sm font-bold leading-none mb-1 text-slate-700">{title}</p><p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest text-slate-400">{subtitle}</p></div>
  </div>
);