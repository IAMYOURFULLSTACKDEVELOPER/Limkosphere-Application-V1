import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import AuthSignIn from '../pages/AuthSignIn'
import AuthSignUp from '../pages/AuthSignUp'
import AuthLecturerSignIn from '../pages/AuthLecturerSignIn'
import AuthLecturerSignUp from '../pages/AuthLecturerSignUp'
import StudentShell from '../pages/student/StudentShell'
import AdminShell from '../pages/admin/AdminShell'
import LecturerShell from '../pages/lecturer/LecturerShell'

// Protected route component that checks authentication
function ProtectedRoute({ children, requiredRole = null }) {
  const { user, loading } = useApp()
  
  if (loading) {
    return <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      color: 'var(--text)',
      fontSize: '16px'
    }}>Loading...</div>
  }
  
  if (!user) {
    return <Navigate to="/auth/signin" replace />
  }
  
  if (requiredRole && user.role !== requiredRole) {
    // Redirect to appropriate route based on user role
    const roleRoutes = {
      admin: '/admin',
      lecturer: '/lecturer',
      student: '/student'
    }
    return <Navigate to={roleRoutes[user.role] || '/student'} replace />
  }
  
  return children
}

// Public route component that redirects authenticated users
function PublicRoute({ children }) {
  const { user, loading } = useApp()
  
  if (loading) {
    return <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      color: 'var(--text)',
      fontSize: '16px'
    }}>Loading...</div>
  }
  
  if (user) {
    // Redirect to appropriate dashboard based on role
    const roleRoutes = {
      admin: '/admin',
      lecturer: '/lecturer',
      student: '/student'
    }
    return <Navigate to={roleRoutes[user.role] || '/student'} replace />
  }
  
  return children
}

export default function SmartRouter() {
  return (
    <Routes>
      {/* Public auth routes */}
      <Route path="/auth" element={<Navigate to="/auth/signin" replace />} />
      <Route path="/auth/signin" element={
        <PublicRoute>
          <AuthSignIn 
            onSwitch={() => window.location.href = '/auth/signup'} 
            onLecturerAuth={() => window.location.href = '/auth/lecturer/signin'} 
          />
        </PublicRoute>
      } />
      <Route path="/auth/signup" element={
        <PublicRoute>
          <AuthSignUp onSwitch={() => window.location.href = '/auth/signin'} />
        </PublicRoute>
      } />
      <Route path="/auth/lecturer/signin" element={
        <PublicRoute>
          <AuthLecturerSignIn 
            onSwitch={() => window.location.href = '/auth/lecturer/signup'} 
            onBackToStudent={() => window.location.href = '/auth/signin'} 
          />
        </PublicRoute>
      } />
      <Route path="/auth/lecturer/signup" element={
        <PublicRoute>
          <AuthLecturerSignUp 
            onSwitch={() => window.location.href = '/auth/lecturer/signin'} 
            onBackToStudent={() => window.location.href = '/auth/signin'} 
          />
        </PublicRoute>
      } />

      {/* Protected role-based routes */}
      <Route path="/admin/*" element={
        <ProtectedRoute requiredRole="admin">
          <AdminShell />
        </ProtectedRoute>
      } />
      <Route path="/lecturer/*" element={
        <ProtectedRoute requiredRole="lecturer">
          <LecturerShell />
        </ProtectedRoute>
      } />
      <Route path="/student/*" element={
        <ProtectedRoute requiredRole="student">
          <StudentShell />
        </ProtectedRoute>
      } />

      {/* Default root redirect */}
      <Route path="/" element={<Navigate to="/auth/signin" replace />} />

      {/* Catch all route - redirect to auth */}
      <Route path="*" element={<Navigate to="/auth/signin" replace />} />
    </Routes>
  )
}
