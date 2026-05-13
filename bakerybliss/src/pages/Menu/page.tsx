import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const card = "w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]";
const cardImg = "w-full h-[150px] object-cover rounded-xl";
const cardTitle = "text-center text-[#3a2d2d] text-base font-bold my-2";
const cardText = "text-center text-[#3a2d2d] text-sm my-1";
const sectionH2 = "text-center text-[#3a2d2d] text-2xl font-bold mt-8 mb-1";

export default function Menu() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <h1 className="text-center text-[#3a2d2d] text-4xl font-bold mt-6 mb-2">Our Bakery Menu 🍰</h1>
      <p className="text-center text-[#3a2d2d] mb-2">
        Freshly baked premium desserts made daily with love, quality ingredients, and elegant presentation.
      </p>

      {/* CAKES */}
      <h2 className={sectionH2}>Cakes 🎂</h2>
      <div className="flex flex-wrap justify-center gap-5 p-5">
        <div className={card}><img src="/images/chocolatefudgecake.jpg" alt="Chocolate Fudge Cake" className={cardImg} /><h3 className={cardTitle}>Chocolate Fudge Cake</h3><p className={cardText}>Rich chocolate layers with creamy frosting</p><p className={cardText}><b>$14</b></p></div>
        <div className={card}><img src="/images/strawberrycake.jpg" alt="Strawberry Cream Cake" className={cardImg} /><h3 className={cardTitle}>Strawberry Cream Cake</h3><p className={cardText}>Fresh strawberries with soft sponge layers</p><p className={cardText}><b>$12</b></p></div>
        <div className={card}><img src="/images/redvelvetcake.jpg" alt="Red Velvet Cake" className={cardImg} /><h3 className={cardTitle}>Red Velvet Cake</h3><p className={cardText}>Classic velvet texture with cream cheese frosting</p><p className={cardText}><b>$15</b></p></div>
        <div className={card}><img src="/images/vanilla bean cake.jpg" alt="Vanilla Bean Cake" className={cardImg} /><h3 className={cardTitle}>Vanilla Bean Cake</h3><p className={cardText}>Light fluffy vanilla sponge with cream layers</p><p className={cardText}><b>$11</b></p></div>
      </div>

      {/* CUPCAKES */}
      <h2 className={sectionH2}>Cupcakes 🧁</h2>
      <div className="flex flex-wrap justify-center gap-5 p-5">
        <div className={card}><img src="/images/vanillacupcake.jpg" alt="Vanilla Cupcake" className={cardImg} /><h3 className={cardTitle}>Vanilla Cupcake</h3><p className={cardText}>Soft vanilla sponge with buttercream</p><p className={cardText}><b>$3</b></p></div>
        <div className={card}><img src="/images/chocolatecupcake.jpg" alt="Chocolate Cupcake" className={cardImg} /><h3 className={cardTitle}>Chocolate Cupcake</h3><p className={cardText}>Rich cocoa flavor with creamy topping</p><p className={cardText}><b>$4</b></p></div>
        <div className={card}><img src="/images/redvelvetcupcake.jpg" alt="Red Velvet Cupcake" className={cardImg} /><h3 className={cardTitle}>Red Velvet Cupcake</h3><p className={cardText}>Mini signature velvet dessert</p><p className={cardText}><b>$5</b></p></div>
        <div className={card}><img src="/images/blueberrycupcake.jpg" alt="Blueberry Cupcake" className={cardImg} /><h3 className={cardTitle}>Blueberry Cupcake</h3><p className={cardText}>Fresh blueberry filled soft cupcake</p><p className={cardText}><b>$4</b></p></div>
      </div>

      {/* PASTRIES */}
      <h2 className={sectionH2}>Pastries 🥐</h2>
      <div className="flex flex-wrap justify-center gap-5 p-5">
        <div className={card}><img src="/images/buttercrossiant.jpg" alt="Butter Croissant" className={cardImg} /><h3 className={cardTitle}>Butter Croissant</h3><p className={cardText}>Crispy golden layered pastry</p><p className={cardText}><b>$2</b></p></div>
        <div className={card}><img src="/images/chocolatedonut.jpg" alt="Chocolate Donut" className={cardImg} /><h3 className={cardTitle}>Chocolate Donut</h3><p className={cardText}>Soft donut with chocolate glaze</p><p className={cardText}><b>$3</b></p></div>
        <div className={card}><img src="/images/applepieslice.jpg" alt="Apple Pie Slice" className={cardImg} /><h3 className={cardTitle}>Apple Pie Slice</h3><p className={cardText}>Warm apple filling with flaky crust</p><p className={cardText}><b>$4</b></p></div>
        <div className={card}><img src="/images/creampuff.jpg" alt="Cream Puff" className={cardImg} /><h3 className={cardTitle}>Cream Puff</h3><p className={cardText}>Light pastry filled with cream</p><p className={cardText}><b>$3</b></p></div>
      </div>

      {/* SPECIALS */}
      <h2 className={sectionH2}>Today's Specials 🌟</h2>
      <div className="flex flex-wrap justify-center gap-5 p-5">
        <div className={card}><img src="/images/cheesecake.jpg" alt="Classic Cheesecake" className={cardImg} /><h3 className={cardTitle}>Classic Cheesecake</h3><p className={cardText}>Smooth creamy cheesecake with biscuit base</p><p className={cardText}><b>$16</b></p></div>
        <div className={card}><img src="/images/coffee.jpg" alt="Signature Coffee" className={cardImg} /><h3 className={cardTitle}>Signature Coffee</h3><p className={cardText}>Fresh brewed bakery-style coffee</p><p className={cardText}><b>$2</b></p></div>
      </div>

      {/* CTA */}
      <h2 className={sectionH2}>Ready to Order?</h2>
      <p className="text-center text-[#3a2d2d] mb-4">Visit our contact page and place your order now 🎀</p>

      <div className="text-center my-4">
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="px-5 py-2 border-none rounded-xl bg-[#e8b4b8] text-white cursor-pointer transition-all duration-300 hover:bg-[#c97c7c]"
        >
          Order Now 🍰
        </button>
      </div>

      <Footer />
    </>
  );
}
