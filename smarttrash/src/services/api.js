// API service for communicating with backend
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getToken = () => {
  return localStorage.getItem('token');
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  
  return data;
};

// Auth API
export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });
    return handleResponse(response);
  },

  login: async (credentials) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(credentials)
    });
    return handleResponse(response);
  },

  getMe: async () => {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    });
    return handleResponse(response);
  }
};

// Jobs API
export const jobsAPI = {
  createJob: async (jobData, photoFile) => {
    const formData = new FormData();
    formData.append('photo', photoFile);
    formData.append('wasteSize', jobData.wasteSize);
    formData.append('requestedTime', jobData.requestedTime);
    if (jobData.address) {
      formData.append('address', jobData.address);
    }

    const response = await fetch(`${API_URL}/jobs`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getToken()}`
      },
      body: formData
    });
    return handleResponse(response);
  },

  getAvailableJobs: async () => {
    const response = await fetch(`${API_URL}/jobs/available`, {
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    });
    return handleResponse(response);
  },

  acceptJob: async (jobId) => {
    const response = await fetch(`${API_URL}/jobs/${jobId}/accept`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    });
    return handleResponse(response);
  },

  uploadBeforePhoto: async (jobId, photoFile) => {
    const formData = new FormData();
    formData.append('photo', photoFile);

    const response = await fetch(`${API_URL}/jobs/${jobId}/before-photo`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${getToken()}`
      },
      body: formData
    });
    return handleResponse(response);
  },

  uploadAfterPhoto: async (jobId, photoFile) => {
    const formData = new FormData();
    formData.append('photo', photoFile);

    const response = await fetch(`${API_URL}/jobs/${jobId}/after-photo`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${getToken()}`
      },
      body: formData
    });
    return handleResponse(response);
  },

  getMyJobs: async () => {
    const response = await fetch(`${API_URL}/jobs/my-jobs`, {
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    });
    return handleResponse(response);
  },

  getJob: async (jobId) => {
    const response = await fetch(`${API_URL}/jobs/${jobId}`, {
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    });
    return handleResponse(response);
  },

  reportIssue: async (jobId, issueDescription) => {
    const response = await fetch(`${API_URL}/jobs/${jobId}/report-issue`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${getToken()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ issueDescription })
    });
    return handleResponse(response);
  }
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_URL}/health`);
    return handleResponse(response);
  } catch (error) {
    console.error('API health check failed:', error);
    return { success: false, message: 'API is not reachable' };
  }
};
