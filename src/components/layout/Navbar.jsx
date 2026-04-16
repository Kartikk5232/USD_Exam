import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { HeartHandshake, LogOut, User, Menu } from 'lucide-react';
import './Layout.css';

export const Navbar = () => {
  const { currentRole, currentUser, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <HeartHandshake className="logo-icon" />
          <span>VolunMatch</span>
        </Link>
        <div className="navbar-links">
          {currentRole === 'guest' && (
            <>
              <Link to="/opportunities" className="nav-link">Opportunities</Link>
              <Link to="/login" className="btn btn-primary">Login / Sign Up</Link>
            </>
          )}
          {currentRole === 'volunteer' && (
            <>
              <Link to="/opportunities" className="nav-link">Find Opportunities</Link>
              <Link to="/dashboard/volunteer" className="nav-link">My Dashboard</Link>
              <div className="user-menu">
                <Link to="/profile">
                  <img src={currentUser?.avatar} alt="avatar" className="avatar" title="Edit Profile" />
                </Link>
                <button onClick={handleLogout} className="btn-icon" title="Logout">
                  <LogOut size={20} />
                </button>
              </div>
            </>
          )}
          {currentRole === 'ngo' && (
            <>
              <div className="user-menu">
                <Link to="/profile">
                  <img src={currentUser?.avatar} alt="avatar" className="avatar" title="Edit Profile" />
                </Link>
                <button onClick={handleLogout} className="btn-icon" title="Logout">
                  <LogOut size={20} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
