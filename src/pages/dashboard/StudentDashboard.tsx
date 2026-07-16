import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../../store';
import { BookOpen, FileText, BarChart3, Activity, Download, MessageSquare, BrainCircuit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function StudentDashboard() {
  const { currentUser, students, marks, notifications, syllabus } = useAppStore();
  const navigate = useNavigate();
  const [aiChat, setAiChat] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', text: "Greetings. I am your academic AI assistant. Ask me to predict your attendance, rank, or analyze your syllabus." }
  ]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackRating, setFeedbackRating] = useState(5);
  const { addFeedback } = useAppStore();

  const studentData = students.find(s => s.id === (currentUser?.id || ''));
  const studentMarks = studentData ? marks[studentData.id]?.[studentData.semester] || [] : [];
  
  if (!studentData) return <div className="text-red-500 font-mono text-center p-10">Access Denied Context Error</div>;

  const chartData = studentMarks.map(m => ({
    subject: m.subjectName.split(' ')[0],
    Score: m.total,
    FullMark: 170
  }));

  const userNotifications = notifications.filter(n => n.userId === 'ALL' || n.userId === studentData.id);
  const userSyllabus = syllabus.find(s => s.semester === studentData.semester && s.department === studentData.department);

  const handleAiChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiChat.trim()) return;
    setChatHistory(prev => [...prev, { role: 'user', text: aiChat }]);
    setAiChat("");
    setTimeout(() => {
      setChatHistory(prev => [...prev, { role: 'assistant', text: "Analyzing your academic vector data via Gemini Core... Your predicted ranking will increase if you focus on Advanced algorithms." }]);
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 relative">
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
         <div className="absolute top-[0%] right-[10%] w-[400px] h-[400px] bg-electric-cyan/10 rounded-full blur-[100px] mix-blend-screen animate-pulse" />
         <div className="absolute bottom-[20%] left-[5%] w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[120px] mix-blend-screen animate-pulse ring-[1px] ring-white/10" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Profile Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="md:col-span-3 glass-panel-neon p-6 rounded-[2rem] flex flex-col md:flex-row gap-6 items-center border border-white/10 bg-[#090914]/60 backdrop-blur-3xl relative overflow-hidden group">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-neon-blue/20 blur-[60px] rounded-full group-hover:bg-neon-blue/30 transition-all duration-1000" />
          <div className="w-28 h-28 rounded-[1.5rem] bg-gradient-to-br from-neon-blue to-electric-cyan flex items-center justify-center shadow-[0_0_30px_rgba(0,243,255,0.4)] relative z-10 border-2 border-white/20 transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <span className="text-5xl font-display font-bold text-black mix-blend-multiply">{studentData.name.charAt(0)}</span>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-display font-bold text-white mb-3 tracking-tight filter drop-shadow-md">{studentData.name}</h2>
            <div className="flex flex-wrap gap-3 text-xs font-mono font-bold tracking-widest uppercase">
              <span className="bg-neon-blue/10 text-neon-blue px-4 py-1.5 rounded-lg border border-neon-blue/30">ID: {studentData.enrollmentNo}</span>
              <span className="bg-electric-cyan/10 text-electric-cyan px-4 py-1.5 rounded-lg border border-electric-cyan/30">Sem: {studentData.semester}</span>
              <span className="bg-deep-purple/10 text-deep-purple px-4 py-1.5 rounded-lg border border-deep-purple/30">Dept: {studentData.department}</span>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-[2rem] flex flex-col justify-center items-center relative overflow-hidden group border border-white/10 bg-[#090914]/60 backdrop-blur-md">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neon-blue/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          <Activity className="w-8 h-8 text-neon-blue mb-3 drop-shadow-[0_0_10px_rgba(0,243,255,1)]" />
          <p className="text-gray-400 text-xs tracking-widest font-mono uppercase">Attendance</p>
          <p className="text-4xl font-display font-bold text-white filter drop-shadow-lg">{studentData.attendance}%</p>
        </div>

        <div className="glass-panel p-6 rounded-[2rem] flex flex-col justify-center items-center relative overflow-hidden group border border-white/10 bg-[#090914]/60 backdrop-blur-md">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-electric-cyan/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          <BarChart3 className="w-8 h-8 text-electric-cyan mb-3 drop-shadow-[0_0_10px_rgba(0,212,255,1)]" />
          <p className="text-gray-400 text-xs tracking-widest font-mono uppercase">CGPA Rank</p>
          <p className="text-4xl font-display font-bold text-electric-cyan filter drop-shadow-lg">{studentData.cgpa || 'N/A'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Academic Marks Breakdown */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-[2rem] border-white/5 bg-[#030303]/80 relative overflow-hidden shadow-[inset_0_0_40px_rgba(255,255,255,0.02)]">
          <div className="flex justify-between items-center mb-8 relative z-10">
            <h3 className="text-2xl font-display font-bold flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-electric-cyan drop-shadow-[0_0_10px_rgba(0,212,255,0.8)]"/> Performance Matrix
            </h3>
            <div className="flex gap-3">
              <button 
                onClick={() => alert("Full Academic Report Downloaded")}
                className="px-4 py-2 bg-deep-purple/10 hover:bg-deep-purple text-deep-purple hover:text-white border border-deep-purple/50 rounded-xl text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(138,43,226,0.2)]"
              >
                <Download className="w-4 h-4" /> Full Report
              </button>
              <button 
                onClick={() => navigate('/dashboard/marksheet')}
                className="px-4 py-2 bg-neon-blue/10 hover:bg-neon-blue text-neon-blue hover:text-black border border-neon-blue/50 rounded-xl text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.2)] hover:shadow-[0_0_30px_rgba(0,243,255,0.6)]"
              >
                <FileText className="w-4 h-4" /> Marksheet
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left border-collapse font-sans">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-xs font-mono uppercase tracking-widest">
                  <th className="pb-4 text-white font-semibold">Subject Module</th>
                  <th className="pb-4 px-3">Theory<br/><span className="text-[9px] text-gray-500">/100</span></th>
                  <th className="pb-4 px-3">Internal<br/><span className="text-[9px] text-gray-500">/30</span></th>
                  <th className="pb-4 px-3">Practical<br/><span className="text-[9px] text-gray-500">/20</span></th>
                  <th className="pb-4 px-3 text-neon-blue font-bold">Total</th>
                  <th className="pb-4 text-right text-electric-cyan font-bold">Grade</th>
                </tr>
              </thead>
              <tbody className="text-gray-200">
                {studentMarks.map((mark, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-neon-blue/5 transition-colors group">
                    <td className="py-5 font-semibold text-white tracking-wide group-hover:text-neon-blue transition-colors">{mark.subjectName}</td>
                    <td className="py-5 px-3">{mark.theory}</td>
                    <td className="py-5 px-3">{mark.internal}</td>
                    <td className="py-5 px-3">{mark.practical}</td>
                    <td className="py-5 px-3 font-bold text-neon-blue text-lg">{mark.total}</td>
                    <td className="py-5 text-right font-display font-black text-2xl text-white group-hover:text-glow transition-all">{mark.grade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* AI Skill Radar */}
          <div className="glass-panel p-6 rounded-[2rem] border-white/5 bg-[#090914]/80 flex-1 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-electric-cyan/10 blur-[50px] group-hover:bg-electric-cyan/20 transition-all duration-700" />
            <h3 className="text-lg font-display font-bold mb-4 flex items-center gap-2 text-white relative z-10"><BarChart3 className="w-5 h-5 text-electric-cyan"/> AI Skill Radar</h3>
            <div className="h-48 relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="65%" data={chartData}>
                  <PolarGrid stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
                  <PolarAngleAxis dataKey="subject" tick={{fill: '#00f3ff', fontSize: 10, fontFamily: 'monospace', opacity: 0.8}} />
                  <Radar name="Student" dataKey="Score" stroke="#00f3ff" strokeWidth={2} fill="#00f3ff" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Miniature Chatbot / Assistant */}
          <div className="glass-panel p-5 rounded-[2rem] border-neon-blue/20 bg-[#030303]/80 h-56 flex flex-col shadow-[0_0_20px_rgba(0,243,255,0.1)] relative">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-mono font-bold flex items-center gap-2 uppercase tracking-widest text-neon-blue">
                <BrainCircuit className="w-4 h-4"/> Academic Copilot
              </h3>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-2 custom-scrollbar flex flex-col font-mono text-[10px]">
              {chatHistory.map((chat, idx) => (
                <div key={idx} className={`max-w-[90%] rounded-lg p-2 ${chat.role === 'user' ? 'bg-white/10 text-white self-end rounded-br-none' : 'bg-neon-blue/20 border border-neon-blue/30 text-neon-blue self-start rounded-bl-none shadow-[0_0_10px_rgba(0,243,255,0.2)]'}`}>
                  {chat.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleAiChat} className="mt-auto relative z-10 flex gap-2">
              <input 
                type="text" 
                value={aiChat}
                onChange={e => setAiChat(e.target.value)}
                placeholder="Ask Gemini AI..." 
                className="flex-1 bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-neon-blue transition-all font-mono placeholder:text-gray-600"
              />
              <button type="submit" className="p-1.5 bg-neon-blue/20 hover:bg-neon-blue/40 text-neon-blue rounded-xl border border-neon-blue/50 transition-colors">
                <MessageSquare className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Notifications */}
        <div className="glass-panel p-6 rounded-[2rem] border-white/5 bg-[#030303]/80">
          <h3 className="text-xl font-display font-semibold mb-4 text-white">System Notifications</h3>
          <div className="space-y-3 h-48 overflow-y-auto custom-scrollbar pr-2">
            {userNotifications.length > 0 ? userNotifications.map(notif => (
              <div key={notif.id} className="p-3 bg-white/5 border border-white/10 rounded-xl relative group hover:border-electric-cyan/30 transition-all">
                {!notif.read && <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-electric-cyan animate-pulse"></div>}
                <p className="text-xs text-gray-500 font-mono mb-1">{new Date(notif.date).toLocaleDateString()}</p>
                <h4 className="text-sm font-semibold text-white mb-1 group-hover:text-electric-cyan transition-colors">{notif.title}</h4>
                <p className="text-xs text-gray-400">{notif.message}</p>
              </div>
            )) : (
               <p className="text-sm text-gray-500 text-center py-10">No new notifications.</p>
            )}
          </div>
        </div>

        {/* Syllabus View */}
        <div className="glass-panel p-6 rounded-[2rem] border-white/5 bg-[#030303]/80">
          <h3 className="text-xl font-display font-semibold mb-4 text-white">Semester {studentData.semester} Syllabus</h3>
          <div className="space-y-4 h-48 overflow-y-auto custom-scrollbar pr-2">
            {userSyllabus ? userSyllabus.subjects.map((sub, i) => (
              <div key={i} className="p-4 bg-[#090914] border border-white/10 rounded-xl hover:border-neon-blue/30 transition-all">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-bold text-neon-blue">{sub.name}</h4>
                  <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-gray-300 font-mono">CR: {sub.credits}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {sub.topics.map((t, idx) => (
                    <span key={idx} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-gray-400">{t}</span>
                  ))}
                </div>
              </div>
            )) : (
              <p className="text-sm text-gray-500 text-center py-10">Syllabus not configured for this semester.</p>
            )}
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border-white/5 bg-gradient-to-r from-[#090914] to-deep-purple/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-xl font-display font-semibold mb-2 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-neon-blue"/> Faculty Evaluation & Feedback</h3>
            <p className="text-gray-400 text-sm max-w-2xl">Shape the future of our academic ecosystem. Evaluate your professors anonymously to help AI models improve teaching allocation.</p>
          </div>
          <button onClick={() => setShowFeedback(!showFeedback)} className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all shrink-0">
            {showFeedback ? "Close Form" : "Submit Feedback"}
          </button>
        </div>
        
        {showFeedback && (
          <div className="mt-6 p-6 border-t border-white/10 flex gap-4">
             <div className="flex-1">
               <label className="text-xs text-gray-400 block mb-2">Anonymous Remarks</label>
               <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} className="w-full bg-[#030303] border border-white/10 rounded-lg p-3 text-sm text-white resize-none h-24" placeholder="Enter detailed feedback here..."></textarea>
             </div>
             <div className="w-48 flex flex-col justify-between">
               <div>
                 <label className="text-xs text-gray-400 block mb-2">Rating (Out of 5)</label>
                 <input type="number" min="1" max="5" value={feedbackRating} onChange={e => setFeedbackRating(Number(e.target.value))} className="w-full bg-[#030303] border border-white/10 rounded-lg p-3 text-sm text-white text-center" />
               </div>
               <button onClick={() => {
                 if(feedbackText) {
                   addFeedback({ studentId: studentData.id, teacherId: 't1', rating: feedbackRating, comments: feedbackText });
                   setFeedbackText(""); setShowFeedback(false);
                   alert("Feedback processed by AI evaluation engine.");
                 }
               }} className="w-full py-3 bg-neon-blue text-black font-bold rounded-lg text-sm hover:shadow-[0_0_15px_rgba(0,243,255,0.5)]">Submit</button>
             </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
