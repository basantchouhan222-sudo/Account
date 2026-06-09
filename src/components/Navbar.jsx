import React from 'react';
import { Wallet, Sun, Moon } from 'lucide-react';

export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="logo-section" onClick={() => window.location.reload()}>
        <Wallet className="logo-icon" size={32} strokeWidth={2.5} />
        <span className="logo-title">ApexSpend</span>
      </div>
      
      <button 
        className="theme-toggle-btn" 
        onClick={toggleTheme} 
        aria-label="Toggle Theme"
        title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
      >
        {theme === 'light' ? (
          <Moon size={22} strokeWidth={2} />
        ) : (
          <Sun size={22} strokeWidth={2} />
        )}
      </button>
    </nav>
  );
}
