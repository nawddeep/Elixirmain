import React, { Suspense, lazy, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { HelmetProvider } from 'react-helmet-async'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Configuration
import { queryClient } from './config/queryClient'

// Components
import ErrorBoundary from './components/common/ErrorBoundary'
import SEO, { seoConfigs } from './components/common/SEO'
import ProtectedRoute from './components/common/ProtectedRoute'

// Utils
import { performanceMonitor } from './utils/performance'

// Styles
import './styles/index.css'

// Lazy load components for code splitting and performance
const Gateway = lazy(() => import('./pages/Gateway'))
const InstitutePage = lazy(() => import('./pages/InstitutePage'))
const SchoolPage = lazy(() => import('./pages/SchoolPage'))
const AdminLogin = lazy(() => import('./pages/admin/Login'))
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'))
const InquiriesList = lazy(() => import('./pages/admin/Inquiries/InquiriesList'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Enhanced loading component with better UX
const LoadingSpinner: React.FC = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <div className="relative">
        <div className="spinner mx-auto mb-4"></div>
        <div className="absolute inset-0 animate-ping">
          <div className="spinner opacity-20"></div>
        </div>
      </div>
      <p className="text-gray-600 text-lg animate-pulse">Loading...</p>
      <div className="mt-4 w-32 h-1 bg-gray-200 rounded-full mx-auto overflow-hidden">
        <div className="h-full bg-primary-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  </div>
)

// Route-specific loading components
const RouteLoadingSpinner: React.FC<{ routeName: string }> = ({ routeName }) => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <div className="spinner mx-auto mb-4"></div>
      <p className="text-gray-600 text-lg">Loading {routeName}...</p>
    </div>
  </div>
)

// Error fallback for route-level errors
const RouteErrorFallback: React.FC<{ error: Error; resetErrorBoundary: () => void }> = ({ 
  error, 
  resetErrorBoundary 
}) => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Error</h2>
      <p className="text-gray-600 mb-6">
        Sorry, there was an error loading this page.
      </p>
      <button
        onClick={resetErrorBoundary}
        className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
      >
        Try Again
      </button>
    </div>
  </div>
)

const App: React.FC = () => {
  useEffect(() => {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100,
      disable: window.innerWidth < 768, // Disable on mobile for performance
    })

    // Initialize performance monitoring
    performanceMonitor.trackPageLoad()

    // Cleanup function
    return () => {
      AOS.refresh()
    }
  }, [])

  // Handle global errors
  const handleGlobalError = (error: Error, errorInfo: React.ErrorInfo) => {
    console.error('Global error caught by App ErrorBoundary:', error, errorInfo)
    
    // Track error in performance monitoring
    performanceMonitor.trackCustomMetric('app_error', 1, `error-${Date.now()}`)
  }

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary onError={handleGlobalError}>
          <div className="App">
            {/* Global SEO */}
            <SEO {...seoConfigs.home} />
            
            <Routes>
              {/* Public Routes */}
              <Route 
                path="/" 
                element={
                  <ErrorBoundary fallback={RouteErrorFallback}>
                    <Suspense fallback={<RouteLoadingSpinner routeName="Gateway" />}>
                      <Gateway />
                    </Suspense>
                  </ErrorBoundary>
                } 
              />
              
              <Route 
                path="/institute" 
                element={
                  <ErrorBoundary fallback={RouteErrorFallback}>
                    <Suspense fallback={<RouteLoadingSpinner routeName="Institute" />}>
                      <InstitutePage />
                    </Suspense>
                  </ErrorBoundary>
                } 
              />
              
              <Route 
                path="/school" 
                element={
                  <ErrorBoundary fallback={RouteErrorFallback}>
                    <Suspense fallback={<RouteLoadingSpinner routeName="School" />}>
                      <SchoolPage />
                    </Suspense>
                  </ErrorBoundary>
                } 
              />
              
              {/* Admin Routes */}
              <Route 
                path="/admin/login" 
                element={
                  <ErrorBoundary fallback={RouteErrorFallback}>
                    <Suspense fallback={<RouteLoadingSpinner routeName="Admin Login" />}>
                      <AdminLogin />
                    </Suspense>
                  </ErrorBoundary>
                } 
              />
              
              <Route 
                path="/admin" 
                element={
                  <ErrorBoundary fallback={RouteErrorFallback}>
                    <ProtectedRoute>
                      <Suspense fallback={<RouteLoadingSpinner routeName="Dashboard" />}>
                        <AdminDashboard />
                      </Suspense>
                    </ProtectedRoute>
                  </ErrorBoundary>
                } 
              />
              
              <Route 
                path="/admin/inquiries" 
                element={
                  <ErrorBoundary fallback={RouteErrorFallback}>
                    <ProtectedRoute>
                      <Suspense fallback={<RouteLoadingSpinner routeName="Inquiries" />}>
                        <InquiriesList />
                      </Suspense>
                    </ProtectedRoute>
                  </ErrorBoundary>
                } 
              />
              
              {/* 404 Route */}
              <Route 
                path="*" 
                element={
                  <ErrorBoundary fallback={RouteErrorFallback}>
                    <Suspense fallback={<LoadingSpinner />}>
                      <NotFound />
                    </Suspense>
                  </ErrorBoundary>
                } 
              />
            </Routes>
          </div>
        </ErrorBoundary>
        
        {/* React Query DevTools - only in development */}
        {process.env.NODE_ENV === 'development' && (
          <ReactQueryDevtools 
            initialIsOpen={false} 
            position="bottom-right"
            toggleButtonProps={{
              style: {
                marginLeft: '5px',
                transform: 'scale(0.8)',
                transformOrigin: 'bottom right',
              }
            }}
          />
        )}
      </QueryClientProvider>
    </HelmetProvider>
  )
}

export default App