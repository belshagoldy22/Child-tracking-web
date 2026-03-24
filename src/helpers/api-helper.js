import { API_BASE_URL } from '../config/api';

class ApiHelper {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };

    const token = localStorage.getItem('authToken');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      
      // if (response.status === 401 && endpoint !== '/login' && !endpoint.includes('/login')) {
      //   localStorage.removeItem('authToken');
      //   window.location.href = '/login';
      //   const error = new Error('Unauthorized. Please login again.');
      //   error.status = 401;
      //   throw error;
      // }
      
      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        if (!response.ok) {
          const error = new Error('Invalid response from server');
          error.status = response.status;
          throw error;
        }
        return { data: {} };
      }

      if (!response.ok) {
        const error = new Error(data.message || 'Request failed');
        error.status = response.status;
        error.data = data;
        
        if (response.status === 403) {
          error.message = data.message || 'Access forbidden. Please check your credentials or contact administrator.';
        } else if (response.status === 401) {
          error.message = data.message || 'Invalid credentials. Please check your email and password.';
          
        } else if (response.status >= 400 && response.status < 500) {
          error.message = data.message || 'Client error. Please check your request.';
        } else if (response.status >= 500) {
          error.message = data.message || 'Server error. Please try again later.';
        } else {
          error.message = data.message || `Error ${response.status}: Request failed`;
        }
        
        throw error;
      }

      if (endpoint === '/login' || endpoint.includes('/login')) {
        this.validateLoginResponse(data);
      }

      return { data };
    } catch (error) {
      if (error.status) {
        throw error;
      }
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        const networkError = new Error('Network error. Please check your connection.');
        networkError.status = 0;
        throw networkError;
      }
      
      throw error;
    }
  }

  validateLoginResponse(data) {
    if (!data.token && (!data.data || !data.data.token)) {
      const error = new Error('Token not received from server');
      error.status = 400;
      throw error;
    }
    
    if (data.data && data.data.token && !data.token) {
      data.token = data.data.token;
    }
  }

  async get(endpoint, options = {}) {
    let url = endpoint;
  
    if (options.params) {
      const query = new URLSearchParams(options.params).toString();
      url = `${endpoint}?${query}`;
    }
  
    return this.request(url, { ...options, method: 'GET' });
  }
  

  async post(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  async put(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  async delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }

  async patch(endpoint, body, options = {}) {
    return this.request(endpoint, {
      ...options,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }
}

export default new ApiHelper();

