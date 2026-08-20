import { useState } from "react";
import ReservationForm from "../components/ReservationForm";

function Reservations() {
  // =========================
  // Chambres disponibles
  // =========================

  const [rooms] = useState([
    {
      id: 1,
      number: "101",
      type: "Standard",
      price: 80000,
      status: "Disponible",
    },
    {
      id: 2,
      number: "102",
      type: "Deluxe",
      price: 120000,
      status: "Disponible",
    },
    {
      id: 3,
      number: "201",
      type: "Suite",
      price: 180000,
      status: "Disponible",
    },
    {
      id: 4,
      number: "202",
      type: "Familiale",
      price: 150000,
      status: "Disponible",
    },
  ]);

  // =========================
  // Clients
  // =========================

  const [customers] = useState([
    {
      id: 1,
      firstName: "Jean",
      lastName: "Rakoto",
      phone: "034 12 345 67",
    },
    {
      id: 2,
      firstName: "Marie",
      lastName: "Rasoanaivo",
      phone: "032 98 765 43",
    },
    {
      id: 3,
      firstName: "Paul",
      lastName: "Dupont",
      phone: "06 12 34 56 78",
    },
  ]);

  // =========================
  // Réservations
  // =========================

  const [reservations, setReservations] = useState([
    {
      id: 1,
      customerId: 1,
      roomId: 1,
      checkIn: "2026-08-22",
      checkOut: "2026-08-25",
      guests: 2,
      total: 240000,
      status: "Confirmée",
    },
    {
      id: 2,
      customerId: 2,
      roomId: 2,
      checkIn: "2026-08-24",
      checkOut: "2026-08-27",
      guests: 2,
      total: 360000,
      status: "En attente",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [editingReservation, setEditingReservation] =
    useState(null);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("Tous");


  // =========================
  // Trouver client
  // =========================

  const getCustomer = (customerId) => {
    return customers.find(
      (customer) => customer.id === customerId
    );
  };


  // =========================
  // Trouver chambre
  // =========================

  const getRoom = (roomId) => {
    return rooms.find(
      (room) => room.id === roomId
    );
  };


  // =========================
  // Format Ariary
  // =========================

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("fr-FR").format(amount) + " Ar";
  };


  // =========================
  // Recherche + filtre
  // =========================

  const filteredReservations =
    reservations.filter((reservation) => {

      const customer =
        getCustomer(reservation.customerId);

      const room =
        getRoom(reservation.roomId);

      const searchValue =
        search.toLowerCase().trim();

      const customerName = customer
        ? `${customer.firstName} ${customer.lastName}`
            .toLowerCase()
        : "";

      const roomNumber =
        room?.number?.toLowerCase() || "";

      const matchesSearch =
        customerName.includes(searchValue) ||
        roomNumber.includes(searchValue);

      const matchesStatus =
        statusFilter === "Tous" ||
        reservation.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });


  // =========================
  // Ajouter réservation
  // =========================

  const handleAddReservation = (newReservation) => {

    setReservations((currentReservations) => [
      ...currentReservations,
      newReservation,
    ]);

    setShowForm(false);
  };


  // =========================
  // Modifier réservation
  // =========================

  const handleEditReservation = (reservation) => {

    setEditingReservation(reservation);

    setShowForm(true);
  };


  // =========================
  // Enregistrer modification
  // =========================

  const handleSaveReservation =
    (updatedReservation) => {

      setReservations(
        (currentReservations) =>
          currentReservations.map(
            (reservation) =>
              reservation.id ===
              updatedReservation.id
                ? updatedReservation
                : reservation
          )
      );

      setEditingReservation(null);

      setShowForm(false);
    };


  // =========================
  // Supprimer réservation
  // =========================

  const handleDeleteReservation =
    (reservationId) => {

      const confirmed = window.confirm(
        "Voulez-vous vraiment supprimer cette réservation ?"
      );

      if (!confirmed) {
        return;
      }

      setReservations(
        (currentReservations) =>
          currentReservations.filter(
            (reservation) =>
              reservation.id !== reservationId
          )
      );
    };


  // =========================
  // Annuler réservation
  // =========================

  const handleCancelReservation =
    (reservationId) => {

      const confirmed = window.confirm(
        "Voulez-vous annuler cette réservation ?"
      );

      if (!confirmed) {
        return;
      }

      setReservations(
        (currentReservations) =>
          currentReservations.map(
            (reservation) =>
              reservation.id === reservationId
                ? {
                    ...reservation,
                    status: "Annulée",
                  }
                : reservation
          )
      );
    };


  return (
    <div>

      {/* =========================
          EN-TÊTE
      ========================== */}

      <div className="page-header reservation-page-header">

        <div>
          <h1>Réservations</h1>

          <p>
            Gérez les réservations de votre hôtel
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingReservation(null);
            setShowForm(true);
          }}
        >
          <i className="fas fa-calendar-plus me-2"></i>

          Nouvelle réservation
        </button>

      </div>


      {/* =========================
          STATISTIQUES
      ========================== */}

      <div className="reservation-statistics">

        <div className="reservation-stat-card">

          <div className="reservation-stat-icon">
            <i className="fas fa-calendar-alt"></i>
          </div>

          <div>
            <span>Total</span>

            <strong>
              {reservations.length}
            </strong>
          </div>

        </div>


        <div className="reservation-stat-card">

          <div className="reservation-stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>

          <div>
            <span>Confirmées</span>

            <strong>
              {
                reservations.filter(
                  (reservation) =>
                    reservation.status ===
                    "Confirmée"
                ).length
              }
            </strong>
          </div>

        </div>


        <div className="reservation-stat-card">

          <div className="reservation-stat-icon">
            <i className="fas fa-clock"></i>
          </div>

          <div>
            <span>En attente</span>

            <strong>
              {
                reservations.filter(
                  (reservation) =>
                    reservation.status ===
                    "En attente"
                ).length
              }
            </strong>
          </div>

        </div>


        <div className="reservation-stat-card">

          <div className="reservation-stat-icon">
            <i className="fas fa-ban"></i>
          </div>

          <div>
            <span>Annulées</span>

            <strong>
              {
                reservations.filter(
                  (reservation) =>
                    reservation.status ===
                    "Annulée"
                ).length
              }
            </strong>
          </div>

        </div>

      </div>


      {/* =========================
          FILTRES
      ========================== */}

      <div className="reservation-toolbar">

        <div className="search-box">

          <i className="fas fa-search"></i>

          <input
            type="text"
            placeholder="Rechercher client ou chambre..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>


        <div className="reservation-filters">

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
          >

            <option value="Tous">
              Tous les statuts
            </option>

            <option value="Confirmée">
              Confirmée
            </option>

            <option value="En attente">
              En attente
            </option>

            <option value="Annulée">
              Annulée
            </option>

          </select>


          <button
            className="btn btn-light"
            onClick={() => {
              setSearch("");
              setStatusFilter("Tous");
            }}
            title="Réinitialiser"
          >
            <i className="fas fa-sync-alt"></i>
          </button>

        </div>

      </div>


      {/* =========================
          TABLEAU
      ========================== */}

      <div className="reservations-card">

        <div className="table-responsive">

          <table className="table reservations-table">

            <thead>

              <tr>

                <th>Client</th>

                <th>Chambre</th>

                <th>Arrivée</th>

                <th>Départ</th>

                <th>Personnes</th>

                <th>Total</th>

                <th>Statut</th>

                <th>Actions</th>

              </tr>

            </thead>


            <tbody>

              {filteredReservations.map(
                (reservation) => {

                  const customer =
                    getCustomer(
                      reservation.customerId
                    );

                  const room =
                    getRoom(
                      reservation.roomId
                    );

                  return (
                    <tr
                      key={reservation.id}
                    >

                      {/* Client */}

                      <td>

                        <div className="reservation-customer">

                          <div className="customer-avatar">

                            <i className="fas fa-user"></i>

                          </div>

                          <div>

                            <strong>
                              {customer?.firstName}{" "}
                              {customer?.lastName}
                            </strong>

                            <small>
                              {customer?.phone}
                            </small>

                          </div>

                        </div>

                      </td>


                      {/* Chambre */}

                      <td>

                        <strong>
                          #{room?.number}
                        </strong>

                        <small className="d-block text-secondary">
                          {room?.type}
                        </small>

                      </td>


                      {/* Arrivée */}

                      <td>
                        {reservation.checkIn}
                      </td>


                      {/* Départ */}

                      <td>
                        {reservation.checkOut}
                      </td>


                      {/* Personnes */}

                      <td>

                        <i className="fas fa-users me-1"></i>

                        {reservation.guests}

                      </td>


                      {/* Total */}

                      <td>

                        <strong>
                          {formatCurrency(
                            reservation.total
                          )}
                        </strong>

                      </td>


                      {/* Statut */}

                      <td>

                        <span
                          className={`reservation-status ${
                            reservation.status ===
                            "Confirmée"
                              ? "status-confirmed"
                              : reservation.status ===
                                "En attente"
                              ? "status-pending"
                              : "status-cancelled"
                          }`}
                        >

                          {reservation.status}

                        </span>

                      </td>


                      {/* Actions */}

                      <td>

                        <button
                          className="btn btn-sm btn-light me-1"
                          title="Modifier"
                          onClick={() =>
                            handleEditReservation(
                              reservation
                            )
                          }
                        >
                          <i className="fas fa-edit"></i>
                        </button>


                        {reservation.status !==
                          "Annulée" && (

                          <button
                            className="btn btn-sm btn-light me-1"
                            title="Annuler"
                            onClick={() =>
                              handleCancelReservation(
                                reservation.id
                              )
                            }
                          >
                            <i className="fas fa-ban"></i>
                          </button>

                        )}


                        <button
                          className="btn btn-sm btn-light"
                          title="Supprimer"
                          onClick={() =>
                            handleDeleteReservation(
                              reservation.id
                            )
                          }
                        >
                          <i className="fas fa-trash"></i>
                        </button>

                      </td>

                    </tr>
                  );
                }
              )}


              {filteredReservations.length ===
                0 && (

                <tr>

                  <td
                    colSpan="8"
                    className="text-center py-5"
                  >

                    <i className="fas fa-calendar-times fs-2 text-secondary"></i>

                    <p className="mt-2 mb-0">
                      Aucune réservation trouvée.
                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* =========================
          FORMULAIRE
      ========================== */}

      {showForm && (

        <ReservationForm

          customers={customers}

          rooms={rooms}

          editingReservation={
            editingReservation
          }

          onClose={() => {

            setShowForm(false);

            setEditingReservation(null);

          }}

          onSaveReservation={
            editingReservation
              ? handleSaveReservation
              : handleAddReservation
          }

        />

      )}

    </div>
  );
}

export default Reservations;