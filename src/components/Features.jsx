import React from 'react';

const featureList = [
  {
    title: "Live Weather & Rain Alerts",
    description:
      "Hyper-local weather forecasts and flood warnings directly to your phone.",
    icon: "M19 14l-7 7m0 0l-7-7m7 7V3",
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Voice Support in Local Language",
    description:
      "No typing needed. Just speak to get instant farming solutions.",
    icon:
      "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z",
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "Crop Disease Detection",
    description:
      "Snap a photo and get AI diagnosis and treatment plans in seconds.",
    icon:
      "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z",
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    title: "Fertilizer Recommendation",
    description:
      "Optimized chemical and organic fertilizer ratios based on soil and crop.",
    icon:
      "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-2.574.345L7 15.143V8h5v.586a1 1 0 00.707.707l1.414 1.414a1 1 0 00.707-.293l3.3-3.3a1 1 0 011.414 1.414l-3.3 3.3a1 1 0 00-.293.707V15H20v1a1 1 0 01-1 1h-2a1 1 0 01-1-1v-1h-2.586a1 1 0 00-.707.293l-1.414 1.414a1 1 0 01-1.414-1.414l1.414-1.414a1 1 0 00.293-.707V10H6v7a2 2 0 002 2h10a2 2 0 002-2v-1.572z",
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "Gov Schemes & Subsidies",
    description:
      "Never miss a government benefit. We track all PM-Kisan and local updates.",
    icon:
      "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    color: "bg-red-50 text-red-600"
  },
  {
    title: "Agriculture Officer Connect",
    description:
      "One-click call to your nearest Krishi Vigyan Kendra or support officer.",
    icon:
      "M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586M11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z",
    color: "bg-teal-50 text-teal-600"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            Everything a Farmer Needs
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Powerful AI tools designed for ease of use in the field.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-2xl hover:shadow-emerald-100 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d={feature.icon}
                  />
                </svg>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
