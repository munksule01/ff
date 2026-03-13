// Resident signup - simple phone number registration
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

function SignupResident() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: '',
    name: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // TODO: Implement Firebase phone authentication
      // For now, just save to localStorage and navigate
      localStorage.setItem('userType', 'resident');
      localStorage.setItem('userData', JSON.stringify(formData));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      navigate('/resident/dashboard');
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
          <h1>Sign Up as Resident</h1>
          <p>Get reliable waste collection when you need it</p>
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
            <small>We'll send you an OTP to verify</small>
          </div>

          <div className="form-group">
            <label>Your Address</label>
            <input
              type="text"
              className="input"
              placeholder="e.g., Madina, near the market"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              required
            />
            <small>So collectors know where to find you</small>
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

export default SignupResident;
