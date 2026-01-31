import React, { useState, useRef } from 'react';
import { 
  Trophy, 
  Users,
  UserPlus, 
  GraduationCap, 
  Trash2, 
  ShieldCheck,
  History as HistoryIcon,
  Camera,
  User as UserIcon,
  Medal,
  Award,
  BookOpen,
  Thermometer,
  Zap,
  AlertTriangle,
  Star
} from 'lucide-react';

export default function Players({ teamData, setTeamData }) {
  const fileInputRef = useRef(null);
  
  const initialPlayer = {
    photo: null, name: '', nim: '', back_number: '', position_name: 'GK', ttl: '', ipk: '', faculty: '', enrollment_year: '', address_info: '',
    height_cm: '', weight_kg: '', strong_foot: 'Kanan', strong_hand: 'Kanan', training_duration_years: '',
    injuries: [], 
    player_competitions: [],
    scholarships: [],
    individual_awards: [] // Array untuk penghargaan individu dinamis
  };

  const [player, setPlayer] = useState(initialPlayer);

  // State form input sementara
  const [injuryForm, setInjuryForm] = useState({ type: '', date: '', duration: '', status: 'Recovered' });
  const [compForm, setCompForm] = useState({ name: '', year: '', achievement: '', organizer: '' });
  const [scholarshipForm, setScholarshipForm] = useState({ name: '', provider: '', start_year: '', end_year: '' });
  const [awardForm, setAwardForm] = useState({ category: 'MVP', tournament: '', description: '' });

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPlayer({ ...player, photo: reader.result });
      reader.readAsDataURL(file);
    }
  };

  // Logic Tambah Item Dinamis ke Objek Pemain
  const addInjury = () => {
    if (injuryForm.type && injuryForm.date) {
      setPlayer({ ...player, injuries: [...player.injuries, { ...injuryForm, id: Date.now() }] });
      setInjuryForm({ type: '', date: '', duration: '', status: 'Recovered' });
    }
  };

  const addPlayerCompetition = () => {
    if (compForm.name && compForm.year) {
      setPlayer({ ...player, player_competitions: [...player.player_competitions, { ...compForm, id: Date.now() }] });
      setCompForm({ name: '', year: '', achievement: '', organizer: '' });
    }
  };

  const addScholarship = () => {
    if (scholarshipForm.name && scholarshipForm.provider) {
      setPlayer({ ...player, scholarships: [...player.scholarships, { ...scholarshipForm, id: Date.now() }] });
      setScholarshipForm({ name: '', provider: '', start_year: '', end_year: '' });
    }
  };

  // Logika Tambah Penghargaan Individu (NEW)
  const addIndividualAward = () => {
    if (awardForm.tournament && awardForm.category) {
      setPlayer({ ...player, individual_awards: [...player.individual_awards, { ...awardForm, id: Date.now() }] });
      setAwardForm({ category: 'MVP', tournament: '', description: '' });
    }
  };

  const canAddPlayer = player.name && player.nim && player.photo && player.back_number && player.ipk && player.faculty && player.enrollment_year && player.ttl;

  const addPlayerToRoster = () => {
    setTeamData({ ...teamData, players: [...teamData.players, { ...player, id: Date.now() }] });
    setPlayer(initialPlayer);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removePlayerFromList = (id) => {
    setTeamData({ ...teamData, players: teamData.players.filter(p => p.id !== id) });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500 text-slate-800">
      <div className="space-y-2">
        <h2 className="text-2xl font-black italic uppercase text-slate-800 leading-none">Roster Pemain Kolektif</h2>
        <p className="text-sm text-slate-400 font-medium text-slate-400">Lengkapi variabel pemain dalam satu formulir di bawah ini.</p>
      </div>

      <div className="bg-white border-2 border-slate-100 rounded-[2.5rem] shadow-sm overflow-hidden">
        {/* SECTION: FOTO & IDENTITAS UTAMA */}
        <div className="p-8 bg-blue-50/30 border-b border-blue-50">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div onClick={() => fileInputRef.current.click()} className="w-40 h-48 bg-white rounded-3xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden cursor-pointer group shadow-sm flex-shrink-0">
              {player.photo ? <img src={player.photo} className="w-full h-full object-cover" alt="Preview" /> : <div className="text-center p-4"><Camera className="text-slate-300 mx-auto mb-2 text-slate-300" size={32} /><span className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">Foto Pemain</span></div>}
              <input type="file" ref={fileInputRef} onChange={handlePhotoUpload} className="hidden" accept="image/*" />
            </div>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-slate-800">
              <div className="md:col-span-2">
                <InputGroup label="Nama Lengkap (Sesuai KTP) *" value={player.name} onChange={(v) => setPlayer({...player, name: v})} placeholder="Masukkan Nama Lengkap" />
              </div>
              <InputGroup label="Nomor Mahasiswa (NIM) *" value={player.nim} onChange={(v) => setPlayer({...player, nim: v})} placeholder="NIM Mahasiswa" />
              <InputGroup label="Nomor Punggung *" value={player.back_number} onChange={(v) => setPlayer({...player, back_number: v})} placeholder="00" type="number" />
            </div>
          </div>
        </div>

        {/* BODY FORM */}
        <div className="p-8 space-y-10">
          {/* I. AKADEMIK */}
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-blue-600 border-b border-blue-50 pb-2"><BookOpen size={16}/> I. Informasi Personal & Akademik</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-800">
              <InputGroup label="Nilai IPK *" value={player.ipk} onChange={(v) => setPlayer({...player, ipk: v})} placeholder="0.00" type="number" />
              <InputGroup label="Fakultas *" value={player.faculty} onChange={(v) => setPlayer({...player, faculty: v})} placeholder="cth: Teknik" />
              <InputGroup label="Tahun Angkatan *" value={player.enrollment_year} onChange={(v) => setPlayer({...player, enrollment_year: v})} placeholder="2022" type="number" />
              <div className="md:col-span-2">
                <InputGroup label="TTL (Tempat, Tanggal Lahir) *" value={player.ttl} onChange={(v) => setPlayer({...player, ttl: v})} placeholder="Jakarta, 01-01-2002" />
              </div>
              <div className="md:col-span-3">
                <InputGroup label="Alamat Tinggal" value={player.address_info} onChange={(v) => setPlayer({...player, address_info: v})} placeholder="Alamat Lengkap Domisili..." isTextArea />
              </div>
            </div>
          </div>

          {/* II. FISIK */}
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-indigo-600 border-b border-indigo-50 pb-2"><Zap size={16}/> II. Atribut Fisik & Teknis</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-slate-700">
              <InputGroup label="Posisi Main" value={player.position_name} onChange={(v) => setPlayer({...player, position_name: v})} isSelect options={['GK', 'Anchor', 'Flank', 'Pivot', 'PG', 'SG', 'SF', 'PF', 'C', 'Tunggal', 'Ganda']} />
              <InputGroup label="Tinggi Badan (cm)" value={player.height_cm} onChange={(v) => setPlayer({...player, height_cm: v})} placeholder="180" type="number" />
              <InputGroup label="Berat Badan (kg)" value={player.weight_kg} onChange={(v) => setPlayer({...player, weight_kg: v})} placeholder="75" type="number" />
              <InputGroup label="Histori Latihan (Thn)" value={player.training_duration_years} onChange={(v) => setPlayer({...player, training_duration_years: v})} placeholder="5" type="number" />
              <InputGroup label="Kaki Terkuat" value={player.strong_foot} onChange={(v) => setPlayer({...player, strong_foot: v})} isSelect options={['Kanan', 'Kiri', 'Keduanya']} />
              <InputGroup label="Tangan Terkuat" value={player.strong_hand} onChange={(v) => setPlayer({...player, strong_hand: v})} isSelect options={['Kanan', 'Kiri', 'Keduanya']} />
            </div>
          </div>

          {/* III. RIWAYAT CEDERA */}
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-red-600 border-b border-red-50 pb-2"><Thermometer size={16}/> III. Riwayat Cedera Pemain</h3>
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <InputGroup label="Jenis Cedera" value={injuryForm.type} onChange={(v) => setInjuryForm({...injuryForm, type: v})} placeholder="cth: ACL" />
                 <InputGroup label="Tanggal Kejadian" value={injuryForm.date} onChange={(v) => setInjuryForm({...injuryForm, date: v})} type="date" />
                 <InputGroup label="Masa Pulih (Minggu)" value={injuryForm.duration} onChange={(v) => setInjuryForm({...injuryForm, duration: v})} placeholder="4" type="number" />
                 <InputGroup label="Kondisi Saat Ini" value={injuryForm.status} onChange={(v) => setInjuryForm({...injuryForm, status: v})} isSelect options={['Recovered', 'Ongoing']} />
              </div>
              <button onClick={addInjury} className="text-[10px] font-black uppercase bg-white text-red-500 border border-red-100 px-4 py-2 rounded-xl hover:bg-red-50 transition shadow-sm text-red-500">+ Tambah Riwayat Cedera</button>
            </div>
            <div className="space-y-2">
              {player.injuries.map((inj) => (
                <div key={inj.id} className="flex items-center justify-between p-4 bg-white border border-red-50 rounded-2xl shadow-sm animate-in slide-in-from-right-2">
                   <div className="flex items-center gap-3"><div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-red-500"><AlertTriangle size={16}/></div>
                      <div><p className="text-xs font-bold text-slate-800 uppercase leading-none mb-1">{inj.type}</p><p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter text-slate-400">{inj.date} • {inj.status}</p></div>
                   </div>
                   <button onClick={() => setPlayer({...player, injuries: player.injuries.filter(i => i.id !== inj.id)})} className="text-slate-300 hover:text-red-500 p-1 transition text-red-500"><Trash2 size={14}/></button>
                </div>
              ))}
            </div>
          </div>

          {/* IV. RIWAYAT KOMPETISI */}
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-600 border-b border-emerald-50 pb-2"><Medal size={16}/> IV. Riwayat Kompetisi Pemain</h3>
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <InputGroup label="Nama Lomba" value={compForm.name} onChange={(v) => setCompForm({...compForm, name: v})} placeholder="cth: Kejurda" />
                  <InputGroup label="Tahun Kompetisi" value={compForm.year} onChange={(v) => setCompForm({...compForm, year: v})} type="number" />
                  <InputGroup label="Hasil / Prestasi" value={compForm.achievement} onChange={(v) => setCompForm({...compForm, achievement: v})} placeholder="Juara 1" />
                  <InputGroup label="Penyelenggara" value={compForm.organizer} onChange={(v) => setCompForm({...compForm, organizer: v})} />
               </div>
               <button onClick={addPlayerCompetition} className="text-[10px] font-black uppercase bg-white text-emerald-600 border border-emerald-100 px-4 py-2 rounded-xl hover:bg-emerald-50 transition shadow-sm text-emerald-600">+ Tambah Riwayat Kompetisi</button>
            </div>
            <div className="space-y-2">
               {player.player_competitions.map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-4 bg-white border border-emerald-50 rounded-2xl shadow-sm animate-in slide-in-from-right-2 text-slate-800">
                     <div className="flex items-center gap-3"><div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600"><Trophy size={16}/></div>
                        <div><p className="text-xs font-bold text-slate-800 uppercase leading-none mb-1">{c.name}</p><p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter text-slate-400">{c.achievement} ({c.year})</p></div>
                     </div>
                     <button onClick={() => setPlayer({...player, player_competitions: player.player_competitions.filter(item => item.id !== c.id)})} className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition text-red-500"><Trash2 size={14}/></button>
                  </div>
               ))}
            </div>
          </div>

          {/* V. RIWAYAT BEASISWA */}
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-purple-600 border-b border-purple-50 pb-2"><GraduationCap size={16}/> V. Riwayat Beasiswa Mahasiswa</h3>
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-slate-800">
                  <InputGroup label="Nama Beasiswa" value={scholarshipForm.name} onChange={(v) => setScholarshipForm({...scholarshipForm, name: v})} placeholder="cth: Beasiswa Unggulan" />
                  <InputGroup label="Pemberi Beasiswa" value={scholarshipForm.provider} onChange={(v) => setScholarshipForm({...scholarshipForm, provider: v})} />
                  <InputGroup label="Awal Beasiswa" value={scholarshipForm.start_year} onChange={(v) => setScholarshipForm({...scholarshipForm, start_year: v})} type="number" />
                  <InputGroup label="Akhir Beasiswa" value={scholarshipForm.end_year} onChange={(v) => setScholarshipForm({...scholarshipForm, end_year: v})} type="number" />
               </div>
               <button onClick={addScholarship} className="text-[10px] font-black uppercase bg-white text-purple-600 border border-purple-100 px-4 py-2 rounded-xl hover:bg-purple-50 transition shadow-sm text-purple-600">+ Tambah Riwayat Beasiswa</button>
            </div>
            <div className="space-y-2">
               {player.scholarships.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-4 bg-white border border-purple-50 rounded-2xl shadow-sm animate-in slide-in-from-right-2 text-slate-800">
                     <div className="flex items-center gap-3"><div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600"><GraduationCap size={16}/></div>
                        <div><p className="text-xs font-bold text-slate-800 uppercase leading-none mb-1">{s.name}</p><p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter text-slate-400">{s.provider} • ({s.start_year})</p></div>
                     </div>
                     <button onClick={() => setPlayer({...player, scholarships: player.scholarships.filter(item => item.id !== s.id)})} className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition text-red-500"><Trash2 size={14}/></button>
                  </div>
               ))}
            </div>
          </div>

          {/* VI. PENGHARGAAN INDIVIDU (NEW) */}
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-yellow-600 border-b border-yellow-100 pb-2"><Star size={16}/> VI. Penghargaan Individu Pemain</h3>
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-slate-800">
                  <InputGroup label="Kategori Penghargaan" value={awardForm.category} onChange={(v) => setAwardForm({...awardForm, category: v})} isSelect options={['MVP', 'Top Scorer', 'Best Academic', 'Social Hero', 'Best Defensive', 'Most Improved']} />
                  <InputGroup label="Nama Turnamen" value={awardForm.tournament} onChange={(v) => setAwardForm({...awardForm, tournament: v})} placeholder="cth: Liga Mahasiswa 2024" />
                  <div className="md:col-span-1 lg:col-span-3">
                    <InputGroup label="Deskripsi Penghargaan" value={awardForm.description} onChange={(v) => setAwardForm({...awardForm, description: v})} placeholder="cth: Meraih rating tertinggi selama babak final..." isTextArea />
                  </div>
               </div>
               <button 
                 onClick={addIndividualAward} 
                 className="text-[10px] font-black uppercase bg-white text-yellow-600 border border-yellow-100 px-4 py-2 rounded-xl hover:bg-yellow-50 transition shadow-sm text-yellow-600"
               >
                 + Tambah Penghargaan Individu
               </button>
            </div>
            <div className="space-y-2">
               {player.individual_awards.map((aw) => (
                  <div key={aw.id} className="flex items-center justify-between p-5 bg-white border border-yellow-50 rounded-3xl shadow-sm animate-in slide-in-from-right-2 text-slate-800">
                     <div className="flex items-center gap-5 text-slate-800">
                        <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center text-yellow-600 shadow-inner">
                           <Award size={18} />
                        </div>
                        <div>
                           <p className="text-xs font-black text-slate-800 uppercase tracking-wider mb-1 leading-none">{aw.category}</p>
                           <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-slate-400">{aw.tournament}</p>
                           {aw.description && <p className="text-[10px] text-slate-400 mt-2 italic border-l-2 border-yellow-200 pl-3 leading-relaxed">"{aw.description}"</p>}
                        </div>
                     </div>
                     <button onClick={() => setPlayer({...player, individual_awards: player.individual_awards.filter(item => item.id !== aw.id)})} className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition text-red-500">
                        <Trash2 size={20} />
                     </button>
                  </div>
               ))}
            </div>
          </div>

          {/* FOOTER INPUT PEMAIN */}
          <div className="pt-8 border-t border-slate-100 text-center">
             {!canAddPlayer && (
               <div className="flex items-center justify-center gap-2 text-orange-500 mb-4 animate-pulse text-orange-500">
                  <AlertTriangle size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 leading-none">Lengkapi Field Bertanda (*) untuk Mendaftarkan Pemain</span>
               </div>
             )}
             <button onClick={addPlayerToRoster} disabled={!canAddPlayer} className="bg-slate-900 hover:bg-slate-800 text-white px-12 py-5 rounded-[2rem] font-black uppercase text-xs tracking-[0.3em] shadow-xl transition transform active:scale-95 disabled:bg-slate-100 disabled:text-slate-300 disabled:shadow-none flex items-center justify-center gap-3 mx-auto text-white">
                <UserPlus size={20} /> Daftarkan Pemain ke Roster Tim
             </button>
          </div>
        </div>
      </div>

      {/* VIEW ROSTER LIST */}
      <div className="space-y-4 text-slate-800">
         <div className="flex items-center justify-between px-2 border-b border-slate-100 pb-2">
            <div className="flex items-center gap-2 text-slate-800">
               <ShieldCheck size={20} className="text-emerald-500" />
               <span className="text-sm font-black uppercase tracking-wider text-slate-800 leading-none">Roster Tim Terdaftar</span>
            </div>
            <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest leading-none text-slate-500">{teamData.players.length} Pemain</span>
         </div>
         {teamData.players.length === 0 ? (
           <div className="text-center py-16 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
              <Users size={40} className="mx-auto text-slate-200 mb-4 text-slate-200" />
              <p className="text-sm text-slate-400 italic text-slate-400">Belum ada pemain dalam daftar.</p>
           </div>
         ) : (
           <div className="grid grid-cols-1 gap-3 text-slate-800">
             {teamData.players.map((p) => (
                <div key={p.id} className="bg-white border border-slate-100 p-5 rounded-3xl flex items-center justify-between shadow-sm hover:border-blue-300 transition animate-in slide-in-from-bottom-2 group text-slate-800">
                   <div className="flex items-center gap-5 text-slate-800">
                      <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden shadow-inner border border-slate-100 flex-shrink-0 text-slate-800">
                         {p.photo ? <img src={p.photo} className="w-full h-full object-cover text-slate-800" alt={p.name} /> : <UserIcon className="text-slate-300 m-auto mt-4 text-slate-300" />}
                      </div>
                      <div className="text-slate-800">
                         <p className="font-black text-slate-800 uppercase italic tracking-tight leading-none mb-2 text-lg text-slate-800">{p.name}</p>
                         <div className="flex flex-wrap gap-2 text-slate-800">
                            <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-2 py-0.5 rounded-lg uppercase tracking-wider text-blue-600">#{p.back_number} {p.position_name}</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase border-l pl-2 border-slate-200 text-slate-400">{p.nim} • {p.faculty}</span>
                         </div>
                      </div>
                   </div>
                   <button onClick={() => setTeamData({...teamData, players: teamData.players.filter(item => item.id !== p.id)})} className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition text-red-500"><Trash2 size={24} /></button>
                </div>
             ))}
           </div>
         )}
      </div>
    </div>
  );
};

// --- HELPER COMPONENT: InputGroup ---
const InputGroup = ({ label, value, onChange, placeholder, isSelect, options, isTextArea, type = "text" }) => (
  <div className="space-y-1 text-slate-800">
    <label className="block text-[9px] font-black uppercase text-slate-400 ml-1 tracking-widest leading-none text-slate-400">{label}</label>
    {isSelect ? (
      <select className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-bold text-slate-700 appearance-none cursor-pointer text-slate-700" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    ) : isTextArea ? (
      <textarea className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 text-sm text-slate-700 font-medium text-slate-700" rows="2" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    ) : (
      <input type={type} className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-700" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    )}
  </div>
);