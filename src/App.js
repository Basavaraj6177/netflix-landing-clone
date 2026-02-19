/**
 * HOW TO RUN THIS NETFLIX LANDING PAGE APP (React)
 * -----------------------------------------------
 * 1. Make sure you have Node.js and npm installed.
 * 2. Create a new React app:
 *    npx create-react-app netflix-landing-clone
 * 3. Replace the code in src/App.js with the contents below (or just use this component as App).
 * 4. Replace '3b180107' with your own OMDB API KEY if you have one.
 * 5. Optional: You may want to adjust the CSS for a more Netflix-like look (this version uses inline styles).
 * 6. In your project root, run:
 *        npm start
 *    This will start your dev server at http://localhost:3000
 * 
 * You do NOT need to set up any backend, as this is a frontend-only application!
 * 
 * Enjoy your Netflix landing page!
 */
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';

// OMDB API KEY and setup
const OMDB_API_KEY = '3b180107'; // Your OMDB API KEY
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

const categories = [
  {
    title: 'NETFLIX ORIGINALS',
    // For OMDb, let's use a search for some TV shows:
    search: 'stranger things', // OMDb supports search by query; use reliable titles
    type: 'series'
  },
  {
    title: 'Trending Now',
    search: 'avengers',
    type: 'movie'
  },
  {
    title: 'Top Rated',
    search: 'inception',
    type: 'movie'
  },
  {
    title: 'Action Movies',
    search: 'action',
    type: 'movie'
  },
  {
    title: 'Comedy Movies',
    search: 'comedy',
    type: 'movie'
  },
  {
    title: 'Horror Movies',
    search: 'horror',
    type: 'movie'
  },
  {
    title: 'Romance Movies',
    search: 'love',
    type: 'movie'
  },
  {
    title: 'Documentaries',
    search: 'documentary',
    type: 'movie'
  },
];

function fetchOmdbMovies({ search, type }, callback) {
  fetch(`${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(search)}&type=${type}&page=1`)
    .then(res => res.json())
    .then(data => {
      if (data.Response === "True" && data.Search) {
        callback(data.Search);
      } else {
        console.warn("OMDb search error:", data.Error);
        callback([]);
      }
    })
    .catch(err => {
      console.error("OMDb request failed:", err);
      callback([]);
    });
}

function fetchOmdbMovieById(imdbID, callback) {
  fetch(`${OMDB_BASE_URL}?apikey=${OMDB_API_KEY}&i=${imdbID}&plot=full`)
    .then(res => res.json())
    .then(data => {
      if (data.Response === "True") {
        callback(data);
      } else {
        console.warn("OMDb movie error:", data.Error);
        callback(null);
      }
    })
    .catch(err => {
      console.error("OMDb request failed:", err);
      callback(null);
    });
}

function getStoredToken() {
  return localStorage.getItem('token');
}

function setStoredToken(token) {
  if (!token) localStorage.removeItem('token');
  else localStorage.setItem('token', token);
}

function Banner({ movie }) {
  // OMDB uses Poster as the poster url
  return (
    <header
      style={{
        backgroundSize: "cover",
        backgroundImage: `url(${movie?.Poster && movie.Poster !== "N/A" ? movie.Poster : ""})`,
        backgroundPosition: "center center",
        color: "white",
        objectFit: "contain",
        height: "70vh",
        position: 'relative',
        marginBottom: '0',
        backgroundColor: "#111"
      }}
      className="banner"
    >
      <div style={{
        marginLeft: "30px",
        paddingTop: "140px",
        maxWidth: "600px",
        background: "rgba(0,0,0,0.53)",
        borderRadius: "12px",
        position: "relative",
        zIndex: 2,
        paddingBottom: "18px",
        paddingRight: "18px"
      }}>
        <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
          {movie?.Title}
        </h1>
        <p style={{
          width: "80%",
          lineHeight: "1.3",
          fontSize: "1.1vw",
          maxWidth: "500px",
          height: "92px",
          marginTop: "1rem",
          color: "#fff",
          textShadow: "1px 1px 8px #111"
        }}>
          {(movie?.Plot || '').length > 160
            ? movie.Plot.substring(0, 160) + '...'
            : movie?.Plot}
        </p>
        <div>
          <button style={{
            cursor: "pointer",
            color: "#fff",
            outline: "none",
            border: "none",
            fontWeight: "700",
            borderRadius: "0.2vw",
            padding: "0.5em 2.4em",
            marginRight: "1em",
            fontSize: "1.1rem",
            backgroundColor: "#e50914",
            boxShadow: "0 2px 10px rgba(0,0,0,.7)"
          }}>Play</button>
          <button style={{
            cursor: "pointer",
            color: "#fff",
            outline: "none",
            border: "none",
            fontWeight: "700",
            borderRadius: "0.2vw",
            padding: "0.5em 2.4em",
            fontSize: "1.1rem",
            backgroundColor: "rgba(109,109,110,0.7)",
            boxShadow: "0 2px 10px rgba(0,0,0,.7)"
          }}>My List</button>
        </div>
      </div>
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: "linear-gradient(180deg, transparent, rgba(20,20,20,.9) 100%)",
        zIndex: 1
      }}></div>
    </header>
  );
}

