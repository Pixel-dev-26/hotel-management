import { useState } from "react";
import "./ClientApp.css";

import ClientSidebar from "./components/ClientSidebar";
import ClientNavbar from "./components/ClientNavbar";

/*
|--------------------------------------------------------------------------
| DONNÉES DE DÉMONSTRATION
|--------------------------------------------------------------------------
| Ces données seront remplacées plus tard par les données provenant
| de ton backend / API.
*/

export const clientData = {
  firstName: "Jean",
  lastName: "Rakoto",
  email: "jean.rakoto@email.com",
  phone: "+261 34 00 000 00",
  address: "Antananarivo, Madagascar",
  memberSince: "Janvier 2026",
  avatar: null,
};

export const clientReservations = [
  {
    id: "RES-2026-001",
    room: "Chambre Deluxe",
    type: "Deluxe",
    checkIn: "25 Août 2026",
    checkOut: "28 Août 2026",
    nights: 3,
    guests: 2,
    pricePerNight: 180000,
    total: 540000,
    status: "Confirmée",
    statusType: "confirmed",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "RES-2026-002",
    room: "Suite Premium",
    type: "Suite",
    checkIn: "15 Septembre 2026",
    checkOut: "18 Septembre 2026",
    nights: 3,
    guests: 3,
    pricePerNight: 280000,
    total: 840000,
    status: "En attente",
    statusType: "pending",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=85",
  },
];

export const clientInvoices = [
  {
    id: "FAC-2026-001",
    reservation: "RES-2026-001",
    date: "28 Août 2026",
    amount: 540000,
    status: "Payée",
  },
  {
    id: "FAC-2026-002",
    reservation: "RES-2026-002",
    date: "18 Septembre 2026",
    amount: 840000,
    status: "En attente",
  },
];

export function formatPrice(price) {
  return (
    new Intl.NumberFormat("fr-FR").format(price) +
    " Ar"
  );
}

