import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const getLinkClass = (path) => {
    const baseClass = "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200";
    if (location.pathname === path) {
      return `${baseClass} bg-cyan-500/10 text-cyan-400 shadow-sm border border-cyan-500/20`;
    }
    return `${baseClass} text-slate-400 hover:text-slate-100 hover:bg-slate-800`;
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-linear-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Navigator</span>
          </div>
          <div className="flex gap-2">
            <Link to="/" className={getLinkClass("/")}>Home</Link>
            <Link to="/dashboard" className={getLinkClass("/dashboard")}>Dashboard</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;