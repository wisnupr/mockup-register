import React, { useState } from 'react'
import { 
  UserCheck, 
  UserPlus,
  Trash2, 
  User as UserIcon
} from 'lucide-react';

export default function Official({ teamData, setTeamData }) {
  const [current, setCurrent] = useState({ role_key: 'manager', name: '', phone: '', license: '' });
  const roleOptions = [
    { key: 'manager', label: 'Manajer Tim' }, 
    { key: 'coach', label: 'Pelatih Kepala' }, 
    { key: 'assistantCoach', label: 'Asisten Pelatih' },
    { key: 'goalkeeperCoach', label: 'Pelatih Kiper' },
    { key: 'medis', label: 'Fisioterapis / Medis' }, 
    { key: 'media', label: 'Media & Dokumentasi' },
    { key: 'utility', label: 'Utility / Kitman' }
  ];

  const handleAdd = () => {
    if (!current.name || !current.phone) return;
    setTeamData({ 
      ...teamData, 
      officials: { 
        ...teamData.officials, 
        [current.role_key]: [...teamData.officials[current.role_key], { ...current, id: Date.now() }] 
      } 
    });
    setCurrent({ role_key: current.role_key, name: '', phone: '', license: '' });
  };

  const removeOfficial = (role, id) => {
    setTeamData({
      ...teamData,
      officials: {
        ...teamData.officials,
        [role]: teamData.officials[role].filter(item => item.id !== id)
      }
    });
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 text-slate-800">
      <div className="space-y-2">
        <h2 className="text-2xl font-black italic uppercase">Manajemen Official</h2>
        <p className="text-sm text-slate-400 font-medium">Lengkapi data staf pendamping delegasi tim Anda.</p>
      </div>

      {/* FORM INPUT TUNGGAL */}
      <div className="p-8 bg-blue-50/50 rounded-[2.5rem] border-2 border-dashed border-blue-200">
        <h3 className="text-[10px] font-black uppercase text-blue-600 mb-6 tracking-widest leading-none flex items-center gap-2">
          <UserPlus size={16} /> Formulir Input Official
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5 ml-1 tracking-widest leading-none">Pilih Jabatan (Role)</label>
            <select className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 appearance-none outline-none focus:ring-2 focus:ring-blue-500" value={current.role_key} onChange={(e) => setCurrent({...current, role_key: e.target.value})}>
              {roleOptions.map(o => <option key={o.key} value={o.key}>{o.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5 ml-1 tracking-widest leading-none">Nama Lengkap</label>
            <input type="text" placeholder="Masukkan nama staf..." className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500" value={current.name} onChange={(e) => setCurrent({...current, name: e.target.value})} />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5 ml-1 tracking-widest leading-none">Nomor WhatsApp</label>
            <input type="text" placeholder="08xxxxxxxxxx" className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500" value={current.phone} onChange={(e) => setCurrent({...current, phone: e.target.value})} />
          </div>

          {/* INPUT LISENSI: Hanya muncul jika Role adalah Pelatih */}
          {(current.role_key === 'coach' || current.role_key === 'assistantCoach' || current.role_key === 'goalkeeperCoach') && (
            <div className="md:col-span-2 animate-in slide-in-from-top-2">
              <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5 ml-1 tracking-widest leading-none text-blue-600">Lisensi Pelatih</label>
              <input type="text" placeholder="cth: AFC Pro / FIBA Level 1 / Lisensi Nasional" className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-blue-700 outline-none focus:ring-2 focus:ring-blue-500" value={current.license} onChange={(e) => setCurrent({...current, license: e.target.value})} />
            </div>
          )}

          <div className="md:col-span-2 pt-2">
            <button onClick={handleAdd} className="w-full bg-slate-900 text-white p-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-lg hover:bg-slate-800 transition text-white">+ Tambah Official Ke Tim</button>
          </div>
        </div>
      </div>

      {/* VIEW OFFICIALS LIST */}
      <div className="space-y-6">
        <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest ml-2 border-b pb-2 leading-none">Staf Terdaftar</h3>
        {Object.entries(teamData.officials).every(([_, list]) => list.length === 0) ? (
          <div className="text-center py-10 bg-slate-50 rounded-3xl border border-slate-100">
             <p className="text-xs text-slate-400 italic">Belum ada staf yang terdaftar.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {Object.entries(teamData.officials).map(([roleKey, list]) => 
              list.map((off) => (
                <div key={off.id} className="bg-white border border-slate-100 p-5 rounded-3xl flex items-center justify-between shadow-sm hover:border-blue-300 transition animate-in slide-in-from-bottom-2">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                      <UserCheck size={20} />
                    </div>
                    <div>
                      <p className="font-black uppercase italic tracking-tight leading-none mb-2 text-slate-800">{off.name}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[9px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded uppercase tracking-wider">
                          {roleOptions.find(r => r.key === roleKey)?.label}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-l pl-3 border-slate-100">{off.phone}</span>
                        {off.license && (
                          <span className="text-[9px] font-black bg-blue-50 text-blue-600 px-2 py-0.5 rounded uppercase tracking-widest border border-blue-100 italic">Lisensi: {off.license}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button onClick={() => removeOfficial(roleKey, off.id)} className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition text-red-500">
                    <Trash2 size={20} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};