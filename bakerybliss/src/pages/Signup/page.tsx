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

      <h2 className="text-center text-[#3a2d2d] mt-6">Create Your Account 🎀</h2>
      <p className="text-center text-[#3a2d2d]">Join Bakery Bliss and enjoy delicious treats</p>

      <div className="flex justify-center p-5">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-3 w-[300px] bg-white p-5 rounded-xl shadow-[0_6px_15px_rgba(0,0,0,0.08)]"
        >
          <h3 className="text-center text-[#3a2d2d]">Signup</h3>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3 py-2 border border-[#f7d9c4] rounded-xl outline-none focus:border-[#c97c7c] focus:shadow-[0_0_5px_#c97c7c] transition-all duration-300"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 border border-[#f7d9c4] rounded-xl outline-none focus:border-[#c97c7c] focus:shadow-[0_0_5px_#c97c7c] transition-all duration-300"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-3 py-2 border border-[#f7d9c4] rounded-xl outline-none focus:border-[#c97c7c] focus:shadow-[0_0_5px_#c97c7c] transition-all duration-300"
          />

          <button
            type="button"
            onClick={signupUser}
            className="py-2 border-none rounded-xl bg-[#e8b4b8] text-white cursor-pointer transition-all duration-300 hover:bg-[#c97c7c]"
          >
            Create Account
          </button>

          <p className="text-center text-[#3a2d2d]">
            Already have an account?{' '}
            <Link to="/login" className="text-[#c97c7c] no-underline hover:underline">Login</Link>
          </p>
        </form>
      </div>

      <Footer />

      {/* TOAST CONTAINER */}
      <div className="fixed bottom-5 right-5 z-[9999]">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="bg-[#e8b4b8] text-white px-[18px] py-3 mt-2 rounded-xl shadow-[0_6px_15px_rgba(0,0,0,0.2)] font-[Georgia] animate-[slide_0.3s_ease]"
          >
            {t.message}
          </div>
        ))}
      </div>
    </>
  );
}
