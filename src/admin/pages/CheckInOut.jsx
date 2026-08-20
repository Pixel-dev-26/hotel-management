import { useMemo, useState } from "react";


const initialStays = [
  {
    id: 1,
    reservation: "RES-001",
    client: "Jean Rakoto",
    phone: "034 12 345 67",
    room: "101",
    roomType: "Simple",
    arrivalDate: "2026-08-18",
    arrivalTime: "14:00",
    departureDate: "2026-08-21",
    departureTime: "11:00",
    nights: 3,
    amount: 360000,
    status: "En séjour",
  },
  {
    id: 2,
    reservation: "RES-002",
    client: "Marie Dupont",
    phone: "032 45 678 90",
    room: "202",
    roomType: "Double",
    arrivalDate: "2026-08-19",
    arrivalTime: "15:00",
    departureDate: "2026-08-22",
    departureTime: "11:00",
    nights: 3,
    amount: 540000,
    status: "En séjour",
  },
  {
    id: 3,
    reservation: "RES-003",
    client: "Paul Andriam",
    phone: "033 78 456 12",
    room: "301",
    roomType: "Suite",
    arrivalDate: "2026-08-14",
    arrivalTime: "14:00",
    departureDate: "2026-08-18",
    departureTime: "11:00",
    nights: 4,
    amount: 1400000,
    status: "Terminé",
  },
  {
    id: 4,
    reservation: "RES-004",
    client: "Sarah Martin",
    phone: "034 98 765 43",
    room: "105",
    roomType: "Simple",
    arrivalDate: "2026-08-20",
    arrivalTime: "14:00",
    departureDate: "2026-08-23",
    departureTime: "11:00",
    nights: 3,
    amount: 360000,
    status: "En attente",
  },
];

const emptyForm = {
  reservation: "",
  client: "",
  phone: "",
  room: "",
  roomType: "Simple",
  arrivalDate: "",
  arrivalTime: "14:00",
  departureDate: "",
  departureTime: "11:00",
  nights: 1,
  pricePerNight: 0,
  amount: 0,
  status: "En attente",
};

