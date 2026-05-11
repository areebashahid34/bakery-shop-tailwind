import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Login() {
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

  function loginUser() {
    if (!email || !password) {
      showToast('Please fill all fields.');
      return;
    }
    showToast('Login Successful! ✨');
  }

  return (
    <>
      <Navbar />

      <h2>Welcome Back ✨</h2>
      <p>Login to continue your sweet experience</p>

      <div className="form-container">
        <form onSubmit={(e) => e.preventDefault()}>
          <h3>Login</h3>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="button" onClick={loginUser}>Login</button>

          <p>
            Don't have an account?{' '}
            <Link to="/signup">Signup</Link>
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
