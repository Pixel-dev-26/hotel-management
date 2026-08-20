function VisitorFooter({ navigate }) {
  return (
    <footer className="visitor-footer">

      <div className="visitor-container footer-content">

        <div className="footer-column footer-main">

          <button
            className="visitor-brand footer-brand"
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

          <p>
            Un hôtel où le confort, l'élégance et
            l'hospitalité se rencontrent pour vous
            offrir une expérience exceptionnelle.
          </p>

          <div className="footer-socials">
            <button>
              <i className="fa-brands fa-facebook-f"></i>
            </button>

            <button>
              <i className="fa-brands fa-instagram"></i>
            </button>

            <button>
              <i className="fa-brands fa-x-twitter"></i>
            </button>
          </div>

        </div>

        <div className="footer-column">

          <h3>Navigation</h3>

          <button onClick={() => navigate("home")}>
            Accueil
          </button>

          <button onClick={() => navigate("rooms")}>
            Chambres
          </button>

          <button onClick={() => navigate("about")}>
            À propos
          </button>

          <button onClick={() => navigate("contact")}>
            Contact
          </button>

        </div>

        <div className="footer-column">

          <h3>Services</h3>

          <button>Restaurant</button>
          <button>Piscine</button>
          <button>Wi-Fi gratuit</button>
          <button>Parking</button>
          <button>Service en chambre</button>

        </div>

        <div className="footer-column">

          <h3>Contact</h3>

          <p className="footer-contact">
            <i className="fa-solid fa-location-dot"></i>
            Antananarivo, Madagascar
          </p>

          <p className="footer-contact">
            <i className="fa-solid fa-phone"></i>
            +261 34 00 000 00
          </p>

          <p className="footer-contact">
            <i className="fa-solid fa-envelope"></i>
            contact@royalhotel.com
          </p>

        </div>

      </div>

      <div className="footer-bottom">

        <div className="visitor-container footer-bottom-content">

          <span>
            © 2026 Royal Hotel. Tous droits réservés.
          </span>

          <div>
            <button>Confidentialité</button>
            <button>Conditions d'utilisation</button>
          </div>

        </div>

      </div>

    </footer>
  );
}

export default VisitorFooter;