function Row({ title, search, type, isLarge = false }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchOmdbMovies({ search, type }, setMovies);
  }, [search, type]);

  return (
    <div style={{ color: "white", marginLeft: isLarge ? "30px" : "16px", marginTop: isLarge ? "40px" : "18px"}}>
      <h2 style={{
        fontSize: "1.4vw",
        fontWeight: 700,
        marginLeft: "0.5vw"
      }}>{title}</h2>
      <div
        style={{
          display: "flex",
          overflowX: "scroll",
          overflowY: "hidden",
          padding: "15px 0 20px 0",
          scrollbarWidth: "none",
          msOverflowStyle: "none"
        }}
      >
        {movies.map(movie => {
          if (!movie.Poster || movie.Poster === "N/A") return null;
          return (
            <img
              key={movie.imdbID}
              src={movie.Poster}
              alt={movie.Title}
              style={{
                width: isLarge ? "200px" : "340px",
                maxHeight: isLarge ? "340px" : "170px",
                objectFit: "cover",
                marginRight: "11px",
                borderRadius: "4px",
                transition: "transform 450ms",
                boxShadow: "0 2px 8px rgba(0,0,0,.7)",
                cursor: "pointer",
                aspectRatio: isLarge ? "2/3" : "16/9"
              }}
              onMouseOver={e => e.currentTarget.style.transform = "scale(1.08)"}
              onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
            />
          );
        })}
      </div>
    </div>
  );
}

function LandingPage({ token, onLogout }) {
  const [bannerMovie, setBannerMovie] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // For OMDB, pick a random from a reliable search
    fetchOmdbMovies({ search: 'stranger things', type: 'series' }, (results) => {
      if (results && results.length) {
        const random = results[Math.floor(Math.random() * results.length)];
        // now get the full plot/details
        fetchOmdbMovieById(random.imdbID, setBannerMovie);
      }
    });
  }, []);

  return (
    <div style={{ backgroundColor: "#111", minHeight: "100vh", fontFamily: 'Netflix Sans,Helvetica Neue,Helvetica,Arial,sans-serif' }}>
      {/* Navbar */}
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "64px",
        zIndex: 100,
        background: "linear-gradient(to bottom,#141414 70%,rgba(20,20,20,0.0))",
        display: "flex",
        alignItems: "center",
        padding: "0 60px",
        boxSizing: "border-box"
      }}>
        <Link to="/" style={{ display: "inline-flex", alignItems: "center" }}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix"
            style={{ height: "45px", objectFit: "contain" }}
          />
        </Link>
        <div style={{ marginLeft: "2.5rem" }}>
          <span style={{
            color: "#fff",
            fontSize: "1.1rem",
            fontWeight: "700",
            marginRight: "30px",
            cursor: 'pointer'
          }}>Home</span>
          <span style={{ color: "#b3b3b3", marginRight: "18px", fontSize: "1.1rem", cursor: 'pointer' }}>TV Shows</span>
          <span style={{ color: "#b3b3b3", marginRight: "18px", fontSize: "1.1rem", cursor: 'pointer' }}>Movies</span>
          <span style={{ color: "#b3b3b3", marginRight: "18px", fontSize: "1.1rem", cursor: 'pointer' }}>My List</span>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: "12px" }}>
          {token ? (
            <button
              type="button"
              onClick={() => {
                onLogout?.();
                navigate('/login');
              }}
              style={{
                cursor: "pointer",
                color: "#fff",
                outline: "none",
                border: "1px solid rgba(255,255,255,0.2)",
                fontWeight: "700",
                borderRadius: "6px",
                padding: "8px 14px",
                fontSize: "0.95rem",
                backgroundColor: "rgba(0,0,0,0.25)"
              }}
            >
              Log out
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => navigate('/login')}
                style={{
                  cursor: "pointer",
                  color: "#fff",
                  outline: "none",
                  border: "1px solid rgba(255,255,255,0.2)",
                  fontWeight: "700",
                  borderRadius: "6px",
                  padding: "8px 14px",
                  fontSize: "0.95rem",
                  backgroundColor: "rgba(0,0,0,0.25)"
                }}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                style={{
                  cursor: "pointer",
                  color: "#fff",
                  outline: "none",
                  border: "none",
                  fontWeight: "800",
                  borderRadius: "6px",
                  padding: "8px 14px",
                  fontSize: "0.95rem",
                  backgroundColor: "#e50914"
                }}
              >
                Sign up
              </button>
            </>
          )}
        </div>
      </div>
      <div style={{ paddingTop: "80px" }}>
        {bannerMovie && <Banner movie={bannerMovie} />}
        <div style={{ marginTop: "20px" }}>
          {categories.map((cat, idx) => (
            <Row
              key={cat.title}
              title={cat.title}
              search={cat.search}
              type={cat.type}
              isLarge={idx === 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState(() => getStoredToken());

  useEffect(() => {
    setStoredToken(token);
  }, [token]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage token={token} onLogout={() => setToken(null)} />} />
        <Route path="/login" element={token ? <Navigate to="/" replace /> : <Login onToken={setToken} />} />
        <Route path="/signup" element={token ? <Navigate to="/" replace /> : <Signup onToken={setToken} />} />
        <Route path="*" element={<LandingPage token={token} onLogout={() => setToken(null)} />} />
      </Routes>
    </BrowserRouter>
  );
}




