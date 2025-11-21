import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import DoctorDashboard from './components/DoctorDashboard'
import PatientDashboard from './components/PatientDashboard'
import PharmacistDashboard from './components/PharmacistDashboard'
import AdminDashboard from './components/AdminDashboard'
import GoogleTranslate from './components/GoogleTranslate'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [isEmergencyMode, setIsEmergencyMode] = useState(false)

  useEffect(() => {
    // Load Google Translate Script
    const script = document.createElement('script')
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
    script.async = true
    document.body.appendChild(script)

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        { pageLanguage: 'en' },
        'google_translate_element'
      )
    }

    // Check for saved user
    const savedUser = localStorage.getItem('swasthyabhandhu_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('swasthyabhandhu_user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('swasthyabhandhu_user')
  }

  const toggleEmergencyMode = () => {
    setIsEmergencyMode(!isEmergencyMode)
  }

  return (
    <Router>
      <div className={`app ${isEmergencyMode ? 'emergency-mode' : ''}`}>
        <GoogleTranslate />
        
        {user && (
          <button 
            className="emergency-btn"
            onClick={toggleEmergencyMode}
            style={{
              position: 'fixed',
              top: '10px',
              right: '150px',
              zIndex: 1000,
              backgroundColor: isEmergencyMode ? '#dc2626' : '#ef4444',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold',
              animation: isEmergencyMode ? 'pulse 1s infinite' : 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
            }}
          >
            {isEmergencyMode ? '🚨 EMERGENCY MODE' : '🆘 Emergency'}
          </button>
        )}

        <Routes>
          <Route 
            path="/" 
            element={!user ? <Login onLogin={handleLogin} /> : <Navigate to={`/${user.role}`} />} 
          />
          <Route 
            path="/doctor" 
            element={user?.role === 'doctor' ? 
              <DoctorDashboard user={user} onLogout={handleLogout} isEmergency={isEmergencyMode} /> : 
              <Navigate to="/" />} 
          />
          <Route 
            path="/patient" 
            element={user?.role === 'patient' ? 
              <PatientDashboard user={user} onLogout={handleLogout} isEmergency={isEmergencyMode} /> : 
              <Navigate to="/" />} 
          />
          <Route 
            path="/pharmacist" 
            element={user?.role === 'pharmacist' ? 
              <PharmacistDashboard user={user} onLogout={handleLogout} isEmergency={isEmergencyMode} /> : 
              <Navigate to="/" />} 
          />
          <Route 
            path="/admin" 
            element={user?.role === 'admin' ? 
              <AdminDashboard user={user} onLogout={handleLogout} /> : 
              <Navigate to="/" />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
