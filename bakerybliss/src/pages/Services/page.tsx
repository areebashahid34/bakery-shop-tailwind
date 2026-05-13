import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const card = "w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]";
const cardImg = "w-full h-[150px] object-cover rounded-xl";
const cardTitle = "text-center text-[#3a2d2d] text-base font-bold my-2";
const cardText = "text-center text-[#3a2d2d] text-sm my-1";
const sectionH2 = "text-center text-[#3a2d2d] text-2xl font-bold mt-8 mb-1";

export default function Services() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <h1 className="text-center text-[#3a2d2d] text-4xl font-bold mt-6 mb-2">Our Bakery Services 🍰</h1>
      <p className="text-center text-[#3a2d2d] mb-2">
        From elegant wedding cakes to daily fresh cupcakes — every item is handcrafted with love and premium ingredients.
      </p>

      {/* CAKES */}
      <h2 className={sectionH2}>Cakes Collection 🎂</h2>
      <div className="flex flex-wrap justify-center gap-5 p-5">
        <div className={card}><img src="/images/weddingcake.jpg" alt="Wedding Cake" className={cardImg} /><h3 className={cardTitle}>Wedding Cake</h3><p className={cardText}>Elegant multi-layer custom designs</p></div>
        <div className={card}><img src="/images/birthdaycake.jpg" alt="Birthday Cake" className={cardImg} /><h3 className={cardTitle}>Birthday Cake</h3><p className={cardText}>Perfect for celebrations &amp; surprises</p></div>
      </div>

      {/* CUPCAKES */}
      <h2 className={sectionH2}>Cupcakes 🧁</h2>
      <div className="flex flex-wrap justify-center gap-5 p-5">
        <div className={card}><img src="/images/cupcakeset.jpg" alt="Vanilla Cupcake" className={cardImg} /><h3 className={cardTitle}>Vanilla Cupcake</h3><p className={cardText}>Soft &amp; creamy classic flavor</p></div>
        <div className={card}><img src="/images/chocolatecupcake.jpg" alt="Chocolate Cupcake" className={cardImg} /><h3 className={cardTitle}>Chocolate Cupcake</h3><p className={cardText}>Rich chocolate indulgence</p></div>
      </div>

      {/* SPECIAL SERVICES */}
      <h2 className={sectionH2}>Special Services ⭐</h2>
      <div className="flex flex-wrap justify-center gap-5 p-5">
        <div className={card}><img src="/images/customorder.webp" alt="Custom Orders" className={cardImg} /><h3 className={cardTitle}>Custom Orders</h3><p className={cardText}>Design your dream cake</p></div>
        <div className={card}><img src="/images/homedelivery.jpg" alt="Home Delivery" className={cardImg} /><h3 className={cardTitle}>Home Delivery</h3><p className={cardText}>Fresh delivery at your doorstep</p></div>
        <div className={card}><img src="/images/dessertsgiftbox.jpg" alt="Gift Boxes" className={cardImg} /><h3 className={cardTitle}>Gift Boxes</h3><p className={cardText}>Perfect sweet gifting option</p></div>
      </div>

      {/* CTA */}
      <h2 className={sectionH2}>Ready to Order? 🎀</h2>
      <p className="text-center mb-6">
        <span
          className="text-[#c97c7c] cursor-pointer hover:underline"
          onClick={() => navigate('/contact')}
        >
          Place Your Order Now →
        </span>
      </p>

      <Footer />
    </>
  );
}
