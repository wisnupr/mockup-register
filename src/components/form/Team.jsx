import React, { useState } from 'react'
import { 
  Trophy,  
  PlusCircle, 
  Trash2,
  History as HistoryIcon,
  User as UserIcon,
  Medal
} from 'lucide-react';

export default function Team({teamData, updateTeamInfo, addTeamHistory, removeTeamHistory  }) {
  const [historyForm, setHistoryForm] = useState({
    competition_name: '',
    year: '',
    achievement: '',
    description: ''
  });

  const handleAdd = () => {
    if (historyForm.competition_name && historyForm.year) {
      addTeamHistory(historyForm);
      setHistoryForm({ competition_name: '', year: '', achievement: '', description: '' });
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h2 className="text-2xl font-black text-slate-800 italic uppercase">Identitas Tim & Univ</h2>
        <p className="text-sm text-slate-400 font-medium">Lengkapi profil dasar institusi pendidikan Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2 space-y-3">
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pilih Cabang Olahraga</label>
          <div className="grid grid-cols-3 gap-3">
            {['Futsal', 'Basketball', 'Badminton'].map((s, i) => (
              <button 
                key={s} 
                onClick={() => updateTeamInfo('sport_id', (i+1).toString())} 
                className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all ${teamData.sport_id === (i+1).toString() ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md' : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        
        <div className="md:col-span-2">
           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Nama Perguruan Tinggi</label>
           <input type="text" placeholder="Masukkan Nama Perguruan Tinggi" className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium" value={teamData.university_name} onChange={(e) => updateTeamInfo('university_name', e.target.value)} />
        </div>

        <div>
           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Nickname Tim</label>
           <input type="text" placeholder="Contoh: UI Wolves" className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium" value={teamData.team_nickname} onChange={(e) => updateTeamInfo('team_nickname', e.target.value)} />
        </div>

        <div>
           <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Kota Asal</label>
           <input type="text" placeholder="cth: Jakarta" className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium" value={teamData.city} onChange={(e) => updateTeamInfo('city', e.target.value)} />
        </div>
      </div>

      {/* SECTION PRESTASI TIM DINAMIS */}
      <div className="space-y-6 pt-8 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-100 p-2 rounded-xl text-yellow-600 shadow-sm">
            <Medal size={20} />
          </div>
          <h3 className="text-lg font-black text-slate-800 italic uppercase">Prestasi Tim</h3>
        </div>

        <div className="p-8 bg-blue-50/50 rounded-[2.5rem] border-2 border-dashed border-blue-200">
           <p className="text-[10px] font-black uppercase text-blue-600 mb-6 tracking-widest leading-none flex items-center gap-2">
             <PlusCircle size={14} /> Input Prestasi Tim
           </p>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                 <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5 ml-1 tracking-widest">Nama Kompetisi</label>
                 <input className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium" value={historyForm.competition_name} onChange={(e) => setHistoryForm({...historyForm, competition_name: e.target.value})} placeholder="cth: Liga Futsal Mahasiswa Nasional" />
              </div>
              <div>
                 <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5 ml-1 tracking-widest">Tahun</label>
                 <input type="number" className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium" value={historyForm.year} onChange={(e) => setHistoryForm({...historyForm, year: e.target.value})} placeholder="2024" />
              </div>
              <div>
                 <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5 ml-1 tracking-widest">Pencapaian</label>
                 <input className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium" value={historyForm.achievement} onChange={(e) => setHistoryForm({...historyForm, achievement: e.target.value})} placeholder="cth: Juara 1 / Runner Up" />
              </div>
              <div className="md:col-span-2">
                 <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5 ml-1 tracking-widest">Deskripsi</label>
                 <textarea className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium" rows="2" value={historyForm.description} onChange={(e) => setHistoryForm({...historyForm, description: e.target.value})} placeholder="Penjelasan singkat mengenai turnamen tersebut..." />
              </div>
              <div className="md:col-span-2 pt-2">
                 <button 
                   onClick={handleAdd}
                   className="w-full bg-slate-900 text-white p-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-lg hover:bg-slate-800 transition"
                 >
                   + Tambah Prestasi Ke Daftar
                 </button>
              </div>
           </div>
        </div>

        {/* LIST HASIL INPUT PRESTASI */}
        <div className="space-y-4">
           <div className="flex items-center justify-between px-2 border-b border-slate-100 pb-2">
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">Daftar Prestasi Terinput ({teamData.history.length})</span>
           </div>
           
           {teamData.history.length === 0 ? (
             <div className="text-center py-10 bg-slate-50 rounded-3xl border border-slate-100">
                <p className="text-xs text-slate-400 italic">Belum ada riwayat prestasi yang ditambahkan.</p>
             </div>
           ) : (
             <div className="grid grid-cols-1 gap-3">
               {teamData.history.map((item) => (
                  <div key={item.id} className="bg-white border border-slate-100 p-5 rounded-3xl flex items-center justify-between shadow-sm hover:border-blue-300 transition animate-in slide-in-from-bottom-2">
                     <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center text-yellow-600">
                           <Trophy size={20} />
                        </div>
                        <div>
                           <p className="font-black text-slate-800 uppercase italic tracking-tight leading-none mb-2">{item.competition_name}</p>
                           <div className="flex items-center gap-3">
                              <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-2 py-0.5 rounded-lg uppercase tracking-wider">{item.achievement}</span>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">{item.year}</span>
                           </div>
                           {item.description && <p className="text-[10px] text-slate-400 mt-2 italic leading-relaxed max-w-md">"{item.description}"</p>}
                        </div>
                     </div>
                     <button onClick={() => removeTeamHistory(item.id)} className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition">
                        <Trash2 size={20} />
                     </button>
                  </div>
               ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};
