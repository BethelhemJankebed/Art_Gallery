import React from "react";
import "./LandingPage.css";
const artworks = [
  { id: 1, title: "Sunset Bliss", src: "./src/assets/p1.jpg" },
  { id: 2, title: "Abstract Thoughts", src: "./src/assets/p2.jpg" },
  { id: 3, title: "Modern Lines", src: "./src/assets/p3.jpg" },
  { id: 4, title: "Nature's Touch", src: "./src/assets/p4.jpg" },
];

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Artistry Gallery</h1>
          <p>Discover, admire, and collect beautiful artworks</p>
          <button>Explore Gallery</button>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery">
        <h2>Featured Artworks</h2>
        <div className="art-grid">
          {artworks.map((art) => (
            <div key={art.id} className="art-card">
              <img src={art.src} alt={art.title} />
              <h3>{art.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <p>© 2025 Artistry Gallery. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
