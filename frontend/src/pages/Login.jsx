import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';
import { loginSuccess } from '../redux/slices/authSlice';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await API.post('/auth/login', formData);
      const { user, token } = res.data;

      // 1. Save user + token in Redux (persisted to localStorage automatically)
      dispatch(loginSuccess({ user, token }));

      // 2. Redirect based on role
      if (user.role === 'customer') {
        navigate('/customer/dashboard');
      } else if (user.role === 'owner') {
        navigate('/owner/dashboard');
      } else if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      // Show backend error message if available
      setError(err.response?.data?.message || 'Login failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>Login</h2>

        {error && <p style={styles.error}>{error}</p>}

        <label style={styles.label}>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p style={styles.linkText}>
          New customer? <Link to="/register">Register here</Link>
        </p>
        <p style={styles.linkText}>
          Want to list your car? <Link to="/register/owner">Register as Car Owner</Link>
        </p>

        {/* Test credentials hint - remove later */}
        <div style={styles.hint}>
          <strong>Test logins (password: Test@123)</strong>
          <div>customer@test.com</div>
          <div>owner@test.com</div>
          <div>admin@test.com</div>
        </div>
      </form>
    </div>
  );
}

// Simple inline styles - replace with Tailwind once it's set up
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#f3f4f6'
  },
  form: {
    background: '#fff',
    padding: '32px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    width: '320px'
  },
  title: { marginBottom: '16px', textAlign: 'center' },
  label: { display: 'block', marginTop: '12px', marginBottom: '4px', fontSize: '14px' },
  input: {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    marginTop: '20px',
    padding: '10px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  error: { color: 'red', fontSize: '14px', marginBottom: '8px' },
  linkText: { marginTop: '12px', fontSize: '14px', textAlign: 'center' },
  hint: {
    marginTop: '16px',
    fontSize: '12px',
    color: '#555',
    background: '#f9fafb',
    padding: '8px',
    borderRadius: '4px'
  }
};

export default Login;
