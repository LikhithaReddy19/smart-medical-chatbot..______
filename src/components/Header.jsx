import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header 
      className="py-3 shadow-sm position-sticky top-0 animate__animated animate__fadeInDown" 
      style={{ 
        background: 'linear-gradient(90deg, #2c3e50, #3498db)', // Professional navy-to-blue gradient
        zIndex: 1000,
        animationDuration: '0.8s'
      }}
    >
      <div className="container d-flex justify-content-between align-items-center">
        {/* Logo */}
        <h1 
          className="h3 fw-bold mb-0" 
          style={{ margin: 0 }}
        >
          <Link 
            to="/" 
            className="text-white text-decoration-none d-flex align-items-center" 
            style={{ 
              fontSize: '1.75rem', 
              letterSpacing: '0.5px', 
              transition: 'color 0.3s ease, transform 0.3s ease' 
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#ecf0f1';
              e.target.style.transform = 'scale(1.03)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#fff';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <span 
              style={{ 
                color: '#e74c3c', 
                fontWeight: '800', 
                marginRight: '5px' 
              }}
            >
              Medi
            </span>
            Hub
          </Link>
        </h1>

        {/* Navigation */}
        <nav>
          <ul className="nav gap-4 align-items-center">
            <li className="nav-item">
              <Link 
                to="/" 
                className="nav-link text-white fw-medium" 
                style={{ 
                  fontSize: '1rem', 
                  padding: '8px 16px', 
                  borderRadius: '8px', 
                  background: 'rgba(255, 255, 255, 0.1)', 
                  transition: 'all 0.3s ease', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.5px' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.color = '#ecf0f1';
                  e.target.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.color = '#fff';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/chatbot" 
                className="nav-link text-white fw-medium" 
                style={{ 
                  fontSize: '1rem', 
                  padding: '8px 16px', 
                  borderRadius: '8px', 
                  background: 'rgba(255, 255, 255, 0.1)', 
                  transition: 'all 0.3s ease', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.5px' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.color = '#ecf0f1';
                  e.target.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.color = '#fff';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Chatbot
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/weather" 
                className="nav-link text-white fw-medium" 
                style={{ 
                  fontSize: '1rem', 
                  padding: '8px 16px', 
                  borderRadius: '8px', 
                  background: 'rgba(255, 255, 255, 0.1)', 
                  transition: 'all 0.3s ease', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.5px' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.color = '#ecf0f1';
                  e.target.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.color = '#fff';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Weather
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/news" 
                className="nav-link text-white fw-medium" 
                style={{ 
                  fontSize: '1rem', 
                  padding: '8px 16px', 
                  borderRadius: '8px', 
                  background: 'rgba(255, 255, 255, 0.1)', 
                  transition: 'all 0.3s ease', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.5px' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.color = '#ecf0f1';
                  e.target.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.color = '#fff';
                  e.target.style.boxShadow = 'none';
                }}
              >
                News
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;