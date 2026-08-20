import { useState } from "react";
import "./VisitorApp.css";

const rooms = [
  {
    id: 1,
    name: "Chambre Standard",
    type: "Standard",
    price: 120000,
    capacity: 2,
    beds: "1 lit double",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
    description:
      "Une chambre confortable et élégante idéale pour un séjour agréable.",
    features: ["Wi-Fi", "Climatisation", "TV", "Salle de bain"],
  },
  {
    id: 2,
    name: "Chambre Deluxe",
    type: "Deluxe",
    price: 180000,
    capacity: 2,
    beds: "1 grand lit",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    description:
      "Une chambre spacieuse avec une décoration moderne et une vue agréable.",
    features: ["Wi-Fi", "Climatisation", "TV", "Mini-bar"],
  },
  {
    id: 3,
    name: "Suite Premium",
    type: "Suite",
    price: 280000,
    capacity: 4,
    beds: "1 grand lit + canapé",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    description:
      "Une suite haut de gamme conçue pour offrir confort, espace et élégance.",
    features: ["Wi-Fi", "Climatisation", "TV", "Salon", "Mini-bar"],
  },
];

function formatPrice(price) {
  return new Intl.NumberFormat("fr-FR").format(price) + " Ar";
}

function VisitorApp() {
  const [page, setPage] = useState("home");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (target) => {
    setPage(target);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openBooking = (room = null) => {
    setSelectedRoom(room);
    setPage("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="visitor-app">

      {/* NAVBAR */}
      <header className="visitor-header">
        <div className="visitor-container navbar">

          <button
            className="brand"
            onClick={() => navigate("home")}
          >
            <span className="brand-icon">
              <i className="fa-solid fa-hotel"></i>
            </span>

            <span>
              <strong>ROYAL</strong>
              <small>HOTEL & RESORT</small>
            </span>
          </button>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          <nav className={`visitor-nav ${menuOpen ? "show" : ""}`}>
            <button
              className={page === "home" ? "active" : ""}
              onClick={() => navigate("home")}
            >
              Accueil
            </button>

            <button
              className={page === "rooms" ? "active" : ""}
              onClick={() => navigate("rooms")}
            >
              Chambres
            </button>

            <button
              className={page === "about" ? "active" : ""}
              onClick={() => navigate("about")}
            >
              À propos
            </button>

            <button
              className={page === "contact" ? "active" : ""}
              onClick={() => navigate("contact")}
            >
              Contact
            </button>

            <button
              className="nav-login"
              onClick={() => navigate("login")}
            >
              <i className="fa-regular fa-user"></i>
              Connexion
            </button>
          </nav>

        </div>
      </header>

      {/* HOME */}
      {page === "home" && (
        <Home
          navigate={navigate}
          openBooking={openBooking}
          rooms={rooms}
        />
      )}

      {/* ROOMS */}
      {page === "rooms" && (
        <Rooms
          rooms={rooms}
          openBooking={openBooking}
          navigate={navigate}
        />
      )}

      {/* ROOM DETAILS */}
      {page === "details" && selectedRoom && (
        <RoomDetails
          room={selectedRoom}
          openBooking={openBooking}
          navigate={navigate}
        />
      )}

      {/* BOOKING */}
      {page === "booking" && (
        <Booking
          room={selectedRoom}
          navigate={navigate}
        />
      )}

      {/* ABOUT */}
      {page === "about" && (
        <About navigate={navigate} />
      )}

      {/* CONTACT */}
      {page === "contact" && (
        <Contact navigate={navigate} />
      )}

      {/* LOGIN */}
      {page === "login" && (
        <Login navigate={navigate} />
      )}

      <VisitorFooter navigate={navigate} />

    </div>
  );
}


/* =========================
   HOME
========================= */

function Home({ navigate, openBooking, rooms }) {
  return (
    <>
      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content visitor-container">

          <span className="hero-subtitle">
            <i className="fa-solid fa-star"></i>
            UNE EXPÉRIENCE EXCEPTIONNELLE
          </span>

          <h1>
            Votre séjour,
            <br />
            <span>notre priorité.</span>
          </h1>

          <p>
            Découvrez le confort, l'élégance et l'hospitalité
            dans un environnement pensé pour rendre votre séjour
            inoubliable.
          </p>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => navigate("rooms")}
            >
              Découvrir nos chambres
              <i className="fa-solid fa-arrow-right"></i>
            </button>

            <button
              className="btn-outline"
              onClick={() => openBooking()}
            >
              Réserver maintenant
            </button>
          </div>

        </div>

        <SearchBooking openBooking={openBooking} />

      </section>


      {/* INTRO */}
      <section className="intro-section">
        <div className="visitor-container intro-grid">

          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
              alt="Hôtel"
            />

            <div className="experience-card">
              <strong>15+</strong>
              <span>années<br />d'expérience</span>
            </div>
          </div>

          <div className="intro-content">

            <span className="section-label">
              BIENVENUE AU ROYAL HOTEL
            </span>

            <h2>
              Un endroit où
              <span> le confort rencontre l'élégance.</span>
            </h2>

            <p>
              Notre hôtel vous accueille dans un cadre chaleureux,
              moderne et raffiné. Chaque détail est pensé pour
              vous offrir une expérience exceptionnelle.
            </p>

            <p>
              Que vous soyez en voyage d'affaires, en famille ou
              en vacances, notre équipe est disponible pour répondre
              à tous vos besoins.
            </p>

            <button
              className="text-button"
              onClick={() => navigate("about")}
            >
              En savoir plus
              <i className="fa-solid fa-arrow-right"></i>
            </button>

          </div>

        </div>
      </section>


      {/* ROOMS */}
      <section className="rooms-section">

        <div className="visitor-container">

          <div className="section-heading">
            <div>
              <span className="section-label">NOS HÉBERGEMENTS</span>

              <h2>
                Découvrez nos
                <span> chambres</span>
              </h2>
            </div>

            <button
              className="text-button"
              onClick={() => navigate("rooms")}
            >
              Voir toutes les chambres
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>


          <div className="rooms-grid">

            {rooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                openBooking={openBooking}
                navigate={navigate}
              />
            ))}

          </div>

        </div>

      </section>


      {/* SERVICES */}
      <section className="services-section">

        <div className="visitor-container">

          <div className="center-heading">
            <span className="section-label">NOS SERVICES</span>

            <h2>
              Tout pour rendre votre séjour
              <span> exceptionnel</span>
            </h2>
          </div>

          <div className="services-grid">

            <Service
              icon="fa-wifi"
              title="Wi-Fi haut débit"
              text="Une connexion rapide et stable disponible dans tout l'hôtel."
            />

            <Service
              icon="fa-utensils"
              title="Restaurant"
              text="Découvrez une sélection de plats préparés avec soin."
            />

            <Service
              icon="fa-person-swimming"
              title="Piscine"
              text="Profitez d'un espace de détente agréable et paisible."
            />

            <Service
              icon="fa-car"
              title="Parking"
              text="Un parking sécurisé est disponible pour nos clients."
            />

            <Service
              icon="fa-bell-concierge"
              title="Réception 24h/24"
              text="Notre équipe reste disponible à tout moment."
            />

            <Service
              icon="fa-mug-hot"
              title="Petit-déjeuner"
              text="Commencez votre journée avec un délicieux petit-déjeuner."
            />

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="cta-section">

        <div className="cta-overlay"></div>

        <div className="visitor-container cta-content">

          <span className="section-label light">
            PRÊT POUR VOTRE SÉJOUR ?
          </span>

          <h2>
            Réservez votre chambre
            <br />
            dès maintenant.
          </h2>

          <p>
            Profitez de notre confort et de notre hospitalité.
          </p>

          <button
            className="btn-primary"
            onClick={() => openBooking()}
          >
            Faire une réservation
            <i className="fa-solid fa-arrow-right"></i>
          </button>

        </div>

      </section>
    </>
  );
}


