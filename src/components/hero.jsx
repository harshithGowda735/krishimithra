import React from 'react';
import { AppView } from '../types';

const Hero = ({ onAction }) => {
  return (
    <div className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000"
          alt="Green agriculture fields"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-emerald-800/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-medium mb-6 border border-white/20">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Empowering 10,000+ Farmers Across India
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            KrushiMithra <span className="text-emerald-400">AI</span>
          </h1>

          <p className="text-xl md:text-2xl text-emerald-50 mb-8 max-w-2xl font-light">
            Live Weather Alerts • Crop & Fruit Disease Detection • Market & Subsidy
            Guidance • Voice Support
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => onAction(AppView.VOICE_ASSISTANT)}
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-900/20 transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" />
              </svg>
              Speak to KrushiMithra
            </button>

            <button
              onClick={() => onAction(AppView.DISEASE_SCANNER)}
              className="px-8 py-4 bg-white hover:bg-emerald-50 text-emerald-900 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Upload Crop Image
            </button>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="flex-1 relative hidden lg:block">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800"
              alt="Farmer with phone"
              className="rounded-3xl shadow-2xl border-4 border-white/20 w-full max-w-md mx-auto"
            />

            {/* Weather Card */}
            <div className="absolute top-10 -left-10 bg-white/90 p-4 rounded-2xl shadow-xl animate-float">
              <p className="text-sm font-bold">Heavy Rain 2 PM</p>
            </div>

            {/* AI Result */}
            <div className="absolute top-1/2 -right-4 -translate-y-1/2 p-4 bg-emerald-600/90 rounded-2xl text-white shadow-2xl">
              <p className="text-xs uppercase font-bold">AI Scan Result</p>
              <p className="text-sm">Crop: Wheat</p>
              <p className="text-sm font-bold text-emerald-200">Healthy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
