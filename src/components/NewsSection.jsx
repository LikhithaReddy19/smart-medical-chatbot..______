import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const NewsSection = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = 'ecf87945dc8d4ef7bb634ec60b173b82'; // Your NewsAPI key

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `https://newsapi.org/v2/top-headlines?category=health&apiKey=${API_KEY}&pageSize=5`
        );
        setNews(response.data.articles);
      } catch (error) {
        console.error('Error fetching news:', error);
        setError('Failed to load news. Please try again later.');
        setNews([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="container my-5">
      <style>
        {`
          .news-header {
            background: linear-gradient(90deg, #1a1a1a, #333);
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 10px 10px 0 0;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
            margin-bottom: 30px;
          }

          .news-header h1 {
            font-family: 'Georgia', serif;
            font-size: 2.5rem;
            font-weight: bold;
            margin: 0;
            text-transform: uppercase;
            letter-spacing: 1px;
          }

          .news-header p {
            font-style: italic;
            color: #ddd;
            margin-top: 5px;
          }

          .news-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            border: none;
            border-radius: 10px;
            overflow: hidden;
            background: #fff;
          }

          .news-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
          }

          .news-card .card-body {
            padding: 20px;
          }

          .news-card .card-title {
            font-family: 'Georgia', serif;
            font-size: 1.5rem;
            font-weight: 600;
            color: #1a1a1a;
            line-height: 1.3;
          }

          .news-card .card-title a {
            color: #1a1a1a;
            text-decoration: none;
          }

          .news-card .card-title a:hover {
            color: #d32f2f;
          }

          .news-card .card-text {
            color: #555;
            font-size: 1rem;
            line-height: 1.6;
          }

          .news-card .text-muted {
            font-size: 0.9rem;
            font-style: italic;
          }

          .spinner-border {
            width: 3rem;
            height: 3rem;
            color: #d32f2f;
          }

          .error-text {
            font-weight: bold;
            color: #d32f2f;
            text-align: center;
            padding: 20px;
          }

          .footer-text {
            font-size: 0.9rem;
            color: #777;
            text-align: center;
            padding: 15px;
            background: #f5f5f5;
            border-top: 1px solid #ddd;
            margin-top: 30px;
            border-radius: 0 0 10px 10px;
          }
        `}
      </style>

      {/* Header */}
      <div className="news-header">
        <h1>Health Chronicle</h1>
        <p>
          Latest Health Updates |{' '}
          {new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      {/* News Content */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-3">Fetching the latest health news...</p>
        </div>
      )}

      {!loading && error && (
        <p className="error-text">{error}</p>
      )}

      {!loading && !error && news.length > 0 ? (
        <div className="row g-4">
          {news.map((article, index) => (
            <div key={index} className="col-md-6 col-lg-12">
              <div className="card news-card h-100">
                <div className="card-body">
                  <h5 className="card-title">
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      {article.title}
                    </a>
                  </h5>
                  <p className="text-muted">
                    {article.source.name} |{' '}
                    {new Date(article.publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  {article.description && (
                    <p className="card-text">{article.description}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        !loading &&
        !error && (
          <p className="text-center text-muted py-5">
            No news available at the moment.
          </p>
        )
      )}

      {/* Footer */}
      <div className="footer-text">
        Powered by NewsAPI | All rights reserved © 2025
      </div>
    </div>
  );
};

export default NewsSection;