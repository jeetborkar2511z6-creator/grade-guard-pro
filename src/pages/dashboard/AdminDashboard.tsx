import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../../store';
import { Users, Server, ShieldCheck, Activity, BrainCircuit, Calendar, MessageSquare, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

import { User } from '../../types';

const data = [
  { name: 'Week 1', satisfaction: 80, performance: 75, aiInsights: 40 },
  { name: 'Week 2', satisfaction: 82, performance: 78, aiInsights: 55 },
  { name: 'Week 3', satisfaction: 88, performance: 81, aiInsights: 65 },
  { name: 'Week 4', satisfaction: 85, performance: 83, aiInsights: 78 },
  { name: 'Week 5', satisfaction: 94, performance: 86, aiInsights: 92 },
];

export default function AdminDashboard() {
  const { teachers, students, admins, addTeacher, settings, updateSettings } = useAppStore();
  
  const allUsers: User[] = [
    ...(admins || []),
    ...(teachers || []),
    ...(students || [])
  ].sort((a, b) => a.name.localeCompare(b.name));
  const [aiChat, setAiChat] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [newTeacherName, setNewTeacherName] = useState("");
  const [newTeacherEmail, setNewTeacherEmail] = useState("");
  const [newTeacherDept, setNewTeacherDept] = useState("Computer Science");
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', text: "Grade Guard Pro AI initialized. Monitoring all institutional parameters. How can I assist?" }
  ]);

  const handleAiChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiChat.trim()) return;
    setChatHistory(prev => [...prev, { role: 'user', text: aiChat }]);
    setAiChat("");
    
    // Mock AI response for now to simulate the interface
    setTimeout(() => {
      setChatHistory(prev => [...prev, { role: 'assistant', text: "Analyzing query through Gemini AI parameters... The system is running optimally with 98% satisfaction rating." }]);
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 relative">
      
      {/* Dynamic Background Particle Simulation */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden rounded-3xl">
         <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-electric-cyan/10 rounded-full blur-[100px] mix-blend-screen animate-pulse" />
         <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-deep-purple/10 rounded-full blur-[120px] mix-blend-screen animate-pulse ring-[1px] ring-white/10" style={{ animationDelay: '2s' }} />
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'System Status', value: 'SECURE', icon: ShieldCheck, color: 'text-green-400', glow: 'shadow-[0_0_20px_rgba(74,222,128,0.2)]' },
          { label: 'Active Faculty', value: teachers.length, icon: Users, color: 'text-electric-cyan', glow: 'shadow-[0_0_20px_rgba(0,212,255,0.2)]' },
          { label: 'Student Population', value: students.length, icon: Users, color: 'text-neon-blue', glow: 'shadow-[0_0_20px_rgba(0,243,255,0.2)]' },
          { label: 'Gemini AI Health', value: '99.9%', icon: BrainCircuit, color: 'text-deep-purple', glow: 'shadow-[0_0_20px_rgba(138,43,226,0.2)]' },
        ].map((stat, i) => (
          <motion.div whileHover={{ scale: 1.02 }} key={i} className={`glass-panel-neon p-6 rounded-2xl border-white/10 bg-[#090914]/80 flex items-center justify-between relative overflow-hidden backdrop-blur-2xl ${stat.glow}`}>
             <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20 ${stat.color === 'text-green-400' ? 'bg-green-400' : 'bg-white'}`} style={{ backgroundColor: 'currentColor', color: stat.color.replace('text-', '')}}></div>
             <div className="relative z-10">
              <p className="text-gray-400 text-[10px] tracking-widest uppercase mb-2 font-mono">{stat.label}</p>
              <h3 className={`text-3xl font-display font-bold ${stat.color} filter drop-shadow-md`}>{stat.value}</h3>
            </div>
            <stat.icon className={`w-10 h-10 ${stat.color} relative z-10`} />
          </motion.div>
        ))}
      </div>

      <div className="flex justify-end gap-4 mb-4">
        <button onClick={() => setShowSettings(!showSettings)} className="px-4 py-2 bg-deep-purple/20 text-deep-purple font-mono uppercase tracking-widest text-xs rounded-xl border border-deep-purple/50 hover:bg-deep-purple/40 transition-colors">
          {showSettings ? "View Analytics Dashboard" : "System Management & Settings"}
        </button>
      </div>

      {showSettings ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border-white/5 bg-[#090914]/80">
            <h3 className="text-xl font-display font-semibold mb-4 text-electric-cyan">Create Teacher ID</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Full Name" value={newTeacherName} onChange={e => setNewTeacherName(e.target.value)} className="w-full bg-[#030303] border border-white/10 rounded-lg p-3 text-sm text-white" />
              <input type="email" placeholder="Email Address" value={newTeacherEmail} onChange={e => setNewTeacherEmail(e.target.value)} className="w-full bg-[#030303] border border-white/10 rounded-lg p-3 text-sm text-white" />
              <input type="text" placeholder="Department" value={newTeacherDept} onChange={e => setNewTeacherDept(e.target.value)} className="w-full bg-[#030303] border border-white/10 rounded-lg p-3 text-sm text-white" />
              <button onClick={() => {
                if(newTeacherName && newTeacherEmail) {
                  addTeacher({ name: newTeacherName, email: newTeacherEmail, department: newTeacherDept, subjects: [] });
                  setNewTeacherName(""); setNewTeacherEmail("");
                  alert('Teacher ID Created Successfully.');
                }
              }} className="w-full py-3 bg-electric-cyan text-black font-bold rounded-lg text-sm hover:shadow-[0_0_15px_rgba(0,212,255,0.5)]">Generate Teacher ID</button>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border-white/5 bg-[#090914]/80 space-y-6">
            <div>
              <h3 className="text-xl font-display font-semibold mb-4 text-neon-blue">System Settings & Data Approval</h3>
              <label className="flex items-center gap-3 text-sm text-gray-300 cursor-pointer mb-3">
                <input type="checkbox" checked={settings.allowTeacherEdit} onChange={e => updateSettings({ allowTeacherEdit: e.target.checked })} className="form-checkbox text-neon-blue rounded bg-[#030303] border-white/20" />
                Approve Teacher Data Editing Post-Result Generation
              </label>
              <label className="flex items-center gap-3 text-sm text-gray-300 cursor-pointer">
                <input type="checkbox" checked={settings.maintenanceMode} onChange={e => updateSettings({ maintenanceMode: e.target.checked })} className="form-checkbox text-neon-blue rounded bg-[#030303] border-white/20" />
                Enable System Maintenance Mode (Lock Access)
              </label>
            </div>
            <div className="pt-4 border-t border-white/10">
              <h4 className="text-sm font-semibold mb-3 text-gray-400">Department & Semester config</h4>
              <button onClick={() => alert('Semester Promoted.')} className="px-4 py-2 bg-white/5 text-white rounded-lg text-sm border border-white/10 hover:bg-white/10 mr-2">Promote All to Next Semester</button>
              <button onClick={() => alert('Department Modal Opened.')} className="px-4 py-2 bg-white/5 text-white rounded-lg text-sm border border-white/10 hover:bg-white/10">Manage Departments</button>
            </div>
          </div>
        </div>
      ) : (
      <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Global Analytics Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border-white/5 bg-[#030303]/60 backdrop-blur-3xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <h3 className="text-xl font-display font-semibold mb-6 flex items-center gap-3 relative z-10">
            <Activity className="w-5 h-5 text-neon-blue"/> AI Predictive Performance Analytics
          </h3>
          <div className="h-80 relative z-10 -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8a2be2" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#8a2be2" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#444" tick={{fill: '#666', fontSize: 11, fontFamily: 'monospace'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#444" tick={{fill: '#666', fontSize: 11, fontFamily: 'monospace'}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#090914', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 0 20px rgba(0,0,0,0.5)' }} itemStyle={{ fontFamily: 'monospace', fontSize: '12px' }} />
                <Area type="monotone" dataKey="satisfaction" stroke="#00f3ff" strokeWidth={2} fillOpacity={1} fill="url(#colorSat)" />
                <Area type="monotone" dataKey="performance" stroke="#8a2be2" strokeWidth={2} fillOpacity={1} fill="url(#colorPerf)" />
                <Area type="monotone" dataKey="aiInsights" stroke="#00d4ff" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorAi)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gemini AI Command Center */}
        <div className="glass-panel p-6 rounded-2xl border-deep-purple/20 bg-[#090914]/80 flex flex-col h-[400px] shadow-[0_0_30px_rgba(138,43,226,0.1)] relative">
           <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
             <Zap className="w-32 h-32 text-deep-purple animate-pulse" />
           </div>
           <div className="flex justify-between items-center mb-4 relative z-10 border-b border-white/5 pb-4">
            <h3 className="text-sm font-display font-semibold flex items-center gap-2 uppercase tracking-widest text-deep-purple">
              <BrainCircuit className="w-5 h-5"/> Gemini Core
            </h3>
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar relative z-10 flex flex-col font-mono text-xs">
            {chatHistory.map((chat, idx) => (
              <motion.div initial={{ opacity: 0, x: chat.role === 'user' ? 10 : -10 }} animate={{ opacity: 1, x: 0 }} key={idx} className={`max-w-[85%] rounded-lg p-3 ${chat.role === 'user' ? 'bg-white/10 text-white self-end rounded-br-none' : 'bg-deep-purple/20 border border-deep-purple/30 text-deep-purple self-start rounded-bl-none shadow-[0_0_10px_rgba(138,43,226,0.2)]'}`}>
                {chat.text}
              </motion.div>
            ))}
          </div>

          <form onSubmit={handleAiChat} className="mt-auto relative z-10 flex gap-2">
            <input 
              type="text" 
              value={aiChat}
              onChange={e => setAiChat(e.target.value)}
              placeholder="Query Gemini AI..." 
              className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-deep-purple focus:ring-1 focus:ring-deep-purple transition-all font-mono placeholder:text-gray-600"
            />
            <button type="submit" className="p-2 bg-deep-purple/20 hover:bg-deep-purple/40 text-deep-purple rounded-xl border border-deep-purple/50 transition-colors">
              <MessageSquare className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Faculty Management */}
        <div className="glass-panel p-6 rounded-2xl border-white/5 bg-[#030303]/60">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-display font-semibold flex items-center gap-2">
              <Server className="w-5 h-5 text-electric-cyan"/> AI Faculty Sentiment Analysis
            </h3>
            <button className="text-xs text-neon-blue hover:underline font-mono uppercase">Full Report</button>
          </div>
          
          <div className="space-y-4">
            {teachers.sort((a,b) => b.rating - a.rating).map(teacher => (
              <div key={teacher.id} className="p-4 rounded-xl border border-white/5 bg-[#090914] flex items-center justify-between group hover:border-electric-cyan/30 transition-all hover:bg-electric-cyan/5">
                <div>
                  <h4 className="font-semibold text-white tracking-wide">{teacher.name}</h4>
                  <p className="text-xs text-gray-500 font-mono mt-1">{teacher.department}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-display font-bold text-electric-cyan group-hover:text-glow transition-all">{teacher.rating.toFixed(1)}</div>
                  <p className="text-[10px] text-gray-600 font-mono tracking-widest uppercase mt-1">Trust Score</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timetable / Event Monitor */}
        <div className="glass-panel p-6 rounded-2xl border-white/5 bg-[#030303]/60 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-blue/5 via-transparent to-transparent opacity-50 pointer-events-none" />
           <div className="flex justify-between items-center mb-6 relative z-10">
            <h3 className="text-xl font-display font-semibold flex items-center gap-2 text-white">
              <Calendar className="w-5 h-5 text-neon-blue"/> Timetable Monitor
            </h3>
            <button className="text-xs text-neon-blue hover:underline font-mono uppercase">Manage Sync</button>
          </div>
          <div className="space-y-3 relative z-10 border-l-2 border-white/10 ml-2 pl-4 py-2">
            {[
              { time: '09:00 AM', event: 'CS301 - Advanced AI Models', status: 'ACTIVE', statusColor: 'text-green-400' },
              { time: '11:00 AM', event: 'ENG205 - Technical Communication', status: 'SCHEDULED', statusColor: 'text-gray-400' },
              { time: '02:00 PM', event: 'PHY102 - Quantum Mechanics', status: 'SCHEDULED', statusColor: 'text-gray-400' },
              { time: '04:00 PM', event: 'Faculty Meeting - Grade Moderation', status: 'CRITICAL', statusColor: 'text-red-400' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full border border-white/30 bg-[#090914]" />
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-electric-cyan uppercase tracking-wider">{item.time}</span>
                    <p className="text-sm text-gray-300 mt-1">{item.event}</p>
                  </div>
                  <span className={`text-[10px] font-mono uppercase font-bold ${item.statusColor} bg-white/5 px-2 py-1 rounded ml-2`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Central User Database */}
      <div className="glass-panel p-6 rounded-2xl border-white/5 bg-[#030303]/60 mt-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-display font-semibold flex items-center gap-2 text-white">
            <Users className="w-5 h-5 text-neon-blue"/> Central User Database
          </h3>
          <span className="text-xs text-gray-400 font-mono">Total Users: {allUsers.length}</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-3 px-4 text-xs font-mono uppercase tracking-widest text-gray-400">Name</th>
                <th className="py-3 px-4 text-xs font-mono uppercase tracking-widest text-gray-400">Email</th>
                <th className="py-3 px-4 text-xs font-mono uppercase tracking-widest text-gray-400">Role</th>
                <th className="py-3 px-4 text-xs font-mono uppercase tracking-widest text-gray-400">Account Created</th>
                <th className="py-3 px-4 text-xs font-mono uppercase tracking-widest text-gray-400">Last Login</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {allUsers.map((user, idx) => (
                <tr key={`${user.id}-${idx}`} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 text-sm font-semibold text-white">{user.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-400">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded bg-white/10 ${
                      user.role === 'ADMIN' ? 'text-red-400' :
                      user.role === 'TEACHER' ? 'text-electric-cyan' :
                      'text-neon-blue'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-500 font-mono">
                    {user.createdAt ? new Date(user.createdAt).toLocaleString() : 'N/A'}
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-500 font-mono">
                    {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : 'Never'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </>
      )}
    </motion.div>
  );
}

