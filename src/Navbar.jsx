export default function Navbar({ page, setPage }) {
  return (
    <header className="nav glass-nav fade-down">
      <div className="nav-inner">
        <div className="nav-left hover-glow">
          <div className="nav-logo-dot" />
          <span className="nav-name">NICOLE</span>
        </div>

        <nav className="nav-links">
          {["home", "projects", "about", "contact"].map((p) => (
            <button
              key={p}
              className={`nav-link neon-link ${page === p ? "active" : ""}`}
              onClick={() => setPage(p)}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
