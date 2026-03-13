// Collector dashboard - see available jobs
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPriceRangeString } from '../utils/priceEstimator';
import './Dashboard.css';

function CollectorDashboard() {
  const navigate = useNavigate();
  const [userData] = useState(() => {
    const data = localStorage.getItem('userData');
    return data ? JSON.parse(data) : {};
  });

  // Mock available jobs - in production, fetch from Firestore
  const [availableJobs] = useState([
    {
      id: 1,
      residentName: 'Kwame A.',
      address: 'Madina, near the market',
      distance: '5 min',
      wasteSize: 'medium',
      requestedTime: 'Now',
      photoUrl: null
    },
    {
      id: 2,
      residentName: 'Ama B.',
      address: 'Nima, Station Road',
      distance: '12 min',
      wasteSize: 'small',
      requestedTime: 'Today 3pm',
      photoUrl: null
    }
  ]);

  const handleAcceptJob = (jobId) => {
    navigate(`/collector/job/${jobId}`);
  };

  return (
    <div className="dashboard-container">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome, {userData.name || 'Collector'}!</h1>
          <p>Vehicle: {userData.vehicleType} • Area: {userData.workingArea}</p>
        </div>

        <div className="dashboard-section">
          <h2>Jobs Near You</h2>
          
          {availableJobs.length === 0 ? (
            <div className="empty-state">
              <p>No jobs available right now</p>
              <p className="text-secondary">Check back soon for new requests</p>
            </div>
          ) : (
            <div className="jobs-list">
              {availableJobs.map(job => (
                <div key={job.id} className="job-card">
                  <div className="job-header">
                    <h3>{job.residentName}</h3>
                    <span className="badge">{job.distance} away</span>
                  </div>
                  
                  <p className="job-address">📍 {job.address}</p>
                  <p className="job-time">⏰ {job.requestedTime}</p>
                  
                  <div className="job-details">
                    <span className="price-range">
                      {getPriceRangeString(job.wasteSize)}
                    </span>
                    <span className="waste-size">{job.wasteSize} load</span>
                  </div>

                  <button 
                    className="btn btn-primary"
                    onClick={() => handleAcceptJob(job.id)}
                  >
                    Accept Job
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <h2>Today's Completed Jobs</h2>
          <div className="empty-state">
            <p>No completed jobs today</p>
          </div>
        </div>

        <div className="dashboard-footer">
          <button 
            className="btn btn-outline"
            onClick={() => {
              localStorage.clear();
              navigate('/');
            }}
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default CollectorDashboard;