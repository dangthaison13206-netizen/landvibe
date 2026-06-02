import React, { useState, useEffect } from 'react';
import RealEstateDashboard from './components/RealEstateDashboard';
import PriceCharts from './components/PriceCharts';
import NewsAggregator from './components/NewsAggregator';
import AuthPortal from './components/AuthPortal';
import PostListing from './components/PostListing';
import PricingPlans from './components/PricingPlans';
import { initialListings } from './data/mockRealEstate';
import { Home, TrendingUp, Newspaper, PlusCircle, CreditCard, User, LogIn, Sparkles } from 'lucide-react';

function App() {
  const [view, setView] = useState('explorer'); // 'explorer', 'charts', 'news', 'post', 'pricing', 'auth'
  
  // Database State management
  const [listings, setListings] = useState(() => {
    const saved = localStorage.getItem('landvibe_listings');
    if (saved) return JSON.parse(saved);
    return initialListings;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('landvibe_user');
    if (saved) return JSON.parse(saved);
    return null;
  });

  useEffect(() => {
    localStorage.setItem('landvibe_listings', JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('landvibe_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('landvibe_user');
    }
  }, [currentUser]);

  // Handlers
  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setView('auth'); // Go to profile view on success
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('auth');
  };

  const handleAddListing = (newListing) => {
    // Add to top of listings
    setListings(prev => [newListing, ...prev]);
    setView('explorer'); // Redirect to home list
  };

  const handleUpgradePlan = (planId) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, plan: planId };
      setCurrentUser(updatedUser);
    }
  };

  // Get total listing count of logged-in user
  const getMyListingsCount = () => {
    if (!currentUser) return 0;
    return listings.filter(l => l.contactPhone === currentUser.phone || l.contactName === currentUser.name).length;
  };

  return (
    <div className="min-h-screen bg-[#090d16] flex flex-col justify-between text-slate-100 select-none antialiased">
      
      {/* Sleek Top Navigation Header */}
      <header className="sticky top-0 bg-[#090d16]/85 backdrop-blur-xl border-b border-slate-900 z-40 px-6 py-4 flex justify-between items-center select-none">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('explorer')}>
          <div className="bg-gradient-to-tr from-indigo-500 to-indigo-600 p-2 rounded-2xl border border-indigo-400/20 shadow-lg shadow-indigo-500/10">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-wide text-white m-0 leading-tight">
              Land<span className="text-indigo-400">Vibe</span>
            </h1>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Real Estate Portal</p>
          </div>
        </div>

        {/* Desktop Nav links */}
        <nav className="hidden md:flex items-center gap-1.5">
          <button 
            onClick={() => setView('explorer')}
            className={`header-link flex items-center gap-1.5 ${view === 'explorer' ? 'header-link-active' : ''}`}
          >
            <Home className="w-4 h-4" />
            <span>Khám Phá</span>
          </button>
          
          <button 
            onClick={() => setView('charts')}
            className={`header-link flex items-center gap-1.5 ${view === 'charts' ? 'header-link-active' : ''}`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Xu Hướng Giá</span>
          </button>

          <button 
            onClick={() => setView('news')}
            className={`header-link flex items-center gap-1.5 ${view === 'news' ? 'header-link-active' : ''}`}
          >
            <Newspaper className="w-4 h-4" />
            <span>Tin Quy Hoạch</span>
          </button>

          <button 
            onClick={() => setView('post')}
            className={`header-link flex items-center gap-1.5 ${view === 'post' ? 'header-link-active' : ''}`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Đăng Tin Rao</span>
          </button>

          <button 
            onClick={() => setView('pricing')}
            className={`header-link flex items-center gap-1.5 ${view === 'pricing' ? 'header-link-active' : ''}`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Gói Dịch Vụ</span>
          </button>
        </nav>

        {/* User Account Button status in header */}
        <button
          onClick={() => setView('auth')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border font-bold text-xs transition-all ${
            currentUser
              ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          {currentUser ? (
            <>
              <User className="w-4 h-4 shrink-0" />
              <span>{currentUser.name}</span>
            </>
          ) : (
            <>
              <LogIn className="w-4 h-4 shrink-0" />
              <span>Đăng Nhập</span>
            </>
          )}
        </button>
      </header>

      {/* Main Content Router Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8 flex flex-col items-center">
        {view === 'explorer' && (
          <RealEstateDashboard 
            listings={listings} 
            onSelectListing={(listing) => {
              // Action handler if needed
            }}
          />
        )}

        {view === 'charts' && (
          <PriceCharts />
        )}

        {view === 'news' && (
          <NewsAggregator />
        )}

        {view === 'post' && (
          <PostListing 
            currentUser={currentUser}
            onAddListing={handleAddListing}
            myListingsCount={getMyListingsCount()}
            onGoToAuth={() => setView('auth')}
          />
        )}

        {view === 'pricing' && (
          <PricingPlans 
            currentUser={currentUser}
            onUpgradePlan={handleUpgradePlan}
            onGoToAuth={() => setView('auth')}
          />
        )}

        {view === 'auth' && (
          <AuthPortal 
            currentUser={currentUser}
            onAuthSuccess={handleAuthSuccess}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Mobile Sticky Bottom Tab Bar */}
      <nav className="md:hidden sticky bottom-0 bg-[#090d16]/90 backdrop-blur-xl border-t border-slate-900 py-3.5 flex justify-around items-center z-40 select-none">
        <button 
          onClick={() => setView('explorer')}
          className={`flex flex-col items-center gap-1 text-[9.5px] font-bold ${view === 'explorer' ? 'text-indigo-400' : 'text-slate-500'}`}
        >
          <Home className="w-5 h-5" />
          <span>Khám Phá</span>
        </button>

        <button 
          onClick={() => setView('charts')}
          className={`flex flex-col items-center gap-1 text-[9.5px] font-bold ${view === 'charts' ? 'text-indigo-400' : 'text-slate-500'}`}
        >
          <TrendingUp className="w-5 h-5" />
          <span>Chỉ Số Giá</span>
        </button>

        <button 
          onClick={() => setView('news')}
          className={`flex flex-col items-center gap-1 text-[9.5px] font-bold ${view === 'news' ? 'text-indigo-400' : 'text-slate-500'}`}
        >
          <Newspaper className="w-5 h-5" />
          <span>Tin Quy Hoạch</span>
        </button>

        <button 
          onClick={() => setView('post')}
          className={`flex flex-col items-center gap-1 text-[9.5px] font-bold ${view === 'post' ? 'text-indigo-400' : 'text-slate-500'}`}
        >
          <PlusCircle className="w-5 h-5" />
          <span>Đăng Tin</span>
        </button>

        <button 
          onClick={() => setView('pricing')}
          className={`flex flex-col items-center gap-1 text-[9.5px] font-bold ${view === 'pricing' ? 'text-indigo-400' : 'text-slate-500'}`}
        >
          <CreditCard className="w-5 h-5" />
          <span>Dịch Vụ</span>
        </button>
      </nav>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-[#090d16]/30 py-6 px-6 text-center text-xs text-slate-500 font-medium">
        <p>© 2026 LandVibe. Nền tảng giao dịch & cào tin bất động sản AI Việt Nam.</p>
        <p className="mt-1 text-[10px] text-slate-600">Được tối ưu hóa tự động hoàn toàn bởi Agent 007.</p>
      </footer>

    </div>
  );
}

export default App;
