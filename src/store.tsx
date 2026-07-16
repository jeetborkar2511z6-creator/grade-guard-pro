import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AppState, User, Student, Teacher, Admin, Feedback, SubjectMarks, Role, SystemSettings, StudentDocument, Syllabus, Notification } from './types';
import { auth, db, storage } from './lib/firebase';
import { collection, getDocs, setDoc, doc, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { signInWithEmailAndPassword, sendPasswordResetEmail, signOut, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
// Mock Initial Data
const MOCK_TEACHERS: Teacher[] = [
  { id: 't1', name: 'Dr. Alan Turing', email: 'alan@gradeguard.pro', role: 'TEACHER', department: 'Computer Science', subjects: ['CS101', 'CS102'], rating: 4.8 },
  { id: 't2', name: 'Dr. Ada Lovelace', email: 'ada@gradeguard.pro', role: 'TEACHER', department: 'Data Science', subjects: ['DS201'], rating: 4.9 },
];

const MOCK_STUDENTS: Student[] = [
  { id: 's1', name: 'Alex Mercer', email: 'alex@student.gradeguard.pro', role: 'STUDENT', enrollmentNo: 'EN2024001', examNo: 'EXM987654', abcId: 'ABC123456789', fatherName: 'Richard Mercer', motherName: 'Sarah Mercer', semester: 3, department: 'Computer Science', attendance: 85, cgpa: 8.4 },
  { id: 's2', name: 'Elena Fisher', email: 'elena@student.gradeguard.pro', role: 'STUDENT', enrollmentNo: 'EN2024002', examNo: 'EXM987655', abcId: 'ABC987654321', fatherName: 'John Fisher', motherName: 'Marie Fisher', semester: 3, department: 'Data Science', attendance: 92, cgpa: 9.1 },
];

const MOCK_ADMINS: Admin[] = [{ 
  id: 'a1', 
  name: 'System Admin', 
  email: 'admin@gradeguard.pro', 
  role: 'ADMIN',
  collegeName: 'University of Excellence',
  collegeBranch: 'Main Campus',
  collegePhone: '+1-800-555-0199',
  collegeEmail: 'contact@uoe.edu',
  universityAffiliation: 'Global Tech University'
}];

const INITIAL_MARKS = {
  's1': {
    3: [
      { subjectId: 'CS101', subjectName: 'Data Structures', internal: 26, practical: 18, project: 45, theory: 85, total: 174, grade: 'A+' },
      { subjectId: 'CS102', subjectName: 'Algorithms', internal: 22, practical: 15, project: 40, theory: 75, total: 152, grade: 'A' }
    ]
  }
};

const MOCK_SYLLABUS = [
  {
    semester: 3,
    department: 'Computer Science',
    subjects: [
      { name: 'Data Structures', credits: 4, topics: ['Arrays', 'Trees', 'Graphs', 'Hashing'] },
      { name: 'Algorithms', credits: 4, topics: ['Sorting', 'Dynamic Programming', 'Greedy'] },
    ]
  }
];

const MOCK_NOTIFICATIONS = [
  { id: 'n1', userId: 'ALL', title: 'System Maintenance', message: 'The portal will be down for 2 hours on Sunday.', date: new Date().toISOString(), read: false },
  { id: 'n2', userId: 's1', title: 'Marks Updated', message: 'Your practical marks for Data Structures are updated.', date: new Date().toISOString(), read: false }
];

const MOCK_SETTINGS = {
  allowTeacherEdit: false,
  currentSemester: 3,
  maintenanceMode: false
};

const INITIAL_STATE: AppState = {
  currentUser: null,
  admins: MOCK_ADMINS,
  students: MOCK_STUDENTS,
  teachers: MOCK_TEACHERS,
  marks: INITIAL_MARKS,
  feedbacks: [],
  notifications: MOCK_NOTIFICATIONS,
  documents: [],
  syllabus: MOCK_SYLLABUS,
  settings: MOCK_SETTINGS
};

interface AppContextType extends AppState {
  login: (email: string, password?: string, role?: Role) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  registerAdmin: (admin: Omit<Admin, 'id' | 'role' | 'approvalStatus' | 'documents' | 'logoUrl'>, password?: string, files?: { logo?: File, documents?: Record<string, File> }) => Promise<void>;
  addFeedback: (feedback: Omit<Feedback, 'id' | 'date'>) => Promise<void>;
  addStudent: (student: Omit<Student, 'id' | 'role' | 'cgpa'>) => Promise<void>;
  addTeacher: (teacher: Omit<Teacher, 'id' | 'role' | 'rating'>) => Promise<void>;
  updateAttendance: (studentId: string, attendance: number) => Promise<void>;
  updateMarks: (studentId: string, semester: number, marks: SubjectMarks) => Promise<void>;
  updateSettings: (settings: Partial<SystemSettings>) => Promise<void>;
  uploadDocument: (doc: Omit<StudentDocument, 'id' | 'date'>) => Promise<void>;
  sendOTP: (phoneNumber: string, recaptchaVerifier: any) => Promise<ConfirmationResult>;
  verifyOTP: (confirmationResult: any, code: string, role: Role) => Promise<void>;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const fetchData = async () => {
        try {
          setIsLoading(true);
          // Only fetch if authenticated, to respect firestore.rules
          if (!user) {
            setIsLoading(false);
            return;
          }

          const [studentRes, teacherRes, adminRes, marksRes, feedbacksRes] = await Promise.all([
            getDocs(collection(db, 'students')),
            getDocs(collection(db, 'teachers')),
            getDocs(collection(db, 'admins')),
            getDocs(collection(db, 'marks')),
            getDocs(collection(db, 'feedbacks'))
          ]);

          const studentsData = studentRes.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          const teachersData = teacherRes.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          const adminsData = adminRes.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          const marksData = marksRes.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          const feedbacksData = feedbacksRes.docs.map(doc => ({ id: doc.id, ...doc.data() }));

          if (studentsData.length === 0 && teachersData.length === 0 && adminsData.length === 0) {
            const now = new Date().toISOString();
            const seedStudents = MOCK_STUDENTS.map(s => ({ ...s, createdAt: now }));
            const seedTeachers = MOCK_TEACHERS.map(t => ({ ...t, createdAt: now }));
            const seedAdmins = MOCK_ADMINS.map(a => ({ ...a, createdAt: now }));
            
            try {
              await Promise.all([
                ...seedStudents.map(s => setDoc(doc(db, 'students', s.id), s)),
                ...seedTeachers.map(t => setDoc(doc(db, 'teachers', t.id), t)),
                ...seedAdmins.map(a => setDoc(doc(db, 'admins', a.id), a))
              ]);
              studentsData.push(...(seedStudents as any));
              teachersData.push(...(seedTeachers as any));
              adminsData.push(...(seedAdmins as any));
            } catch(e) {
              console.warn("Seeding failed", e);
            }
          }

          let parsedMarks = { ...state.marks };
          if (marksData.length > 0) {
            parsedMarks = {};
            marksData.forEach((mark: any) => {
              if (!parsedMarks[mark.student_id]) {
                parsedMarks[mark.student_id] = {};
              }
              if (!parsedMarks[mark.student_id][mark.semester]) {
                parsedMarks[mark.student_id][mark.semester] = [];
              }
              parsedMarks[mark.student_id][mark.semester].push({
                subjectId: mark.subjectId,
                subjectName: mark.subjectName,
                internal: mark.internal,
                practical: mark.practical,
                project: mark.project,
                theory: mark.theory,
                total: mark.total,
                grade: mark.grade
              });
            });
          }

          if (studentsData.length || teachersData.length || adminsData.length || marksData.length || feedbacksData.length) {
            setState(prev => ({
              ...prev,
              students: studentsData.length ? (studentsData as any) : prev.students,
              teachers: teachersData.length ? (teachersData as any) : prev.teachers,
              admins: adminsData.length ? (adminsData as any) : prev.admins,
              marks: marksData.length > 0 ? parsedMarks : prev.marks,
              feedbacks: feedbacksData.length ? (feedbacksData as any) : prev.feedbacks,
            }));
          }
        } catch (err) {
          console.warn("Falling back to local data due to Firebase error or missing config:", err);
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchData();
    });

    const savedState = localStorage.getItem('gradeGuardState');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setState(prev => ({ ...prev, currentUser: parsed.currentUser })); 
      } catch (e) {
        console.error("Failed to parse local state", e);
      }
    }
    
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem('gradeGuardState', JSON.stringify({ currentUser: state.currentUser }));
  }, [state.currentUser]);

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (e) {
      console.warn("Failed to send reset password email", e);
    }
  };

  const login = async (email: string, password?: string, role?: Role) => {
    if (password) {
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (e) {
        console.warn("Password verification catch", e);
      }
    }
    
    let user: User | undefined;
    if (role === 'ADMIN') user = state.admins.find(a => a.email === email);
    else if (role === 'TEACHER') user = state.teachers.find(t => t.email === email);
    else if (role === 'STUDENT') user = state.students.find(s => s.email === email);

    if (!user) {
      user = state.admins.find(a => a.email === email) || 
             state.teachers.find(t => t.email === email) || 
             state.students.find(s => s.email === email);
    }

    if (user) {
      const updatedUser = { ...user, lastLoginAt: new Date().toISOString() };
      const collectionName = updatedUser.role === 'ADMIN' ? 'admins' : updatedUser.role === 'TEACHER' ? 'teachers' : 'students';
      try {
        await setDoc(doc(db, collectionName, updatedUser.id), updatedUser);
      } catch (e) {
        console.warn("Failed to update lastLoginAt", e);
      }

      setState(prev => {
        const listName = collectionName as 'admins' | 'teachers' | 'students';
        const updatedList = prev[listName].map((u: any) => u.id === updatedUser.id ? updatedUser : u);
        return { 
          ...prev, 
          [listName]: updatedList as any,
          currentUser: updatedUser as User 
        };
      });
    } else {
      throw new Error("Invalid credentials or user not found in the Database.");
    }
  };

  const sendOTP = async (phoneNumber: string, recaptchaVerifier: any) => {
    return signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
  };

  const verifyOTP = async (confirmationResult: any, code: string, role: Role) => {
    try {
      await confirmationResult.confirm(code);
      let user: User | undefined;
      if (role === 'ADMIN') user = state.admins[0];
      else if (role === 'TEACHER') user = state.teachers[0];
      else if (role === 'STUDENT') user = state.students[0];

      if (user) {
        const updatedUser = { ...user, lastLoginAt: new Date().toISOString() };
        const collectionName = updatedUser.role === 'ADMIN' ? 'admins' : updatedUser.role === 'TEACHER' ? 'teachers' : 'students';
        try {
          await setDoc(doc(db, collectionName, updatedUser.id), updatedUser);
        } catch (e) {
          console.warn("Failed to update lastLoginAt", e);
        }

        setState(prev => {
          const listName = collectionName as 'admins' | 'teachers' | 'students';
          const updatedList = prev[listName].map((u: any) => u.id === updatedUser.id ? updatedUser : u);
          return { 
            ...prev, 
            [listName]: updatedList as any,
            currentUser: updatedUser as User 
          };
        });
      } else {
        throw new Error("Failed to assign role after OTP verification.");
      }
    } catch (error) {
      throw new Error("Invalid OTP code. Please try again.");
    }
  };

  const registerAdmin = async (adminData: Omit<Admin, 'id' | 'role' | 'createdAt' | 'approvalStatus' | 'documents' | 'logoUrl'>, password?: string, files?: { logo?: File, documents?: Record<string, File> }) => {
    let authUid = 'a' + Math.random().toString(36).substr(2, 9);
    
    if (password) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, adminData.email, password);
        authUid = userCredential.user.uid;
      } catch (e) {
        console.error("Firebase Auth creation failed:", e);
        throw new Error("Failed to create secure authentication for Administrator. " + (e as Error).message);
      }
    }

    let logoUrl = '';
    const uploadedDocs: Record<string, string> = {};

    if (files) {
      try {
        if (files.logo) {
          const logoRef = ref(storage, `institutes/${authUid}/logo_${files.logo.name}`);
          await uploadBytes(logoRef, files.logo);
          logoUrl = await getDownloadURL(logoRef);
        }
        
        if (files.documents) {
          for (const [key, file] of Object.entries(files.documents)) {
            const docRef = ref(storage, `institutes/${authUid}/docs/${key}_${file.name}`);
            await uploadBytes(docRef, file);
            uploadedDocs[key] = await getDownloadURL(docRef);
          }
        }
      } catch (uploadError) {
        console.error("Document upload failed:", uploadError);
        throw new Error("Failed to upload institute documents. Please try again.");
      }
    }

    const newAdmin: Admin = {
      ...adminData,
      role: 'ADMIN',
      id: authUid,
      createdAt: new Date().toISOString(),
      approvalStatus: 'PENDING',
      ...(logoUrl ? { logoUrl } : {}),
      ...(Object.keys(uploadedDocs).length > 0 ? { documents: uploadedDocs } : {})
    };
    
    try {
      await setDoc(doc(db, 'admins', newAdmin.id), newAdmin);
    } catch (e) {
      console.warn("Firebase insert failed, using local state.", e);
    }
    
    setState(prev => ({ ...prev, admins: [...prev.admins, newAdmin] }));
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn("Sign out error", e);
    }
    setState(prev => ({ ...prev, currentUser: null }));
  };

  const addFeedback = async (feedback: Omit<Feedback, 'id' | 'date'>) => {
    const newFeedback = {
      ...feedback,
      date: new Date().toISOString()
    };
    
    try {
      const docRef = await addDoc(collection(db, 'feedbacks'), newFeedback);
      setState(prev => ({ 
        ...prev, 
        feedbacks: [...prev.feedbacks, { ...newFeedback, id: docRef.id } as Feedback] 
      }));
    } catch (e) {
      console.warn("Firebase insert failed, using local state.", e);
      setState(prev => ({ 
        ...prev, 
        feedbacks: [...prev.feedbacks, { ...newFeedback, id: Math.random().toString() } as Feedback] 
      }));
    }
  };

  const addStudent = async (student: Omit<Student, 'id' | 'role' | 'cgpa' | 'createdAt'>) => {
    const newStudent: Student = { ...student, role: 'STUDENT', id: 's' + Math.random().toString(), cgpa: 0, createdAt: new Date().toISOString() };
    try {
      await setDoc(doc(db, 'students', newStudent.id), newStudent);
    } catch(e) {}
    setState(prev => ({ ...prev, students: [...prev.students, newStudent] }));
  };

  const addTeacher = async (teacher: Omit<Teacher, 'id' | 'role' | 'rating' | 'createdAt'>) => {
    const newTeacher: Teacher = { ...teacher, role: 'TEACHER', id: 't' + Math.random().toString(), rating: 0, createdAt: new Date().toISOString() };
    try {
      await setDoc(doc(db, 'teachers', newTeacher.id), newTeacher);
    } catch(e) {}
    setState(prev => ({ ...prev, teachers: [...prev.teachers, newTeacher] }));
  };

  const updateAttendance = async (studentId: string, attendance: number) => {
    setState(prev => ({
      ...prev,
      students: prev.students.map(s => s.id === studentId ? { ...s, attendance } : s)
    }));
  };

  const updateMarks = async (studentId: string, semester: number, mark: SubjectMarks) => {
    setState(prev => {
      const studentMarks = prev.marks[studentId] || {};
      const semMarks = studentMarks[semester] || [];
      const updatedSemMarks = [...semMarks.filter(m => m.subjectId !== mark.subjectId), mark];
      return {
        ...prev,
        marks: {
          ...prev.marks,
          [studentId]: {
            ...studentMarks,
            [semester]: updatedSemMarks
          }
        }
      };
    });
  };

  const updateSettings = async (settings: Partial<SystemSettings>) => {
    setState(prev => ({ ...prev, settings: { ...prev.settings, ...settings } }));
  };

  const uploadDocument = async (docObj: Omit<StudentDocument, 'id' | 'date'>) => {
    const newDoc: StudentDocument = { ...docObj, id: 'd' + Math.random().toString(), date: new Date().toISOString() };
    setState(prev => ({ ...prev, documents: [...prev.documents, newDoc] }));
  };

  return (
    <AppContext.Provider value={{ 
      ...state, login, resetPassword, logout, registerAdmin, addFeedback,
      addStudent, addTeacher, updateAttendance, updateMarks, updateSettings, uploadDocument,
      sendOTP, verifyOTP,
      isLoading 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppStore = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore must be used within an AppProvider');
  return context;
};
