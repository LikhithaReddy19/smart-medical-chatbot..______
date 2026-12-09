import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './components/Home.jsx';
import MedicalChatbot from './components/MedicalChatbot.jsx';
import WeatherWidget from './components/WeatherWidget.jsx';
import NewsSection from './components/NewsSection.jsx';

const App = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1 container my-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chatbot" element={<MedicalChatbot />} />
          <Route path="/weather" element={<WeatherWidget />} />
          <Route path="/news" element={<NewsSection />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;