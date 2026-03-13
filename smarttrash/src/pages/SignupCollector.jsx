// Collector signup - includes vehicle info
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

function SignupCollector() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: '',
    name: '',
    vehicleType: 'tricycle',
    workingArea: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // TODO: Implement Firebase phone authentication
      localStorage.setItem('userType', 'collector');
      localStorage.setItem('userData', JSON.stringify(formData));
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      navigate('/collector/dashboard');
    } catch (err) {
      setError('Failed to create account. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="container">
        <button 
          className="back-button"
          onClick={() => navigate('/')}
        >
          ← Back
        </button>

        <div className="signup-header">
          <h1>Sign Up as Collector</h1>
          <p>Find more customers and grow your business</p>
        </div>

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              className="input"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              className="input"
              placeholder="0XX XXX XXXX"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Vehicle Type</label>
            <select
              className="input"
              value={formData.vehicleType}
              onChange={(e) => setFormData({...formData, vehicleType: e.target.value})}
              required
            >
              <option value="tricycle">Tricycle (Aboboyaa)</option>
              <option value="truck">Small Truck</option>
              <option value="cart">Push Cart</option>
            </select>
          </div>

          <div className="form-group">
            <label>Working Area</label>
            <input
              type="text"
              className="input"
              placeholder="e.g., Madina, Nima, Tema"
              value={formData.workingArea}
              onChange={(e) => setFormData({...formData, workingArea: e.target.value})}
              required
            />
            <small>Where do you usually work?</small>
          </div>

          {error && <p className="text-error">{error}</p>}

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignupCollector;
