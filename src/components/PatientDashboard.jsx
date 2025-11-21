import { useState, useRef } from 'react'
import { 
  Calendar, Video, FileText, Activity, LogOut, MessageSquare, 
  Heart, AlertCircle, Mic, MicOff, VideoOff, PhoneOff, QrCode, Download
} from 'lucide-react'
import './Dashboard.css'

const PatientDashboard = ({ user, onLogout, isEmergency }) => {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [symptoms, setSymptoms] = useState('')
  const [aiDiagnosis, setAiDiagnosis] = useState(null)
  const [inCall, setInCall] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  
  const localVideoRef = useRef(null)
  const remoteVideoRef = useRef(null)

  const checkSymptoms = () => {
    // AI Symptom Checker Simulation
    const symptomsLower = symptoms.toLowerCase();
    let diagnosis = {
      condition: 'Unknown',
      severity: 'low',
      recommendations: [],
      urgency: 'Not specified'
    };

    if (symptomsLower.includes('fever') || symptomsLower.includes('cough')) {
      diagnosis = {
        condition: 'Common Cold / Flu',
        severity: 'medium',
        recommendations: [
          'Rest and stay hydrated',
          'Take over-the-counter fever reducers',
          'Consult a doctor if symptoms persist beyond 3 days'
        ],
        urgency: 'Moderate - Schedule appointment within 24-48 hours'
      };
    } else if (symptomsLower.includes('chest pain') || symptomsLower.includes('breathing')) {
      diagnosis = {
        condition: 'Respiratory Issue - Requires Immediate Attention',
        severity: 'high',
        recommendations: [
          'SEEK IMMEDIATE MEDICAL ATTENTION',
          'Call emergency services if severe',
          'Do not delay treatment'
        ],
        urgency: 'URGENT - Visit ER immediately'
      };
    } else if (symptomsLower.includes('headache') || symptomsLower.includes('fatigue')) {
      diagnosis = {
        condition: 'Stress / Tension',
        severity: 'low',
        recommendations: [
          'Get adequate rest',
          'Stay hydrated',
          'Practice relaxation techniques',
          'Consult if persistent'
        ],
        urgency: 'Low - Monitor symptoms'
      };
    } else if (symptomsLower.includes('nausea') || symptomsLower.includes('vomiting')) {
      diagnosis = {
        condition: 'Gastrointestinal Issue',
        severity: 'medium',
        recommendations: [
          'Stay hydrated with small sips of water',
          'Avoid solid foods until symptoms subside',
          'Consult a doctor if symptoms persist beyond 24 hours'
        ],
        urgency: 'Moderate - Monitor closely'
      };
    } else if (symptomsLower.includes('rash') || symptomsLower.includes('itching')) {
      diagnosis = {
        condition: 'Skin Allergy / Reaction',
        severity: 'low',
        recommendations: [
          'Avoid known allergens',
          'Apply cool compress to affected area',
          'Take antihistamines if available',
          'See a doctor if rash spreads or worsens'
        ],
        urgency: 'Low - Monitor symptoms'
      };
    } else if (symptoms === '') {
      diagnosis = {
        condition: 'No Symptoms Entered',
        severity: 'low',
        recommendations: [
          'Please describe your symptoms in detail',
          'Include duration and severity of symptoms',
          'Mention any factors that make symptoms better or worse'
        ],
        urgency: 'Information Needed'
      };
    }

    setAiDiagnosis(diagnosis);
  }

  const startVideoCall = async () => {
    setInCall(true);
    try {
      const constraints = { 
        video: { facingMode: 'user' }, 
        audio: true 
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      
      // Simulate remote stream
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Error accessing media devices:', err);
      let errorMessage = 'Could not access camera or microphone. ';
      
      if (err.name === 'NotAllowedError') {
        errorMessage += 'Please allow camera and microphone access in your browser settings.';
      } else if (err.name === 'NotFoundError') {
        errorMessage += 'No camera or microphone found. Please check your hardware.';
      } else {
        errorMessage += 'Please check your device permissions and try again.';
      }
      
      alert(errorMessage);
      setInCall(false);
    }
  }

  const endCall = () => {
    if (localVideoRef.current?.srcObject) {
      const tracks = localVideoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      localVideoRef.current.srcObject = null;
    }
    if (remoteVideoRef.current?.srcObject) {
      const tracks = remoteVideoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      remoteVideoRef.current.srcObject = null;
    }
    setInCall(false);
  }

  const toggleMute = () => {
    if (localVideoRef.current?.srcObject) {
      const audioTracks = localVideoRef.current.srcObject.getAudioTracks();
      if (audioTracks.length > 0) {
        audioTracks[0].enabled = !isMuted;
      }
    }
    setIsMuted(!isMuted);
  }

  const toggleVideo = () => {
    if (localVideoRef.current?.srcObject) {
      const videoTracks = localVideoRef.current.srcObject.getVideoTracks();
      if (videoTracks.length > 0) {
        videoTracks[0].enabled = !isVideoOff;
      }
    }
    setIsVideoOff(!isVideoOff);
  }

  const generateQR = () => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 200;
      canvas.height = 200;
      
      // Simple QR code pattern simulation
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, 200, 200);
      ctx.fillStyle = 'black';
      
      // Create a more structured pattern
      for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
          // Create positioning markers
          if ((i < 3 && j < 3) || (i > 6 && j < 3) || (i < 3 && j > 6)) {
            ctx.fillRect(i * 20, j * 20, 20, 20);
          } else if (Math.random() > 0.6) {
            ctx.fillRect(i * 20, j * 20, 20, 20);
          }
        }
      }
      
      // Add user health ID text
      ctx.fillStyle = 'black';
      ctx.font = '12px Arial';
      ctx.fillText(user.healthId.substring(0, 8), 50, 190);
      
      return canvas.toDataURL();
    } catch (error) {
      console.error('Error generating QR code:', error);
      // Return a fallback image
      return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0id2hpdGUiLz48dGV4dCB4PSIxMDAiIHk9IjEwMCIgZm9udC1zaXplPSIxOCIgZmlsbD0iYmxhY2siIHRleHQtYW5jaG9yPSJtaWRkbGUiPkNSIEVSUk9SPC90ZXh0Pjwvc3ZnPg==';
    }
  }

  const appointments = [
    { id: 1, doctor: 'Dr. Sharma', date: 'Nov 22, 2025', time: '10:00 AM', status: 'Upcoming' },
    { id: 2, doctor: 'Dr. Patel', date: 'Nov 15, 2025', time: '2:30 PM', status: 'Completed' },
  ]

  return (
    <div className={`dashboard ${isEmergency ? 'emergency' : ''}`}>
      <div className="sidebar">
        <h2>Patient Portal</h2>
        <nav>
          <button onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'active' : ''}>
            <Activity /> Dashboard
          </button>
          <button onClick={() => setActiveTab('appointments')} className={activeTab === 'appointments' ? 'active' : ''}>
            <Calendar /> My Appointments
          </button>
          <button onClick={() => setActiveTab('video')} className={activeTab === 'video' ? 'active' : ''}>
            <Video /> Video Consultation
          </button>
          <button onClick={() => setActiveTab('health-id')} className={activeTab === 'health-id' ? 'active' : ''}>
            <QrCode /> Digital Health ID
          </button>
          <button onClick={() => setActiveTab('ai-symptom')} className={activeTab === 'ai-symptom' ? 'active' : ''}>
            <AlertCircle /> AI Symptom Checker
          </button>
          <button onClick={() => setActiveTab('records')} className={activeTab === 'records' ? 'active' : ''}>
            <FileText /> Medical Records
          </button>
          <button onClick={() => setActiveTab('prescriptions')} className={activeTab === 'prescriptions' ? 'active' : ''}>
            <Heart /> Prescriptions
          </button>
          <button onClick={() => setActiveTab('history')} className={activeTab === 'history' ? 'active' : ''}>
            <Video /> Consultation History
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
                <h3>Upcoming Appointments</h3>
                <p className="stat-number">2</p>
              </div>
              <div className="stat-card">
                <FileText size={32} />
                <h3>Medical Records</h3>
                <p className="stat-number">15</p>
              </div>
              <div className="stat-card">
                <Heart size={32} />
                <h3>Prescriptions</h3>
                <p className="stat-number">5</p>
              </div>
              <div className="stat-card">
                <Video size={32} />
                <h3>Video Consultations</h3>
                <p className="stat-number">8</p>
              </div>
            </div>

            <div className="recent-activity">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <div>
                    <strong>Appointment with Dr. Sharma</strong>
                    <span>Nov 22, 2025 - 10:00 AM</span>
                  </div>
                  <span className="status upcoming">Upcoming</span>
                </div>
                <div className="activity-item">
                  <div>
                    <strong>Prescription Received</strong>
                    <span>Nov 15, 2025</span>
                  </div>
                  <span className="status completed">Completed</span>
                </div>
                <div className="activity-item">
                  <div>
                    <strong>Lab Results Available</strong>
                    <span>Nov 10, 2025</span>
                  </div>
                  <span className="status completed">View</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="content">
            <h2>My Appointments</h2>
            <button className="btn-success" style={{marginBottom: '20px'}} onClick={() => alert('Appointment booking feature would be implemented in a full version.')}>
              <Calendar /> Book New Appointment
            </button>
            <div className="appointments-list">
              {appointments.map(appt => (
                <div key={appt.id} className="appointment-card">
                  <div className="appt-info">
                    <h4>{appt.doctor}</h4>
                    <p>{appt.date} at {appt.time}</p>
                    <span className={`badge ${appt.status.toLowerCase()}`}>
                      {appt.status}
                    </span>
                  </div>
                  <div className="appt-actions">
                    {appt.status === 'Upcoming' && (
                      <>
                        <button className="btn-success" onClick={startVideoCall}>
                          <Video /> Join Video Call
                        </button>
                        <button className="btn-danger" onClick={() => alert('Appointment cancellation feature would be implemented in a full version.')}>Cancel</button>
                      </>
                    )}
                    {appt.status === 'Completed' && (
                      <button className="btn-primary" onClick={() => alert('Report viewing feature would be implemented in a full version.')}>View Report</button>
                    )}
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
                <h3>Join Your Scheduled Video Consultation</h3>
                <p>Your appointment with Dr. Sharma starts at 10:00 AM</p>
                <button onClick={startVideoCall} className="btn-success btn-large">
                  <Video /> Join Video Call
                </button>
              </div>
            ) : (
              <div className="video-call-container">
                <div className="video-grid">
                  <div className="video-box">
                    <video ref={remoteVideoRef} autoPlay playsInline />
                    <span className="video-label">Dr. Sharma</span>
                  </div>
                  <div className="video-box video-small">
                    <video ref={localVideoRef} autoPlay muted playsInline />
                    <span className="video-label">You</span>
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

        {activeTab === 'health-id' && (
          <div className="content">
            <h2>Digital Health ID & QR Code</h2>
            <div className="health-id-card">
              <div className="id-details">
                <h3>{user.name}</h3>
                <p><strong>Health ID:</strong> {user.healthId}</p>
                <p><strong>Age:</strong> 28 years</p>
                <p><strong>Blood Group:</strong> O+</p>
                <p><strong>Allergies:</strong> None</p>
                <p><strong>Emergency Contact:</strong> +91 98765 43210</p>
              </div>
              <div className="qr-code">
                <img src={generateQR()} alt="Health ID QR Code" />
                <p>Scan to access health records</p>
              </div>
            </div>
            <div className="id-actions">
              <button className="btn-primary" onClick={() => alert('Prescription download feature would be implemented in a full version.')}>
                <Download /> Download Health Card
              </button>
              <button className="btn-success" onClick={() => alert('Share with doctor feature would be implemented in a full version.')}>
                Share with Doctor
              </button>
            </div>
          </div>
        )}

        {activeTab === 'ai-symptom' && (
          <div className="content">
            <h2>AI Symptom Checker</h2>
            <div className="symptom-checker">
              <div className="checker-form">
                <h3>Describe Your Symptoms</h3>
                <textarea
                  rows="6"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="E.g., I have a fever, cough, and headache for the past 2 days..."
                />
                <button className="btn-primary" onClick={checkSymptoms}>
                  <AlertCircle /> Analyze Symptoms
                </button>
              </div>

              {aiDiagnosis && (
                <div className={`ai-diagnosis severity-${aiDiagnosis.severity}`}>
                  <h3>AI Analysis Result</h3>
                  <div className="diagnosis-details">
                    <p><strong>Possible Condition:</strong> {aiDiagnosis.condition}</p>
                    <p><strong>Urgency:</strong> {aiDiagnosis.urgency}</p>
                    <div className="recommendations">
                      <strong>Recommendations:</strong>
                      <ul>
                        {aiDiagnosis.recommendations.map((rec, idx) => (
                          <li key={idx}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="disclaimer">
                    This is an AI-generated suggestion. Please consult a healthcare professional for accurate diagnosis.
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'records' && (
          <div className="content">
            <h2>Medical Records</h2>
            <div className="records-grid">
              <div className="record-card">
                <FileText size={32} />
                <h4>Lab Reports</h4>
                <p>Last updated: Nov 10, 2025</p>
                <button className="btn-primary" onClick={() => alert('Report viewing feature would be implemented in a full version.')}>View Reports</button>
              </div>
              <div className="record-card">
                <Heart size={32} />
                <h4>Health Metrics</h4>
                <p>BP: 120/80 | Weight: 70kg</p>
                <button className="btn-primary" onClick={() => alert('Details viewing feature would be implemented in a full version.')}>View Details</button>
              </div>
              <div className="record-card">
                <Activity size={32} />
                <h4>Vaccination Records</h4>
                <p>All vaccinations up to date</p>
                <button className="btn-primary" onClick={() => alert('Records viewing feature would be implemented in a full version.')}>View Records</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="content">
            <h2>My Prescriptions</h2>
            <div className="prescriptions-list">
              <div className="prescription-card">
                <h4>Prescription from Dr. Sharma</h4>
                <p><strong>Date:</strong> Nov 15, 2025</p>
                <p><strong>Medications:</strong></p>
                <ul>
                  <li>Paracetamol 500mg - 3 times daily</li>
                  <li>Vitamin C 1000mg - Once daily</li>
                </ul>
                <div className="prescription-verify">
                  <span className="verified">Verified & Tamper-Proof</span>
                </div>
                <button className="btn-primary" onClick={() => alert('Prescription download feature would be implemented in a full version.')}>
                  <Download /> Download Prescription
                </button>
              </div>
              <div className="prescription-card">
                <h4>Prescription from Dr. Patel</h4>
                <p><strong>Date:</strong> Nov 1, 2025</p>
                <p><strong>Medications:</strong></p>
                <ul>
                  <li>Amoxicillin 250mg - 2 times daily for 7 days</li>
                </ul>
                <div className="prescription-verify">
                  <span className="verified">Verified & Tamper-Proof</span>
                </div>
                <button className="btn-primary" onClick={() => alert('Prescription download feature would be implemented in a full version.')}>
                  <Download /> Download Prescription
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="content">
            <h2>Video Consultation History</h2>
            <div className="history-grid">
              <div className="history-card">
                <h4>Dr. Sharma - Nov 15, 2025</h4>
                <p>Duration: 15 minutes | Diagnosis: Common Cold</p>
                <video 
                  controls 
                  style={{ width: '100%', borderRadius: '8px', marginTop: '10px' }}
                  poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='225'%3E%3Crect fill='%23667eea' width='400' height='225'/%3E%3Ctext fill='white' x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-size='24'%3EConsultation Video%3C/text%3E%3C/svg%3E"
                >
                  <source src="#" type="video/mp4" />
                  Consultation recording available
                </video>
                <button className="btn-primary" style={{marginTop: '10px'}} onClick={() => alert('Summary viewing feature would be implemented in a full version.')}>
                  View Consultation Summary
                </button>
              </div>
              <div className="history-card">
                <h4>Dr. Patel - Nov 1, 2025</h4>
                <p>Duration: 20 minutes | Diagnosis: Bacterial Infection</p>
                <video 
                  controls 
                  style={{ width: '100%', borderRadius: '8px', marginTop: '10px' }}
                  poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='225'%3E%3Crect fill='%23764ba2' width='400' height='225'/%3E%3Ctext fill='white' x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-size='24'%3EConsultation Video%3C/text%3E%3C/svg%3E"
                >
                  <source src="#" type="video/mp4" />
                  Consultation recording available
                </video>
                <button className="btn-primary" style={{marginTop: '10px'}} onClick={() => alert('Summary viewing feature would be implemented in a full version.')}>
                  View Consultation Summary
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PatientDashboard
