import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Download, Printer, QrCode } from 'lucide-react';
import { useAppStore } from '../../store';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function MarksheetView() {
  const { currentUser, students, marks } = useAppStore();
  const navigate = useNavigate();
  const printRef = useRef<HTMLDivElement>(null);
  const [generating, setGenerating] = useState(false);

  // Fallback check
  const student = students.find(s => s.id === currentUser?.id);
  const studentMarks = student ? marks[student.id]?.[student.semester] || [] : [];
  
  if (!student) {
    return <div className="text-white">Error: Official Record Not Found</div>;
  }

  const handleDownloadPdf = async () => {
    if (!printRef.current) return;
    setGenerating(true);
    
    try {
      const element = printRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Marksheet_${student.enrollmentNo}_Sem${student.semester}.pdf`);
    } catch (error) {
      console.error("PDF Generation failed", error);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex justify-between items-center bg-[#090914] p-4 rounded-xl border border-white/10">
        <h2 className="text-xl font-display font-semibold flex items-center gap-2">
          <Shield className="w-5 h-5 text-neon-blue"/> Official Marksheet Generator
        </h2>
        <div className="flex gap-4">
          <button onClick={() => navigate(-1)} className="px-4 py-2 border border-white/20 rounded-lg text-sm hover:bg-white/5 transition-colors">
            Back
          </button>
          <button 
            onClick={handleDownloadPdf}
            disabled={generating}
            className="px-4 py-2 bg-neon-blue text-black font-bold rounded-lg text-sm hover:shadow-[0_0_15px_rgba(0,243,255,0.6)] flex items-center gap-2 transition-all disabled:opacity-50"
          >
            {generating ? <span className="animate-pulse">Generating PDF...</span> : <><Download className="w-4 h-4"/> Export PDF</>}
          </button>
        </div>
      </div>

      {/* Actual Marksheet DOM (A4 Aspect Ratio container) */}
      <div className="overflow-x-auto bg-[#e2e8f0] p-4 sm:p-8 rounded-xl">
        {/* We use a fixed width container with a light theme (since it's a formal paper document) */}
        <div 
          ref={printRef} 
          className="bg-white min-w-[750px] w-full max-w-[800px] mx-auto text-black p-10 relative overflow-hidden shadow-2xl"
          style={{ minHeight: '1060px' }} // Approximate A4 ratio
        >
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
            <Shield className="w-[400px] h-[400px]" />
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <h1 className="text-8xl font-display font-black transform -rotate-45 text-black">GRADE GUARD PRO</h1>
          </div>

          <div className="border-[3px] border-double border-gray-800 p-8 h-full relative z-10 flex flex-col">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b-2 border-gray-300 pb-6 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-lg">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-tighter uppercase font-display">University of Excellence</h2>
                  <p className="text-sm font-mono text-gray-600 tracking-widest">GRADE GUARD PRO CERTIFIED</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold">STATEMENT OF MARKS</p>
                <p className="text-sm font-mono">Date: {new Date().toLocaleDateString()}</p>
                <p className="text-sm font-mono text-gray-500">Ref: GG-MK-{Math.floor(Math.random()*100000)}</p>
              </div>
            </div>

            {/* Student Details Grid */}
            <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-8 text-sm">
              <div className="flex border-b border-gray-200 pb-1"><span className="w-32 font-bold text-gray-700">Name:</span> <span>{student.name}</span></div>
              <div className="flex border-b border-gray-200 pb-1"><span className="w-32 font-bold text-gray-700">Enrollment No:</span> <span className="font-mono">{student.enrollmentNo}</span></div>
              <div className="flex border-b border-gray-200 pb-1"><span className="w-32 font-bold text-gray-700">Father's Name:</span> <span>{student.fatherName}</span></div>
              <div className="flex border-b border-gray-200 pb-1"><span className="w-32 font-bold text-gray-700">Examination No:</span> <span className="font-mono">{student.examNo}</span></div>
              <div className="flex border-b border-gray-200 pb-1"><span className="w-32 font-bold text-gray-700">Mother's Name:</span> <span>{student.motherName}</span></div>
              <div className="flex border-b border-gray-200 pb-1"><span className="w-32 font-bold text-gray-700">ABC ID:</span> <span className="font-mono">{student.abcId}</span></div>
              <div className="flex border-b border-gray-200 pb-1"><span className="w-32 font-bold text-gray-700">Department:</span> <span>{student.department}</span></div>
              <div className="flex border-b border-gray-200 pb-1"><span className="w-32 font-bold text-gray-700">Semester:</span> <span>{student.semester}</span></div>
            </div>

            {/* Marks Table */}
            <table className="w-full text-sm border-collapse border border-gray-800 mb-8 flex-1">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-800 p-2 text-left w-1/3">Subject</th>
                  <th className="border border-gray-800 p-2 text-center">Theory<br/>(100)</th>
                  <th className="border border-gray-800 p-2 text-center">Internal<br/>(30)</th>
                  <th className="border border-gray-800 p-2 text-center">Practical/Project<br/>(70)</th>
                  <th className="border border-gray-800 p-2 text-center font-bold">Total<br/>(200)</th>
                  <th className="border border-gray-800 p-2 text-center">Grade</th>
                </tr>
              </thead>
              <tbody>
                {studentMarks.map((mark, idx) => (
                  <tr key={idx}>
                    <td className="border border-gray-800 p-2 font-medium">{mark.subjectName}</td>
                    <td className="border border-gray-800 p-2 text-center">{mark.theory}</td>
                    <td className="border border-gray-800 p-2 text-center">{mark.internal}</td>
                    <td className="border border-gray-800 p-2 text-center">{mark.practical + mark.project}</td>
                    <td className="border border-gray-800 p-2 text-center font-bold">{mark.total}</td>
                    <td className="border border-gray-800 p-2 text-center font-black">{mark.grade}</td>
                  </tr>
                ))}
                {/* Empty rows filler */}
                {[...Array(Math.max(0, 5 - studentMarks.length))].map((_, i) => (
                  <tr key={`empty-${i}`}>
                    <td className="border border-gray-800 p-2 h-10"></td>
                    <td className="border border-gray-800 p-2"></td>
                    <td className="border border-gray-800 p-2"></td>
                    <td className="border border-gray-800 p-2"></td>
                    <td className="border border-gray-800 p-2"></td>
                    <td className="border border-gray-800 p-2"></td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Assessment Summary Area */}
            <div className="flex border-t-2 border-b-2 border-gray-800 bg-gray-50 mb-8">
              <div className="flex-1 p-4 border-r border-gray-300 text-center">
                <span className="block text-xs uppercase text-gray-500 mb-1">Total Marks</span>
                <span className="text-xl font-bold">{studentMarks.reduce((a,b) => a+b.total, 0)} / {studentMarks.length * 200}</span>
              </div>
              <div className="flex-1 p-4 border-r border-gray-300 text-center">
                <span className="block text-xs uppercase text-gray-500 mb-1">CGPA / SGPA</span>
                <span className="text-xl font-bold">{student.cgpa.toFixed(2)}</span>
              </div>
              <div className="flex-1 p-4 text-center">
                <span className="block text-xs uppercase text-gray-500 mb-1">Result</span>
                <span className="text-xl font-black uppercase text-green-700 pr-2">PASS</span>
              </div>
            </div>

            {/* Footer / Signatures */}
            <div className="mt-auto pt-8 flex justify-between items-end">
              <div className="text-center w-40">
                <div className="border-b-2 border-gray-400 mb-2 h-12 flex items-center justify-center">
                  <div className="p-2 border-2 border-black border-dashed inline-block bg-white"><QrCode className="w-8 h-8 opacity-70" /></div>
                </div>
                <p className="text-xs font-bold uppercase">Digital Validation</p>
              </div>

              <div className="text-center w-40">
                <div className="mb-2 h-12 opacity-80 flex items-center justify-center text-blue-900 font-display font-black text-2xl" style={{ fontFamily: "'Dancing Script', cursive", fontStyle: "italic" }}>
                 // System Auto
                </div>
                <div className="border-t-2 border-gray-400"></div>
                <p className="text-xs font-bold uppercase mt-2">Controller of Examinations</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
      
    </motion.div>
  );
}
