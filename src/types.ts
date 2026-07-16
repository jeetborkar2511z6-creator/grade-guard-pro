export type Role = 'STUDENT' | 'TEACHER' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  createdAt?: string;
  lastLoginAt?: string;
}

export interface Admin extends User {
  role: 'ADMIN';
  collegeName: string;
  collegeBranch: string;
  collegePhone: string;
  collegeEmail: string;
  universityAffiliation: string;
  address?: string;
  // Extended fields from registration
  collegeCode?: string;
  collegeCity?: string;
  collegeState?: string;
  collegePin?: string;
  collegeAltPhone?: string;
  collegeWebsite?: string;
  academicYear?: string;
  accreditationDetails?: string;
  departments?: string;
  adminId?: string;
  adminPosition?: string;
  gender?: string;
  dob?: string;
  adminMobile?: string;
  emergencyContact?: string;
  adminAddress?: string;
  
  // Document URLs
  logoUrl?: string;
  documents?: {
    approvalCertificate?: string;
    identityProof?: string;
    govtRegistration?: string;
    adminIdentityCard?: string;
    digitalSignature?: string;
  };

  approvalStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface Student extends User {
  role: 'STUDENT';
  enrollmentNo: string;
  examNo: string;
  abcId: string;
  fatherName: string;
  motherName: string;
  semester: number;
  department: string;
  attendance: number; // percentage
  cgpa: number;
}

export interface SubjectMarks {
  subjectId: string;
  subjectName: string;
  internal: number; // out of 30
  practical: number; // out of 20
  project: number; // out of 50
  theory: number; // out of 100
  total: number; // dynamically calculated
  grade: string;
}

export interface Teacher extends User {
  role: 'TEACHER';
  department: string;
  subjects: string[];
  rating: number; // out of 5
}

export interface Feedback {
  id: string;
  studentId: string;
  teacherId: string;
  rating: number;
  comments: string;
  date: string;
}

export interface Notification {
  id: string;
  userId: string; // 'ALL' or specific ID
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface Syllabus {
  semester: number;
  department: string;
  subjects: { name: string; credits: number; topics: string[] }[];
}

export interface StudentDocument {
  id: string;
  studentId: string;
  name: string;
  url: string;
  uploadedBy: string;
  date: string;
}

export interface SystemSettings {
  allowTeacherEdit: boolean;
  currentSemester: number;
  maintenanceMode: boolean;
}

// Global App State for mocking DB
export interface AppState {
  currentUser: User | null;
  admins: Admin[];
  students: Student[];
  teachers: Teacher[];
  marks: Record<string, Record<number, SubjectMarks[]>>; // studentId -> semester -> marks
  feedbacks: Feedback[];
  notifications: Notification[];
  documents: StudentDocument[];
  syllabus: Syllabus[];
  settings: SystemSettings;
}
