import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/page';
import Footer from '../Footer/page';

export default function Home() {
  const navigate = useNavigate();
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  function showToast(message: string) {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  useEffect(() => {
    showToast('Welcome to Bakery Bliss! 🎀');
  }, []);

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <h1>Bakery Bliss</h1>
        <p>Luxury handcrafted cakes &amp; desserts made fresh daily</p>
        <a
          className="hero-btn"
          onClick={() => navigate('/menu')}
          style={{ cursor: 'pointer' }}
        >
          Explore Menu
        </a>
      </section>

      {/* SIGNATURE ITEMS */}
      <h2>Signature Items</h2>

      <div className="card-container">

        <div className="card">
          <img src="/images/vanillacupcake.jpg" alt="Vanilla Cupcake" />
          <h3>Vanilla Cupcake</h3>
          <p>Soft creamy classic flavor</p>
        </div>

        <div className="card">
          <img src="/images/strawberrycake.jpg" alt="Strawberry Cake" />
          <h3>Strawberry Cake</h3>
          <p>Fresh strawberries with soft sponge</p>
        </div>

        <div className="card">
          <img src="/images/chocolatedonut.jpg" alt="Chocolate Donut" />
          <h3>Chocolate Donut</h3>
          <p>Rich chocolate glaze with soft filling</p>
        </div>

        <div className="card">
          <img src="/images/buttercrossiant.jpg" alt="Butter Croissant" />
          <h3>Butter Croissant</h3>
          <p>Golden flaky bakery perfection</p>
        </div>

      </div>

      {/* WHY CHOOSE US */}
      <h2>Why Choose Us</h2>

      <div className="card-container">
        <div className="card"><h3>Fresh Daily</h3></div>
        <div className="card"><h3>Premium Quality</h3></div>
        <div className="card"><h3>Fast Delivery</h3></div>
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