/* =========================
   SEARCH
========================= */

function SearchBooking({ openBooking }) {
  return (
    <div className="search-wrapper visitor-container">

      <div className="search-box">

        <div className="search-field">
          <i className="fa-regular fa-calendar"></i>
          <div>
            <small>ARRIVÉE</small>
            <input type="date" />
          </div>
        </div>

        <div className="search-field">
          <i className="fa-regular fa-calendar"></i>
          <div>
            <small>DÉPART</small>
            <input type="date" />
          </div>
        </div>

        <div className="search-field">
          <i className="fa-solid fa-user-group"></i>
          <div>
            <small>VOYAGEURS</small>
            <select>
              <option>1 personne</option>
              <option>2 personnes</option>
              <option>3 personnes</option>
              <option>4 personnes</option>
              <option>5+ personnes</option>
            </select>
          </div>
        </div>

        <button
          className="search-button"
          onClick={() => openBooking()}
        >
          <i className="fa-solid fa-magnifying-glass"></i>
          Rechercher
        </button>

      </div>

    </div>
  );
}


/* =========================
   ROOM CARD
========================= */

function RoomCard({ room, openBooking, navigate }) {
  return (
    <article className="room-card">

      <div className="room-image">

        <img src={room.image} alt={room.name} />

        <span className="room-badge">
          {room.type}
        </span>

        <button
          className="room-view"
          onClick={() => {
            navigate("details");
          }}
        >
          <i className="fa-solid fa-expand"></i>
        </button>

      </div>

      <div className="room-body">

        <div className="room-title">
          <div>
            <h3>{room.name}</h3>

            <span>
              <i className="fa-solid fa-user-group"></i>
              Jusqu'à {room.capacity} personnes
            </span>
          </div>

          <div className="room-price">
            <strong>{formatPrice(room.price)}</strong>
            <small>/ nuit</small>
          </div>
        </div>

        <p>{room.description}</p>

        <div className="room-features">

          {room.features.slice(0, 3).map((feature) => (
            <span key={feature}>
              <i className="fa-solid fa-check"></i>
              {feature}
            </span>
          ))}

        </div>

        <button
          className="room-book"
          onClick={() => openBooking(room)}
        >
          Réserver cette chambre
          <i className="fa-solid fa-arrow-right"></i>
        </button>

      </div>

    </article>
  );
}


