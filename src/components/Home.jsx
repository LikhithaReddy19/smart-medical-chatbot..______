import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div 
      className="container-fluid py-5" 
      style={{ 
        background: 'linear-gradient(135deg, #ff9a9e, #fad0c4)',
        minHeight: '100vh',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* Animated Background Circles */}
      <div 
        className="position-absolute animate__animated animate__fadeIn" 
        style={{ 
          top: '-50px', 
          left: '-50px', 
          width: '200px', 
          height: '200px', 
          background: 'rgba(255, 255, 255, 0.3)', 
          borderRadius: '50%', 
          animationDuration: '2s', 
          animationDelay: '0.5s' 
        }}
      ></div>
      <div 
        className="position-absolute animate__animated animate__fadeIn" 
        style={{ 
          bottom: '-100px', 
          right: '-100px', 
          width: '300px', 
          height: '300px', 
          background: 'rgba(255, 255, 255, 0.2)', 
          borderRadius: '50%', 
          animationDuration: '2s', 
          animationDelay: '1s' 
        }}
      ></div>

      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div 
            className="card shadow-lg animate__animated animate__zoomIn" 
            style={{ 
              borderRadius: '25px', 
              background: 'rgba(255, 255, 255, 0.95)', 
              backdropFilter: 'blur(15px)', 
              border: '1px solid rgba(255, 255, 255, 0.3)', 
              padding: '2.5rem', 
              animationDuration: '1s' 
            }}
          >
            <h2 
              className="card-title fw-bold mb-4 text-center" 
              style={{ 
                fontSize: '2.5rem', 
                color: '#ff6b6b', 
                textShadow: '0 2px 5px rgba(0, 0, 0, 0.2)', 
                letterSpacing: '1px' 
              }}
            >
              Welcome to MediHub
            </h2>
            <p 
              className="card-text lead mb-5 text-center animate__animated animate__fadeInUp" 
              style={{ 
                fontSize: '1.25rem', 
                color: '#2d3436', 
                animationDelay: '0.5s', 
                animationDuration: '1s' 
              }}
            >
              Your trusted resource for health information and updates.
            </p>

            {/* Buttons */}
            <div className="d-flex flex-column flex-md-row justify-content-center gap-4 mb-5">
              <Link 
                to="/chatbot" 
                className="btn animate__animated animate__bounceIn" 
                style={{ 
                  background: 'linear-gradient(45deg, #ff6b6b, #ff8e53)', 
                  color: '#fff', 
                  padding: '12px 30px', 
                  borderRadius: '25px', 
                  fontSize: '1.1rem', 
                  fontWeight: '600', 
                  boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)', 
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease', 
                  animationDelay: '0.8s', 
                  animationDuration: '1s' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 6px 20px rgba(255, 107, 107, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
                }}
              >
                Chat with Us
              </Link>
              <Link 
                to="/weather" 
                className="btn btn-outline animate__animated animate__bounceIn" 
                style={{ 
                  border: '2px solid #ff6b6b', 
                  color: '#ff6b6b', 
                  padding: '12px 30px', 
                  borderRadius: '25px', 
                  fontSize: '1.1rem', 
                  fontWeight: '600', 
                  background: '#fff', 
                  transition: 'all 0.3s ease', 
                  animationDelay: '1s', 
                  animationDuration: '1s' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'linear-gradient(45deg, #ff6b6b, #ff8e53)';
                  e.target.style.color = '#fff';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#fff';
                  e.target.style.color = '#ff6b6b';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Check Weather
              </Link>
              <Link 
                to="/news" 
                className="btn btn-outline animate__animated animate__bounceIn" 
                style={{ 
                  border: '2px solid #ff6b6b', 
                  color: '#ff6b6b', 
                  padding: '12px 30px', 
                  borderRadius: '25px', 
                  fontSize: '1.1rem', 
                  fontWeight: '600', 
                  background: '#fff', 
                  transition: 'all 0.3s ease', 
                  animationDelay: '1.2s', 
                  animationDuration: '1s' 
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'linear-gradient(45deg, #ff6b6b, #ff8e53)';
                  e.target.style.color = '#fff';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#fff';
                  e.target.style.color = '#ff6b6b';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Read News
              </Link>
            </div>

            {/* Project Details Section */}
            <div 
              className="mt-4 animate__animated animate__fadeInUp" 
              style={{ 
                background: 'linear-gradient(135deg, #ffeaa7, #fab1a0)', 
                borderRadius: '20px', 
                padding: '2rem', 
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)', 
                animationDelay: '1.5s', 
                animationDuration: '1s' 
              }}
            >
              <h3 
                className="fw-bold mb-3" 
                style={{ 
                  fontSize: '1.75rem', 
                  color: '#2d3436', 
                  textShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' 
                }}
              >
                About MediHub
              </h3>
              <p 
                style={{ 
                  fontSize: '1rem', 
                  color: '#636e72', 
                  lineHeight: '1.6' 
                }}
              >
                MediHub is your all-in-one platform for health and wellness. Powered by cutting-edge technology, it offers:
              </p>
              <ul 
                className="list-unstyled text-start" 
                style={{ fontSize: '1rem', color: '#2d3436' }}
              >
                <li className="mb-2 animate__animated animate__fadeInLeft" style={{ animationDelay: '1.8s', animationDuration: '0.8s' }}>
                  <span style={{ color: '#ff6b6b', fontWeight: '600' }}>• Medical Chatbot:</span> Instant health advice at your fingertips.
                </li>
                <li className="mb-2 animate__animated animate__fadeInLeft" style={{ animationDelay: '2s', animationDuration: '0.8s' }}>
                  <span style={{ color: '#ff6b6b', fontWeight: '600' }}>• Weather Updates:</span> Global weather insights for your day.
                </li>
                <li className="mb-2 animate__animated animate__fadeInLeft" style={{ animationDelay: '2.2s', animationDuration: '0.8s' }}>
                  <span style={{ color: '#ff6b6b', fontWeight: '600' }}>• Health News:</span> Stay informed with the latest updates.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;