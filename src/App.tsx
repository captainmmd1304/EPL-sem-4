import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import MarketplacePage from './pages/MarketplacePage';
import SellerDashboard from './pages/SellerDashboard';
import OnboardingPage from './pages/OnboardingPage';
import InsightsPage from './pages/InsightsPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/seller/dashboard" element={<SellerDashboard />} />
            <Route path="/seller/onboarding" element={<OnboardingPage />} />
            <Route path="/seller/insights" element={<InsightsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
