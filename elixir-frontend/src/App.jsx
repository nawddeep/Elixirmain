import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Pages
import Gateway from './pages/Gateway'
import InstitutePage from './pages/InstitutePage'
import SchoolPage from './pages/SchoolPage'
import NotFound from './pages/NotFound'

// Admin Pages
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
import InquiriesList from './pages/admin/Inquiries/InquiriesList'

// Components
import ProtectedRoute from './components/common/ProtectedRoute'

function App() {
  useEffect(() => {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100,
    })
  }, [])

  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Gateway />} />
        <Route path="/institute" element={<InstitutePage />} />
        <Route path="/school" element={<SchoolPage />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/inquiries" element={
          <ProtectedRoute>
            <InquiriesList />
          </ProtectedRoute>
        } />
        
        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App