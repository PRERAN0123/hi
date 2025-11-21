import { useState } from 'react'
import { 
  Shield, Users, Activity, Settings, LogOut, BarChart, 
  UserPlus, UserMinus, TrendingUp, AlertCircle, FileText 
} from 'lucide-react'
import './Dashboard.css'

const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [selectedUser, setSelectedUser] = useState(null)

  const systemStats = {
    totalUsers: 1248,
    activeUsers: 856,
    doctors: 45,
    patients: 1150,
    pharmacists: 53,
    todayConsultations: 124,
    todayPrescriptions: 98,
    systemUptime: '99.8%'
  }

  const users = [
    { id: 1, name: 'Dr. Sharma', role: 'doctor', status: 'Active', joined: 'Jan 2025', patients: 142 },
    { id: 2, name: 'Rahul Kumar', role: 'patient', status: 'Active', joined: 'Feb 2025', visits: 8 },
    { id: 3, name: 'Priya Singh', role: 'pharmacist', status: 'Active', joined: 'Mar 2025', prescriptions: 245 },
    { id: 4, name: 'Dr. Patel', role: 'doctor', status: 'Active', joined: 'Jan 2025', patients: 98 },
    { id: 5, name: 'Admin User', role: 'admin', status: 'Active', joined: 'Jan 2025', lastLogin: 'Today' },
  ]

  const recentActivities = [
    { time: '10 mins ago', action: 'New patient registration', user: 'Amit Kumar' },
    { time: '25 mins ago', action: 'Doctor approved', user: 'Dr. Verma' },
    { time: '1 hour ago', action: 'Prescription verified', user: 'Pharmacist Raj' },
    { time: '2 hours ago', action: 'Video consultation completed', user: 'Dr. Sharma & Patient' },
    { time: '3 hours ago', action: 'System backup completed', user: 'System' },
  ]

  const monthlyData = [
    { month: 'Jan', consultations: 520, prescriptions: 480, users: 1050 },
    { month: 'Feb', consultations: 680, prescriptions: 620, users: 1120 },
    { month: 'Mar', consultations: 750, prescriptions: 690, users: 1180 },
    { month: 'Apr', consultations: 820, prescriptions: 760, users: 1248 },
  ]

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Admin Portal</h2>
        <nav>
          <button onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'active' : ''}>
            <Shield /> Dashboard
          </button>
          <button onClick={() => setActiveTab('analytics')} className={activeTab === 'analytics' ? 'active' : ''}>
            <BarChart /> Analytics
          </button>
          <button onClick={() => setActiveTab('users')} className={activeTab === 'users' ? 'active' : ''}>
            <Users /> User Management
          </button>
          <button onClick={() => setActiveTab('activity')} className={activeTab === 'activity' ? 'active' : ''}>
            <Activity /> System Activity
          </button>
          <button onClick={() => setActiveTab('reports')} className={activeTab === 'reports' ? 'active' : ''}>
            <FileText /> Reports
          </button>
          <button onClick={() => setActiveTab('settings')} className={activeTab === 'settings' ? 'active' : ''}>
            <Settings /> System Settings
          </button>
        </nav>
        <button onClick={onLogout} className="logout-btn">
          <LogOut /> Logout
        </button>
      </div>

      <div className="main-content">
        <div className="header">
          <h1>Welcome, {user.name}</h1>
          <div className="user-info">
            <span>Admin Panel</span>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="content">
            <h2>System Overview</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <Users size={32} />
                <h3>Total Users</h3>
                <p className="stat-number">{systemStats.totalUsers}</p>
                <span className="stat-trend positive">+15 this week</span>
              </div>
              <div className="stat-card">
                <Activity size={32} />
                <h3>Active Users</h3>
                <p className="stat-number">{systemStats.activeUsers}</p>
                <span className="stat-trend">{((systemStats.activeUsers/systemStats.totalUsers)*100).toFixed(1)}% online</span>
              </div>
              <div className="stat-card">
                <BarChart size={32} />
                <h3>Today's Consultations</h3>
                <p className="stat-number">{systemStats.todayConsultations}</p>
                <span className="stat-trend positive">+8% vs yesterday</span>
              </div>
              <div className="stat-card">
                <FileText size={32} />
                <h3>Prescriptions Issued</h3>
                <p className="stat-number">{systemStats.todayPrescriptions}</p>
                <span className="stat-trend positive">+12% vs yesterday</span>
              </div>
            </div>

            <div className="user-breakdown">
              <h3>User Distribution</h3>
              <div className="breakdown-grid">
                <div className="breakdown-item">
                  <span className="breakdown-label">Doctors</span>
                  <div className="breakdown-bar">
                    <div className="bar-fill" style={{width: `${(systemStats.doctors/systemStats.totalUsers)*100}%`, backgroundColor: '#667eea'}}></div>
                  </div>
                  <span className="breakdown-value">{systemStats.doctors}</span>
                </div>
                <div className="breakdown-item">
                  <span className="breakdown-label">Patients</span>
                  <div className="breakdown-bar">
                    <div className="bar-fill" style={{width: `${(systemStats.patients/systemStats.totalUsers)*100}%`, backgroundColor: '#48bb78'}}></div>
                  </div>
                  <span className="breakdown-value">{systemStats.patients}</span>
                </div>
                <div className="breakdown-item">
                  <span className="breakdown-label">Pharmacists</span>
                  <div className="breakdown-bar">
                    <div className="bar-fill" style={{width: `${(systemStats.pharmacists/systemStats.totalUsers)*100}%`, backgroundColor: '#f6ad55'}}></div>
                  </div>
                  <span className="breakdown-value">{systemStats.pharmacists}</span>
                </div>
              </div>
            </div>

            <div className="recent-activity">
              <h3>Recent System Activity</h3>
              <div className="activity-list">
                {recentActivities.map((activity, idx) => (
                  <div key={idx} className="activity-item">
                    <div>
                      <strong>{activity.action}</strong>
                      <span>{activity.user}</span>
                    </div>
                    <span className="time">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="content">
            <h2>Analytics & Insights</h2>
            
            <div className="analytics-section">
              <h3>Monthly Trends</h3>
              <div className="chart-container">
                <div className="bar-chart">
                  {monthlyData.map((data, idx) => (
                    <div key={idx} className="chart-column">
                      <div className="bars-group">
                        <div 
                          className="bar consultations" 
                          style={{height: `${(data.consultations/1000)*100}%`}}
                          title={`Consultations: ${data.consultations}`}
                        ></div>
                        <div 
                          className="bar prescriptions" 
                          style={{height: `${(data.prescriptions/1000)*100}%`}}
                          title={`Prescriptions: ${data.prescriptions}`}
                        ></div>
                        <div 
                          className="bar users" 
                          style={{height: `${(data.users/1300)*100}%`}}
                          title={`Users: ${data.users}`}
                        ></div>
                      </div>
                      <span className="chart-label">{data.month}</span>
                    </div>
                  ))}
                </div>
                <div className="chart-legend">
                  <div className="legend-item">
                    <span className="legend-color consultations"></span>
                    <span>Consultations</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-color prescriptions"></span>
                    <span>Prescriptions</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-color users"></span>
                    <span>Users</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="metrics-grid">
              <div className="metric-card">
                <h4>Average Response Time</h4>
                <p className="metric-value">2.3 mins</p>
                <TrendingUp className="metric-icon positive" />
                <span className="metric-change positive">-0.5 mins from last month</span>
              </div>
              <div className="metric-card">
                <h4>Patient Satisfaction</h4>
                <p className="metric-value">4.8/5.0</p>
                <TrendingUp className="metric-icon positive" />
                <span className="metric-change positive">+0.2 from last month</span>
              </div>
              <div className="metric-card">
                <h4>System Uptime</h4>
                <p className="metric-value">{systemStats.systemUptime}</p>
                <TrendingUp className="metric-icon positive" />
                <span className="metric-change">Excellent</span>
              </div>
            </div>

            <div className="health-analytics">
              <h3>Health Analytics Overview</h3>
              <div className="health-stats-grid">
                <div className="health-stat">
                  <h4>Most Common Conditions</h4>
                  <ul>
                    <li>Common Cold - 28%</li>
                    <li>Seasonal Allergies - 18%</li>
                    <li>Hypertension - 15%</li>
                    <li>Diabetes Management - 12%</li>
                    <li>Others - 27%</li>
                  </ul>
                </div>
                <div className="health-stat">
                  <h4>Peak Consultation Hours</h4>
                  <ul>
                    <li>10:00 AM - 12:00 PM - 35%</li>
                    <li>2:00 PM - 4:00 PM - 28%</li>
                    <li>4:00 PM - 6:00 PM - 22%</li>
                    <li>8:00 AM - 10:00 AM - 15%</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="content">
            <h2>User Management</h2>
            <div className="user-actions">
              <button className="btn-success">
                <UserPlus /> Add New User
              </button>
              <input 
                type="search" 
                placeholder="Search users..."
                style={{padding: '10px', borderRadius: '5px', border: '1px solid #ddd', marginLeft: '10px'}}
              />
            </div>

            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Stats</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>
                        <span className={`role-badge ${user.role}`}>
                          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                        </span>
                      </td>
                      <td>
                        <span className={`status-dot ${user.status.toLowerCase()}`}></span>
                        {user.status}
                      </td>
                      <td>{user.joined}</td>
                      <td>
                        {user.patients && `${user.patients} patients`}
                        {user.visits && `${user.visits} visits`}
                        {user.prescriptions && `${user.prescriptions} prescriptions`}
                        {user.lastLogin && `Last: ${user.lastLogin}`}
                      </td>
                      <td>
                        <button className="btn-small" onClick={() => setSelectedUser(user)}>
                          View
                        </button>
                        <button className="btn-small btn-warning">Edit</button>
                        <button className="btn-small btn-danger">
                          <UserMinus size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedUser && (
              <div className="user-detail-modal" onClick={() => setSelectedUser(null)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h3>User Details: {selectedUser.name}</h3>
                  <p><strong>Role:</strong> {selectedUser.role}</p>
                  <p><strong>Status:</strong> {selectedUser.status}</p>
                  <p><strong>Joined:</strong> {selectedUser.joined}</p>
                  <button onClick={() => setSelectedUser(null)}>Close</button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="content">
            <h2>System Activity Log</h2>
            <div className="activity-filters">
              <select style={{padding: '10px', borderRadius: '5px', border: '1px solid #ddd'}}>
                <option>All Activities</option>
                <option>User Actions</option>
                <option>System Events</option>
                <option>Security Events</option>
              </select>
              <input 
                type="date"
                style={{padding: '10px', borderRadius: '5px', border: '1px solid #ddd', marginLeft: '10px'}}
              />
            </div>

            <div className="activity-timeline">
              {recentActivities.map((activity, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-time">{activity.time}</div>
                    <div className="timeline-action">{activity.action}</div>
                    <div className="timeline-user">{activity.user}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="content">
            <h2>System Reports</h2>
            <div className="reports-grid">
              <div className="report-card">
                <FileText size={32} />
                <h4>User Activity Report</h4>
                <p>Comprehensive user engagement metrics</p>
                <button className="btn-primary">Generate Report</button>
              </div>
              <div className="report-card">
                <BarChart size={32} />
                <h4>Financial Report</h4>
                <p>Revenue and transaction analysis</p>
                <button className="btn-primary">Generate Report</button>
              </div>
              <div className="report-card">
                <Activity size={32} />
                <h4>Health Analytics Report</h4>
                <p>Medical statistics and trends</p>
                <button className="btn-primary">Generate Report</button>
              </div>
              <div className="report-card">
                <AlertCircle size={32} />
                <h4>Security Audit Report</h4>
                <p>System security and compliance</p>
                <button className="btn-primary">Generate Report</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="content">
            <h2>System Settings</h2>
            <div className="settings-sections">
              <div className="settings-section">
                <h3>General Settings</h3>
                <div className="setting-item">
                  <label>System Name</label>
                  <input type="text" defaultValue="SwasthyaBhandhu" />
                </div>
                <div className="setting-item">
                  <label>Maintenance Mode</label>
                  <label className="toggle">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              <div className="settings-section">
                <h3>Security Settings</h3>
                <div className="setting-item">
                  <label>Two-Factor Authentication</label>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <label>Session Timeout (minutes)</label>
                  <input type="number" defaultValue="30" />
                </div>
              </div>

              <div className="settings-section">
                <h3>Notification Settings</h3>
                <div className="setting-item">
                  <label>Email Notifications</label>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <label>SMS Alerts</label>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              <button className="btn-success" style={{marginTop: '20px'}}>
                Save Settings
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
