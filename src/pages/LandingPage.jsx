import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div style={{ textAlign: 'center', padding: '50px', background: '#c2f0c2', minHeight: '100vh' }}>
      <h1>Houseplant Store</h1>
      <p>We bring the green to your home with unique, healthy houseplants.</p>
      <Link to="/products">
        <button style={{ padding: '10px 20px', fontSize: '16px' }}>Get Started</button>
      </Link>
    </div>
  );
}
