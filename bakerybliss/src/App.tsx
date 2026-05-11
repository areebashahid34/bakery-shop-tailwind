import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home/page';
import Dashboard from './pages/Dashboard/page';
import Menu from './pages/Menu/page';
import Login from './pages/Login/page';
import Signup from './pages/Signup/page';
import Services from './pages/Services/page';
import Contact from './pages/Contact/page';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
