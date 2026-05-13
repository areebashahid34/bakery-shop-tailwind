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
      <section className="flex flex-col items-center justify-center py-[70px] px-5 text-center bg-[#f7d9c4]">
        <h1 className="text-[45px] text-center text-[#3a2d2d]">Bakery Bliss</h1>
        <p className="max-w-[600px] text-center text-[#5a4a4a]">Luxury handcrafted cakes &amp; desserts made fresh daily</p>
        <a
          className="mt-4 px-[22px] py-3 bg-[#e8b4b8] text-white no-underline rounded-xl cursor-pointer"
          onClick={() => navigate('/menu')}
        >
          Explore Menu
        </a>
      </section>

      {/* SIGNATURE ITEMS */}
      <h2 className="text-center text-[#3a2d2d] mt-6">Signature Items</h2>

      <div className="flex flex-wrap justify-center gap-5 p-5">

        <div className="w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
          <img src="/images/vanillacupcake.jpg" alt="Vanilla Cupcake" className="w-full h-[150px] object-cover rounded-xl" />
          <h3 className="text-center text-[#3a2d2d]">Vanilla Cupcake</h3>
          <p className="text-center text-[#3a2d2d]">Soft creamy classic flavor</p>
        </div>

        <div className="w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
          <img src="/images/strawberrycake.jpg" alt="Strawberry Cake" className="w-full h-[150px] object-cover rounded-xl" />
          <h3 className="text-center text-[#3a2d2d]">Strawberry Cake</h3>
          <p className="text-center text-[#3a2d2d]">Fresh strawberries with soft sponge</p>
        </div>

        <div className="w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
          <img src="/images/chocolatedonut.jpg" alt="Chocolate Donut" className="w-full h-[150px] object-cover rounded-xl" />
          <h3 className="text-center text-[#3a2d2d]">Chocolate Donut</h3>
          <p className="text-center text-[#3a2d2d]">Rich chocolate glaze with soft filling</p>
        </div>

        <div className="w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
          <img src="/images/buttercrossiant.jpg" alt="Butter Croissant" className="w-full h-[150px] object-cover rounded-xl" />
          <h3 className="text-center text-[#3a2d2d]">Butter Croissant</h3>
          <p className="text-center text-[#3a2d2d]">Golden flaky bakery perfection</p>
        </div>

      </div>

      {/* WHY CHOOSE US */}
      <h2 className="text-center text-[#3a2d2d] mt-6">Why Choose Us</h2>

      <div className="flex flex-wrap justify-center gap-5 p-5">
        <div className="w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]"><h3 className="text-center text-[#3a2d2d]">Fresh Daily</h3></div>
        <div className="w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]"><h3 className="text-center text-[#3a2d2d]">Premium Quality</h3></div>
        <div className="w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]"><h3 className="text-center text-[#3a2d2d]">Fast Delivery</h3></div>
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
