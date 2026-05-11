import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">

        <div className="footer-box">
          <h3>Bakery Bliss</h3>
          <p>
            Freshly baked cakes, cupcakes, pastries &amp; desserts made daily with love and premium ingredients.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <p><Link to="/">Home</Link></p>
          <p><Link to="/menu">Menu</Link></p>
          <p><Link to="/services">Services</Link></p>
          <p><Link to="/contact">Contact</Link></p>
        </div>

        <div className="footer-box">
          <h3>Contact</h3>
          <p>📍 Bakery Bliss Store</p>
          <p>📞 +92 300 0000000</p>
          <p>📧 info@bakerybliss.com</p>
        </div>

      </div>

      <p className="footer-bottom">
        © 2026 Bakery Bliss. All Rights Reserved.
      </p>
    </footer>
  );
}
