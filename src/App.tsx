import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './store';

import Welcome from './pages/Welcome';
import Login from './pages/Login';
import AdminRegister from './pages/AdminRegister';
import DashboardLayout from './layouts/DashboardLayout';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import TeacherDashboard from './pages/dashboard/TeacherDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import MarksheetView from './pages/dashboard/MarksheetView';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register-admin" element={<AdminRegister />} />
          
          <Route path="/dashboard" element={<DashboardLayout />}>
            {/* Fallback redirect */}
            <Route index element={<Navigate to="/login" replace />} />
            
            {/* Specific Roles */}
            <Route path="student" element={<StudentDashboard />} />
            <Route path="teacher" element={<TeacherDashboard />} />
            <Route path="admin" element={<AdminDashboard />} />
            
            {/* Common/Shared Routes inside dashboard */}
            <Route path="marksheet" element={<MarksheetView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
