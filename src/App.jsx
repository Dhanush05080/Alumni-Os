
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import GuidedTour from './components/GuidedTour';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import FindMentors from './pages/FindMentors';
import CareerHeatmap from './pages/CareerHeatmap';
import AlumniDashboard from './pages/AlumniDashboard';
import PostOpportunity from './pages/PostOpportunity';
import KnowledgeBase from './pages/KnowledgeBase';
import AdminDashboard from './pages/AdminDashboard';
import AdminAchievements from './pages/AdminAchievements';
import AdminReports from './pages/AdminReports';
import Opportunities from './pages/Opportunities';
import MySessions from './pages/MySessions';
import AlumniProfile from './pages/AlumniProfile';

// A simple PrivateRoute component for testing the redirect
const PrivateRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Role specific dashboards */}
      <Route path="/student-dashboard" element={
        <PrivateRoute role="student">
          <StudentDashboard />
        </PrivateRoute>
      } />
      
      <Route path="/find-mentors" element={
        <PrivateRoute role="student">
          <FindMentors />
        </PrivateRoute>
      } />

      <Route path="/opportunities" element={
        <PrivateRoute role="student">
          <Opportunities />
        </PrivateRoute>
      } />
      
      <Route path="/career-paths" element={
        <PrivateRoute role="student">
          <CareerHeatmap />
        </PrivateRoute>
      } />
      
      <Route path="/alumni-dashboard" element={
        <PrivateRoute role="alumni">
          <AlumniDashboard />
        </PrivateRoute>
      } />

      <Route path="/post-opportunity" element={
        <PrivateRoute role="alumni">
          <PostOpportunity />
        </PrivateRoute>
      } />
      
      <Route path="/knowledge-base" element={
        <PrivateRoute>
          <KnowledgeBase />
        </PrivateRoute>
      } />

      <Route path="/my-sessions" element={
        <PrivateRoute>
          <MySessions />
        </PrivateRoute>
      } />

      <Route path="/profile/:alumniId" element={
        <PrivateRoute>
          <AlumniProfile />
        </PrivateRoute>
      } />
      
      <Route path="/admin-dashboard" element={
        <PrivateRoute role="admin">
          <AdminDashboard />
        </PrivateRoute>
      } />

      <Route path="/admin-achievements" element={
        <PrivateRoute role="admin">
          <AdminAchievements />
        </PrivateRoute>
      } />

      <Route path="/admin-reports" element={
        <PrivateRoute role="admin">
          <AdminReports />
        </PrivateRoute>
      } />
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <BrowserRouter>
          <AppRoutes />
          <GuidedTour />
        </BrowserRouter>
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;
