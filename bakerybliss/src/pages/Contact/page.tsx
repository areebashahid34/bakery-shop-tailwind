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

      <h2 className="text-center text-[#3a2d2d] mt-6">Contact</h2>

      <div className="flex justify-center p-5">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-3 w-[300px] bg-white p-5 rounded-xl shadow-[0_6px_15px_rgba(0,0,0,0.08)]"
        >
          <h3 className="text-center text-[#3a2d2d]">Send a Message</h3>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3 py-2 border border-[#f7d9c4] rounded-xl outline-none focus:border-[#c97c7c] focus:shadow-[0_0_5px_#c97c7c] transition-all duration-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 border border-[#f7d9c4] rounded-xl outline-none focus:border-[#c97c7c] focus:shadow-[0_0_5px_#c97c7c] transition-all duration-300"
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="px-3 py-2 border border-[#f7d9c4] rounded-xl outline-none focus:border-[#c97c7c] focus:shadow-[0_0_5px_#c97c7c] transition-all duration-300"
          />

          <button
            type="button"
            onClick={submitForm}
            className="py-2 border-none rounded-xl bg-[#e8b4b8] text-white cursor-pointer transition-all duration-300 hover:bg-[#c97c7c]"
          >
            Send Message
          </button>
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
