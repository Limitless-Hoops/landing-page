import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BrandLogo, LoadingScreen, PageShell, SectionHeader } from '@lh/ui';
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
      } catch {
        // Fail closed if backend is unreachable.
        setIsAllowed(false);
      }
    }
    checkStatus();
  }, []);

  if (isAllowed === null) {
    return <LoadingScreen />;
  }

  if (isAllowed) { // TODO: switch back to !isAllowed
    return (
      <PageShell maxWidth="lg">
        <BrandLogo size="lg" className="mb-8" />
        <SectionHeader
          as="h1"
          title="SCHEDULED MAINTENANCE"
          subtitle="We are currently performing scheduled maintenance. Please check back soon."
        />
      </PageShell>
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