/* =========================
   SERVICES
========================= */

function Service({ icon, title, text }) {
  return (
    <div className="service-card">

      <div className="service-icon">
        <i className={`fa-solid ${icon}`}></i>
      </div>

      <h3>{title}</h3>

      <p>{text}</p>

    </div>
  );
}


/* =========================
   ROOMS PAGE
========================= */

function Rooms({ rooms, openBooking, navigate }) {
  return (
    <main className="inner-page">

      <section className="page-hero">
        <div className="visitor-container">
          <span>HÉBERGEMENT</span>
          <h1>Nos chambres</h1>
          <p>
            Choisissez l'hébergement qui correspond parfaitement
            à vos besoins.
          </p>
        </div>
      </section>

      <section className="page-section visitor-container">

        <div className="rooms-filter">

          <button className="filter-active">Toutes</button>
          <button>Standard</button>
          <button>Deluxe</button>
          <button>Suite</button>

        </div>

        <div className="rooms-grid">

          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              openBooking={openBooking}
              navigate={navigate}
            />
          ))}

        </div>

      </section>

    </main>
  );
}


/* =========================
   ROOM DETAILS
========================= */

function RoomDetails({ room, openBooking, navigate }) {
  return (
    <main className="inner-page">

      <section className="page-hero">
        <div className="visitor-container">
          <span>CHAMBRE</span>
          <h1>{room.name}</h1>
        </div>
      </section>

      <section className="page-section visitor-container">

        <div className="details-grid">

          <div className="details-image">
            <img src={room.image} alt={room.name} />
          </div>

          <div className="details-content">

            <span className="section-label">
              {room.type}
            </span>

            <h2>{room.name}</h2>

            <p>{room.description}</p>

            <div className="details-price">
              <strong>{formatPrice(room.price)}</strong>
              <span>/ nuit</span>
            </div>

            <div className="details-info">

              <span>
                <i className="fa-solid fa-user-group"></i>
                {room.capacity} personnes
              </span>

              <span>
                <i className="fa-solid fa-bed"></i>
                {room.beds}
              </span>

            </div>

            <h3>Équipements</h3>

            <div className="amenities">

              {room.features.map((feature) => (
                <span key={feature}>
                  <i className="fa-solid fa-check"></i>
                  {feature}
                </span>
              ))}

            </div>

            <button
              className="btn-primary"
              onClick={() => openBooking(room)}
            >
              Réserver cette chambre
              <i className="fa-solid fa-arrow-right"></i>
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================
   BOOKING
========================= */

function Booking({ room, navigate }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <main className="booking-success">

        <div className="success-icon">
          <i className="fa-solid fa-check"></i>
        </div>

        <h1>Réservation envoyée !</h1>

        <p>
          Votre demande de réservation a été enregistrée.
          Notre équipe vous contactera pour confirmer votre réservation.
        </p>

        <button
          className="btn-primary"
          onClick={() => navigate("home")}
        >
          Retour à l'accueil
        </button>

      </main>
    );
  }

  return (
    <main className="inner-page">

      <section className="page-hero">
        <div className="visitor-container">
          <span>RÉSERVATION</span>
          <h1>Réservez votre séjour</h1>
        </div>
      </section>

      <section className="page-section visitor-container">

        <div className="booking-layout">

          <form
            className="booking-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >

            <div className="form-section">
              <h2>Informations personnelles</h2>

              <div className="form-grid">

                <label>
                  Prénom
                  <input
                    type="text"
                    placeholder="Votre prénom"
                    required
                  />
                </label>

                <label>
                  Nom
                  <input
                    type="text"
                    placeholder="Votre nom"
                    required
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    placeholder="exemple@email.com"
                    required
                  />
                </label>

                <label>
                  Téléphone
                  <input
                    type="tel"
                    placeholder="+261 ..."
                    required
                  />
                </label>

              </div>
            </div>


            <div className="form-section">

              <h2>Informations du séjour</h2>

              <div className="form-grid">

                <label>
                  Date d'arrivée
                  <input type="date" required />
                </label>

                <label>
                  Date de départ
                  <input type="date" required />
                </label>

                <label>
                  Nombre d'adultes
                  <select>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                  </select>
                </label>

                <label>
                  Nombre d'enfants
                  <select>
                    <option>0</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                  </select>
                </label>

              </div>

              <label>
                Demande particulière
                <textarea
                  placeholder="Indiquez vos demandes particulières..."
                  rows="5"
                ></textarea>
              </label>

            </div>

            <button className="btn-primary submit-booking">
              Confirmer la réservation
              <i className="fa-solid fa-arrow-right"></i>
            </button>

          </form>


          <aside className="booking-summary">

            <h2>Votre réservation</h2>

            {room ? (
              <>
                <img src={room.image} alt={room.name} />

                <h3>{room.name}</h3>

                <div className="summary-row">
                  <span>Prix par nuit</span>
                  <strong>{formatPrice(room.price)}</strong>
                </div>
              </>
            ) : (
              <div className="empty-selection">
                <i className="fa-solid fa-bed"></i>
                <p>
                  Aucune chambre sélectionnée.
                  Vous pourrez choisir votre chambre après
                  la recherche.
                </p>
              </div>
            )}

            <div className="secure-booking">
              <i className="fa-solid fa-shield-halved"></i>
              <div>
                <strong>Réservation sécurisée</strong>
                <span>
                  Vos informations sont protégées.
                </span>
              </div>
            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}


/* =========================
   ABOUT
========================= */

function About() {
  return (
    <main className="inner-page">

      <section className="page-hero">
        <div className="visitor-container">
          <span>NOTRE HISTOIRE</span>
          <h1>À propos de nous</h1>
        </div>
      </section>

      <section className="page-section visitor-container">

        <div className="about-grid">

          <div>
            <span className="section-label">
              ROYAL HOTEL
            </span>

            <h2>
              Une hospitalité pensée
              <span> pour vous.</span>
            </h2>

            <p>
              Royal Hotel est un établissement moderne qui
              associe confort, élégance et qualité de service.
            </p>

            <p>
              Notre objectif est de proposer à chaque visiteur
              une expérience agréable, simple et mémorable.
            </p>

            <div className="about-stats">

              <div>
                <strong>15+</strong>
                <span>Années d'expérience</span>
              </div>

              <div>
                <strong>50+</strong>
                <span>Chambres</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Service</span>
              </div>

            </div>

          </div>

          <img
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80"
            alt="Royal Hotel"
          />

        </div>

      </section>

    </main>
  );
}


/* =========================
   CONTACT
========================= */

function Contact() {
  return (
    <main className="inner-page">

      <section className="page-hero">
        <div className="visitor-container">
          <span>CONTACT</span>
          <h1>Contactez-nous</h1>
        </div>
      </section>

      <section className="page-section visitor-container">

        <div className="contact-grid">

          <div>

            <span className="section-label">
              NOUS CONTACTER
            </span>

            <h2>
              Nous sommes à votre
              <span> disposition.</span>
            </h2>

            <p>
              Une question concernant une réservation ?
              Notre équipe est disponible pour vous accompagner.
            </p>

            <div className="contact-item">
              <i className="fa-solid fa-location-dot"></i>
              <div>
                <strong>Adresse</strong>
                <span>Antananarivo, Madagascar</span>
              </div>
            </div>

            <div className="contact-item">
              <i className="fa-solid fa-phone"></i>
              <div>
                <strong>Téléphone</strong>
                <span>+261 34 00 000 00</span>
              </div>
            </div>

            <div className="contact-item">
              <i className="fa-solid fa-envelope"></i>
              <div>
                <strong>Email</strong>
                <span>contact@royalhotel.com</span>
              </div>
            </div>

          </div>


          <form className="contact-form">

            <input
              type="text"
              placeholder="Votre nom"
              required
            />

            <input
              type="email"
              placeholder="Votre adresse email"
              required
            />

            <input
              type="text"
              placeholder="Sujet"
              required
            />

            <textarea
              rows="7"
              placeholder="Votre message..."
              required
            ></textarea>

            <button className="btn-primary">
              Envoyer le message
              <i className="fa-solid fa-paper-plane"></i>
            </button>

          </form>

        </div>

      </section>

    </main>
  );
}


/* =========================
   LOGIN
========================= */

function Login({ navigate }) {
  return (
    <main className="login-page">

      <div className="login-card">

        <div className="login-logo">
          <i className="fa-solid fa-hotel"></i>
        </div>

        <span className="section-label">
          ESPACE CLIENT
        </span>

        <h1>Bienvenue</h1>

        <p>
          Connectez-vous pour gérer vos réservations.
        </p>

        <form>

          <label>
            Adresse email
            <input
              type="email"
              placeholder="vous@email.com"
              required
            />
          </label>

          <label>
            Mot de passe
            <input
              type="password"
              placeholder="••••••••"
              required
            />
          </label>

          <button className="btn-primary">
            Se connecter
            <i className="fa-solid fa-arrow-right"></i>
          </button>

        </form>

        <div className="login-footer">
          Vous n'avez pas encore de compte ?
          <button onClick={() => navigate("booking")}>
            Réserver maintenant
          </button>
        </div>

      </div>

    </main>
  );
}


/* =========================
   FOOTER
========================= */

function VisitorFooter({ navigate }) {
  return (
    <footer className="visitor-footer">

      <div className="visitor-container footer-grid">

        <div className="footer-brand">

          <button
            className="brand footer-logo"
            onClick={() => navigate("home")}
          >
            <span className="brand-icon">
              <i className="fa-solid fa-hotel"></i>
            </span>

            <span>
              <strong>ROYAL</strong>
              <small>HOTEL & RESORT</small>
            </span>
          </button>

          <p>
            Votre confort, notre priorité.
            Découvrez une expérience hôtelière exceptionnelle.
          </p>

          <div className="socials">
            <a href="#facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>

            <a href="#instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a href="#twitter">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
          </div>

        </div>


        <div>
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


        <div>
          <h3>Services</h3>

          <button>Restaurant</button>
          <button>Piscine</button>
          <button>Wi-Fi</button>
          <button>Parking</button>
        </div>


        <div>
          <h3>Contact</h3>

          <p>
            <i className="fa-solid fa-location-dot"></i>
            Antananarivo, Madagascar
          </p>

          <p>
            <i className="fa-solid fa-phone"></i>
            +261 34 00 000 00
          </p>

          <p>
            <i className="fa-solid fa-envelope"></i>
            contact@royalhotel.com
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="visitor-container">
          <span>
            © 2026 Royal Hotel. Tous droits réservés.
          </span>

          <span>
            Privacy · Conditions
          </span>
        </div>
      </div>

    </footer>
  );
}

export default VisitorApp;