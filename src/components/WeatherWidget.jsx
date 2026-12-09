import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from 'react-modal';

Modal.setAppElement('#root');

const WeatherWidget = () => {
  const [weatherData, setWeatherData] = useState([]);
  const [inputCity, setInputCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedWeather, setSelectedWeather] = useState(null);
  const API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY || '8b85ddd8bd9d8e76d031396f9839feca';

  const defaultCities = [
    'London', 'New York', 'Tokyo', 'Sydney', 'Paris',
    'Moscow', 'Dubai', 'Singapore', 'Rio de Janeiro', 'Cape Town'
  ];

  useEffect(() => {
    fetchInitialWeather();
  }, []);

  const fetchInitialWeather = async () => {
    setLoading(true);
    const promises = defaultCities.map(city => 
      axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        .catch(() => null)
    );
    
    try {
      const results = await Promise.all(promises);
      setWeatherData(results.filter(r => r !== null).map(r => r.data));
    } catch (error) {
      console.error('Error fetching initial weather:', error);
    }
    setLoading(false);
  };

  const addCity = async () => {
    if (!inputCity.trim() || weatherData.some(w => w.name.toLowerCase() === inputCity.toLowerCase())) return;
    
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${inputCity}&appid=${API_KEY}&units=metric`
      );
      const newWeather = response.data;
      setWeatherData(prev => [newWeather, ...prev]); // Prepend new city
      setInputCity('');
    } catch (error) {
      console.error('Error adding city:', error);
      alert('City not found or API limit reached!');
    }
    setLoading(false);
  };

  const openWeatherModal = (weather) => {
    setSelectedWeather(weather);
    setModalIsOpen(true);
  };

  const getWeatherIcon = (weatherCode) => {
    const icons = {
      '01': '☀️', '02': '⛅', '03': '☁️', '04': '☁️',
      '09': '🌧️', '10': '🌦️', '11': '⛈️', '13': '❄️', '50': '🌫️'
    };
    return icons[weatherCode.slice(0, 2)] || '🌤️';
  };

  return (
    <div 
      className="container py-5" 
      style={{ 
        background: 'linear-gradient(135deg, #74ebd5, #acb6e5)',
        minHeight: '100vh'
      }}
    >
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div 
            className="card border-0 shadow-lg" 
            style={{ 
              borderRadius: '20px', 
              overflow: 'hidden', 
              background: '#ffffff'
            }}
          >
            <div 
              className="card-header text-white text-center py-4" 
              style={{ 
                background: 'linear-gradient(45deg, #ff6b6b, #ff8e53)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
              }}
            >
              <h2 style={{ 
                fontFamily: 'Arial, sans-serif',
                fontWeight: 'bold',
                margin: 0,
                textShadow: '1px 1px 3px rgba(0, 0, 0, 0.3)',
                fontSize: '2rem'
              }}>
                Global Weather Dashboard
              </h2>
            </div>

            <div className="card-body p-4">
              <div className="input-group mb-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Add a city..."
                  value={inputCity}
                  onChange={(e) => setInputCity(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addCity()}
                  style={{ 
                    borderRadius: '25px 0 0 25px',
                    border: '2px solid #ff6b6b',
                    padding: '12px 20px',
                    background: '#fff',
                    boxShadow: 'inset 0 2px 5px rgba(0, 0, 0, 0.05)',
                    fontSize: '1rem'
                  }}
                />
                <button
                  className="btn btn-primary"
                  onClick={addCity}
                  disabled={loading}
                  style={{ 
                    borderRadius: '0 25px 25px 0',
                    padding: '12px 25px',
                    background: 'linear-gradient(45deg, #ff6b6b, #ff8e53)',
                    border: 'none',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 12px rgba(255, 107, 107, 0.3)'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  ) : 'Add'}
                </button>
              </div>

              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                {weatherData.map((weather, index) => (
                  <div key={weather.id} className="col">
                    <div 
                      className={`card h-100 border-0 shadow-sm ${index === 0 && weatherData.length > defaultCities.length ? 'animate__animated animate__fadeInDown' : ''}`}
                      style={{ 
                        borderRadius: '15px',
                        background: '#fff',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        cursor: 'pointer',
                        ...(index === 0 && weatherData.length > defaultCities.length ? { animationDuration: '0.5s' } : {})
                      }}
                      onClick={() => openWeatherModal(weather)}
                      onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
                      onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                      <div className="card-body text-center p-4">
                        <h3 className="card-title" style={{ 
                          fontSize: '1.5rem',
                          color: '#2d3436',
                          fontWeight: '600',
                          marginBottom: '15px'
                        }}>
                          {weather.name}
                        </h3>
                        <div style={{ fontSize: '3.5rem', marginBottom: '10px' }}>
                          {getWeatherIcon(weather.weather[0].icon)}
                        </div>
                        <p style={{ 
                          fontSize: '2.5rem',
                          fontWeight: 'bold',
                          color: '#ff6b6b',
                          margin: '10px 0'
                        }}>
                          {Math.round(weather.main.temp)}°C
                        </p>
                        <p style={{ 
                          textTransform: 'capitalize',
                          color: '#636e72',
                          fontSize: '1.1rem',
                          marginBottom: '15px'
                        }}>
                          {weather.weather[0].description}
                        </p>
                        <div className="d-flex justify-content-around text-muted">
                          <span style={{ fontSize: '0.95rem' }}>
                            💧 {weather.main.humidity}%
                          </span>
                          <span style={{ fontSize: '0.95rem' }}>
                            💨 {weather.wind.speed} m/s
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {loading && !weatherData.length && (
                <div className="text-center mt-4">
                  <div className="spinner-border" style={{ color: '#ff6b6b', width: '3rem', height: '3rem' }} role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Glassmorphic Modal for Weather Details */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        className="modal-dialog modal-dialog-centered"
        overlayClassName="modal-backdrop"
        ariaHideApp={false}
        style={{
          overlay: { 
            backgroundColor: 'rgba(0, 0, 0, 0.6)', 
            backdropFilter: 'blur(5px)', // Glassmorphic effect on background
            zIndex: 1050 
          },
          content: { width: '400px', margin: 'auto' }
        }}
      >
        <div 
          className="modal-content animate__animated animate__flipInX" 
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(245, 246, 250, 0.85))',
            backdropFilter: 'blur(15px)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)',
            overflow: 'hidden',
            animationDuration: '0.6s'
          }}
        >
          <div 
            className="modal-header" 
            style={{
              background: 'linear-gradient(45deg, #ff6b6b, #ff8e53)',
              color: '#fff',
              padding: '1.25rem',
              borderRadius: '20px 20px 0 0'
            }}
          >
            <h5 
              className="modal-title fw-bold" 
              style={{ fontSize: '1.5rem', textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)' }}
            >
              {selectedWeather?.name} Weather
            </h5>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              onClick={() => setModalIsOpen(false)}
              style={{ filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3))' }}
            ></button>
          </div>
          <div 
            className="modal-body text-center p-4" 
            style={{ background: 'rgba(245, 246, 250, 0.9)' }}
          >
            {selectedWeather && (
              <div>
                <div style={{ fontSize: '4rem', marginBottom: '15px' }}>
                  {getWeatherIcon(selectedWeather.weather[0].icon)}
                </div>
                <h3 style={{ 
                  fontSize: '1.75rem', 
                  color: '#2d3436', 
                  fontWeight: '600', 
                  marginBottom: '15px' 
                }}>
                  {selectedWeather.name}, {selectedWeather.sys.country}
                </h3>
                <p style={{ 
                  fontSize: '2.5rem', 
                  fontWeight: 'bold', 
                  color: '#ff6b6b', 
                  marginBottom: '15px' 
                }}>
                  {Math.round(selectedWeather.main.temp)}°C
                </p>
                <p style={{ 
                  textTransform: 'capitalize', 
                  color: '#636e72', 
                  fontSize: '1.1rem', 
                  marginBottom: '15px' 
                }}>
                  {selectedWeather.weather[0].description}
                </p>
                <div className="d-flex justify-content-around text-muted mb-3">
                  <span style={{ fontSize: '1rem' }}>
                    💧 {selectedWeather.main.humidity}%
                  </span>
                  <span style={{ fontSize: '1rem' }}>
                    💨 {selectedWeather.wind.speed} m/s
                  </span>
                </div>
                <div className="d-flex justify-content-around text-muted">
                  <span style={{ fontSize: '1rem' }}>
                    🌡️ Feels Like: {Math.round(selectedWeather.main.feels_like)}°C
                  </span>
                  <span style={{ fontSize: '1rem' }}>
                    ☁️ {selectedWeather.main.pressure} hPa
                  </span>
                </div>
              </div>
            )}
          </div>
          <div 
            className="modal-footer" 
            style={{ background: 'rgba(245, 246, 250, 0.9)', padding: '1rem', borderRadius: '0 0 20px 20px' }}
          >
            <button 
              className="btn" 
              onClick={() => setModalIsOpen(false)}
              style={{
                background: 'linear-gradient(45deg, #ff6b6b, #ff8e53)',
                color: '#fff',
                border: 'none',
                borderRadius: '25px',
                padding: '10px 25px',
                boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default WeatherWidget;