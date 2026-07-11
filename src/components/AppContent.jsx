import { Routes, Route, Navigate,useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Navbar from './Navbar'
import Footer from './Footer'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import { trackVisit } from '../utils/tracker'
import { useEffect } from 'react'
import FloatingBar from './FloatingBar'


function ProtectedRoute({ children }) {
  const { token } = useSelector(s => s.auth)
  return token ? children : <Navigate to="/login" replace />
}

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    trackVisit();
  }, [location.pathname]);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <div
              style={{
                minHeight: "60vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "16px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "64px",
                  fontWeight: "800",
                  color: "var(--bg3)",
                }}
              >
                404
              </div>

              <div style={{ fontSize: "16px", color: "var(--text3)" }}>
                Page not found
              </div>

              <a href="/" className="btn btn-primary">
                ← Go home
              </a>
            </div>
          }
        />
      </Routes>

      <Footer />
      <FloatingBar />
    </>
  );
}

export default AppContent