import React from 'react';
import { motion } from 'motion/react';
import { Shield, GraduationCap, ArrowRight, Microchip, Lock, Activity, Sparkles, BrainCircuit, Globe, Database, Server, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';
import FeatureCard from '../components/FeatureCard';
import TiltLogo from '../components/TiltLogo';

export default function Welcome() {
  const navigate = useNavigate();

  const [rotateX, setRotateX] = React.useState(0);
  const [rotateY, setRotateY] = React.useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-y / 10);
    setRotateY(x / 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.8 } }
  };

  return (
    <div className="relative min-h-screen bg-[#030303] overflow-x-hidden text-white font-sans selection:bg-neon-blue/30">
      
      {/* Fixed Background Holographic Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ParticleBackground />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-deep-purple/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwem0yMCAyMGMwLTcuMzY0LTUuNjM2LTEzLTEzLTEzUzMxLjM2NCA3IDI0IDd6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=')] opacity-30" />
      </div>

      {/* Top Corner Icon */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
        <div className="p-2 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md shadow-[0_0_15px_rgba(0,243,255,0.2)]">
          <TiltLogo 
            src="/logo.png" 
            alt="Logo" 
            className="w-8 h-8 object-contain rounded-md" 
          />
        </div>
        <span className="font-display font-bold tracking-widest text-sm hidden sm:block uppercase text-gray-300">GradeGuard<br/><span className="text-neon-blue text-xs">V2.0</span></span>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-20 pointer-events-none">
        <div className="max-w-5xl w-full text-center pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-8"
          >
            <div className="relative group animate-float">
              <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-deep-purple rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
              <div className="relative glass-panel-neon p-6 rounded-2xl flex items-center justify-center bg-[#090914] shadow-2xl">
                <TiltLogo 
                  src="/logo.png" 
                  alt="Grade Guard Pro Logo" 
                  className="w-32 h-32 object-contain relative z-10 drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]" 
                />
              </div>
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-6 text-glow"
          >
            GRADE GUARD <span className="text-electric-cyan">PRO</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-gray-400 font-sans mb-12 max-w-3xl mx-auto"
          >
            Smart Academic Management & Marksheet Generation System
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button 
              onClick={() => navigate('/login')}
              className="group relative w-full sm:w-auto px-8 py-4 bg-neon-blue/10 hover:bg-neon-blue/20 text-neon-blue border border-neon-blue/50 rounded-xl uppercase tracking-widest font-semibold overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-[0_0_20px_rgba(0,243,255,0.2)] hover:shadow-[0_0_40px_rgba(0,243,255,0.6)] hover:border-neon-blue flex items-center justify-center gap-3 backdrop-blur-md"
            >
              <Lock className="w-5 h-5" />
              <span>Secure Access</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => navigate('/register-admin')}
              className="group relative w-full sm:w-auto px-8 py-4 bg-deep-purple/10 hover:bg-deep-purple/20 text-deep-purple border border-deep-purple/50 rounded-xl uppercase tracking-widest font-semibold overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-[0_0_20px_rgba(138,43,226,0.2)] hover:shadow-[0_0_40px_rgba(138,43,226,0.6)] hover:border-deep-purple flex items-center justify-center gap-3 backdrop-blur-md"
            >
              <Shield className="w-5 h-5" />
              <span>Register College</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <motion.div 
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
          >
            {[
              { icon: Microchip, title: "AI-Powered Analytics", desc: "Predictive performance tracking and smart grading insights.", color: "text-electric-cyan", glow: "hover:border-electric-cyan/50" },
              { icon: Shield, title: "Digital Protection", desc: "Holographic tamper-proof QR enabled marksheet generation.", color: "text-electric-cyan", glow: "hover:border-electric-cyan/50" },
              { icon: Activity, title: "Real-time Metrics", desc: "Live attendance and subjective satisfaction scores.", color: "text-electric-cyan", glow: "hover:border-electric-cyan/50" }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeUp}>
                <FeatureCard icon={feature.icon} title={feature.title} desc={feature.desc} color={feature.color} glow={feature.glow} />
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce cursor-default"
        >
          <span className="text-xs tracking-widest uppercase font-mono">Scroll to Discover</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-gray-500 to-transparent" />
        </motion.div>
      </div>

      {/* About Us Section */}
      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row items-center gap-16"
        >
          <motion.div variants={fadeUp} className="flex-1">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white tracking-tight">Pioneering the Future of <span className="text-electric-cyan text-glow">Academic Management</span></h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Grade Guard Pro is a revolutionary SaaS ERP platform built specifically to digitize, monitor, and accelerate institutional workflows. Born out of the necessity for secure and transparent academic records, our system integrates AI-driven analytics, real-time teacher feedback loops, and encrypted marksheet generation into a single glass-pane interface.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              We empower students, faculty, and administrators to orchestrate their academic journey flawlessly, backed by cutting-edge Gemini AI infrastructure measuring global performance and satisfaction parameters.
            </p>
            <div className="flex items-center gap-4 text-neon-blue font-mono text-sm uppercase tracking-widest">
              <Sparkles className="w-5 h-5" /> Next-Generation SaaS Infrastructure
            </div>
          </motion.div>
          
          <motion.div variants={scaleIn} className="flex-1 w-full max-w-md mx-auto">
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/20 to-deep-purple/20 rounded-full blur-[80px] animate-pulse" />
              <motion.div 
                className="relative h-full w-full border border-white/10 bg-[#090914] rounded-2xl glass-panel-neon p-8 flex flex-col items-center justify-center overflow-hidden shadow-2xl space-y-6"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ perspective: 1000 }}
              >
                <motion.div
                  className="w-full h-full relative z-10"
                  animate={{ 
                    rotateX, 
                    rotateY,
                    y: [0, -15, 0] // Continuous float
                  }}
                  transition={{ 
                    rotateX: { type: "spring", stiffness: 100, damping: 30 },
                    rotateY: { type: "spring", stiffness: 100, damping: 30 },
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <motion.img 
                    src="/globe.png" 
                    alt="3D Futuristic Globe" 
                    className="w-full h-full object-cover rounded-full drop-shadow-[0_0_20px_rgba(0,243,255,0.5)]"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Future Features Section */}
      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto border-t border-white/5 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white tracking-tight">Our <span className="text-deep-purple text-glow">Future Roadmap</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">We are continually pushing the boundaries of AI in education. Here is what is shipping next.</p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { icon: BrainCircuit, title: "Automated Curriculum Tuning", desc: "AI-driven curriculum adjustments based on global job market trends.", color: "text-electric-cyan", glow: "hover:border-electric-cyan/50" },
            { icon: Database, title: "Decentralized Credentials", desc: "Blockchain credentialing for globally verifiable degrees.", color: "text-neon-blue", glow: "hover:border-neon-blue/50" },
            { icon: Globe, title: "Bilingual AI Copilot", desc: "Voice-driven, multilingual AI agent to assist parents and students 24/7.", color: "text-deep-purple", glow: "hover:border-deep-purple/50" },
            { icon: Server, title: "Immersive VR Classrooms", desc: "Integration with spatial computing for virtual laboratory sessions.", color: "text-green-400", glow: "hover:border-green-400/50" },
          ].map((feature, i) => (
             <motion.div key={i} variants={fadeUp}>
               <FeatureCard icon={feature.icon} title={feature.title} desc={feature.desc} color={feature.color} glow={feature.glow} />
             </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Demo / About Section */}
      <section className="relative z-10 py-24 px-6 max-w-7xl mx-auto border-t border-white/5 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col lg:flex-row items-center gap-12"
        >
          <motion.div variants={scaleIn} className="flex-1 w-full">
            <div className="relative aspect-video bg-[#090914] rounded-2xl border border-white/10 overflow-hidden shadow-2xl flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/10 to-deep-purple/10 opacity-50 pointer-events-none" />
              <video 
                src="/1000111603.mp4" 
                autoPlay 
                loop 
                controls
                className="w-full h-full object-cover relative z-10"
              />
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="flex-1">
            <h2 className="text-4xl font-display font-bold mb-6 text-white tracking-tight">Who Are <span className="text-neon-blue text-glow">We?</span></h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              We are a dedicated team of engineers, educators, and visionaries striving to bridge the gap between complex academic administration and elegant technology. 
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              By combining state-of-the-art AI infrastructure with intuitive design, we want to give time back to teachers and clarity back to students. See how our platform transforms raw data into actionable insights in our interactive demo.
            </p>
            <button className="group px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-xl uppercase tracking-widest font-semibold transition-all duration-300 flex items-center gap-3 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Learn More <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-10 border-t border-white/10 text-center text-gray-600 text-sm font-mono">
        &copy; {new Date().getFullYear()} Grade Guard Pro. All Rights Reserved. Engineered for the Future.
      </footer>
    </div>
  );
}
