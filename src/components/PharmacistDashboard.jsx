import { useState } from 'react'
import { 
  ShoppingBag, LogOut, FileText, CheckCircle, XCircle, 
  AlertTriangle, Package, Users, BarChart, QrCode 
} from 'lucide-react'
import './Dashboard.css'

const PharmacistDashboard = ({ user, onLogout, isEmergency }) => {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [scannedPrescription, setScannedPrescription] = useState(null)
  const [verificationResult, setVerificationResult] = useState(null)

  const verifyPrescription = (prescriptionId) => {
    // Simulate prescription verification
    setTimeout(() => {
      setVerificationResult({
        valid: true,
        prescriptionId,
        doctor: 'Dr. Sharma',
        patient: 'Rahul Kumar',
        date: 'Nov 15, 2025',
        medications: [
          { name: 'Paracetamol 500mg', quantity: '30 tablets', dosage: '3 times daily' },
          { name: 'Vitamin C 1000mg', quantity: '15 tablets', dosage: 'Once daily' }
        ],
        tamperProof: true,
        digitalSignature: 'Verified ✓'
      })
    }, 1000)
  }

  const prescriptions = [
    { 
      id: 'RX001', 
      patient: 'Rahul Kumar', 
      doctor: 'Dr. Sharma', 
      status: 'Pending',
      date: 'Nov 21, 2025',
      items: 2
    },
    { 
      id: 'RX002', 
      patient: 'Priya Singh', 
      doctor: 'Dr. Patel', 
      status: 'Dispensed',
      date: 'Nov 20, 2025',
      items: 1
    },
    { 
      id: 'RX003', 
      patient: 'Amit Patel', 
      doctor: 'Dr. Sharma', 
      status: 'Verified',
      date: 'Nov 21, 2025',
      items: 3
    },
  ]

  const inventory = [
    { name: 'Paracetamol 500mg', stock: 500, reorderLevel: 100, status: 'Good' },
    { name: 'Amoxicillin 250mg', stock: 80, reorderLevel: 100, status: 'Low' },
    { name: 'Vitamin C 1000mg', stock: 200, reorderLevel: 50, status: 'Good' },
    { name: 'Ibuprofen 400mg', stock: 30, reorderLevel: 100, status: 'Critical' },
  ]

  return (
    <div className={`dashboard ${isEmergency ? 'emergency' : ''}`}>
      <div className="sidebar">
        <h2>Pharmacist Portal</h2>
        <nav>
          <button onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'active' : ''}>
            <ShoppingBag /> Dashboard
          </button>
          <button onClick={() => setActiveTab('prescriptions')} className={activeTab === 'prescriptions' ? 'active' : ''}>
            <FileText /> Prescriptions
          </button>
          <button onClick={() => setActiveTab('verify')} className={activeTab === 'verify' ? 'active' : ''}>
            <QrCode /> Verify E-Prescription
          </button>
          <button onClick={() => setActiveTab('inventory')} className={activeTab === 'inventory' ? 'active' : ''}>
            <Package /> Inventory
          </button>
          <button onClick={() => setActiveTab('patients')} className={activeTab === 'patients' ? 'active' : ''}>
            <Users /> Patients
          </button>
          <button onClick={() => setActiveTab('reports')} className={activeTab === 'reports' ? 'active' : ''}>
            <BarChart /> Reports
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
            <span>🆔 Pharmacist ID: {user.healthId}</span>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="content">
            <div className="stats-grid">
              <div className="stat-card">
                <FileText size={32} />
                <h3>Pending Prescriptions</h3>
                <p className="stat-number">5</p>
              </div>
              <div className="stat-card">
                <CheckCircle size={32} />
                <h3>Dispensed Today</h3>
                <p className="stat-number">12</p>
              </div>
              <div className="stat-card">
                <Package size={32} />
                <h3>Low Stock Items</h3>
                <p className="stat-number warning">3</p>
              </div>
              <div className="stat-card">
                <Users size={32} />
                <h3>Patients Served</h3>
                <p className="stat-number">48</p>
              </div>
            </div>

            <div className="recent-activity">
              <h3>Recent Prescriptions</h3>
              <div className="activity-list">
                {prescriptions.slice(0, 3).map(rx => (
                  <div key={rx.id} className="activity-item">
                    <div>
                      <strong>{rx.patient}</strong>
                      <span>RX: {rx.id} | Dr. {rx.doctor}</span>
                    </div>
                    <span className={`status ${rx.status.toLowerCase()}`}>
                      {rx.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="alerts-section">
              <h3>Inventory Alerts</h3>
              <div className="alerts-list">
                <div className="alert-item critical">
                  <AlertTriangle size={20} />
                  <span>Ibuprofen 400mg - Critical stock level (30 units)</span>
                  <button className="btn-small">Reorder</button>
                </div>
                <div className="alert-item warning">
                  <AlertTriangle size={20} />
                  <span>Amoxicillin 250mg - Low stock (80 units)</span>
                  <button className="btn-small">Reorder</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="content">
            <h2>Prescription Management</h2>
            <div className="prescriptions-list">
              {prescriptions.map(rx => (
                <div key={rx.id} className="prescription-card">
                  <div className="rx-header">
                    <h4>RX: {rx.id}</h4>
                    <span className={`badge ${rx.status.toLowerCase()}`}>
                      {rx.status}
                    </span>
                  </div>
                  <div className="rx-details">
                    <p><strong>Patient:</strong> {rx.patient}</p>
                    <p><strong>Doctor:</strong> {rx.doctor}</p>
                    <p><strong>Date:</strong> {rx.date}</p>
                    <p><strong>Items:</strong> {rx.items} medication(s)</p>
                  </div>
                  <div className="rx-actions">
                    {rx.status === 'Pending' && (
                      <>
                        <button className="btn-primary">View Details</button>
                        <button className="btn-success" onClick={() => verifyPrescription(rx.id)}>
                          Verify & Process
                        </button>
                      </>
                    )}
                    {rx.status === 'Verified' && (
                      <button className="btn-success">Dispense Medication</button>
                    )}
                    {rx.status === 'Dispensed' && (
                      <button className="btn-primary">View Receipt</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'verify' && (
          <div className="content">
            <h2>Verify E-Prescription</h2>
            <div className="verification-section">
              <div className="verify-input">
                <QrCode size={48} />
                <h3>Scan QR Code or Enter Prescription ID</h3>
                <input 
                  type="text" 
                  placeholder="Enter Prescription ID (e.g., RX001)"
                  onChange={(e) => setScannedPrescription(e.target.value)}
                />
                <button 
                  className="btn-primary"
                  onClick={() => verifyPrescription(scannedPrescription)}
                >
                  Verify Prescription
                </button>
                <button className="btn-success" style={{marginTop: '10px'}}>
                  <QrCode /> Scan QR Code
                </button>
              </div>

              {verificationResult && (
                <div className="verification-result">
                  {verificationResult.valid ? (
                    <>
                      <div className="result-header success">
                        <CheckCircle size={48} />
                        <h3>Prescription Verified</h3>
                      </div>
                      <div className="result-details">
                        <p><strong>Prescription ID:</strong> {verificationResult.prescriptionId}</p>
                        <p><strong>Patient:</strong> {verificationResult.patient}</p>
                        <p><strong>Doctor:</strong> {verificationResult.doctor}</p>
                        <p><strong>Date:</strong> {verificationResult.date}</p>
                        <p><strong>Digital Signature:</strong> {verificationResult.digitalSignature}</p>
                        <p><strong>Tamper-Proof Status:</strong> 
                          {verificationResult.tamperProof ? ' Verified' : ' Failed'}
                        </p>
                        <div className="medications-list">
                          <h4>Prescribed Medications:</h4>
                          {verificationResult.medications.map((med, idx) => (
                            <div key={idx} className="medication-item">
                              <p><strong>{med.name}</strong></p>
                              <p>Quantity: {med.quantity}</p>
                              <p>Dosage: {med.dosage}</p>
                            </div>
                          ))}
                        </div>
                        <button className="btn-success" style={{marginTop: '20px'}}>
                          Proceed to Dispense
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="result-header error">
                      <XCircle size={48} />
                      <h3>Verification Failed</h3>
                      <p>This prescription could not be verified. Please contact the prescribing doctor.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="content">
            <h2>Inventory Management</h2>
            <button className="btn-success" style={{marginBottom: '20px'}}>
              <Package /> Add New Item
            </button>
            <div className="inventory-table">
              <table>
                <thead>
                  <tr>
                    <th>Medication</th>
                    <th>Current Stock</th>
                    <th>Reorder Level</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>{item.stock}</td>
                      <td>{item.reorderLevel}</td>
                      <td>
                        <span className={`badge ${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn-small">Update</button>
                        {item.status !== 'Good' && (
                          <button className="btn-small btn-warning">Reorder</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="content">
            <h2>Patient Medication History</h2>
            <div className="patients-grid">
              <div className="patient-card">
                <h4>Rahul Kumar</h4>
                <p>Health ID: SBXYZ123</p>
                <p>Last Visit: Nov 21, 2025</p>
                <p>Total Prescriptions: 5</p>
                <button className="btn-primary">View History</button>
              </div>
              <div className="patient-card">
                <h4>Priya Singh</h4>
                <p>Health ID: SBABC456</p>
                <p>Last Visit: Nov 20, 2025</p>
                <p>Total Prescriptions: 3</p>
                <button className="btn-primary">View History</button>
              </div>
              <div className="patient-card">
                <h4>Amit Patel</h4>
                <p>Health ID: SBDEF789</p>
                <p>Last Visit: Nov 18, 2025</p>
                <p>Total Prescriptions: 8</p>
                <button className="btn-primary">View History</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="content">
            <h2>Reports & Analytics</h2>
            <div className="reports-grid">
              <div className="report-card">
                <h4>Daily Sales Report</h4>
                <p>Total Sales: ₹15,240</p>
                <p>Transactions: 24</p>
                <p>Average Transaction: ₹635</p>
                <button className="btn-primary">View Details</button>
              </div>
              <div className="report-card">
                <h4>Monthly Performance</h4>
                <p>Total Sales: ₹3,45,000</p>
                <p>Prescriptions: 280</p>
                <p>Growth: +12%</p>
                <button className="btn-primary">View Report</button>
              </div>
              <div className="report-card">
                <h4>Inventory Turnover</h4>
                <p>Fast Moving: 15 items</p>
                <p>Slow Moving: 5 items</p>
                <p>Expired: 0 items</p>
                <button className="btn-primary">View Analysis</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PharmacistDashboard
