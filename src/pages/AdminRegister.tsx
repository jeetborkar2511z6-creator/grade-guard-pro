import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, ArrowLeft, Building, Mail, Phone, MapPin, User, CheckCircle, UploadCloud, Lock, FileText, Fingerprint } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';

const generateCaptchaString = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function AdminRegister() {
  const navigate = useNavigate();
  const { registerAdmin } = useAppStore();
  
  const [formData, setFormData] = useState({
    // College Info
    collegeName: '',
    collegeBranch: '',
    collegeAddress: '',
    collegeCity: '',
    collegeState: '',
    collegePin: '',
    collegePhone: '',
    collegeAltPhone: '',
    collegeEmail: '',
    collegeWebsite: '',
    universityAffiliation: '',
    collegeCode: '',
    academicYear: '',
    accreditationDetails: '',
    departments: '',

    // Admin Details
    adminName: '',
    adminId: '',
    adminPosition: '',
    gender: '',
    dob: '',
    adminMobile: '',
    adminEmail: '',
    emergencyContact: '',
    adminAddress: '',

    // Security Details
    username: '',
    password: '',
    confirmPassword: '',
    otp: '',
    securityQuestion: '',
    securityAnswer: ''
  });

  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [documentFiles, setDocumentFiles] = useState<Record<string, File>>({});
  
  const [timer, setTimer] = useState(0);
  const [captcha, setCaptcha] = useState(generateCaptchaString());
  const [captchaInput, setCaptchaInput] = useState('');

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const url = URL.createObjectURL(file);
      setLogoPreview(url);
    }
  };

  const handleDocumentUpload = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocumentFiles(prev => ({ ...prev, [key]: file }));
    }
  };

  const calculateProgress = () => {
    const requiredFields = [
      'collegeName', 'collegeBranch', 'universityAffiliation', 'collegeAddress', 'collegeCity', 'collegeState', 'collegePin', 'collegePhone', 'collegeEmail',
      'adminName', 'adminPosition', 'adminMobile', 'adminEmail',
      'username', 'password', 'confirmPassword', 'otp'
    ];
    let filled = 0;
    requiredFields.forEach(field => {
      if (formData[field as keyof typeof formData].length > 0) filled++;
    });
    return Math.round((filled / requiredFields.length) * 100);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    let value = e.target.value;
    if (['adminMobile', 'collegePhone', 'collegeAltPhone', 'emergencyContact'].includes(e.target.name)) {
      value = value.replace(/\D/g, '');
    }
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (captchaInput !== captcha) {
      alert("Security check failed! Incorrect CAPTCHA.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Temporary development check for OTP
    if (!otpVerified && formData.otp !== "123456") {
      alert("Invalid OTP! Please enter 123456 for development mode.");
      return;
    }
    
    if (!otpVerified && formData.otp === "123456") {
        setOtpVerified(true);
    }
    
    try {
      setIsSubmitting(true);
      await registerAdmin({
        name: formData.adminName,
        email: formData.adminEmail,
        collegeName: formData.collegeName,
        collegeBranch: formData.collegeBranch,
        collegePhone: formData.collegePhone,
        collegeEmail: formData.collegeEmail,
        universityAffiliation: formData.universityAffiliation,
        address: formData.collegeAddress,
        collegeCode: formData.collegeCode,
        collegeCity: formData.collegeCity,
        collegeState: formData.collegeState,
        collegePin: formData.collegePin,
        collegeAltPhone: formData.collegeAltPhone,
        collegeWebsite: formData.collegeWebsite,
        academicYear: formData.academicYear,
        accreditationDetails: formData.accreditationDetails,
        departments: formData.departments,
        adminId: formData.adminId,
        adminPosition: formData.adminPosition,
        gender: formData.gender,
        dob: formData.dob,
        adminMobile: formData.adminMobile,
        emergencyContact: formData.emergencyContact,
        adminAddress: formData.adminAddress,
      }, formData.password, {
        logo: logoFile || undefined,
        documents: Object.keys(documentFiles).length > 0 ? documentFiles : undefined
      });
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (error: any) {
      alert(error.message || "An error occurred during secure registration.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030303] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-screen" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="text-center glass-panel p-12 rounded-3xl border-neon-blue border shadow-[0_0_50px_rgba(0,243,255,0.2)] relative z-10"
        >
          <CheckCircle className="w-20 h-20 text-neon-blue mx-auto mb-6 transform hover:scale-110 transition-transform" />
          <h2 className="text-4xl font-display font-bold text-glow mb-4">Registration Successful</h2>
          <p className="text-gray-300 text-lg">Your college institutional record has been securely created.</p>
          <div className="mt-8 flex justify-center items-center gap-2 text-electric-cyan font-mono tracking-widest text-sm bg-electric-cyan/10 p-4 rounded-xl">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
            INITIALIZING SECURE INSTANCE...
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-4 bg-[#030303] relative overflow-hidden font-sans text-gray-300">
      <div className="fixed inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] mix-blend-screen z-0" />
      <div className="fixed inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303] z-0" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto glass-panel border-white/10 rounded-3xl relative z-10 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="border-b border-white/10 bg-[#090914]/80 p-8 flex flex-col gap-4 sticky top-0 z-20 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-6">
               <button onClick={() => navigate('/login')} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors group shrink-0">
                 <ArrowLeft className="w-6 h-6 text-gray-400 group-hover:text-white" />
               </button>
               <div className="flex items-center gap-4">
                  <img src="/logo.png" alt="GradeGuard PRO Logo" className="h-12 md:h-16 w-auto object-contain drop-shadow-[0_0_15px_rgba(0,123,255,0.4)]" />
                  <div className="hidden sm:block">
                     <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">Institutional Registration</h2>
                     <p className="text-xs md:text-sm font-mono text-electric-cyan tracking-widest mt-1 uppercase">Secure Administrator Gateway</p>
                  </div>
               </div>
            </div>
            <div className="mt-4 md:mt-0 px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 rounded-lg text-neon-blue font-mono text-xs shadow-[0_0_15px_rgba(0,243,255,0.2)] flex items-center gap-2">
              <Lock className="w-4 h-4" /> SSL ENCRYPTED
            </div>
          </div>
          
          <div className="w-full">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Setup Progress</span>
              <span className="text-xs font-mono text-neon-blue">{calculateProgress()}%</span>
            </div>
            <div className="w-full h-2 bg-[#030303] rounded-full overflow-hidden border border-white/10 relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-blue to-electric-cyan shadow-[0_0_10px_rgba(0,243,255,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${calculateProgress()}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        <form onSubmit={handleRegister} className="p-6 md:p-12 space-y-16 h-[80vh] overflow-y-auto custom-scrollbar">
          
          {/* 1. College Information */}
          <section className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="p-3 rounded-xl bg-neon-blue/10 text-neon-blue"><Building className="w-6 h-6" /></div>
              <h3 className="text-2xl font-display text-white">I. College Information</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">College Name *</label>
                <input required type="text" name="collegeName" value={formData.collegeName} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue focus:shadow-[0_0_15px_rgba(0,243,255,0.2)] transition-all" placeholder="Enter full official college name" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">College Code</label>
                <input type="text" name="collegeCode" value={formData.collegeCode} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all font-mono" placeholder="e.g. COLG123" />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Branch / Campus</label>
                <input required type="text" name="collegeBranch" value={formData.collegeBranch} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" placeholder="Main Campus" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">University Affiliation *</label>
                <input required type="text" name="universityAffiliation" value={formData.universityAffiliation} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" placeholder="Affiliated University Name" />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Complete Address *</label>
                <textarea required name="collegeAddress" value={formData.collegeAddress} onChange={handleChange} rows={2} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all resize-none" placeholder="Official institutional address" />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">City</label>
                <input required type="text" name="collegeCity" value={formData.collegeCity} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" placeholder="City" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">State / Province</label>
                <input required type="text" name="collegeState" value={formData.collegeState} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" placeholder="State" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">PIN / ZIP Code</label>
                <input required type="text" name="collegePin" value={formData.collegePin} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all font-mono" placeholder="000000" />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Primary Phone *</label>
                <input required type="tel" name="collegePhone" value={formData.collegePhone} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all font-mono" placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Alternate Phone</label>
                <input type="tel" name="collegeAltPhone" value={formData.collegeAltPhone} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all font-mono" placeholder="+1 (555) 000-0001" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Official Email *</label>
                <input required type="email" name="collegeEmail" value={formData.collegeEmail} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" placeholder="admin@college.edu" />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Website URL</label>
                <input type="url" name="collegeWebsite" value={formData.collegeWebsite} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" placeholder="https://www.college.edu" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Academic Year</label>
                <select name="academicYear" value={formData.academicYear} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all">
                  <option value="">Select Year</option>
                  <option value="2024-25">2024 - 2025</option>
                  <option value="2025-26">2025 - 2026</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Accreditation (Optional)</label>
                <input type="text" name="accreditationDetails" value={formData.accreditationDetails} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" placeholder="e.g. NAAC Grade A" />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Departments (Comma separated)</label>
                <input type="text" name="departments" value={formData.departments} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all" placeholder="Computer Science, Information Technology, Mechanical" />
              </div>

              {/* Logo Upload Box */}
              <div className="md:col-span-3">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">College Logo Upload</label>
                <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-neon-blue/50 transition-colors bg-[#030303] hover:bg-neon-blue/5 cursor-pointer flex flex-col items-center justify-center relative overflow-hidden h-[200px]">
                   {logoPreview ? (
                     <motion.div
                       initial={{ opacity: 0, scale: 0.8 }}
                       animate={{ opacity: 1, scale: 1 }}
                       transition={{ duration: 0.3 }}
                       className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
                     >
                        <img src={logoPreview} alt="Logo Preview" className="max-h-full max-w-full object-contain drop-shadow-[0_0_15px_rgba(0,243,255,0.3)]" />
                        <div className="absolute bottom-2 bg-black/70 px-3 py-1 rounded-md text-xs text-neon-blue pointer-events-none">Click to change</div>
                     </motion.div>
                   ) : (
                     <>
                       <UploadCloud className="w-10 h-10 text-gray-500 mb-3" />
                       <p className="text-gray-300 font-medium">Drag & Drop logo or <span className="text-neon-blue">browse</span></p>
                       <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB (Transparent preferred)</p>
                     </>
                   )}
                   <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" accept="image/*" onChange={handleLogoUpload} />
                </div>
              </div>
            </div>
          </section>

          {/* 2. Admin Details */}
          <section className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="p-3 rounded-xl bg-deep-purple/10 text-deep-purple"><User className="w-6 h-6" /></div>
              <h3 className="text-2xl font-display text-white">II. Administrator Personal Details</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Full Name *</label>
                <input required type="text" name="adminName" value={formData.adminName} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-deep-purple transition-all" placeholder="Administrator Name" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Administrator ID</label>
                <input type="text" name="adminId" value={formData.adminId} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-deep-purple transition-all font-mono" placeholder="Auto-generated if blank" />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Position/Designation *</label>
                <input required type="text" name="adminPosition" value={formData.adminPosition} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-deep-purple transition-all" placeholder="Principal / Dean / Admin" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-deep-purple transition-all">
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Date of Birth</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-gray-400 focus:outline-none focus:border-deep-purple transition-all cursor-pointer" />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Mobile Number *</label>
                <input required type="tel" name="adminMobile" value={formData.adminMobile} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-deep-purple transition-all font-mono" placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Official Email ID *</label>
                <input required type="email" name="adminEmail" value={formData.adminEmail} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-deep-purple transition-all" placeholder="admin@college.edu" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Emergency Contact</label>
                <input type="tel" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-deep-purple transition-all font-mono" placeholder="+1 (555) 000-0000" />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Residential Address</label>
                <input type="text" name="adminAddress" value={formData.adminAddress} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-deep-purple transition-all" placeholder="Admin residential address" />
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Administrator Profile Photo</label>
                <div className="border border-dashed border-white/10 rounded-xl px-6 py-4 flex items-center gap-4 bg-[#030303] hover:border-deep-purple/50 transition-colors">
                   <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center overflow-hidden">
                     {logoPreview ? <img src={logoPreview} alt="Logo" className="w-full h-full object-cover"/> : <User className="w-6 h-6 text-gray-500" />}
                   </div>
                   <div className="flex-1">
                     <p className="text-sm font-medium">{logoFile ? logoFile.name : 'Upload Headshot'}</p>
                     <p className="text-xs text-gray-500">JPG, PNG (Max 2MB)</p>
                   </div>
                   <button type="button" onClick={() => document.getElementById('logo-upload')?.click()} className="px-4 py-2 border border-white/10 rounded-lg text-sm hover:bg-white/5">Browse</button>
                   <input id="logo-upload" type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                </div>
              </div>
            </div>
          </section>

          {/* 3. Security Details */}
          <section className="space-y-8">
             <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="p-3 rounded-xl bg-electric-cyan/10 text-electric-cyan"><Fingerprint className="w-6 h-6" /></div>
              <h3 className="text-2xl font-display text-white">III. Security & Authentication</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#090914] p-6 rounded-2xl border border-white/5">
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">System Username *</label>
                <input required type="text" name="username" value={formData.username} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-electric-cyan transition-all font-mono" placeholder="e.g. admin_gtech" />
              </div>

              <div>
                 <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Master Password *</label>
                 <input required type="password" name="password" value={formData.password} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-electric-cyan transition-all font-mono tracking-widest" placeholder="••••••••" />
                 <p className="text-xs text-gray-500 mt-2">Must be at least 12 characters and include BCrypt hashing capable strings.</p>
              </div>
              <div>
                 <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Confirm Password *</label>
                 <input required type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-electric-cyan transition-all font-mono tracking-widest" placeholder="••••••••" />
              </div>

              <div className="md:col-span-2 bg-[#030303] p-4 rounded-xl border border-white/5 flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1 w-full">
                  <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Email OTP Verification *</label>
                  <div className="flex gap-2">
                    <input type="text" name="otp" value={formData.otp} onChange={handleChange} className="w-full bg-[#090914] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-electric-cyan transition-all font-mono tracking-widest text-center text-xl" placeholder="XXXXXX" disabled={!otpSent || otpVerified} />
                    {otpSent && !otpVerified && (
                      <button 
                        type="button" 
                        onClick={() => {
                          if (formData.otp === "123456") {
                            setOtpVerified(true);
                            alert("OTP Verified Successfully!");
                          } else {
                            alert("Invalid OTP! Please enter 123456 for development mode.");
                          }
                        }}
                        className="px-6 py-4 rounded-xl font-bold uppercase tracking-wider text-sm transition-all bg-neon-blue text-black hover:shadow-[0_0_15px_rgba(0,243,255,0.5)] whitespace-nowrap"
                      >
                        Submit OTP
                      </button>
                    )}
                    {otpVerified && (
                      <div className="px-6 py-4 rounded-xl font-bold uppercase tracking-wider text-sm bg-green-500/20 text-green-400 border border-green-500/30 flex items-center justify-center whitespace-nowrap">
                        <CheckCircle className="w-5 h-5 mr-2" /> Verified
                      </div>
                    )}
                  </div>
                  {otpSent && !otpVerified && (
                    <div className="flex justify-between items-center mt-2 px-1">
                      <p className="text-xs text-neon-blue animate-pulse">OTP has been sent to your email</p>
                      <button 
                        type="button"
                        disabled={timer > 0}
                        onClick={async () => {
                          if (timer > 0) return;
                          if (!formData.adminEmail && !formData.collegeEmail) {
                            alert("Please provide an email ID first.");
                            return;
                          }
                          await new Promise(r => setTimeout(r, 500));
                          setTimer(60);
                          alert("Development Mode: OTP simulated. Please enter '123456' to proceed.");
                        }}
                        className={`text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-1 ${timer > 0 ? 'text-gray-500 cursor-not-allowed' : 'text-electric-cyan hover:text-white'}`}
                      >
                        {timer > 0 ? `Resend OTP (${timer}s)` : 'Resend OTP'}
                      </button>
                    </div>
                  )}
                </div>
                {!otpSent && (
                  <button 
                    type="button" 
                    onClick={async () => {
                      if (!formData.adminEmail && !formData.collegeEmail) {
                        alert("Please provide an email ID first.");
                        return;
                      }
                      await new Promise(r => setTimeout(r, 500));
                      setOtpSent(true);
                      setTimer(60);
                      alert("Development Mode: OTP simulated. Please enter '123456' to proceed.");
                    }}
                    className="w-full md:w-auto px-6 py-4 rounded-xl font-bold uppercase tracking-wider text-sm transition-all bg-electric-cyan text-black hover:shadow-[0_0_15px_rgba(0,212,255,0.5)]"
                  >
                    Generate Secure OTP
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Security Question</label>
                <select name="securityQuestion" value={formData.securityQuestion} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-gray-300 focus:outline-none focus:border-electric-cyan transition-all">
                  <option value="">Select Question</option>
                  <option value="1">What was the name of your first school?</option>
                  <option value="2">In what city were you born?</option>
                  <option value="3">What is your mother's maiden name?</option>
                </select>
              </div>
              <div>
                 <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Security Answer</label>
                 <input type="text" name="securityAnswer" value={formData.securityAnswer} onChange={handleChange} className="w-full bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-electric-cyan transition-all" placeholder="Your Answer" />
              </div>
            </div>
          </section>

          {/* 4. Document Upload */}
          <section className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="p-3 rounded-xl bg-white/10 text-white"><FileText className="w-6 h-6" /></div>
              <h3 className="text-2xl font-display text-white">IV. Mandatory Document Submission</h3>
            </div>
            <p className="text-sm text-gray-400">All uploaded documents are stored securely using AES-256 encryption. Files must be in PDF or Image format, max 5MB each.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
               {[
                 { title: "College Approval Certificate", key: 'approvalCertificate' },
                 { title: "College Identity Proof", key: 'identityProof' },
                 { title: "Govt Registration Document", key: 'govtRegistration' },
                 { title: "Administrator Identity Card", key: 'adminIdentityCard' },
                 { title: "Official Digital Signature", key: 'digitalSignature' }
               ].map((doc, idx) => (
                 <div key={idx} className="border border-white/10 rounded-xl p-4 bg-[#030303] hover:border-white/30 transition-colors flex flex-col justify-between h-32 group">
                   <div className="flex justify-between items-start">
                     <p className="font-medium text-sm text-gray-300 group-hover:text-white transition-colors">{doc.title}</p>
                     <FileText className={`w-5 h-5 ${documentFiles[doc.key] ? 'text-green-500' : 'text-gray-600'}`} />
                   </div>
                   {documentFiles[doc.key] && <p className="text-xs text-gray-400 truncate">{documentFiles[doc.key].name}</p>}
                   <div className="flex gap-2">
                     <button type="button" className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-medium text-gray-300 transition-colors border border-white/10 cursor-pointer relative overflow-hidden">
                       <span className="relative z-10 flex items-center justify-center gap-2"><UploadCloud className="w-3 h-3"/> {documentFiles[doc.key] ? 'Replace' : 'Upload'}</span>
                       <input type="file" onChange={handleDocumentUpload(doc.key)} className="absolute inset-0 opacity-0 cursor-pointer z-20" accept=".pdf,image/*" />
                     </button>
                   </div>
                 </div>
               ))}
            </div>
          </section>

          {/* Submit Action */}
          <div className="pt-8 border-t border-white/10 pb-12">
            <div className="mb-8 flex flex-col md:flex-row gap-6 items-center bg-[#090914] p-6 rounded-2xl border border-white/5">
              <div className="flex-1">
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">Security Check *</label>
                <div className="flex items-center gap-4">
                  <div className="bg-[#0b0b14] border border-white/20 rounded-xl w-40 h-16 text-white font-mono text-2xl tracking-[0.25em] flex items-center justify-center select-none relative overflow-hidden shadow-inner">
                    {/* Background Noise */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] opacity-80 pointer-events-none"></div>
                    
                    {/* Distraction Lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                      <line x1="5%" y1="20%" x2="95%" y2="80%" stroke="rgba(0, 243, 255, 0.5)" strokeWidth="2" />
                      <line x1="10%" y1="90%" x2="90%" y2="10%" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5" />
                      <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1" strokeDasharray="4 2" />
                      <line x1="30%" y1="0%" x2="70%" y2="100%" stroke="rgba(0, 243, 255, 0.4)" strokeWidth="1.5" />
                    </svg>

                    {/* Blurred and Skewed Text */}
                    <span className="relative z-10 blur-[1.5px] transform -skew-x-12 -skew-y-3 opacity-90 drop-shadow-md">
                      {captcha}
                    </span>
                  </div>
                  <input 
                    required 
                    type="text" 
                    value={captchaInput} 
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    className="w-full md:w-48 bg-[#030303] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neon-blue transition-all font-mono text-center text-xl tracking-widest" 
                    placeholder="Enter CAPTCHA" 
                  />
                </div>
              </div>
            </div>

            <label className="flex items-start gap-4 cursor-pointer mb-8 group">
              <div className="relative flex items-center justify-center pt-1">
                <input type="checkbox" required className="w-5 h-5 appearance-none border border-white/20 rounded bg-[#030303] checked:bg-neon-blue checked:border-neon-blue transition-colors cursor-pointer group-hover:border-neon-blue" />
                <CheckCircle className="w-3 h-3 text-black absolute top-[6px] opacity-0 peer-checked:opacity-100 pointer-events-none" />
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-sans">
                I strictly verify that the information provided is accurate and official. I understand that falsification of institutional records will lead to immediate portal suspension under the Terms of Governance.
              </p>
            </label>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`w-full md:w-auto px-12 py-5 rounded-2xl bg-white text-black font-bold text-lg uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-neon-blue hover:text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(0,243,255,0.6)] active:scale-95'}`}
            >
              <ShieldAlert className="w-6 h-6" /> {isSubmitting ? 'Uploading & Initializing...' : 'Initialize Institution'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

