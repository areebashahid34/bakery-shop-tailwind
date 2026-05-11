import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  function showToast(msg: string) {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message: msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  function signupUser() {
    if (!name || !email || !password) {
      showToast('Please complete all fields.');
      return;
    }
    showToast('Account Created! 🎀');
    setName('');
    setEmail('');
    setPassword('');
  }

  return (
    <>
      <Navbar />

      <h2>Create Your Account 🎀</h2>
      <p>Join Bakery Bliss and enjoy delicious treats</p>

      <div className="form-container">
        <form onSubmit={(e) => e.preventDefault()}>
          <h3>Signup</h3>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="button" onClick={signupUser}>Create Account</button>

          <p>
            Already have an account?{' '}
            <Link to="/login">Login</Link>
          </p>
        </form>
      </div>

      <Footer />

      {/* TOAST CONTAINER */}
      <div id="toast">
        {toasts.map((t) => (
          <div key={t.id} className="toast">{t.message}</div>
        ))}
      </div>
    </>
  );
}
