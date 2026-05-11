import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

declare global {
  interface Window {
    Chart: any;
  }
}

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
          datasets: [{
            label: 'Stock Units',
            data: [43, 88, 52, 30, 40, 25],
            backgroundColor: [
              '#e8b4b8', '#f7d9c4', '#c97c7c',
              '#f0c8c8', '#e8b4b8', '#f7d9c4'
            ],
          }]
        },
        options: { responsive: true }
      });
    }

    if (salesChartRef.current && window.Chart) {
      salesChartInstance.current = new window.Chart(salesChartRef.current, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Revenue (Rs.)',
            data: [32000, 41000, 38000, 45000, 52000, 67000, 48000],
            borderColor: '#c97c7c',
            backgroundColor: 'rgba(232,180,184,0.2)',
            fill: true,
            tension: 0.4,
          }]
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

  return (
    <>
      <Navbar />

      {/* HERO BANNER */}
      <section className="dash-hero">
        <div className="dash-hero-text">
          <h1>Bakery Bliss Dashboard</h1>
          <p>Welcome back, Admin! Manage your bakery inventory, track sales, and keep your stock fresh and up to date.</p>
          <p>Today is a great day to bake something wonderful. 🎀</p>
        </div>
        <img src="/images/birthdaycake.jpg" alt="Bakery Bliss featured cake" />
      </section>

      {/* STATS ROW */}
      <section className="dash-section">
        <h2>Live Inventory Overview</h2>
        <p>A quick snapshot of your current bakery stock and daily performance metrics.</p>

        <div className="card-container">
          <div className="card"><h2>128</h2><h3>Total Products</h3><p>All bakery items currently listed in the system across all categories.</p></div>
          <div className="card"><h2>6</h2><h3>Low Stock Alerts</h3><p>Items running critically low and need immediate restocking attention.</p></div>
          <div className="card"><h2>Rs. 45,000</h2><h3>Daily Revenue</h3><p>Total sales revenue generated today from all bakery product orders.</p></div>
          <div className="card"><h2>23</h2><h3>Active Orders</h3><p>Customer orders currently being prepared and processed in the kitchen.</p></div>
          <div className="card"><h2>14</h2><h3>New Customers</h3><p>New customer accounts registered and placed orders today.</p></div>
          <div className="card"><h2>98%</h2><h3>Satisfaction Rate</h3><p>Customer satisfaction score based on recent reviews and feedback.</p></div>
        </div>
      </section>

      {/* STOCK ACTION CARDS */}
      <section className="dash-section" id="stock-actions">
        <h2>Stock Management</h2>
        <p>Use the action cards below to manage your bakery inventory. View, add, update, or remove stock items with ease.</p>

        <div className="card-container">
          <div className="card">
            <img src="/images/viewstock.png" alt="View all stock items" />
            <h2>View All Stock</h2>
            <p>Browse the complete list of all bakery products currently available in your inventory system.</p>
            <button onClick={() => showToast('Loading stock list... 📄')}>View Stock</button>
          </div>
          <div className="card">
            <img src="/images/insert.png" alt="Insert new stock item" />
            <h2>Insert New Stock</h2>
            <p>Add brand new bakery products to the inventory with name, category, price, and quantity.</p>
            <button onClick={() => showToast('Opening insert form... ✏️')}>Insert Stock</button>
          </div>
          <div className="card">
            <img src="/images/updatestock.png" alt="Update existing stock" />
            <h2>Update Stock</h2>
            <p>Edit and update existing product details including price, quantity, and availability status.</p>
            <button onClick={() => showToast('Opening update stock form... ♻️')}>Update Stock</button>
          </div>
          <div className="card">
            <img src="/images/delete.png" alt="Delete stock item" />
            <h2>Delete Stock</h2>
            <p>Permanently remove discontinued or unavailable bakery products from the inventory.</p>
            <button onClick={() => showToast('Select a product to delete... 🗑️')}>Delete Stock</button>
          </div>
        </div>
      </section>

      {/* STOCK ANALYTICS CHART */}
      <section className="dash-section">
        <h2>Stock Analytics</h2>
        <p>Visual breakdown of stock levels across all bakery product categories.</p>
        <div className="card-container">
          <div className="card dash-chart-card">
            <canvas ref={stockChartRef}></canvas>
            <p>Monthly stock distribution across Cakes, Cupcakes, Pastries, Breads, Donuts, and Beverages.</p>
          </div>
        </div>
      </section>

      {/* SALES TREND CHART */}
      <section className="dash-section">
        <h2>Weekly Sales Trend</h2>
        <p>Track your daily revenue performance over the past week to identify peak sales days.</p>
        <div className="card-container">
          <div className="card dash-chart-card">
            <canvas ref={salesChartRef}></canvas>
            <p>Revenue trend from Monday to Sunday — helping you plan baking schedules efficiently.</p>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="dash-section">
        <h2>Featured Bakery Products</h2>
        <p>Top-selling and most loved items from the Bakery Bliss collection.</p>

        <div className="card-container">
          <div className="card"><img src="/images/chocolatefudgecake.jpg" alt="Chocolate Fudge Cake" /><h3>Chocolate Fudge Cake</h3><p>Rich dark chocolate layers with smooth fudge frosting.</p><p>Stock: 18 units &nbsp;|&nbsp; Rs. 2,500</p></div>
          <div className="card"><img src="/images/redvelvetcake.jpg" alt="Red Velvet Cake" /><h3>Red Velvet Cake</h3><p>Classic red velvet with cream cheese frosting.</p><p>Stock: 12 units &nbsp;|&nbsp; Rs. 2,800</p></div>
          <div className="card"><img src="/images/cheesecake.jpg" alt="Cheesecake" /><h3>New York Cheesecake</h3><p>Dense and creamy cheesecake on a buttery biscuit base.</p><p>Stock: 9 units &nbsp;|&nbsp; Rs. 2,200</p></div>
          <div className="card"><img src="/images/weddingcake.jpg" alt="Wedding Cake" /><h3>Wedding Cake</h3><p>Elegant multi-tier wedding cake with custom floral decorations.</p><p>Stock: 4 units &nbsp;|&nbsp; Rs. 15,000</p></div>
          <div className="card"><img src="/images/blueberrycupcake.jpg" alt="Blueberry Cupcake" /><h3>Blueberry Cupcake</h3><p>Moist vanilla cupcake topped with fresh blueberry buttercream.</p><p>Stock: 35 units &nbsp;|&nbsp; Rs. 350</p></div>
          <div className="card"><img src="/images/buttercrossiant.jpg" alt="Butter Croissant" /><h3>Butter Croissant</h3><p>Golden, flaky, and buttery croissant baked fresh every morning.</p><p>Stock: 50 units &nbsp;|&nbsp; Rs. 280</p></div>
          <div className="card"><img src="/images/applepieslice.jpg" alt="Apple Pie Slice" /><h3>Apple Pie Slice</h3><p>Warm cinnamon apple filling in a golden pastry crust.</p><p>Stock: 22 units &nbsp;|&nbsp; Rs. 450</p></div>
          <div className="card"><img src="/images/creampuff.jpg" alt="Cream Puff" /><h3>Cream Puff</h3><p>Light choux pastry filled with fresh whipped cream.</p><p>Stock: 28 units &nbsp;|&nbsp; Rs. 320</p></div>
        </div>
      </section>

      {/* RECENT STOCK TABLE */}
      <section className="dash-section">
        <h2>Recent Stock Entries</h2>
        <p>Latest products added or updated in the inventory system.</p>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price (Rs.)</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {stockRows.map((row, i) => (
                <tr key={i} data-status={row.status}>
                  <td>{row.name}</td>
                  <td>{row.category}</td>
                  <td>{row.price}</td>
                  <td>{row.qty}</td>
                  <td>{row.status}</td>
                  <td>{row.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="dash-section">
        <h2>Quick Navigation</h2>
        <p>Jump to any section of the Bakery Bliss website directly from the dashboard.</p>

        <div className="card-container">
          <div className="card">
            <img src="/images/browsemenu.jpg" alt="Menu page" />
            <h3>Browse Menu</h3>
            <p>Explore the full range of bakery products available for customers to order online.</p>
            <button onClick={() => navigate('/menu')}>Go to Menu</button>
          </div>
          <div className="card">
            <img src="/images/contactus.jpg" alt="Contact page" />
            <h3>Contact Us</h3>
            <p>Get in touch with the Bakery Bliss team for inquiries, feedback, or custom order requests.</p>
            <button onClick={() => navigate('/contact')}>Contact</button>
          </div>
          <div className="card">
            <img src="/images/customersignup.jpg" alt="Signup page" />
            <h3>Customer Signup</h3>
            <p>Register new customer accounts and manage user access to the Bakery Bliss platform.</p>
            <button onClick={() => navigate('/signup')}>Signup</button>
          </div>
          <div className="card">
            <img src="/images/adminlogin.jpg" alt="Login page" />
            <h3>Admin Login</h3>
            <p>Secure login portal for bakery administrators and staff to access the management system.</p>
            <button onClick={() => navigate('/login')}>Login</button>
          </div>
        </div>
      </section>

      {/* TOAST CONTAINER */}
      <div id="toast">
        {toasts.map((t) => (
          <div key={t.id} className="toast">{t.message}</div>
        ))}
      </div>

      <Footer />
    </>
  );
}
