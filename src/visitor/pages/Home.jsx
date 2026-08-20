import SearchBooking from "../components/SearchBooking";
import RoomCard from "../components/RoomCard";
import { roomsData } from "../VisitorApp";

function Home({
  navigate,
  openBooking,
  openRoomDetails,
}) {
  return (
    <>
      <section className="visitor-hero">

        <div className="hero-background-overlay"></div>

        <div className="visitor-container hero-content">

          <span className="hero-label">
            <i className="fa-solid fa-star"></i>
            UNE EXPÉRIENCE EXCEPTIONNELLE
          </span>

          <h1>
            Votre séjour,
            <br />
            <span>notre priorité.</span>
          </h1>

          <p>
            Découvrez le confort, l'élégance et
            l'hospitalité dans un environnement
            pensé pour rendre votre séjour inoubliable.
          </p>

          <div className="hero-actions">

            <button
              className="visitor-primary-button"
              onClick={() => navigate("rooms")}
            >
              Découvrir nos chambres
              <i className="fa-solid fa-arrow-right"></i>
            </button>

            <button
              className="visitor-outline-button"
              onClick={() => openBooking()}
            >
              Réserver maintenant
            </button>

          </div>

        </div>

        <SearchBooking
          openBooking={() => openBooking()}
        />

      </section>


      <section className="welcome-section">

        <div className="visitor-container welcome-grid">

          <div className="welcome-image-wrapper">

            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85"
              alt="Royal Hotel"
            />

            <div className="experience-box">
              <strong>15+</strong>
              <span>
                années
                <br />
                d'expérience
              </span>
            </div>

          </div>

          <div className="welcome-content">

            <span className="section-label">
              BIENVENUE AU ROYAL HOTEL
            </span>

            <h2>
              Un endroit où
              <span> le confort rencontre l'élégance.</span>
            </h2>

            <p>
              Notre hôtel vous accueille dans un cadre
              chaleureux, moderne et raffiné.
              Chaque détail est pensé pour vous offrir
              une expérience exceptionnelle.
            </p>

            <p>
              Que vous soyez en voyage d'affaires,
              en famille ou en vacances, notre équipe
              est disponible pour répondre à tous vos besoins.
            </p>

            <button
              className="visitor-text-button"
              onClick={() => navigate("about")}
            >
              En savoir plus
              <i className="fa-solid fa-arrow-right"></i>
            </button>

          </div>

        </div>

      </section>


      <section className="home-rooms-section">

        <div className="visitor-container">

          <div className="section-heading">

            <div>
              <span className="section-label">
                NOS HÉBERGEMENTS
              </span>

              <h2>
                Découvrez nos
                <span> chambres</span>
              </h2>
            </div>

            <button
              className="visitor-text-button"
              onClick={() => navigate("rooms")}
            >
              Voir toutes les chambres
              <i className="fa-solid fa-arrow-right"></i>
            </button>

          </div>

          <div className="visitor-rooms-grid">

            {roomsData.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                openBooking={openBooking}
                openRoomDetails={openRoomDetails}
              />
            ))}

          </div>

        </div>

      </section>


      <section className="services-section">

        <div className="visitor-container">

          <div className="center-section-heading">

            <span className="section-label">
              NOS SERVICES
            </span>

            <h2>
              Tout pour rendre votre séjour
              <span> exceptionnel</span>
            </h2>

          </div>

          <div className="services-grid">

            <Service
              icon="fa-wifi"
              title="Wi-Fi haut débit"
              text="Une connexion rapide et stable dans tout l'hôtel."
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


      <section className="visitor-cta">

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
            className="visitor-primary-button"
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

function Service({ icon, title, text }) {
  return (
    <article className="service-card">

      <div className="service-icon">
        <i className={`fa-solid ${icon}`}></i>
      </div>

      <h3>{title}</h3>

      <p>{text}</p>

    </article>
  );
}

export default Home;