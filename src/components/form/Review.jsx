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

export default function Review({ teamData }) {
  const sportNames = { '1': 'Futsal', '2': 'Basketball', '3': 'Badminton' };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 text-slate-800">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto shadow-sm">
          <ClipboardList size={32} />
        </div>
        <h2 className="text-3xl font-black uppercase italic tracking-tighter text-slate-800">Review Pendaftaran</h2>
        <p className="text-slate-500 text-sm max-w-lg mx-auto">Silakan periksa kembali seluruh data tim Anda sebelum melakukan pengiriman final ke sistem panitia.</p>
      </div>

      <div className="space-y-8">
        {/* REKAP 1: IDENTITAS TIM */}
        <section className="bg-white border border-slate-100 rounded-[2rem] shadow-sm overflow-hidden">
          <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex items-center gap-3">
            <Building className="text-blue-600" size={18} />
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">I. Identitas & Profil Tim</h3>
          </div>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <ReviewItem label="Universitas" value={teamData.university_name} />
            <ReviewItem label="Nickname Tim" value={teamData.team_nickname} />
            <ReviewItem label="Cabang Olahraga" value={sportNames[teamData.sport_id]} />
            <ReviewItem label="Kota Asal" value={teamData.city} />
            <div className="md:col-span-2">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 leading-none">Riwayat Prestasi Tim</p>
               {teamData.history.length === 0 ? (
                 <p className="text-sm italic text-slate-400">Tidak ada riwayat prestasi ditambahkan.</p>
               ) : (
                 <div className="flex flex-wrap gap-2 text-slate-800">
                   {teamData.history.map((h, i) => (
                     <span key={i} className="px-3 py-1 bg-yellow-50 text-yellow-700 border border-yellow-100 rounded-full text-[10px] font-bold uppercase tracking-wider">
                       {h.achievement} - {h.competition_name} ({h.year})
                     </span>
                   ))}
                 </div>
               )}
            </div>
          </div>
        </section>

        {/* REKAP 2: STAF OFFICIAL */}
        <section className="bg-white border border-slate-100 rounded-[2rem] shadow-sm overflow-hidden">
          <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex items-center gap-3 text-slate-800">
            <UserCheck className="text-blue-600" size={18} />
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">II. Manajemen Staf Official</h3>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(teamData.officials).map(([role, list]) => (
                list.length > 0 && (
                  <div key={role} className="space-y-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none capitalize">{role.replace(/([A-Z])/g, ' $1')}</p>
                    {list.map((off, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl text-slate-800">
                        <CheckCircle size={14} className="text-emerald-500" />
                        <div>
                          <p className="text-sm font-bold text-slate-800 leading-none">{off.name}</p>
                          <p className="text-[10px] text-slate-400 font-medium uppercase mt-1 leading-none">{off.phone} {off.license && `• ${off.license}`}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ))}
            </div>
          </div>
        </section>

        {/* REKAP 3: ROSTER PEMAIN */}
        <section className="bg-white border border-slate-100 rounded-[2rem] shadow-sm overflow-hidden text-slate-800">
          <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3 text-slate-800">
              <Users className="text-blue-600" size={18} />
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">III. Roster Pemain Terdaftar</h3>
            </div>
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest leading-none">{teamData.players.length} Pemain</span>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-800">
              {teamData.players.map((p, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border border-slate-100 rounded-2xl text-slate-800">
                  <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-xs font-black text-white shadow-sm">
                    {p.back_number || '00'}
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase italic tracking-tighter text-slate-800">{p.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">{p.nim} • {p.position_name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REKAP 4: BERKAS DOKUMEN */}
        <section className="bg-white border border-slate-100 rounded-[2rem] shadow-sm overflow-hidden text-slate-800">
          <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex items-center gap-3">
            <FileCheck className="text-blue-600" size={18} />
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-800">IV. Kelengkapan Berkas Digital</h3>
          </div>
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-slate-800">
               <StatusFile label="Surat Rekomendasi" />
               <StatusFile label="Scan KTP Kolektif" />
               <StatusFile label="Scan KTM Kolektif" />
            </div>
          </div>
        </section>
      </div>

      <div className="p-6 bg-yellow-50 rounded-3xl border border-yellow-100 flex gap-4 text-slate-800">
         <ShieldCheck className="text-yellow-600 flex-shrink-0" size={24} />
         <div>
            <p className="text-xs font-bold text-yellow-800 uppercase tracking-widest mb-1">Pernyataan Validitas</p>
            <p className="text-[11px] text-yellow-700 leading-relaxed font-medium">Dengan menekan tombol "Kirim Pendaftaran", manajer menyatakan bahwa seluruh data di atas telah diverifikasi kebenarannya dan sesuai dengan dokumen fisik asli.</p>
         </div>
      </div>
    </div>
  );
};

const ReviewItem = ({ label, value }) => (
  <div className="space-y-1 text-slate-800">
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{label}</p>
    <p className="text-sm font-bold text-slate-800 uppercase tracking-tight truncate">{value || '-'}</p>
  </div>
);

const StatusFile = ({ label }) => (
  <div className="flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-slate-800">
    <CheckCircle className="text-emerald-500 flex-shrink-0" size={18} />
    <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider leading-none">{label}</span>
  </div>
);


