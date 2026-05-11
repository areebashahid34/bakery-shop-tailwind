import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  function showToast(msg: string) {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message: msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  function submitForm() {
    if (!name || !email || !message) {
      showToast('Please fill all fields.');
      return;
    }
    showToast('Message Sent! 💌');
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <>
      <Navbar />

      <h2>Contact</h2>

      <div className="form-container">
        <form onSubmit={(e) => e.preventDefault()}>
          <h3>Send a Message</h3>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button type="button" onClick={submitForm}>Send Message</button>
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
