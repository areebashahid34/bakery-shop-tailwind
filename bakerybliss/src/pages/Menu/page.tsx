import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Menu() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <h1>Our Bakery Menu 🍰</h1>
      <p>
        Freshly baked premium desserts made daily with love, quality ingredients, and elegant presentation.
      </p>

      {/* CAKES */}
      <h2>Cakes 🎂</h2>
      <div className="card-container">

        <div className="card">
          <img src="/images/chocolatefudgecake.jpg" alt="Chocolate Fudge Cake" />
          <h3>Chocolate Fudge Cake</h3>
          <p>Rich chocolate layers with creamy frosting</p>
          <p><b>$14</b></p>
        </div>

        <div className="card">
          <img src="/images/strawberrycake.jpg" alt="Strawberry Cream Cake" />
          <h3>Strawberry Cream Cake</h3>
          <p>Fresh strawberries with soft sponge layers</p>
          <p><b>$12</b></p>
        </div>

        <div className="card">
          <img src="/images/redvelvetcake.jpg" alt="Red Velvet Cake" />
          <h3>Red Velvet Cake</h3>
          <p>Classic velvet texture with cream cheese frosting</p>
          <p><b>$15</b></p>
        </div>

        <div className="card">
          <img src="/images/vanilla bean cake.jpg" alt="Vanilla Bean Cake" />
          <h3>Vanilla Bean Cake</h3>
          <p>Light fluffy vanilla sponge with cream layers</p>
          <p><b>$11</b></p>
        </div>

      </div>

      {/* CUPCAKES */}
      <h2>Cupcakes 🧁</h2>
      <div className="card-container">

        <div className="card">
          <img src="/images/vanillacupcake.jpg" alt="Vanilla Cupcake" />
          <h3>Vanilla Cupcake</h3>
          <p>Soft vanilla sponge with buttercream</p>
          <p><b>$3</b></p>
        </div>

        <div className="card">
          <img src="/images/chocolatecupcake.jpg" alt="Chocolate Cupcake" />
          <h3>Chocolate Cupcake</h3>
          <p>Rich cocoa flavor with creamy topping</p>
          <p><b>$4</b></p>
        </div>

        <div className="card">
          <img src="/images/redvelvetcupcake.jpg" alt="Red Velvet Cupcake" />
          <h3>Red Velvet Cupcake</h3>
          <p>Mini signature velvet dessert</p>
          <p><b>$5</b></p>
        </div>

        <div className="card">
          <img src="/images/blueberrycupcake.jpg" alt="Blueberry Cupcake" />
          <h3>Blueberry Cupcake</h3>
          <p>Fresh blueberry filled soft cupcake</p>
          <p><b>$4</b></p>
        </div>

      </div>

      {/* PASTRIES */}
      <h2>Pastries 🥐</h2>
      <div className="card-container">

        <div className="card">
          <img src="/images/buttercrossiant.jpg" alt="Butter Croissant" />
          <h3>Butter Croissant</h3>
          <p>Crispy golden layered pastry</p>
          <p><b>$2</b></p>
        </div>

        <div className="card">
          <img src="/images/chocolatedonut.jpg" alt="Chocolate Donut" />
          <h3>Chocolate Donut</h3>
          <p>Soft donut with chocolate glaze</p>
          <p><b>$3</b></p>
        </div>

        <div className="card">
          <img src="/images/applepieslice.jpg" alt="Apple Pie Slice" />
          <h3>Apple Pie Slice</h3>
          <p>Warm apple filling with flaky crust</p>
          <p><b>$4</b></p>
        </div>

        <div className="card">
          <img src="/images/creampuff.jpg" alt="Cream Puff" />
          <h3>Cream Puff</h3>
          <p>Light pastry filled with cream</p>
          <p><b>$3</b></p>
        </div>

      </div>

      {/* SPECIALS */}
      <h2>Today's Specials 🌟</h2>
      <div className="card-container">

        <div className="card">
          <img src="/images/cheesecake.jpg" alt="Classic Cheesecake" />
          <h3>Classic Cheesecake</h3>
          <p>Smooth creamy cheesecake with biscuit base</p>
          <p><b>$16</b></p>
        </div>

        <div className="card">
          <img src="/images/coffee.jpg" alt="Signature Coffee" />
          <h3>Signature Coffee</h3>
          <p>Fresh brewed bakery-style coffee</p>
          <p><b>$2</b></p>
        </div>

      </div>

      {/* CTA */}
      <h2>Ready to Order?</h2>
      <p>Visit our contact page and place your order now 🎀</p>

      <div style={{ textAlign: 'center' }}>
        <button type="button" onClick={() => navigate('/contact')}>
          Order Now 🍰
        </button>
      </div>

      <Footer />
    </>
  );
}
