// src/App.jsx
import React, { useState } from 'react';
import { AppView } from './types.js';

import Navbar from './components/Navbar.jsx';
import Hero from './components/hero.jsx';
import Features from './components/Features.jsx';
import loginModel from './components/loginModel.jsx';
import diseaseScanner from './components/diseaseScanner.jsx';
import voiceAssistant from './components/voiceAssistant.jsx';
import LiveWeather from './components/liveweather.jsx';
import nearbyofficer from './components/nearbyofficer.jsx';

const App = () => {
  const [view, setView] = useState(AppView.LANDING);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(null);

  const handleAction = (targetView) => {
    if (targetView === AppView.LOGIN) {
      setIsLoginOpen(true);
    } else {
      setActiveFeature(targetView);
    }
  };

  const closeFeature = () => setActiveFeature(null);

  return (
    <div className="min-h-screen">
      <Navbar
        onNavigate={(v) =>
          v === AppView.LOGIN ? setIsLoginOpen(true) : setView(v)
        }
        currentView={view}
      />

      {view === AppView.LANDING && (
        <>
          <Hero onAction={handleAction} />
          <Features />

          {/* SCHEMES SECTION */}
          <section
            id="schemes"
            className="py-24 bg-emerald-950 text-white overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1">
                  <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    Government Support,{' '}
                    <span className="text-emerald-400">Simplified.</span>
                  </h2>

                  <p className="text-xl text-emerald-100/80 mb-8">
                    Access real-time subsidies, market rates, and expert contacts.
                    KrushiMithra bridges the gap between policy and practice.
                  </p>

                  <ul className="space-y-4 mb-8">
                    {[
                      'Real-time PM-Kisan tracking',
                      'Daily APMC Market rates',
                      'District Officer directory',
                      'Crop insurance guidance',
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="text-emerald-400">✔</span>
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex-1 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10 shadow-2xl">
                  <div className="space-y-6">
                    <div className="flex justify-between p-4 bg-white/5 rounded-2xl">
                      <span>Kisan Credit Card (KCC)</span>
                      <span className="bg-emerald-500 px-3 py-1 rounded-full text-xs font-bold">
                        Active
                      </span>
                    </div>

                    <div className="flex justify-between p-4 bg-white/5 rounded-2xl">
                      <span>Fertilizer Subsidy 2024</span>
                      <span className="bg-amber-500 px-3 py-1 rounded-full text-xs font-bold">
                        Apply Now
                      </span>
                    </div>

                    <div className="p-4 bg-emerald-500/20 rounded-2xl">
                      <p className="text-xs text-emerald-300 font-bold mb-1">
                        Market Rate Alert
                      </p>
                      <p className="text-lg font-bold">Onion: ₹2,450 / Quintal</p>
                      <p className="text-xs text-emerald-100/60">
                        +12% from last week
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="py-12 bg-slate-50 border-t">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <h3 className="text-xl font-bold">KrushiMithra AI</h3>
              <p className="text-slate-500 text-sm mt-2">
                © 2024 KrushiMithra AI Tech Pvt Ltd
              </p>
            </div>
          </footer>
        </>
      )}

      {/* FEATURE MODALS */}
      {activeFeature === AppView.DISEASE_SCANNER && (
        <diseaseScanner onClose={closeFeature} />
      )}
      {activeFeature === AppView.VOICE_ASSISTANT && (
        <voiceAssistant onClose={closeFeature} />
      )}
      {activeFeature === AppView.WEATHER && <LiveWeather />}
      {activeFeature === AppView.OFFICER && (
        <NearbyOfficer onClose={closeFeature} />
      )}

      <LoginModel
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={() => {
          setIsLoginOpen(false);
          setView(AppView.LANDING);
        }}
      />
    </div>
  );
};

export default App;
