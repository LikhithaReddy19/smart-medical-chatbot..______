import React from 'react';

const Footer = () => {
  return (
    <footer 
      className="py-4 text-white animate__animated animate__fadeInUp" 
      style={{ 
        background: 'linear-gradient(90deg, #2c3e50, #3498db)', // Matches Header's navy-to-blue gradient
        animationDuration: '1s'
      }}
    >
      <div className="container text-center">
        {/* Copyright */}
        <p 
          className="mb-2 fw-light animate__animated animate__fadeIn" 
          style={{ 
            fontSize: '0.95rem', 
            color: '#ecf0f1', 
            animationDelay: '0.2s', 
            animationDuration: '1s' 
          }}
        >
          © {new Date().getFullYear()} MediHub. All rights reserved.
        </p>

        {/* Contact Info */}
        <p 
          className="mb-3 fw-light animate__animated animate__fadeIn" 
          style={{ 
            fontSize: '0.95rem', 
            color: '#ecf0f1', 
            animationDelay: '0.4s', 
            animationDuration: '1s' 
          }}
        >
          Contact:{' '}
          <a 
            href="mailto:support@medihub.com" 
            className="text-decoration-none" 
            style={{ 
              color: '#e74c3c', // Red accent matching logo
              transition: 'color 0.3s ease, transform 0.3s ease' 
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#f39c12'; // Warm hover color
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#e74c3c';
              e.target.style.transform = 'scale(1)';
            }}
          >
            support@medihub.com
          </a>{' '}
          |{' '}
          <span 
            style={{ 
              color: '#ecf0f1', 
              transition: 'color 0.3s ease' 
            }}
            onMouseEnter={(e) => e.target.style.color = '#f39c12'}
            onMouseLeave={(e) => e.target.style.color = '#ecf0f1'}
          >
            +1-800-123-4567
          </span>
        </p>

        {/* Links */}
        <div className="d-flex justify-content-center gap-4">
          <a 
            href="#" 
            className="text-decoration-none fw-medium animate__animated animate__fadeInLeft" 
            style={{ 
              fontSize: '0.9rem', 
              color: '#ecf0f1', 
              padding: '6px 12px', 
              borderRadius: '6px', 
              background: 'rgba(255, 255, 255, 0.1)', 
              transition: 'all 0.3s ease', 
              textTransform: 'uppercase', 
              letterSpacing: '0.5px', 
              animationDelay: '0.6s', 
              animationDuration: '1s' 
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)';
              e.target.style.color = '#f39c12';
              e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              e.target.style.color = '#ecf0f1';
              e.target.style.boxShadow = 'none';
            }}
          >
            Privacy Policy
          </a>
          <a 
            href="#" 
            className="text-decoration-none fw-medium animate__animated animate__fadeInRight" 
            style={{ 
              fontSize: '0.9rem', 
              color: '#ecf0f1', 
              padding: '6px 12px', 
              borderRadius: '6px', 
              background: 'rgba(255, 255, 255, 0.1)', 
              transition: 'all 0.3s ease', 
              textTransform: 'uppercase', 
              letterSpacing: '0.5px', 
              animationDelay: '0.8s', 
              animationDuration: '1s' 
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)';
              e.target.style.color = '#f39c12';
              e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              e.target.style.color = '#ecf0f1';
              e.target.style.boxShadow = 'none';
            }}
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;