function ClientApp() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] =
    useState(null);

  const navigate = (page) => {
    setActivePage(page);
    setSidebarOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const openReservation = (reservation) => {
    setSelectedReservation(reservation);
    navigate("reservation-details");
  };

  const logout = () => {
    const confirmation = window.confirm(
      "Voulez-vous vraiment vous déconnecter ?"
    );

    if (confirmation) {
      /*
       * Plus tard :
       * - supprimer le token
       * - déconnecter l'utilisateur
       * - rediriger vers la page Visiteur
       */

      alert("Déconnexion effectuée.");
    }
  };

  return (
    <div className="client-app">

      {/* OVERLAY MOBILE */}
      {sidebarOpen && (
        <div
          className="client-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <ClientSidebar
        activePage={activePage}
        navigate={navigate}
        logout={logout}
        sidebarOpen={sidebarOpen}
      />

      {/* CONTENU PRINCIPAL */}
      <div className="client-main">

        {/* NAVBAR */}
        <ClientNavbar
          activePage={activePage}
          client={clientData}
          openSidebar={() =>
            setSidebarOpen(true)
          }
          navigate={navigate}
          logout={logout}
        />

        {/* CONTENU */}
        <main className="client-content">

          {/* DASHBOARD */}
          {activePage === "dashboard" && (
            <ClientDashboardDemo
              navigate={navigate}
              openReservation={openReservation}
            />
          )}

          {/* RÉSERVATIONS */}
          {activePage === "reservations" && (
            <ReservationsDemo
              openReservation={openReservation}
            />
          )}

          {/* DÉTAIL RÉSERVATION */}
          {activePage === "reservation-details" && (
            <ReservationDetailsDemo
              reservation={selectedReservation}
              navigate={navigate}
            />
          )}

          {/* PROFIL */}
          {activePage === "profile" && (
            <ProfileDemo client={clientData} />
          )}

          {/* FACTURES */}
          {activePage === "invoices" && (
            <InvoicesDemo />
          )}

          {/* PARAMÈTRES */}
          {activePage === "settings" && (
            <SettingsDemo />
          )}

        </main>

      </div>
    </div>
  );
}


/*
|--------------------------------------------------------------------------
| DASHBOARD
|--------------------------------------------------------------------------
*/

function ClientDashboardDemo({
  navigate,
  openReservation,
}) {
  const confirmedReservations =
    clientReservations.filter(
      (item) => item.statusType === "confirmed"
    );

  return (
    <div className="client-page">

      <div className="client-page-header">

        <div>
          <span className="client-page-label">
            ESPACE CLIENT
          </span>

          <h1>Bonjour, {clientData.firstName} 👋</h1>

          <p>
            Bienvenue dans votre espace personnel.
            Gérez facilement vos séjours et réservations.
          </p>
        </div>

        <button
          className="client-primary-button"
          onClick={() => navigate("reservations")}
        >
          <i className="fa-solid fa-plus"></i>
          Nouvelle réservation
        </button>

      </div>


      {/* STATISTIQUES */}

      <div className="client-stat-grid">

        <StatCard
          icon="fa-calendar-check"
          title="Réservations"
          value="2"
          description="Total de vos réservations"
        />

        <StatCard
          icon="fa-bed"
          title="Séjours terminés"
          value="5"
          description="Séjours effectués"
        />

        <StatCard
          icon="fa-file-invoice-dollar"
          title="Factures"
          value="2"
          description="Factures disponibles"
        />

        <StatCard
          icon="fa-wallet"
          title="Dépenses"
          value="1 380 000 Ar"
          description="Total dépensé"
        />

      </div>


      {/* PROCHAINE RÉSERVATION */}

      <section className="client-dashboard-section">

        <div className="client-section-title">

          <div>
            <span>VOTRE SÉJOUR</span>
            <h2>Prochaine réservation</h2>
          </div>

          <button
            className="client-link-button"
            onClick={() =>
              navigate("reservations")
            }
          >
            Voir tout
            <i className="fa-solid fa-arrow-right"></i>
          </button>

        </div>


        {confirmedReservations.length > 0 ? (
          <div className="next-reservation-card">

            <img
              src={confirmedReservations[0].image}
              alt={
                confirmedReservations[0].room
              }
            />

            <div className="next-reservation-info">

              <div className="reservation-top">

                <span className="reservation-status confirmed">
                  <i className="fa-solid fa-circle"></i>
                  {confirmedReservations[0].status}
                </span>

                <span>
                  {confirmedReservations[0].id}
                </span>

              </div>

              <h3>
                {confirmedReservations[0].room}
              </h3>

              <div className="reservation-details-row">

                <div>
                  <span>ARRIVÉE</span>
                  <strong>
                    {confirmedReservations[0].checkIn}
                  </strong>
                </div>

                <div>
                  <span>DÉPART</span>
                  <strong>
                    {confirmedReservations[0].checkOut}
                  </strong>
                </div>

                <div>
                  <span>VOYAGEURS</span>
                  <strong>
                    {confirmedReservations[0].guests} personnes
                  </strong>
                </div>

              </div>

              <button
                className="client-secondary-button"
                onClick={() =>
                  openReservation(
                    confirmedReservations[0]
                  )
                }
              >
                Voir les détails
                <i className="fa-solid fa-arrow-right"></i>
              </button>

            </div>

          </div>
        ) : (
          <EmptyState
            icon="fa-calendar-xmark"
            title="Aucune réservation"
            text="Vous n'avez pas encore de réservation."
          />
        )}

      </section>


      {/* ACTIVITÉ RÉCENTE */}

      <section className="client-dashboard-section">

        <div className="client-section-title">

          <div>
            <span>ACTIVITÉ</span>
            <h2>Réservations récentes</h2>
          </div>

          <button
            className="client-link-button"
            onClick={() =>
              navigate("reservations")
            }
          >
            Toutes les réservations
          </button>

        </div>


        <div className="client-table-wrapper">

          <table className="client-table">

            <thead>
              <tr>
                <th>Réservation</th>
                <th>Chambre</th>
                <th>Arrivée</th>
                <th>Départ</th>
                <th>Montant</th>
                <th>Statut</th>
                <th></th>
              </tr>
            </thead>

            <tbody>

              {clientReservations.map(
                (reservation) => (
                  <tr key={reservation.id}>

                    <td>
                      <strong>
                        {reservation.id}
                      </strong>
                    </td>

                    <td>
                      {reservation.room}
                    </td>

                    <td>
                      {reservation.checkIn}
                    </td>

                    <td>
                      {reservation.checkOut}
                    </td>

                    <td>
                      {formatPrice(
                        reservation.total
                      )}
                    </td>

                    <td>
                      <span
                        className={`reservation-status ${reservation.statusType}`}
                      >
                        <i className="fa-solid fa-circle"></i>
                        {reservation.status}
                      </span>
                    </td>

                    <td>

                      <button
                        className="table-action-button"
                        onClick={() =>
                          openReservation(
                            reservation
                          )
                        }
                      >
                        <i className="fa-solid fa-eye"></i>
                      </button>

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}


/*
|--------------------------------------------------------------------------
| RÉSERVATIONS
|--------------------------------------------------------------------------
*/

function ReservationsDemo({
  openReservation,
}) {
  return (
    <div className="client-page">

      <div className="client-page-header">

        <div>
          <span className="client-page-label">
            MES SÉJOURS
          </span>

          <h1>Mes réservations</h1>

          <p>
            Consultez et gérez toutes vos réservations.
          </p>
        </div>

      </div>

      <div className="client-reservations-list">

        {clientReservations.map(
          (reservation) => (
            <article
              className="client-reservation-card"
              key={reservation.id}
            >

              <img
                src={reservation.image}
                alt={reservation.room}
              />

              <div className="client-reservation-content">

                <div className="reservation-top">

                  <span
                    className={`reservation-status ${reservation.statusType}`}
                  >
                    <i className="fa-solid fa-circle"></i>
                    {reservation.status}
                  </span>

                  <span>
                    {reservation.id}
                  </span>

                </div>

                <h2>
                  {reservation.room}
                </h2>

                <div className="reservation-meta">

                  <div>
                    <i className="fa-regular fa-calendar"></i>
                    <span>
                      {reservation.checkIn}
                    </span>
                  </div>

                  <div>
                    <i className="fa-regular fa-calendar"></i>
                    <span>
                      {reservation.checkOut}
                    </span>
                  </div>

                  <div>
                    <i className="fa-solid fa-users"></i>
                    <span>
                      {reservation.guests} voyageurs
                    </span>
                  </div>

                </div>

                <div className="reservation-card-bottom">

                  <div>
                    <span>Total</span>
                    <strong>
                      {formatPrice(
                        reservation.total
                      )}
                    </strong>
                  </div>

                  <button
                    className="client-secondary-button"
                    onClick={() =>
                      openReservation(
                        reservation
                      )
                    }
                  >
                    Détails
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>

                </div>

              </div>

            </article>
          )
        )}

      </div>

    </div>
  );
}


/*
|--------------------------------------------------------------------------
| DÉTAIL RÉSERVATION
|--------------------------------------------------------------------------
*/

function ReservationDetailsDemo({
  reservation,
  navigate,
}) {
  if (!reservation) {
    return (
      <div className="client-empty-page">
        <i className="fa-solid fa-calendar-xmark"></i>
        <h2>Réservation introuvable</h2>

        <button
          className="client-primary-button"
          onClick={() =>
            navigate("reservations")
          }
        >
          Retour aux réservations
        </button>
      </div>
    );
  }

  return (
    <div className="client-page">

      <div className="client-page-header">

        <div>
          <span className="client-page-label">
            RÉSERVATION
          </span>

          <h1>{reservation.id}</h1>

          <p>
            Détails de votre réservation.
          </p>
        </div>

        <button
          className="client-secondary-button"
          onClick={() =>
            navigate("reservations")
          }
        >
          <i className="fa-solid fa-arrow-left"></i>
          Retour
        </button>

      </div>


      <div className="reservation-detail-grid">

        <section className="reservation-detail-main">

          <img
            className="reservation-detail-image"
            src={reservation.image}
            alt={reservation.room}
          />

          <div className="reservation-detail-body">

            <div className="reservation-detail-title">

              <div>
                <span className="client-page-label">
                  {reservation.type}
                </span>

                <h2>
                  {reservation.room}
                </h2>
              </div>

              <span
                className={`reservation-status ${reservation.statusType}`}
              >
                <i className="fa-solid fa-circle"></i>
                {reservation.status}
              </span>

            </div>

            <div className="stay-information">

              <div>
                <span>ARRIVÉE</span>
                <strong>
                  {reservation.checkIn}
                </strong>
              </div>

              <div>
                <span>DÉPART</span>
                <strong>
                  {reservation.checkOut}
                </strong>
              </div>

              <div>
                <span>DURÉE</span>
                <strong>
                  {reservation.nights} nuits
                </strong>
              </div>

              <div>
                <span>VOYAGEURS</span>
                <strong>
                  {reservation.guests}
                </strong>
              </div>

            </div>

          </div>

        </section>


        <aside className="reservation-detail-summary">

          <h2>Résumé</h2>

          <div className="detail-summary-row">
            <span>Prix / nuit</span>
            <strong>
              {formatPrice(
                reservation.pricePerNight
              )}
            </strong>
          </div>

          <div className="detail-summary-row">
            <span>Nombre de nuits</span>
            <strong>
              {reservation.nights}
            </strong>
          </div>

          <div className="detail-summary-row">
            <span>Voyageurs</span>
            <strong>
              {reservation.guests}
            </strong>
          </div>

          <div className="detail-summary-total">
            <span>Total</span>
            <strong>
              {formatPrice(
                reservation.total
              )}
            </strong>
          </div>

          <button className="client-primary-button">
            <i className="fa-solid fa-file-invoice"></i>
            Voir la facture
          </button>

          {reservation.statusType ===
            "pending" && (
            <button className="client-danger-button">
              <i className="fa-solid fa-xmark"></i>
              Annuler la réservation
            </button>
          )}

        </aside>

      </div>

    </div>
  );
}


/*
|--------------------------------------------------------------------------
| PROFIL
|--------------------------------------------------------------------------
*/

function ProfileDemo({ client }) {
  return (
    <div className="client-page">

      <div className="client-page-header">

        <div>
          <span className="client-page-label">
            MON COMPTE
          </span>

          <h1>Mon profil</h1>

          <p>
            Consultez et modifiez vos informations personnelles.
          </p>
        </div>

      </div>


      <div className="profile-layout">

        <section className="profile-card">

          <div className="profile-avatar">

            <i className="fa-solid fa-user"></i>

          </div>

          <h2>
            {client.firstName} {client.lastName}
          </h2>

          <span>
            Client depuis {client.memberSince}
          </span>

          <button className="client-secondary-button">
            Modifier la photo
          </button>

        </section>


        <section className="profile-form-card">

          <h2>Informations personnelles</h2>

          <div className="client-form-grid">

            <label>
              Prénom
              <input
                type="text"
                defaultValue={client.firstName}
              />
            </label>

            <label>
              Nom
              <input
                type="text"
                defaultValue={client.lastName}
              />
            </label>

            <label>
              Email
              <input
                type="email"
                defaultValue={client.email}
              />
            </label>

            <label>
              Téléphone
              <input
                type="tel"
                defaultValue={client.phone}
              />
            </label>

            <label className="full-width">
              Adresse
              <input
                type="text"
                defaultValue={client.address}
              />
            </label>

          </div>

          <button className="client-primary-button">
            Enregistrer les modifications
          </button>

        </section>

      </div>

    </div>
  );
}


/*
|--------------------------------------------------------------------------
| FACTURES
|--------------------------------------------------------------------------
*/

function InvoicesDemo() {
  return (
    <div className="client-page">

      <div className="client-page-header">

        <div>
          <span className="client-page-label">
            DOCUMENTS
          </span>

          <h1>Mes factures</h1>

          <p>
            Consultez et téléchargez vos factures.
          </p>
        </div>

      </div>


      <div className="client-table-wrapper">

        <table className="client-table">

          <thead>
            <tr>
              <th>Facture</th>
              <th>Réservation</th>
              <th>Date</th>
              <th>Montant</th>
              <th>Statut</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {clientInvoices.map(
              (invoice) => (
                <tr key={invoice.id}>

                  <td>
                    <strong>
                      {invoice.id}
                    </strong>
                  </td>

                  <td>
                    {invoice.reservation}
                  </td>

                  <td>
                    {invoice.date}
                  </td>

                  <td>
                    {formatPrice(
                      invoice.amount
                    )}
                  </td>

                  <td>
                    <span
                      className={`invoice-status ${
                        invoice.status ===
                        "Payée"
                          ? "paid"
                          : "unpaid"
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </td>

                  <td>

                    <button
                      className="table-action-button"
                      title="Télécharger"
                    >
                      <i className="fa-solid fa-download"></i>
                    </button>

                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}


/*
|--------------------------------------------------------------------------
| PARAMÈTRES
|--------------------------------------------------------------------------
*/

function SettingsDemo() {
  const [notifications, setNotifications] =
    useState(true);

  const [emailNotifications, setEmailNotifications] =
    useState(true);

  return (
    <div className="client-page">

      <div className="client-page-header">

        <div>
          <span className="client-page-label">
            CONFIGURATION
          </span>

          <h1>Paramètres</h1>

          <p>
            Gérez les préférences de votre compte.
          </p>
        </div>

      </div>


      <div className="settings-card">

        <div className="settings-item">

          <div className="settings-icon">
            <i className="fa-solid fa-bell"></i>
          </div>

          <div className="settings-text">

            <h3>Notifications</h3>

            <p>
              Recevoir les notifications concernant
              vos réservations.
            </p>

          </div>

          <Toggle
            checked={notifications}
            setChecked={setNotifications}
          />

        </div>


        <div className="settings-item">

          <div className="settings-icon">
            <i className="fa-solid fa-envelope"></i>
          </div>

          <div className="settings-text">

            <h3>Notifications par email</h3>

            <p>
              Recevoir les confirmations et
              informations par email.
            </p>

          </div>

          <Toggle
            checked={emailNotifications}
            setChecked={
              setEmailNotifications
            }
          />

        </div>


        <div className="settings-item">

          <div className="settings-icon">
            <i className="fa-solid fa-lock"></i>
          </div>

          <div className="settings-text">

            <h3>Sécurité</h3>

            <p>
              Modifiez votre mot de passe et
              sécurisez votre compte.
            </p>

          </div>

          <button className="client-secondary-button">
            Modifier
          </button>

        </div>


        <div className="settings-item danger-setting">

          <div className="settings-icon">
            <i className="fa-solid fa-trash"></i>
          </div>

          <div className="settings-text">

            <h3>Supprimer mon compte</h3>

            <p>
              Cette action est irréversible.
            </p>

          </div>

          <button className="client-danger-button">
            Supprimer
          </button>

        </div>

      </div>

    </div>
  );
}


/*
|--------------------------------------------------------------------------
| COMPOSANTS UTILITAIRES
|--------------------------------------------------------------------------
*/

function StatCard({
  icon,
  title,
  value,
  description,
}) {
  return (
    <article className="client-stat-card">

      <div className="stat-card-top">

        <div className="stat-card-icon">
          <i className={`fa-solid ${icon}`}></i>
        </div>

      </div>

      <strong>{value}</strong>

      <h3>{title}</h3>

      <p>{description}</p>

    </article>
  );
}


function EmptyState({
  icon,
  title,
  text,
}) {
  return (
    <div className="client-empty-state">

      <div>
        <i className={`fa-solid ${icon}`}></i>
      </div>

      <h3>{title}</h3>

      <p>{text}</p>

    </div>
  );
}


function Toggle({
  checked,
  setChecked,
}) {
  return (
    <button
      className={`client-toggle ${
        checked ? "active" : ""
      }`}
      onClick={() => setChecked(!checked)}
      aria-label="Modifier le paramètre"
    >
      <span></span>
    </button>
  );
}

export default ClientApp;