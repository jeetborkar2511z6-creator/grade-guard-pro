import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Users, ShieldAlert, ArrowLeft, LogIn, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import type { Role } from '../types';

export default function Login() {
  const navigate = useNavigate();
  const { login, resetPassword } = useAppStore();

  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (!selectedRole) return;

      await login(email, password, selectedRole);

      // Route based on role
      routeUser(selectedRole);
    } catch (err: any) {
      setError(err.message || "Invalid login credentials. Hint: use admin@gradeguard.pro, alan@gradeguard.pro, or alex@student.gradeguard.pro");
    }
  };

  const routeUser = (role: Role) => {
    if (role === 'STUDENT') navigate('/dashboard/student');
    else if (role === 'TEACHER') navigate('/dashboard/teacher');
    else if (role === 'ADMIN') navigate('/dashboard/admin');
  };

  const roles = [
    { id: 'STUDENT', label: 'Student Login', icon: GraduationCap, color: 'text-neon-blue', border: 'border-neon-blue/30', bgHover: 'hover:bg-neon-blue/10' },
    { id: 'TEACHER', label: 'Teacher Login', icon: Users, color: 'text-electric-cyan', border: 'border-electric-cyan/30', bgHover: 'hover:bg-electric-cyan/10' },
    { id: 'ADMIN', label: 'Admin Login', icon: ShieldAlert, color: 'text-deep-purple', border: 'border-deep-purple/30', bgHover: 'hover:bg-deep-purple/10' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030303] relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel w-full max-w-4xl p-8 rounded-3xl relative z-10 mx-4"
      >
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 text-gray-400 hover:text-white flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" /> Back
        </button>

        <div className="text-center mb-12 mt-4 flex flex-col items-center">
          <img src="/logo.png" alt="GradeGuard PRO Logo" className="h-24 mb-6 object-contain" />
          <h2 className="text-4xl font-display font-bold text-glow mb-2">System Authentication</h2>
          <p className="text-gray-400">Select your interface to secure access</p>
        </div>

        {!selectedRole ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedRole(r.id as Role)}
                className={`glass-panel border ${r.border} ${r.bgHover} p-8 rounded-2xl cursor-pointer flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:scale-105 group`}
              >
                <div className={`p-4 rounded-full bg-[#090914] border ${r.border} group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all`}>
                  <r.icon className={`w-10 h-10 ${r.color}`} />
                </div>
                <h3 className="text-xl font-semibold font-display">{r.label}</h3>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-md mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              {React.createElement(roles.find(r => r.id === selectedRole)?.icon || User, { className: `w-8 h-8 ${roles.find(r => r.id === selectedRole)?.color}` })}
              <h3 className="text-2xl font-display text-white">{roles.find(r => r.id === selectedRole)?.label}</h3>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Authorized Email ID</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-[#090914]/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                  placeholder="Enter your email..."
                  required
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-gray-400">Secure Password</label>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!email) {
                        alert("Please enter your email first to reset password.");
                        return;
                      }
                      await resetPassword(email);
                      alert("Password recovery email sent. Please check your inbox if the account exists.");
                    }}
                    className="text-xs text-electric-cyan hover:text-white transition-colors uppercase tracking-wider font-mono"
                  >
                    Forgot Password?
                  </button>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-[#090914]/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>

              {error && <p className="text-red-400 text-sm text-center">{error}</p>}

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => { setSelectedRole(null); }}
                  className="flex-1 py-3 px-4 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-black font-semibold transition-all uppercase tracking-wider ${selectedRole === 'ADMIN' ? 'bg-electric-cyan hover:shadow-[0_0_25px_rgba(0,212,255,0.8)] hover:bg-white' : 'bg-neon-blue hover:shadow-[0_0_25px_rgba(0,243,255,0.8)] hover:bg-white'}`}
                >
                  <LogIn className="w-5 h-5" /> Login
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
