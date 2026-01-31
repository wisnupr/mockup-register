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

export default function Finis({ teamData }) {
  return (
  <div className="space-y-8 animate-in zoom-in-95 duration-500 text-center py-6">
    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
      <ShieldCheck size={40} />
    </div>
    
    <div>
      <h2 className="text-3xl font-black text-slate-800 italic uppercase italic leading-none">Selesai</h2>
      <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto">
        Proses Pendaftaran Sesesai
      </p>
    </div>
  </div>
  )
}