import { useState } from "react";
import { formatPrice } from "../VisitorApp";

function Booking({ room, navigate }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    /*
      Pour le moment la réservation est simulée.

      À l'étape backend :
      1. rechercher le client
      2. créer le client si nécessaire
      3. vérifier la disponibilité
      4. créer la réservation
      5. générer le numéro de réservation
      6. afficher la confirmation
    */

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="booking-success-page">

        <div className="success-circle">
          <i className="fa-solid fa-check"></i>
        </div>

        <span className="section-label">
          RÉSERVATION
        </span>

        <h1>Réservation envoyée !</h1>

        <p>
          Votre demande de réservation a bien été
          enregistrée. Notre équipe vous contactera
          pour confirmer votre séjour.
        </p>

        <div className="reservation-number">
          <span>NUMÉRO DE DEMANDE</span>
          <strong>RES-2026-0001</strong>
        </div>

        <div className="success-actions">

          <button
            className="visitor-primary-button"
            onClick={() => navigate("home")}
          >
            Retour à l'accueil
          </button>

          <button
            className="visitor-secondary-button"
            onClick={() => navigate("rooms")}
          >
            Voir les chambres
          </button>

        </div>

      </main>
    );
  }

  return (
    <main className="visitor-page">

      <section className="visitor-page-header">

        <div className="visitor-container">

          <span>RÉSERVATION</span>

          <h1>Réservez votre séjour</h1>

          <p>
            Complétez les informations ci-dessous.
          </p>

        </div>

      </section>

      <section className="visitor-page-section">

        <div className="visitor-container booking-layout">

          <form
            className="booking-form"
            onSubmit={handleSubmit}
          >

            <div className="booking-section">

              <h2>
                <span>01</span>
                Informations personnelles
              </h2>

              <div className="booking-form-grid">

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
                  Adresse email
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

            <div className="booking-section">

              <h2>
                <span>02</span>
                Informations du séjour
              </h2>

              <div className="booking-form-grid">

                <label>
                  Date d'arrivée
                  <input
                    type="date"
                    required
                  />
                </label>

                <label>
                  Date de départ
                  <input
                    type="date"
                    required
                  />
                </label>

                <label>
                  Adultes

                  <select defaultValue="2">
                    <option value="1">1 adulte</option>
                    <option value="2">2 adultes</option>
                    <option value="3">3 adultes</option>
                    <option value="4">4 adultes</option>
                  </select>

                </label>

                <label>
                  Enfants

                  <select defaultValue="0">
                    <option value="0">0 enfant</option>
                    <option value="1">1 enfant</option>
                    <option value="2">2 enfants</option>
                    <option value="3">3 enfants</option>
                  </select>

                </label>

              </div>

            </div>

            <div className="booking-section">

              <h2>
                <span>03</span>
                Demande particulière
              </h2>

              <textarea
                rows="6"
                placeholder="Indiquez vos demandes particulières..."
              ></textarea>

            </div>

            <div className="booking-terms">

              <label>
                <input type="checkbox" required />
                <span>
                  J'accepte les conditions de réservation
                  et la politique de confidentialité.
                </span>
              </label>

            </div>

            <button
              type="submit"
              className="visitor-primary-button booking-submit"
            >
              Confirmer la réservation
              <i className="fa-solid fa-arrow-right"></i>
            </button>

          </form>


          <aside className="booking-summary">

            <h2>Votre réservation</h2>

            {room ? (
              <>
                <img
                  src={room.image}
                  alt={room.name}
                />

                <h3>{room.name}</h3>

                <div className="summary-type">
                  {room.type}
                </div>

                <div className="summary-row">
                  <span>Prix par nuit</span>
                  <strong>
                    {formatPrice(room.price)}
                  </strong>
                </div>

                <div className="summary-row">
                  <span>Nombre de nuits</span>
                  <strong>À calculer</strong>
                </div>

                <div className="summary-total">
                  <span>Total estimé</span>
                  <strong>
                    {formatPrice(room.price)}
                  </strong>
                </div>
              </>
            ) : (
              <div className="no-room-selected">

                <i className="fa-solid fa-bed"></i>

                <h3>Aucune chambre sélectionnée</h3>

                <p>
                  Retournez aux chambres pour sélectionner
                  votre hébergement.
                </p>

                <button
                  className="visitor-secondary-button"
                  onClick={() => navigate("rooms")}
                >
                  Choisir une chambre
                </button>

              </div>
            )}

            <div className="secure-box">

              <i className="fa-solid fa-shield-halved"></i>

              <div>
                <strong>Réservation sécurisée</strong>

                <span>
                  Vos informations personnelles
                  sont protégées.
                </span>
              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}

export default Booking;