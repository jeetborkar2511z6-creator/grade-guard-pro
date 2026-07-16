import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../../store';
import { Users, FileDiff, Database, Upload, CheckCircle } from 'lucide-react';
import type { SubjectMarks } from '../../types';

export default function TeacherDashboard() {
  const { currentUser, students, marks, addStudent } = useAppStore();
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentEmail, setNewStudentEmail] = useState("");

  if (!currentUser || currentUser.role !== 'TEACHER') return null;

  const handleAddStudent = () => {
    if (!newStudentName || !newStudentEmail) return;
    addStudent({
      name: newStudentName,
      email: newStudentEmail,
      enrollmentNo: 'EN' + Math.floor(Math.random() * 1000000),
      examNo: 'EXM' + Math.floor(Math.random() * 1000000),
      abcId: 'ABC' + Math.floor(Math.random() * 100000000),
      fatherName: 'Not Provided',
      motherName: 'Not Provided',
      semester: 3,
      department: currentUser.department,
      attendance: 0
    });
    setShowAddStudent(false);
    setNewStudentName("");
    setNewStudentEmail("");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Assigned Students', value: students.length, icon: Users, color: 'text-neon-blue' },
          { label: 'Pending Evaluations', value: '14', icon: FileDiff, color: 'text-electric-cyan' },
          { label: 'Classes Conducted', value: '89', icon: Database, color: 'text-deep-purple' }
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl flex items-center justify-between border-white/5 hover:border-white/20 transition-all">
            <div>
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <h3 className="text-3xl font-display font-bold">{stat.value}</h3>
            </div>
            <div className={`p-4 rounded-xl bg-white/5 ${stat.color}`}>
              <stat.icon className="w-8 h-8" />
            </div>
          </div>
        ))}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-center items-center border-white/5 hover:border-electric-cyan/50 transition-all cursor-pointer group" onClick={() => alert("Class report and ranking generated.")}>
           <Upload className="w-8 h-8 text-electric-cyan mb-2 group-hover:-translate-y-1 transition-transform" />
           <p className="text-white font-bold">Generate Results & Ranking</p>
        </div>
      </div>

      {/* Student List & Data Entry */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border-white/5 h-[600px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-display font-semibold">Student Roster</h3>
            <button onClick={() => setShowAddStudent(!showAddStudent)} className="text-xs bg-neon-blue/20 text-neon-blue px-3 py-1.5 rounded-lg border border-neon-blue/30 hover:bg-neon-blue/40 transition-colors">
              + Create ID
            </button>
          </div>

          {showAddStudent && (
            <div className="p-4 mb-4 bg-black/40 border border-white/10 rounded-xl space-y-3">
              <input type="text" placeholder="Student Name" className="w-full bg-[#090914] border border-white/10 rounded-lg p-2 text-sm text-white" value={newStudentName} onChange={e => setNewStudentName(e.target.value)} />
              <input type="email" placeholder="Student Email" className="w-full bg-[#090914] border border-white/10 rounded-lg p-2 text-sm text-white" value={newStudentEmail} onChange={e => setNewStudentEmail(e.target.value)} />
              <button onClick={handleAddStudent} className="w-full py-2 bg-neon-blue text-black font-bold rounded-lg text-sm hover:shadow-[0_0_15px_rgba(0,243,255,0.5)]">Add Student</button>
            </div>
          )}

          <div className="space-y-3 overflow-y-auto custom-scrollbar pr-2 flex-1">
            {students.map(student => (
              <div 
                key={student.id} 
                onClick={() => setSelectedStudent(student.id)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedStudent === student.id ? 'bg-neon-blue/10 border-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.2)]' : 'bg-[#090914] border-white/5 hover:border-white/20'}`}
              >
                <h4 className="font-semibold text-white">{student.name}</h4>
                <p className="text-xs font-mono text-gray-400">{student.enrollmentNo}</p>
                <div className="mt-2 flex justify-between text-xs">
                  <span className={student.attendance < 75 ? 'text-red-400' : 'text-green-400'}>
                    Att: {student.attendance}%
                  </span>
                  <span>Sem {student.semester}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border-white/5 flex flex-col">
          {selectedStudent ? (
            <DataEntryPanel studentId={selectedStudent} />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
              <Upload className="w-16 h-16 text-gray-500 mb-4" />
              <h3 className="text-xl font-display">Select a student from the roster</h3>
              <p className="text-sm">To upload marks, attendance, and remarks.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function DataEntryPanel({ studentId }: { studentId: string }) {
  const { students, updateAttendance, uploadDocument } = useAppStore();
  const student = students.find(s => s.id === studentId);
  const [attValue, setAttValue] = useState(student?.attendance || 0);

  if (!student) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 overflow-y-auto custom-scrollbar pr-2 h-full">
      <div className="border-b border-white/10 pb-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-display font-bold text-glow">{student.name}</h3>
            <p className="text-sm text-gray-400 font-mono">EN: {student.enrollmentNo} | Dept: {student.department}</p>
          </div>
          <button onClick={() => {
            uploadDocument({ studentId, name: 'Medical_Certificate.pdf', url: '#', uploadedBy: 'Teacher' });
            alert('Document Uploaded');
          }} className="text-xs bg-white/10 text-white px-3 py-1.5 rounded border border-white/20 hover:bg-white/20 flex items-center gap-2">
            <Upload className="w-3 h-3" /> Upload Doc
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 border border-white/10 rounded-xl bg-black/50">
          <h4 className="text-neon-blue font-semibold mb-4">Subject Assessment Update</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-gray-400 block mb-1">Subject</label>
              <select className="w-full bg-[#090914] border border-white/10 rounded-lg p-2 text-sm">
                <option>Data Structures</option>
                <option>Algorithms</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Theory (100)</label>
              <input type="number" className="w-full bg-[#090914] border border-white/10 rounded-lg p-2 text-sm" placeholder="0" />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Internal (30)</label>
              <input type="number" className="w-full bg-[#090914] border border-white/10 rounded-lg p-2 text-sm" placeholder="0" />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Practical (20)</label>
              <input type="number" className="w-full bg-[#090914] border border-white/10 rounded-lg p-2 text-sm" placeholder="0" />
            </div>
          </div>
          <button className="mt-4 px-4 py-2 bg-neon-blue text-black font-semibold rounded-lg text-sm hover:shadow-[0_0_15px_rgba(0,243,255,0.5)] transition-all flex items-center gap-2">
            <CheckCircle className="w-4 h-4" /> Push to Ledger
          </button>
        </div>

        <div className="p-4 border border-white/10 rounded-xl bg-black/50">
          <h4 className="text-electric-cyan font-semibold mb-4">Daily Attendance & Remarks</h4>
          <div className="flex gap-4 items-end mb-4">
            <div className="flex-1">
              <label className="text-xs text-gray-400 block mb-1">Current Attendance (%)</label>
              <input type="number" value={attValue} onChange={(e) => setAttValue(Number(e.target.value))} className="w-full bg-[#090914] border border-white/10 rounded-lg p-2 text-sm text-white" />
            </div>
            <button onClick={() => updateAttendance(studentId, attValue)} className="px-4 py-2 bg-white/10 text-white rounded-lg text-sm border border-white/20 hover:bg-white/20">Update</button>
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">Remarks / Disciplinary Notes</label>
            <textarea className="w-full bg-[#090914] border border-white/10 rounded-lg p-2 text-sm text-white h-20 resize-none" placeholder="Enter remarks..."></textarea>
          </div>
        </div>
        
        <div className="p-4 border border-red-500/30 rounded-xl bg-red-500/5">
          <p className="text-xs text-red-300 font-mono">
            * Administrator approval required for edits post result generation. Daily attendance updates are mandatory.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
