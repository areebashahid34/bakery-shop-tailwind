import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#fff8f6] border-t border-[#f7d9c4] mt-8">
      <div className="flex justify-around flex-wrap gap-5 p-5">

        <div className="w-[200px]">
          <h3 className="text-center text-[#3a2d2d] mb-2">Bakery Bliss</h3>
          <p className="text-sm text-center text-[#3a2d2d] my-1">
            Freshly baked cakes, cupcakes, pastries &amp; desserts made daily with love and premium ingredients.
          </p>
        </div>

        <div className="w-[200px]">
          <h3 className="text-center text-[#3a2d2d] mb-2">Quick Links</h3>
          <p className="text-sm text-center my-1"><Link to="/" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]">Home</Link></p>
          <p className="text-sm text-center my-1"><Link to="/menu" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]">Menu</Link></p>
          <p className="text-sm text-center my-1"><Link to="/services" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]">Services</Link></p>
          <p className="text-sm text-center my-1"><Link to="/contact" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]">Contact</Link></p>
        </div>

        <div className="w-[200px]">
          <h3 className="text-center text-[#3a2d2d] mb-2">Contact</h3>
          <p className="text-sm text-center text-[#3a2d2d] my-1">📍 Bakery Bliss Store</p>
          <p className="text-sm text-center text-[#3a2d2d] my-1">📞 +92 300 0000000</p>
          <p className="text-sm text-center text-[#3a2d2d] my-1">📧 info@bakerybliss.com</p>
        </div>

      </div>

      <p className="text-center text-[13px] text-[#3a2d2d] py-3">
        © 2026 Bakery Bliss. All Rights Reserved.
      </p>
    </footer>
  );
}
