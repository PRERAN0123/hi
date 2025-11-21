import { useState, useRef, useEffect } from 'react'
import { 
  Video, Mic, MicOff, VideoOff, PhoneOff, Calendar, Users, FileText, 
  Activity, LogOut, MessageSquare, ClipboardList, Shield, Play, Pause 
} from 'lucide-react'
import './Dashboard.css'

const DoctorDashboard = ({ user, onLogout, isEmergency }) => {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [inCall, setInCall] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [voiceNote, setVoiceNote] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [prescription, setPrescription] = useState('')
  const [aiSummary, setAiSummary] = useState('')
  
  const localVideoRef = useRef(null)
  const remoteVideoRef = useRef(null)

  const startVideoCall = async () => {
    setInCall(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream
      }
    } catch (err) {
      console.error('Error accessing media devices:', err)
    }
  }

  const endCall = () => {
    if (localVideoRef.current?.srcObject) {
      localVideoRef.current.srcObject.getTracks().forEach(track => track.stop())
    }
    setInCall(false)
  }

  const toggleMute = () => {
    if (localVideoRef.current?.srcObject) {
      localVideoRef.current.srcObject.getAudioTracks().forEach(track => {
        track.enabled = isMuted
      })
    }
    setIsMuted(!isMuted)
  }

  const toggleVideo = () => {
    if (localVideoRef.current?.srcObject) {
      localVideoRef.current.srcObject.getVideoTracks().forEach(track => {
        track.enabled = isVideoOff
      })
    }
    setIsVideoOff(!isVideoOff)
  }

  const generateAISummary = () => {
    // AI Voice Summary Simulation
    const summary = `AI-Generated Summary:

Patient: Rahul Kumar
Date: ${new Date().toLocaleDateString()}

Chief Complaint: ${voiceNote}

Clinical Notes:
- Patient reports symptoms for 3 days
- Vital signs: BP 120/80, Temp 98.6°F
- Recommended: Rest and medication

Sentiment Analysis: Patient appears concerned but cooperative

Follow-up: Schedule in 1 week`
    setAiSummary(summary)
  }

  const checkPrescriptionSafety = () => {
    // AI Prescription Safety Checker
    if (prescription.toLowerCase().includes('aspirin') && prescription.toLowerCase().includes('warfarin')) {
      alert('⚠️ AI Safety Alert: Aspirin + Warfarin interaction detected! Risk of bleeding.')
    } else {
      alert('✅ Prescription safety check passed. No major drug interactions detected.')
    }
  }

  const consultations = [
    { id: 1, patient: 'Rahul Kumar', time: '10:00 AM', status: 'Scheduled' },
    { id: 2, patient: 'Priya Singh', time: '11:30 AM', status: 'Completed' },
    { id: 3, patient: 'Amit Patel', time: '2:00 PM', status: 'In Progress' },
  ]

  return (
    <div className={`dashboard ${isEmergency ? 'emergency' : ''}`}>
      <div className="sidebar">
        <h2>Doctor Portal</h2>
        <nav>
          <button onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'active' : ''}>
            <Activity /> Dashboard
          </button>
          <button onClick={() => setActiveTab('appointments')} className={activeTab === 'appointments' ? 'active' : ''}>
            <Calendar /> Appointments
          </button>
          <button onClick={() => setActiveTab('video')} className={activeTab === 'video' ? 'active' : ''}>
            <Video /> Video Consultation
          </button>
          <button onClick={() => setActiveTab('history')} className={activeTab === 'history' ? 'active' : ''}>
            <FileText /> Consultation History
          </button>
          <button onClick={() => setActiveTab('prescriptions')} className={activeTab === 'prescriptions' ? 'active' : ''}>
            <ClipboardList /> Prescriptions
          </button>
          <button onClick={() => setActiveTab('ai-tools')} className={activeTab === 'ai-tools' ? 'active' : ''}>
            <Shield /> AI Tools
          </button>
          <button onClick={() => setActiveTab('patients')} className={activeTab === 'patients' ? 'active' : ''}>
            <Users /> My Patients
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
            <span>Health ID: {user.healthId}</span>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="content">
            <div className="stats-grid">
              <div className="stat-card">
                <Calendar size={32} />
                <h3>Today's Appointments</h3>
                <p className="stat-number">8</p>
              </div>
              <div className="stat-card">
                <Users size={32} />
                <h3>Total Patients</h3>
                <p className="stat-number">142</p>
              </div>
              <div className="stat-card">
                <Video size={32} />
                <h3>Video Consultations</h3>
                <p className="stat-number">5</p>
              </div>
              <div className="stat-card">
                <FileText size={32} />
                <h3>Prescriptions Issued</h3>
                <p className="stat-number">24</p>
              </div>
            </div>

            <div className="recent-activity">
              <h3>Today's Schedule</h3>
              <div className="activity-list">
                {consultations.map(appt => (
                  <div key={appt.id} className="activity-item">
                    <div>
                      <strong>{appt.patient}</strong>
                      <span>{appt.time}</span>
                    </div>
                    <span className={`status ${appt.status.toLowerCase().replace(' ', '-')}`}>
                      {appt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="content">
            <h2>Appointments Management</h2>
            <div className="appointments-list">
              {consultations.map(appt => (
                <div key={appt.id} className="appointment-card">
                  <div className="appt-info">
                    <h4>{appt.patient}</h4>
                    <p>Time: {appt.time}</p>
                    <span className={`badge ${appt.status.toLowerCase().replace(' ', '-')}`}>
                      {appt.status}
                    </span>
                  </div>
                  <div className="appt-actions">
                    <button className="btn-primary">View Details</button>
                    <button className="btn-success" onClick={startVideoCall}>Start Video Call</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'video' && (
          <div className="content">
            <h2>Video Consultation</h2>
            {!inCall ? (
              <div className="video-start">
                <Video size={64} />
                <h3>Start a Video Consultation</h3>
                <button onClick={startVideoCall} className="btn-success btn-large">
                  <Video /> Start Video Call
                </button>
              </div>
            ) : (
              <div className="video-call-container">
                <div className="video-grid">
                  <div className="video-box">
                    <video ref={localVideoRef} autoPlay muted playsInline />
                    <span className="video-label">You</span>
                  </div>
                  <div className="video-box">
                    <video ref={remoteVideoRef} autoPlay playsInline />
                    <span className="video-label">Patient</span>
                  </div>
                </div>
                <div className="video-controls">
                  <button onClick={toggleMute} className={isMuted ? 'active' : ''}>
                    {isMuted ? <MicOff /> : <Mic />}
                  </button>
                  <button onClick={toggleVideo} className={isVideoOff ? 'active' : ''}>
                    {isVideoOff ? <VideoOff /> : <Video />}
                  </button>
                  <button onClick={endCall} className="end-call">
                    <PhoneOff /> End Call
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="content">
            <h2>Consultation History with Video Records</h2>
            <div className="history-grid">
              <div className="history-card">
                <h4>Rahul Kumar - Nov 15, 2025</h4>
                <p>Diagnosis: Common Cold | Duration: 15 mins</p>
                <video 
                  controls 
                  style={{ width: '100%', borderRadius: '8px', marginTop: '10px' }}
                  poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='225'%3E%3Crect fill='%23667eea' width='400' height='225'/%3E%3Ctext fill='white' x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-size='24'%3EConsultation Recording%3C/text%3E%3C/svg%3E"
                >
                  <source src="#" type="video/mp4" />
                  Video recording available
                </video>
                <button className="btn-primary" style={{marginTop: '10px'}}>View Full Report</button>
              </div>
              <div className="history-card">
                <h4>Priya Singh - Nov 12, 2025</h4>
                <p>Diagnosis: Seasonal Allergies | Duration: 12 mins</p>
                <video 
                  controls 
                  style={{ width: '100%', borderRadius: '8px', marginTop: '10px' }}
                  poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='225'%3E%3Crect fill='%23764ba2' width='400' height='225'/%3E%3Ctext fill='white' x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-size='24'%3EConsultation Recording%3C/text%3E%3C/svg%3E"
                >
                  <source src="#" type="video/mp4" />
                  Video recording available
                </video>
                <button className="btn-primary" style={{marginTop: '10px'}}>View Full Report</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="content">
            <h2>E-Prescription System</h2>
            <div className="prescription-form">
              <h3>Create New Prescription</h3>
              <div className="form-group">
                <label>Patient Name</label>
                <select>
                  <option>Rahul Kumar</option>
                  <option>Priya Singh</option>
                  <option>Amit Patel</option>
                </select>
              </div>
              <div className="form-group">
                <label>Prescription Details</label>
                <textarea 
                  rows="6"
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                  placeholder="Enter medication details, dosage, and instructions..."
                />
              </div>
              <div className="form-actions">
                <button className="btn-primary" onClick={checkPrescriptionSafety}>
                  <Shield /> Check Safety (AI)
                </button>
                <button className="btn-success">
                  Generate Tamper-Proof E-Prescription
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai-tools' && (
          <div className="content">
            <h2>AI-Powered Tools</h2>
            <div className="ai-tools-grid">
              <div className="tool-card">
                <h3>AI Voice to Summary</h3>
                <p>Convert consultation voice notes to structured summaries</p>
                <textarea 
                  rows="4"
                  value={voiceNote}
                  onChange={(e) => setVoiceNote(e.target.value)}
                  placeholder="Type or paste voice transcription..."
                />
                <button 
                  className={`btn-record ${isRecording ? 'recording' : ''}`}
                  onClick={() => setIsRecording(!isRecording)}
                >
                  {isRecording ? <Pause /> : <Play />} 
                  {isRecording ? 'Stop Recording' : 'Start Voice Recording'}
                </button>
                <button className="btn-primary" onClick={generateAISummary}>
                  Generate AI Summary
                </button>
                {aiSummary && (
                  <div className="ai-result">
                    <pre>{aiSummary}</pre>
                  </div>
                )}
              </div>

              <div className="tool-card">
                <h3>Prescription Safety Checker</h3>
                <p>AI-powered drug interaction detection</p>
                <input 
                  type="text" 
                  placeholder="Enter medications (e.g., Aspirin, Warfarin)"
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                />
                <button className="btn-primary" onClick={checkPrescriptionSafety}>
                  <Shield /> Check Drug Interactions
                </button>
              </div>

              <div className="tool-card">
                <h3>Sentiment Analysis</h3>
                <p>Analyze patient feedback and emotional state</p>
                <textarea rows="3" placeholder="Enter patient feedback..."/>
                <button className="btn-primary">Analyze Sentiment</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="content">
            <h2>My Patients</h2>
            <div className="patients-grid">
              <div className="patient-card">
                <h4>Rahul Kumar</h4>
                <p>Health ID: SBXYZ123</p>
                <p>Last Visit: Nov 15, 2025</p>
                <p>Condition: Common Cold</p>
                <button className="btn-primary">View Health Records</button>
              </div>
              <div className="patient-card">
                <h4>Priya Singh</h4>
                <p>Health ID: SBABC456</p>
                <p>Last Visit: Nov 12, 2025</p>
                <p>Condition: Seasonal Allergies</p>
                <button className="btn-primary">View Health Records</button>
              </div>
              <div className="patient-card">
                <h4>Amit Patel</h4>
                <p>Health ID: SBDEF789</p>
                <p>Last Visit: Nov 10, 2025</p>
                <p>Condition: Hypertension</p>
                <button className="btn-primary">View Health Records</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorDashboard
