// Welcome screen - first thing users see
import { useNavigate } from 'react-router-dom';
import './Welcome.css';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <div className="logo-section">
          <div className="logo">🗑️</div>
          <h1>SmartTrash</h1>
          <p className="tagline">Connecting Accra's waste collectors and residents</p>
        </div>

        <div className="welcome-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/signup/resident')}
          >
            I Need Waste Collection
          </button>
          
          <button 
            className="btn btn-secondary mt-2"
            onClick={() => navigate('/signup/collector')}
          >
            I'm a Waste Collector
          </button>

          <button 
            className="btn btn-outline mt-2"
            onClick={() => navigate('/login')}
          >
            I Already Have an Account
          </button>
        </div>

        <div className="welcome-footer">
          <p>Making waste collection fair and reliable for everyone</p>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
