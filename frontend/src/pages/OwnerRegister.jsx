import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';

function OwnerRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // 1. Check passwords match before calling API
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      // 2. Send role: 'owner' so backend marks status as pending_admin
      const { name, email, phone, password } = formData;
      const res = await API.post('/auth/register', {
        name,
        email,
        phone,
        password,
        role: 'owner'
      });

      // 3. Owner is NOT logged in automatically - account needs admin approval
      setSuccess(res.data.message || 'Registration successful. Awaiting admin approval.');

      // 4. Redirect to login after a short delay
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.title}>Car Owner Registration</h2>

        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}

        <label style={styles.label}>Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label}>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label}>Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          style={styles.input}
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

        <label style={styles.label}>Confirm Password</label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <p style={styles.note}>
          Note: Your account will be reviewed by an admin before you can log in.
        </p>

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Registering...' : 'Register as Car Owner'}
        </button>

        <p style={styles.linkText}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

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
  success: { color: 'green', fontSize: '14px', marginBottom: '8px' },
  note: {
    marginTop: '12px',
    fontSize: '12px',
    color: '#555',
    background: '#f9fafb',
    padding: '8px',
    borderRadius: '4px'
  },
  linkText: { marginTop: '12px', fontSize: '14px', textAlign: 'center' }
};

export default OwnerRegister;
