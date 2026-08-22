import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-5xl font-black text-gray-800 tracking-tight mb-4">
          About <span className="text-orange-500">SpiceRoute</span>
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          A premium, high-performance single page food delivery application built using modern web technologies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Core details card */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
          <p className="text-gray-500 leading-relaxed text-sm font-medium">
            To provide a seamless, quick, and delightful food ordering experience from the best local restaurants.
            By incorporating client-side routing, modular structures, custom hooks, and dynamic status indicators,
            SpiceRoute delivers instant responsiveness and visual excellence.
          </p>
        </div>

        {/* Tech Stack card */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">The Tech Stack</h2>
          <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-gray-700">
            <div className="bg-orange-50/60 text-orange-600 px-3 py-2 rounded-xl border border-orange-100 flex items-center justify-center text-center">
              React 19
            </div>
            <div className="bg-blue-50/60 text-blue-600 px-3 py-2 rounded-xl border border-blue-100 flex items-center justify-center text-center">
              Tailwind CSS
            </div>
            <div className="bg-indigo-50/60 text-indigo-600 px-3 py-2 rounded-xl border border-indigo-100 flex items-center justify-center text-center">
              Parcel Bundler
            </div>
            <div className="bg-emerald-50/60 text-emerald-600 px-3 py-2 rounded-xl border border-emerald-100 flex items-center justify-center text-center">
              Node & Express
            </div>
          </div>
        </div>
      </div>

      {/* Developer Profile card */}
      <div className="bg-gray-50/50 rounded-3xl p-8 border border-gray-150 flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 rounded-full bg-orange-500 text-white flex items-center justify-center text-3xl font-black shadow-lg shadow-orange-500/20">
          LR
        </div>
        <div className="text-center md:text-left space-y-2">
          <h3 className="text-xl font-bold text-gray-800">Likhitha</h3>
          <p className="text-sm font-semibold text-orange-500 uppercase tracking-wider">Frontend & Backend Developer</p>
          <p className="text-sm text-gray-500 max-w-lg leading-relaxed">
            Passionately building clean, high-performance user interfaces and resilient REST APIs.
            This project showcases state management, component architectures, custom hooks, and unified API integrations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
