import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

declare global {
  interface Window { Chart: any; }
}

const card = "w-[220px] bg-white rounded-xl text-center p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]";
const cardImg = "w-full h-[150px] object-cover rounded-xl";
const cardTitle = "text-center text-[#3a2d2d]";
const cardText = "text-center text-[#5a4a4a] text-[13px] leading-relaxed mb-2";
const btn = "px-3 py-2 border-none rounded-xl bg-[#e8b4b8] text-white cursor-pointer transition-all duration-300 hover:bg-[#c97c7c]";

export default function Dashboard() {
  const navigate = useNavigate();
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  function showToast(message: string) {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  const stockChartRef = useRef<HTMLCanvasElement>(null);
  const salesChartRef = useRef<HTMLCanvasElement>(null);
  const stockChartInstance = useRef<any>(null);
  const salesChartInstance = useRef<any>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
    script.async = true;
    script.onload = () => initCharts();
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
      stockChartInstance.current?.destroy();
      salesChartInstance.current?.destroy();
    };
  }, []);

  function initCharts() {
    if (stockChartRef.current && window.Chart) {
      stockChartInstance.current = new window.Chart(stockChartRef.current, {
        type: 'bar',
        data: {
          labels: ['Cakes', 'Cupcakes', 'Pastries', 'Breads', 'Donuts', 'Beverages'],
          datasets: [{ label: 'Stock Units', data: [43, 88, 52, 30, 40, 25], backgroundColor: ['#e8b4b8', '#f7d9c4', '#c97c7c', '#f0c8c8', '#e8b4b8', '#f7d9c4'] }]
        },
        options: { responsive: true }
      });
    }
    if (salesChartRef.current && window.Chart) {
      salesChartInstance.current = new window.Chart(salesChartRef.current, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{ label: 'Revenue (Rs.)', data: [32000, 41000, 38000, 45000, 52000, 67000, 48000], borderColor: '#c97c7c', backgroundColor: 'rgba(232,180,184,0.2)', fill: true, tension: 0.4 }]
        },
        options: { responsive: true }
      });
    }
  }

  const stockRows = [
    { name: 'Chocolate Fudge Cake', category: 'Cakes', price: '2,500', qty: 18, status: 'In Stock', updated: '10 May 2026' },
    { name: 'Blueberry Cupcake', category: 'Cupcakes', price: '350', qty: 35, status: 'In Stock', updated: '10 May 2026' },
    { name: 'Butter Croissant', category: 'Pastries', price: '280', qty: 50, status: 'In Stock', updated: '09 May 2026' },
    { name: 'Red Velvet Cake', category: 'Cakes', price: '2,800', qty: 12, status: 'In Stock', updated: '09 May 2026' },
    { name: 'Vanilla Cupcake', category: 'Cupcakes', price: '300', qty: 3, status: 'Low Stock', updated: '08 May 2026' },
    { name: 'Fresh Bread Loaf', category: 'Breads', price: '180', qty: 0, status: 'Out of Stock', updated: '08 May 2026' },
    { name: 'Apple Pie Slice', category: 'Pastries', price: '450', qty: 22, status: 'In Stock', updated: '07 May 2026' },
    { name: 'Chocolate Donut', category: 'Donuts', price: '220', qty: 40, status: 'In Stock', updated: '07 May 2026' },
    { name: 'Cheesecake', category: 'Cakes', price: '2,200', qty: 9, status: 'In Stock', updated: '06 May 2026' },
    { name: 'Cream Puff', category: 'Pastries', price: '320', qty: 2, status: 'Low Stock', updated: '06 May 2026' },
  ];

  function rowClass(status: string) {
    if (status === 'Low Stock') return 'bg-[#fff3e0]';
    if (status === 'Out of Stock') return 'bg-[#fdecea] text-[#c0392b]';
    return '';
  }

  return (
    <>
      <Navbar />

      {/* HERO BANNER */}
      <section className="flex items-center justify-between gap-8 px-[60px] py-[50px] bg-[#f7d9c4] flex-wrap">
        <div className="flex-1 min-w-[260px]">
          <h1 className="text-[42px] text-left text-[#3a2d2d] mb-3">Bakery Bliss Dashboard</h1>
          <p className="text-left text-[#5a4a4a] max-w-[520px] leading-[1.7] my-1">Welcome back, Admin! Manage your bakery inventory, track sales, and keep your stock fresh and up to date.</p>
          <p className="text-left text-[#5a4a4a] my-1">Today is a great day to bake something wonderful. 🎀</p>
        </div>
        <img src="/images/birthdaycake.jpg" alt="Bakery Bliss featured cake" className="w-[340px] h-[260px] object-cover rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] shrink-0 max-md:w-full max-md:h-[200px]" />
      </section>

      {/* STATS ROW */}
      <section className="px-5 pt-10 pb-5">
        <h2 className="text-center text-[28px] text-[#3a2d2d] mb-1">Live Inventory Overview</h2>
        <p className="text-center text-[#5a4a4a] max-w-[700px] mx-auto mb-5 leading-relaxed">A quick snapshot of your current bakery stock and daily performance metrics.</p>
        <div className="flex flex-wrap justify-center gap-5 p-5">
          <div className={card}><h2 className="text-[36px] text-center text-[#c97c7c] mb-1">128</h2><h3 className="text-[15px] font-bold text-center text-[#3a2d2d] mb-2">Total Products</h3><p className={cardText}>All bakery items currently listed in the system across all categories.</p></div>
          <div className={card}><h2 className="text-[36px] text-center text-[#c97c7c] mb-1">6</h2><h3 className="text-[15px] font-bold text-center text-[#3a2d2d] mb-2">Low Stock Alerts</h3><p className={cardText}>Items running critically low and need immediate restocking attention.</p></div>
          <div className={card}><h2 className="text-[36px] text-center text-[#c97c7c] mb-1">Rs. 45,000</h2><h3 className="text-[15px] font-bold text-center text-[#3a2d2d] mb-2">Daily Revenue</h3><p className={cardText}>Total sales revenue generated today from all bakery product orders.</p></div>
          <div className={card}><h2 className="text-[36px] text-center text-[#c97c7c] mb-1">23</h2><h3 className="text-[15px] font-bold text-center text-[#3a2d2d] mb-2">Active Orders</h3><p className={cardText}>Customer orders currently being prepared and processed in the kitchen.</p></div>
          <div className={card}><h2 className="text-[36px] text-center text-[#c97c7c] mb-1">14</h2><h3 className="text-[15px] font-bold text-center text-[#3a2d2d] mb-2">New Customers</h3><p className={cardText}>New customer accounts registered and placed orders today.</p></div>
          <div className={card}><h2 className="text-[36px] text-center text-[#c97c7c] mb-1">98%</h2><h3 className="text-[15px] font-bold text-center text-[#3a2d2d] mb-2">Satisfaction Rate</h3><p className={cardText}>Customer satisfaction score based on recent reviews and feedback.</p></div>
        </div>
      </section>

      {/* STOCK ACTION CARDS */}
      <section className="px-5 pt-10 pb-5" id="stock-actions">
        <h2 className="text-center text-[28px] text-[#3a2d2d] mb-1">Stock Management</h2>
        <p className="text-center text-[#5a4a4a] max-w-[700px] mx-auto mb-5 leading-relaxed">Use the action cards below to manage your bakery inventory. View, add, update, or remove stock items with ease.</p>
        <div className="flex flex-wrap justify-center gap-5 p-5">
          <div className={card}>
            <img src="/images/viewstock.png" alt="View all stock items" className={cardImg} />
            <h2 className="text-center text-[#3a2d2d]">View All Stock</h2>
            <p className={cardText}>Browse the complete list of all bakery products currently available in your inventory system.</p>
            <button className={btn} onClick={() => showToast('Loading stock list... 📄')}>View Stock</button>
          </div>
          <div className={card}>
            <img src="/images/insert.png" alt="Insert new stock item" className={cardImg} />
            <h2 className="text-center text-[#3a2d2d]">Insert New Stock</h2>
            <p className={cardText}>Add brand new bakery products to the inventory with name, category, price, and quantity.</p>
            <button className={btn} onClick={() => showToast('Opening insert form... ✏️')}>Insert Stock</button>
          </div>
          <div className={card}>
            <img src="/images/updatestock.png" alt="Update existing stock" className={cardImg} />
            <h2 className="text-center text-[#3a2d2d]">Update Stock</h2>
            <p className={cardText}>Edit and update existing product details including price, quantity, and availability status.</p>
            <button className={btn} onClick={() => showToast('Opening update stock form... ♻️')}>Update Stock</button>
          </div>
          <div className={card}>
            <img src="/images/delete.png" alt="Delete stock item" className={cardImg} />
            <h2 className="text-center text-[#3a2d2d]">Delete Stock</h2>
            <p className={cardText}>Permanently remove discontinued or unavailable bakery products from the inventory.</p>
            <button className={btn} onClick={() => showToast('Select a product to delete... 🗑️')}>Delete Stock</button>
          </div>
        </div>
      </section>

      {/* STOCK ANALYTICS CHART */}
      <section className="px-5 pt-10 pb-5">
        <h2 className="text-center text-[28px] text-[#3a2d2d] mb-1">Stock Analytics</h2>
        <p className="text-center text-[#5a4a4a] max-w-[700px] mx-auto mb-5 leading-relaxed">Visual breakdown of stock levels across all bakery product categories.</p>
        <div className="flex flex-wrap justify-center gap-5 p-5">
          <div className="w-full max-w-[860px] bg-white rounded-xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] box-border">
            <canvas ref={stockChartRef} className="w-full max-h-[340px]"></canvas>
            <p className="text-center text-[#3a2d2d]">Monthly stock distribution across Cakes, Cupcakes, Pastries, Breads, Donuts, and Beverages.</p>
          </div>
        </div>
      </section>

      {/* SALES TREND CHART */}
      <section className="px-5 pt-10 pb-5">
        <h2 className="text-center text-[28px] text-[#3a2d2d] mb-1">Weekly Sales Trend</h2>
        <p className="text-center text-[#5a4a4a] max-w-[700px] mx-auto mb-5 leading-relaxed">Track your daily revenue performance over the past week to identify peak sales days.</p>
        <div className="flex flex-wrap justify-center gap-5 p-5">
          <div className="w-full max-w-[860px] bg-white rounded-xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] box-border">
            <canvas ref={salesChartRef} className="w-full max-h-[340px]"></canvas>
            <p className="text-center text-[#3a2d2d]">Revenue trend from Monday to Sunday — helping you plan baking schedules efficiently.</p>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="px-5 pt-10 pb-5">
        <h2 className="text-center text-[28px] text-[#3a2d2d] mb-1">Featured Bakery Products</h2>
        <p className="text-center text-[#5a4a4a] max-w-[700px] mx-auto mb-5 leading-relaxed">Top-selling and most loved items from the Bakery Bliss collection.</p>
        <div className="flex flex-wrap justify-center gap-5 p-5">
          <div className={card}><img src="/images/chocolatefudgecake.jpg" alt="Chocolate Fudge Cake" className={cardImg} /><h3 className={cardTitle}>Chocolate Fudge Cake</h3><p className={cardText}>Rich dark chocolate layers with smooth fudge frosting.</p><p className={cardText}>Stock: 18 units | Rs. 2,500</p></div>
          <div className={card}><img src="/images/redvelvetcake.jpg" alt="Red Velvet Cake" className={cardImg} /><h3 className={cardTitle}>Red Velvet Cake</h3><p className={cardText}>Classic red velvet with cream cheese frosting.</p><p className={cardText}>Stock: 12 units | Rs. 2,800</p></div>
          <div className={card}><img src="/images/cheesecake.jpg" alt="Cheesecake" className={cardImg} /><h3 className={cardTitle}>New York Cheesecake</h3><p className={cardText}>Dense and creamy cheesecake on a buttery biscuit base.</p><p className={cardText}>Stock: 9 units | Rs. 2,200</p></div>
          <div className={card}><img src="/images/weddingcake.jpg" alt="Wedding Cake" className={cardImg} /><h3 className={cardTitle}>Wedding Cake</h3><p className={cardText}>Elegant multi-tier wedding cake with custom floral decorations.</p><p className={cardText}>Stock: 4 units | Rs. 15,000</p></div>
          <div className={card}><img src="/images/blueberrycupcake.jpg" alt="Blueberry Cupcake" className={cardImg} /><h3 className={cardTitle}>Blueberry Cupcake</h3><p className={cardText}>Moist vanilla cupcake topped with fresh blueberry buttercream.</p><p className={cardText}>Stock: 35 units | Rs. 350</p></div>
          <div className={card}><img src="/images/buttercrossiant.jpg" alt="Butter Croissant" className={cardImg} /><h3 className={cardTitle}>Butter Croissant</h3><p className={cardText}>Golden, flaky, and buttery croissant baked fresh every morning.</p><p className={cardText}>Stock: 50 units | Rs. 280</p></div>
          <div className={card}><img src="/images/applepieslice.jpg" alt="Apple Pie Slice" className={cardImg} /><h3 className={cardTitle}>Apple Pie Slice</h3><p className={cardText}>Warm cinnamon apple filling in a golden pastry crust.</p><p className={cardText}>Stock: 22 units | Rs. 450</p></div>
          <div className={card}><img src="/images/creampuff.jpg" alt="Cream Puff" className={cardImg} /><h3 className={cardTitle}>Cream Puff</h3><p className={cardText}>Light choux pastry filled with fresh whipped cream.</p><p className={cardText}>Stock: 28 units | Rs. 320</p></div>
        </div>
      </section>

      {/* RECENT STOCK TABLE */}
      <section className="px-5 pt-10 pb-5">
        <h2 className="text-center text-[28px] text-[#3a2d2d] mb-1">Recent Stock Entries</h2>
        <p className="text-center text-[#5a4a4a] max-w-[700px] mx-auto mb-5 leading-relaxed">Latest products added or updated in the inventory system.</p>
        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse bg-white">
            <thead>
              <tr>
                <th className="bg-[#e8b4b8] p-3 text-[#3a2d2d]">Product Name</th>
                <th className="bg-[#e8b4b8] p-3 text-[#3a2d2d]">Category</th>
                <th className="bg-[#e8b4b8] p-3 text-[#3a2d2d]">Price (Rs.)</th>
                <th className="bg-[#e8b4b8] p-3 text-[#3a2d2d]">Quantity</th>
                <th className="bg-[#e8b4b8] p-3 text-[#3a2d2d]">Status</th>
                <th className="bg-[#e8b4b8] p-3 text-[#3a2d2d]">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {stockRows.map((row, i) => (
                <tr key={i} className={`${rowClass(row.status)} ${i % 2 === 1 ? 'bg-[#fff3ea]' : ''} hover:bg-[#f7d9c4]`}>
                  <td className="text-center p-3">{row.name}</td>
                  <td className="text-center p-3">{row.category}</td>
                  <td className="text-center p-3">{row.price}</td>
                  <td className="text-center p-3">{row.qty}</td>
                  <td className={`text-center p-3 ${row.status === 'In Stock' ? 'text-[#2e7d32] font-bold' : ''}`}>{row.status}</td>
                  <td className="text-center p-3">{row.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="px-5 pt-10 pb-5">
        <h2 className="text-center text-[28px] text-[#3a2d2d] mb-1">Quick Navigation</h2>
        <p className="text-center text-[#5a4a4a] max-w-[700px] mx-auto mb-5 leading-relaxed">Jump to any section of the Bakery Bliss website directly from the dashboard.</p>
        <div className="flex flex-wrap justify-center gap-5 p-5">
          <div className={card}><img src="/images/browsemenu.jpg" alt="Menu page" className={cardImg} /><h3 className={cardTitle}>Browse Menu</h3><p className={cardText}>Explore the full range of bakery products available for customers to order online.</p><button className={btn} onClick={() => navigate('/menu')}>Go to Menu</button></div>
          <div className={card}><img src="/images/contactus.jpg" alt="Contact page" className={cardImg} /><h3 className={cardTitle}>Contact Us</h3><p className={cardText}>Get in touch with the Bakery Bliss team for inquiries, feedback, or custom order requests.</p><button className={btn} onClick={() => navigate('/contact')}>Contact</button></div>
          <div className={card}><img src="/images/customersignup.jpg" alt="Signup page" className={cardImg} /><h3 className={cardTitle}>Customer Signup</h3><p className={cardText}>Register new customer accounts and manage user access to the Bakery Bliss platform.</p><button className={btn} onClick={() => navigate('/signup')}>Signup</button></div>
          <div className={card}><img src="/images/adminlogin.jpg" alt="Login page" className={cardImg} /><h3 className={cardTitle}>Admin Login</h3><p className={cardText}>Secure login portal for bakery administrators and staff to access the management system.</p><button className={btn} onClick={() => navigate('/login')}>Login</button></div>
        </div>
      </section>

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

      <Footer />
    </>
  );
}
