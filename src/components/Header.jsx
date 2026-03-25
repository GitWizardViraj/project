import React from 'react';
import { Sun, Moon, Database, ChevronDown } from 'lucide-react';
import './Header.css';

const Header = ({ darkMode, toggleTheme, user }) => {
  return (
    <header className="header-container">
      <div className="header-left">
        <div className="logo-container">
          <Database className="logo-icon" size={24} />
          <span className="logo-text">HireSmart</span>
        </div>
      </div>
      
      <div className="header-right">
        <nav className="nav-links">
          <a href="#" className="active">Analyzer</a>
          <a href="#">Matches</a>
          <a href="#">History</a>
        </nav>
        
        <div className="header-actions">
          <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Theme">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <div className="user-profile">
            <img 
              src={`https://ui-avatars.com/api/?name=${user.name.replace(' ', '+')}&background=random&color=fff&rounded=true`} 
              alt={user.name} 
              className="avatar" 
            />
            <span className="user-name">{user.name.split(' ')[0]}</span>
            <ChevronDown size={14} className="text-secondary" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
