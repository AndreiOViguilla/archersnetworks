import React from "react";
import "./App.css";

const posts = [
  {
    id: 1,
    title: "DLSU Opens New Academic Year with Innovation Hub",
    date: "Sep 12, 2025",
    image: "DLSU.png",
    excerpt: "The university launched its new Innovation Hub to support research, startups, and collaborations among students and faculty.",
  },
  {
    id: 2,
    title: "Green Archers Clinch UAAP Championship",
    date: "Sep 10, 2025",
    image: "UAAP.jpg",
    excerpt: "The DLSU Green Archers secured another UAAP title after a thrilling finals series, bringing pride to the Lasallian community.",
  },
  {
    id: 3,
    title: "DLSU Launches Sustainability Drive",
    date: "Sep 5, 2025",
    image: "SUS.png",
    excerpt: "The campaign focuses on renewable energy, zero-waste practices, and making the DLSU campus greener and more sustainable.",
  },
];


const videos = [
  {
    id: 1,
    title: "Campus Tour: Discover DLSU Manila",
    date: "Sep 8, 2025",
    image: "campus.jpg",
    duration: "12:30",
  },
  {
    id: 2,
    title: "Highlights: DLSU vs. Ateneo UAAP Finals",
    date: "Sep 6, 2025",
    image: "DLSUVSATENEO.jpg",
    duration: "8:45",
  },
  {
    id: 3,
    title: "DLSU Research Expo 2025",
    date: "Sep 3, 2025",
    image: "research.jpg",
    duration: "15:10",
  },
];



const Card = ({ item, type }: { item: any; type: "post" | "video" }) => (
  <div className="card">
    <div className="card-image-container">
      <img src={item.image} alt={item.title} className="card-image" />
      {type === "video" && (
        <div className="play-overlay">
          ▶
        </div>
      )}
    </div>
    <div className="card-info">
      <p className="card-date">{item.date}</p>
      <h3 className="card-title">{item.title}</h3>
      {type === "post" ? (
        <>
          <p className="card-excerpt">{item.excerpt}</p>
          <a href="#" className="see-more">See More →</a>
        </>
      ) : (
        <span className="card-duration">{item.duration}</span>
      )}
    </div>
  </div>
);


const LatestSection: React.FC<{ title: string; items: any[]; type: "post" | "video" }> = ({
  title,
  items,
  type,
}) => (
  <section className="latest-section">
    <h2 className="section-title">{title}</h2>
    <div className="latest-grid">
      {items.map((item) => (
        <Card key={item.id} item={item} type={type} />
      ))}
    </div>
  </section>
);

export default function App() {
  return (
    <>
      {/* HEADER */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <a href="ARCH.jpg" className="logo">
              <div className="logo-icon">
                <div className="logo-dot"></div>
              </div>
              Archered Network
            </a>

            {/* Navigation */}
            <nav className="nav">
              <a href="#" className="active">Home</a>
              <a href="#">Posts</a>
              <a href="#">Videos</a>
            </nav>

            {/* Right Side */}
            <div className="header-right">
              <div className="search-container">
                <input type="text" className="search-input" placeholder="Search..." />
                <img src="search-13-512.png" alt="Search" className="search-icon" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="container">
          <div className="layout">
            {/* HERO */}
            <div>
              <section className="hero">
                <div className="hero-content">
                  <div className="hero-text">
                    <h1>Latest Updates</h1>
                    <p className="hero-description">
                      Stay up to date with the latest blog posts and video highlights.
                    </p>
                  </div>
                </div>
              </section>

              {/* LATEST POSTS */}
              <LatestSection title="📝 Latest Posts" items={posts} type="post" />

              {/* LATEST VIDEOS */}
              <LatestSection title="🎬 Latest Videos" items={videos} type="video" />
            </div>

            {/* SIDEBAR */}
            <aside className="sidebar">
              <div className="sidebar-header">
                <div className="sidebar-icon"></div>
                <h2 className="sidebar-title">Recommended</h2>
              </div>

              <div className="games-list">
                {posts.slice(0, 2).map((p) => (
                  <div className="game-card" key={p.id}>
                    <div
                      className="game-image"
                      style={{
                        backgroundImage: `url(${p.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    ></div>
                    <div className="game-info">
                      <h3 className="game-title">{p.title}</h3>
                      <p className="post-date">{p.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Archered Network</h3>
            <p className="footer-text">
              Your ultimate hub for gaming news, posts, and videos.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#">Posts</a></li>
              <li><a href="#">Videos</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Follow Us</h4>
            <div className="footer-socials">
              <img src="discord-white-icon.svg" alt="Discord" className="social-icon" />
              <img src="facebook-app-round-white-icon.svg" alt="Facebook" className="social-icon" />
              <img src="steam.png" alt="Steam" className="social-icon" />
              <img src="tiktok-round-white-icon.svg" alt="TikTok" className="social-icon" />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Archered Network. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}
