import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ padding: '24px', textAlign: 'center' }}>
      <h1>Car Rental System</h1>
      <p>Welcome! Please login to continue.</p>
      <Link to="/login">
        <button style={{ padding: '10px 20px', cursor: 'pointer' }}>Go to Login</button>
      </Link>
    </div>
  );
}

export default Home;
