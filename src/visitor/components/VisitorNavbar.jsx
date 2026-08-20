function VisitorNavbar({
  page,
  navigate,
  mobileMenu,
  setMobileMenu,
}) {
  return (
    <header className="visitor-header">
      <div className="visitor-container visitor-navbar">

        <button
          className="visitor-brand"
          onClick={() => navigate("home")}
        >
          <span className="brand-icon">
            <i className="fa-solid fa-hotel"></i>
          </span>

          <span className="brand-text">
            <strong>ROYAL</strong>
            <small>HOTEL & RESORT</small>
          </span>
        </button>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Menu"
        >
          <i
            className={
              mobileMenu
                ? "fa-solid fa-xmark"
                : "fa-solid fa-bars"
            }
          ></i>
        </button>

        <nav
          className={`visitor-navigation ${
            mobileMenu ? "visitor-navigation-open" : ""
          }`}
        >
          <button
            className={page === "home" ? "nav-active" : ""}
            onClick={() => navigate("home")}
          >
            Accueil
          </button>

          <button
            className={page === "rooms" ? "nav-active" : ""}
            onClick={() => navigate("rooms")}
          >
            Chambres
          </button>

          <button
            className={page === "about" ? "nav-active" : ""}
            onClick={() => navigate("about")}
          >
            À propos
          </button>

          <button
            className={page === "contact" ? "nav-active" : ""}
            onClick={() => navigate("contact")}
          >
            Contact
          </button>

          <button
            className="visitor-login-button"
            onClick={() => navigate("login")}
          >
            <i className="fa-regular fa-user"></i>
            Connexion
          </button>
        </nav>
      </div>
    </header>
  );
}

export default VisitorNavbar;