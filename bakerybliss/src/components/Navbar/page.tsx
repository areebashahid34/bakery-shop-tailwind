import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center px-5 py-4 bg-[#f7d9c4] sticky top-0 z-50">
      <Link to="/" className="no-underline font-bold text-[#3a2d2d]">
        Bakery Bliss
      </Link>

      <span
        className="text-2xl cursor-pointer md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </span>

      <ul
        className={`
          md:flex md:flex-row md:static md:bg-transparent md:w-auto md:p-0 md:gap-4
          list-none m-0 gap-4
          ${menuOpen
            ? 'flex flex-col absolute right-0 top-[60px] bg-white w-[180px] p-3 shadow-md'
            : 'hidden md:flex'
          }
        `}
      >
        <li><Link to="/" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/dashboard" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]" onClick={() => setMenuOpen(false)}>Dashboard</Link></li>
        <li><Link to="/menu" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]" onClick={() => setMenuOpen(false)}>Menu</Link></li>
        <li><Link to="/login" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]" onClick={() => setMenuOpen(false)}>Login</Link></li>
        <li><Link to="/signup" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]" onClick={() => setMenuOpen(false)}>Signup</Link></li>
        <li><Link to="/services" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]" onClick={() => setMenuOpen(false)}>Services</Link></li>
        <li><Link to="/contact" className="no-underline text-[#3a2d2d] hover:text-[#c97c7c]" onClick={() => setMenuOpen(false)}>Contact</Link></li>
      </ul>
    </nav>
  );
}
