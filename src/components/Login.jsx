import { useState } from 'react'
import { User, Lock, UserCog, Stethoscope, ShoppingBag, Shield } from 'lucide-react'
import './Login.css'

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '', role: 'patient' })

  // Static user database
  const users = {
    'doctor@sb.com': { password: 'doctor123', role: 'doctor', name: 'Dr. Sharma' },
    'patient@sb.com': { password: 'patient123', role: 'patient', name: 'Rahul Kumar' },
    'pharmacist@sb.com': { password: 'pharma123', role: 'pharmacist', name: 'Priya Singh' },
    'admin@sb.com': { password: 'admin123', role: 'admin', name: 'Admin User' }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = users[credentials.username]
    
    if (user && user.password === credentials.password && user.role === credentials.role) {
      onLogin({
        username: credentials.username,
        name: user.name,
        role: user.role,
        healthId: 'SB' + Math.random().toString(36).substr(2, 9).toUpperCase()
      })
    } else {
      alert('Invalid credentials! Try:\ndoctor@sb.com / doctor123\npatient@sb.com / patient123\npharmacist@sb.com / pharma123\nadmin@sb.com / admin123')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>SwasthyaBhandhu</h1>
          <p>Healthcare Platform for All</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              <User size={18} />
              Username
            </label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              placeholder="Enter username"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <Lock size={18} />
              Password
            </label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              placeholder="Enter password"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <UserCog size={18} />
              Select Role
            </label>
            <select
              value={credentials.role}
              onChange={(e) => setCredentials({ ...credentials, role: e.target.value })}
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="pharmacist">Pharmacist</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="demo-credentials">
          <h4>Demo Credentials:</h4>
          <div className="cred-list">
            <div><Stethoscope size={14}/> Doctor: doctor@sb.com / doctor123</div>
            <div><User size={14}/> Patient: patient@sb.com / patient123</div>
            <div><ShoppingBag size={14}/> Pharmacist: pharmacist@sb.com / pharma123</div>
            <div><Shield size={14}/> Admin: admin@sb.com / admin123</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
