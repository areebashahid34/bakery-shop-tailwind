import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Services() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <h1>Our Bakery Services 🍰</h1>
      <p>
        From elegant wedding cakes to daily fresh cupcakes — every item is handcrafted with love and premium ingredients.
      </p>

      {/* CAKES */}
      <h2>Cakes Collection 🎂</h2>
      <div className="card-container">

        <div className="card">
          <img src="/images/weddingcake.jpg" alt="Wedding Cake" />
          <h3>Wedding Cake</h3>
          <p>Elegant multi-layer custom designs</p>
        </div>

        <div className="card">
          <img src="/images/birthdaycake.jpg" alt="Birthday Cake" />
          <h3>Birthday Cake</h3>
          <p>Perfect for celebrations &amp; surprises</p>
        </div>

      </div>

      {/* CUPCAKES */}
      <h2>Cupcakes 🧁</h2>
      <div className="card-container">

        <div className="card">
          <img src="/images/cupcakeset.jpg" alt="Vanilla Cupcake" />
          <h3>Vanilla Cupcake</h3>
          <p>Soft &amp; creamy classic flavor</p>
        </div>

        <div className="card">
          <img src="/images/chocolatecupcake.jpg" alt="Chocolate Cupcake" />
          <h3>Chocolate Cupcake</h3>
          <p>Rich chocolate indulgence</p>
        </div>

      </div>

      {/* SPECIAL SERVICES */}
      <h2>Special Services ⭐</h2>
      <div className="card-container">

        <div className="card">
          <img src="/images/customorder.webp" alt="Custom Orders" />
          <h3>Custom Orders</h3>
          <p>Design your dream cake</p>
        </div>

        <div className="card">
          <img src="/images/homedelivery.jpg" alt="Home Delivery" />
          <h3>Home Delivery</h3>
          <p>Fresh delivery at your doorstep</p>
        </div>

        <div className="card">
          <img src="/images/dessertsgiftbox.jpg" alt="Gift Boxes" />
          <h3>Gift Boxes</h3>
          <p>Perfect sweet gifting option</p>
        </div>

      </div>

      {/* CTA */}
      <h2>Ready to Order? 🎀</h2>
      <p>
        <span
          style={{ color: 'var(--brand-accent-color)', cursor: 'pointer' }}
          onClick={() => navigate('/contact')}
        >
          Place Your Order Now →
        </span>
      </p>

      <Footer />
    </>
  );
}
