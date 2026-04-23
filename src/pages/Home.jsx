import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-sm font-medium mb-6">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
        </span>
        Navigator App 2.0
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
        Organize your <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500">workflow</span>
      </h1>
      
      <p className="max-w-2xl text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
        The simplest way to manage your items. Create, edit, and keep track of everything in one beautiful dashboard.
      </p>
      
      <div className="flex gap-4">
        <Link to="/dashboard" className="px-8 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all duration-200 shadow-lg shadow-cyan-500/25">
          Get Started
        </Link>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="px-8 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-all duration-200 border border-slate-700">
          Learn More
        </a>
      </div>
    </div>
  );
}

export default Home;