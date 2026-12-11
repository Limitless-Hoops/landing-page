import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Legal from './pages/Legal';
import Reviews from './pages/Reviews';
import Staff from './pages/Staff';
import { SiteContentProvider } from './context/SiteContentContext';
import { api } from './services/api';

function App() {
  const [isAllowed, setIsAllowed] = useState(null);

  useEffect(() => {
    async function checkStatus() {
      try {
        const res = await api.getSystemStatus();
        const data = res.data || {};
        if (data.global_system === false) {
          setIsAllowed(false);
          return;
        }
        if (data.landing_page === false) {
          setIsAllowed(false);
          return;
        }
        setIsAllowed(true);
      } catch (err) {
        // Fail open if backend is unreachable, or fail closed.
        // Let's fail closed if we can't verify the landing page.
        setIsAllowed(false);
      }
    }
    checkStatus();
  }, []);

  if (isAllowed === null) {
    return <div style={{ height: '100vh', backgroundColor: '#050505' }}></div>; // loading state
  }

  if (isAllowed) { // TODO: switch back to !isAllowed 
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#050505', color: '#fff', flexDirection: 'column' }}>
        <h1 style={{ fontSize: '3rem', margin: '0' }}>MAINTENANCE</h1>
        <p style={{ color: '#9CA3AF', marginTop: '1rem', fontSize: '1.2rem' }}>We are currently performing scheduled maintenance. Please check back soon.</p>
      </div>
    );
  }

  return (
    <SiteContentProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/staff" element={<Staff />} />
          </Routes>
        </Layout>
      </Router>
    </SiteContentProvider>
  );
}

export default App;
