import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/slices/authSlice';

function CustomerDashboard() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1>Customer Dashboard</h1>
      <p>Welcome, {user?.name} 👋</p>
      <p>Role: {user?.role}</p>
      <button onClick={handleLogout} style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Logout
      </button>
    </div>
  );
}

export default CustomerDashboard;