function CheckInOut() {
  const [stays, setStays] = useState(initialStays);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");

  const [showForm, setShowForm] = useState(false);
  const [editingStay, setEditingStay] = useState(null);

  const [formData, setFormData] = useState(emptyForm);

  const [message, setMessage] = useState(null);

  // =========================================================
  // FORMAT ARIARY
  // =========================================================

  const formatMoney = (amount) => {
    return `${Number(amount || 0).toLocaleString("fr-FR")} Ar`;
  };

  // =========================================================
  // FORMAT DATE
  // =========================================================

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "fr-FR"
    );
  };

  // =========================================================
  // FILTRAGE
  // =========================================================

  const filteredStays = useMemo(() => {
    const value = search.toLowerCase().trim();

    return stays.filter((stay) => {
      const matchesSearch =
        stay.client.toLowerCase().includes(value) ||
        stay.reservation.toLowerCase().includes(value) ||
        stay.room.toLowerCase().includes(value) ||
        stay.phone.toLowerCase().includes(value);

      const matchesStatus =
        statusFilter === "Tous" ||
        stay.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [stays, search, statusFilter]);

  // =========================================================
  // STATISTIQUES
  // =========================================================

  const totalStays = stays.length;

  const activeStays = stays.filter(
    (stay) => stay.status === "En séjour"
  ).length;

  const pendingStays = stays.filter(
    (stay) => stay.status === "En attente"
  ).length;

  const completedStays = stays.filter(
    (stay) => stay.status === "Terminé"
  ).length;

  const totalRevenue = stays
    .filter((stay) => stay.status === "Terminé")
    .reduce((total, stay) => total + Number(stay.amount), 0);

  // =========================================================
  // MESSAGE
  // =========================================================

  const showMessage = (text, type = "success") => {
    setMessage({
      text,
      type,
    });

    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  // =========================================================
  // FORMULAIRE
  // =========================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => {
      const updated = {
        ...previous,
        [name]: value,
      };

      if (name === "nights" || name === "pricePerNight") {
        const nights =
          name === "nights"
            ? Number(value)
            : Number(previous.nights);

        const price =
          name === "pricePerNight"
            ? Number(value)
            : Number(previous.pricePerNight);

        updated.amount = nights * price;
      }

      return updated;
    });
  };

  // =========================================================
  // OUVRIR AJOUT
  // =========================================================

  const openAddForm = () => {
    setEditingStay(null);

    setFormData({
      ...emptyForm,
      reservation: `RES-${String(stays.length + 1).padStart(3, "0")}`,
    });

    setShowForm(true);
  };

  // =========================================================
  // OUVRIR MODIFICATION
  // =========================================================

  const openEditForm = (stay) => {
    const pricePerNight =
      stay.nights > 0
        ? Math.round(stay.amount / stay.nights)
        : 0;

    setEditingStay(stay);

    setFormData({
      reservation: stay.reservation,
      client: stay.client,
      phone: stay.phone,
      room: stay.room,
      roomType: stay.roomType,
      arrivalDate: stay.arrivalDate,
      arrivalTime: stay.arrivalTime,
      departureDate: stay.departureDate,
      departureTime: stay.departureTime,
      nights: stay.nights,
      pricePerNight,
      amount: stay.amount,
      status: stay.status,
    });

    setShowForm(true);
  };

  // =========================================================
  // FERMER FORMULAIRE
  // =========================================================

  const closeForm = () => {
    setShowForm(false);
    setEditingStay(null);
    setFormData(emptyForm);
  };

  // =========================================================
  // ENREGISTRER
  // =========================================================

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.client ||
      !formData.room ||
      !formData.arrivalDate ||
      !formData.departureDate
    ) {
      showMessage(
        "Veuillez remplir tous les champs obligatoires.",
        "error"
      );

      return;
    }

    if (formData.departureDate < formData.arrivalDate) {
      showMessage(
        "La date de départ doit être après la date d'arrivée.",
        "error"
      );

      return;
    }

    const stayData = {
      reservation: formData.reservation,
      client: formData.client,
      phone: formData.phone,
      room: formData.room,
      roomType: formData.roomType,
      arrivalDate: formData.arrivalDate,
      arrivalTime: formData.arrivalTime,
      departureDate: formData.departureDate,
      departureTime: formData.departureTime,
      nights: Number(formData.nights),
      amount: Number(formData.amount),
      status: formData.status,
    };

    if (editingStay) {
      setStays((previous) =>
        previous.map((stay) =>
          stay.id === editingStay.id
            ? {
                ...stay,
                ...stayData,
              }
            : stay
        )
      );

      showMessage(
        "Le séjour a été modifié avec succès."
      );
    } else {
      const newStay = {
        id: Date.now(),
        ...stayData,
      };

      setStays((previous) => [
        ...previous,
        newStay,
      ]);

      showMessage(
        "Le séjour a été ajouté avec succès."
      );
    }

    closeForm();
  };

  // =========================================================
  // CHECK-IN
  // =========================================================

  const handleCheckIn = (id) => {
    setStays((previous) =>
      previous.map((stay) =>
        stay.id === id
          ? {
              ...stay,
              status: "En séjour",
            }
          : stay
      )
    );

    showMessage(
      "L’enregistrement d’arrivée a été effectué avec succès."
    );
  };

  // =========================================================
  // CHECK-OUT
  // =========================================================

  const handleCheckOut = (id) => {
    const confirmed = window.confirm(
      "Confirmer la sortie de ce client ?"
    );

    if (!confirmed) return;

    setStays((previous) =>
      previous.map((stay) =>
        stay.id === id
          ? {
              ...stay,
              status: "Terminé",
            }
          : stay
      )
    );

    showMessage(
      "La sortie a été enregistrée avec succès."
    );
  };

  // =========================================================
  // SUPPRIMER
  // =========================================================

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer ce séjour ?"
    );

    if (!confirmed) return;

    setStays((previous) =>
      previous.filter((stay) => stay.id !== id)
    );

    showMessage(
      "Le séjour a été supprimé."
    );
  };

  // =========================================================
  // CLASSE STATUT
  // =========================================================

  const getStatusClass = (status) => {
    switch (status) {
      case "En séjour":
        return "active";

      case "En attente":
        return "pending";

      case "Terminé":
        return "completed";

      default:
        return "";
    }
  };

  return (
    <div className="checkin-page">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="checkin-header">

        <div>
          <h1>Arrivée / Départ</h1>

          <p>
            Gérez les arrivées, les départs et les séjours
            des clients.
          </p>
        </div>

        <button
          type="button"
          className="checkin-add-btn"
          onClick={openAddForm}
        >
          <i className="fas fa-plus"></i>
          Nouveau séjour
        </button>

      </div>

      {/* =====================================================
          MESSAGE
      ====================================================== */}

      {message && (
        <div
          className={`checkin-message ${
            message.type === "error"
              ? "error"
              : ""
          }`}
        >
          <i
            className={
              message.type === "error"
                ? "fas fa-exclamation-circle"
                : "fas fa-check-circle"
            }
          ></i>

          <span>{message.text}</span>
        </div>
      )}

      {/* =====================================================
          STATISTIQUES
      ====================================================== */}

      <div className="checkin-statistics">

        <div className="checkin-stat-card">

          <div className="checkin-stat-icon total">
            <i className="fas fa-clipboard-list"></i>
          </div>

          <div>
            <span>Total séjours</span>
            <strong>{totalStays}</strong>
          </div>

        </div>

        <div className="checkin-stat-card">

          <div className="checkin-stat-icon active">
            <i className="fas fa-door-open"></i>
          </div>

          <div>
            <span>En séjour</span>
            <strong>{activeStays}</strong>
          </div>

        </div>

        <div className="checkin-stat-card">

          <div className="checkin-stat-icon pending">
            <i className="fas fa-clock"></i>
          </div>

          <div>
            <span>En attente</span>
            <strong>{pendingStays}</strong>
          </div>

        </div>

        <div className="checkin-stat-card">

          <div className="checkin-stat-icon completed">
            <i className="fas fa-check-circle"></i>
          </div>

          <div>
            <span>Terminés</span>
            <strong>{completedStays}</strong>
          </div>

        </div>

        <div className="checkin-stat-card">

          <div className="checkin-stat-icon revenue">
            <i className="fas fa-money-bill-wave"></i>
          </div>

          <div>
            <span>CA séjours terminés</span>
            <strong>{formatMoney(totalRevenue)}</strong>
          </div>

        </div>

      </div>

      {/* =====================================================
          FILTRES
      ====================================================== */}

      <div className="checkin-filter-card">

        <div className="checkin-search">

          <i className="fas fa-search"></i>

          <input
            type="text"
            placeholder="Rechercher client, réservation, chambre..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value)
          }
        >
          <option value="Tous">
            Tous les statuts
          </option>

          <option value="En attente">
            En attente
          </option>

          <option value="En séjour">
            En séjour
          </option>

          <option value="Terminé">
            Terminé
          </option>
        </select>

      </div>

      {/* =====================================================
          TABLE
      ====================================================== */}

      <div className="checkin-table-card">

        <div className="checkin-table-header">

          <div>
            <h2>Liste des séjours</h2>

            <span>
              {filteredStays.length} séjour(s)
            </span>
          </div>

        </div>

        <div className="checkin-table-wrapper">

          <table className="checkin-table">

            <thead>
              <tr>
                <th>Réservation</th>
                <th>Client</th>
                <th>Chambre</th>
                <th>Arrivée</th>
                <th>Départ</th>
                <th>Nuits</th>
                <th>Montant</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredStays.length > 0 ? (
                filteredStays.map((stay) => (
                  <tr key={stay.id}>

                    <td>
                      <strong className="reservation-number">
                        {stay.reservation}
                      </strong>
                    </td>

                    <td>

                      <div className="guest-cell">

                        <div className="guest-avatar">
                          <i className="fas fa-user"></i>
                        </div>

                        <div>
                          <strong>
                            {stay.client}
                          </strong>

                          <small>
                            {stay.phone}
                          </small>
                        </div>

                      </div>

                    </td>

                    <td>

                      <div className="room-cell">

                        <i className="fas fa-bed"></i>

                        <div>
                          <strong>
                            {stay.room}
                          </strong>

                          <small>
                            {stay.roomType}
                          </small>
                        </div>

                      </div>

                    </td>

                    <td>

                      <div className="date-cell">

                        <strong>
                          {formatDate(stay.arrivalDate)}
                        </strong>

                        <small>
                          {stay.arrivalTime}
                        </small>

                      </div>

                    </td>

                    <td>

                      <div className="date-cell">

                        <strong>
                          {formatDate(stay.departureDate)}
                        </strong>

                        <small>
                          {stay.departureTime}
                        </small>

                      </div>

                    </td>

                    <td>
                      {stay.nights}
                    </td>

                    <td>
                      <strong className="stay-amount">
                        {formatMoney(stay.amount)}
                      </strong>
                    </td>

                    <td>

                      <span
                        className={`stay-status ${getStatusClass(
                          stay.status
                        )}`}
                      >
                        <span className="status-dot"></span>
                        {stay.status}
                      </span>

                    </td>

                    <td>

                      <div className="stay-actions">

                        {stay.status === "En attente" && (
                          <button
                            type="button"
                            className="stay-action-btn checkin"
                            title="Check-in"
                            onClick={() =>
                              handleCheckIn(stay.id)
                            }
                          >
                            <i className="fas fa-sign-in-alt"></i>
                          </button>
                        )}

                        {stay.status === "En séjour" && (
                          <button
                            type="button"
                            className="stay-action-btn checkout"
                            title="Check-out"
                            onClick={() =>
                              handleCheckOut(stay.id)
                            }
                          >
                            <i className="fas fa-sign-out-alt"></i>
                          </button>
                        )}

                        <button
                          type="button"
                          className="stay-action-btn edit"
                          title="Modifier"
                          onClick={() =>
                            openEditForm(stay)
                          }
                        >
                          <i className="fas fa-edit"></i>
                        </button>

                        <button
                          type="button"
                          className="stay-action-btn delete"
                          title="Supprimer"
                          onClick={() =>
                            handleDelete(stay.id)
                          }
                        >
                          <i className="fas fa-trash"></i>
                        </button>

                      </div>

                    </td>

                  </tr>
                ))
              ) : (
                <tr>

                  <td
                    colSpan="9"
                    className="checkin-empty"
                  >
                    <i className="fas fa-calendar-times"></i>

                    <strong>
                      Aucun séjour trouvé
                    </strong>

                    <span>
                      Modifiez vos critères de recherche.
                    </span>
                  </td>

                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* =====================================================
          MODAL
      ====================================================== */}

      {showForm && (
        <div
          className="checkin-modal-overlay"
          onClick={closeForm}
        >

          <div
            className="checkin-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="checkin-modal-header">

              <div>

                <h2>
                  {editingStay
                    ? "Modifier le séjour"
                    : "Nouveau séjour"}
                </h2>

                <p>
                  Saisissez les informations du séjour.
                </p>

              </div>

              <button
                type="button"
                onClick={closeForm}
              >
                <i className="fas fa-times"></i>
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="checkin-form-grid">

                {/* Réservation */}

                <div className="checkin-form-group">

                  <label>
                    Réservation
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-receipt"></i>

                    <input
                      type="text"
                      name="reservation"
                      value={formData.reservation}
                      onChange={handleChange}
                      placeholder="RES-005"
                    />

                  </div>

                </div>

                {/* Client */}

                <div className="checkin-form-group">

                  <label>
                    Client *
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-user"></i>

                    <input
                      type="text"
                      name="client"
                      value={formData.client}
                      onChange={handleChange}
                      placeholder="Nom du client"
                    />

                  </div>

                </div>

                {/* Téléphone */}

                <div className="checkin-form-group">

                  <label>
                    Téléphone
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-phone"></i>

                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="034 XX XXX XX"
                    />

                  </div>

                </div>

                {/* Chambre */}

                <div className="checkin-form-group">

                  <label>
                    Chambre *
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-bed"></i>

                    <input
                      type="text"
                      name="room"
                      value={formData.room}
                      onChange={handleChange}
                      placeholder="Ex : 105"
                    />

                  </div>

                </div>

                {/* Type chambre */}

                <div className="checkin-form-group">

                  <label>
                    Type de chambre
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-hotel"></i>

                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                    >
                      <option value="Simple">
                        Simple
                      </option>

                      <option value="Double">
                        Double
                      </option>

                      <option value="Deluxe">
                        Deluxe
                      </option>

                      <option value="Suite">
                        Suite
                      </option>

                    </select>

                  </div>

                </div>

                {/* Arrivée */}

                <div className="checkin-form-group">

                  <label>
                    Date d'arrivée *
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-calendar-plus"></i>

                    <input
                      type="date"
                      name="arrivalDate"
                      value={formData.arrivalDate}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                {/* Heure arrivée */}

                <div className="checkin-form-group">

                  <label>
                    Heure d'arrivée
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-clock"></i>

                    <input
                      type="time"
                      name="arrivalTime"
                      value={formData.arrivalTime}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                {/* Départ */}

                <div className="checkin-form-group">

                  <label>
                    Date de départ *
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-calendar-minus"></i>

                    <input
                      type="date"
                      name="departureDate"
                      value={formData.departureDate}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                {/* Heure départ */}

                <div className="checkin-form-group">

                  <label>
                    Heure de départ
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-clock"></i>

                    <input
                      type="time"
                      name="departureTime"
                      value={formData.departureTime}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                {/* Nuits */}

                <div className="checkin-form-group">

                  <label>
                    Nombre de nuits
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-moon"></i>

                    <input
                      type="number"
                      name="nights"
                      min="1"
                      value={formData.nights}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                {/* Prix */}

                <div className="checkin-form-group">

                  <label>
                    Prix / nuit
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-money-bill-wave"></i>

                    <input
                      type="number"
                      name="pricePerNight"
                      min="0"
                      value={formData.pricePerNight}
                      onChange={handleChange}
                      placeholder="150000"
                    />

                    <span className="checkin-currency">
                      Ar
                    </span>

                  </div>

                </div>

                {/* Statut */}

                <div className="checkin-form-group">

                  <label>
                    Statut
                  </label>

                  <div className="checkin-input">

                    <i className="fas fa-info-circle"></i>

                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="En attente">
                        En attente
                      </option>

                      <option value="En séjour">
                        En séjour
                      </option>

                      <option value="Terminé">
                        Terminé
                      </option>
                    </select>

                  </div>

                </div>

              </div>

              {/* TOTAL */}

              <div className="checkin-total">

                <div>

                  <span>
                    Montant total du séjour
                  </span>

                  <small>
                    {formData.nights} nuit(s) ×{" "}
                    {formatMoney(formData.pricePerNight)}
                  </small>

                </div>

                <strong>
                  {formatMoney(formData.amount)}
                </strong>

              </div>

              {/* ACTIONS */}

              <div className="checkin-modal-actions">

                <button
                  type="button"
                  className="checkin-cancel-btn"
                  onClick={closeForm}
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="checkin-save-btn"
                >
                  <i className="fas fa-save"></i>

                  {editingStay
                    ? "Modifier"
                    : "Enregistrer"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default CheckInOut;