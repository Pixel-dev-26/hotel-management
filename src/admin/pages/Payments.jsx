import { useState } from "react";
import PaymentForm from "../components/PaymentForm";

function Payments() {
  // =========================
  // Données clients - DEMO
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
  // Réservations - DEMO
  // =========================
  const [reservations] = useState([
    {
      id: 1,
      reference: "RES-0001",
      customerId: 1,
      roomNumber: "101",
      total: 240000,
    },
    {
      id: 2,
      reference: "RES-0002",
      customerId: 2,
      roomNumber: "102",
      total: 360000,
    },
    {
      id: 3,
      reference: "RES-0003",
      customerId: 3,
      roomNumber: "201",
      total: 540000,
    },
  ]);

  // =========================
  // Paiements - DEMO
  // =========================
  const [payments, setPayments] = useState([
    {
      id: 1,
      reference: "PAY-0001",
      reservationId: 1,
      customerId: 1,
      date: "2026-08-20",
      amount: 240000,
      method: "Espèces",
      operator: "",
      status: "Payé",
      note: "Paiement complet",
    },
    {
      id: 2,
      reference: "PAY-0002",
      reservationId: 2,
      customerId: 2,
      date: "2026-08-20",
      amount: 200000,
      method: "Mobile Money",
      operator: "MVola",
      status: "Partiel",
      note: "Acompte",
    },
    {
      id: 3,
      reference: "PAY-0003",
      reservationId: 3,
      customerId: 3,
      date: "2026-08-19",
      amount: 540000,
      method: "Mobile Money",
      operator: "Orange Money",
      status: "Payé",
      note: "Paiement complet",
    },
    {
      id: 4,
      reference: "PAY-0004",
      reservationId: 1,
      customerId: 1,
      date: "2026-08-18",
      amount: 50000,
      method: "Carte bancaire",
      operator: "",
      status: "Remboursé",
      note: "Remboursement de démonstration",
    },
    {
      id: 5,
      reference: "PAY-0005",
      reservationId: 2,
      customerId: 2,
      date: "2026-08-17",
      amount: 100000,
      method: "Mobile Money",
      operator: "Airtel Money",
      status: "En attente",
      note: "Transaction en attente",
    },
  ]);

  // =========================
  // États interface
  // =========================
  const [showForm, setShowForm] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [methodFilter, setMethodFilter] = useState("Tous");
  const [operatorFilter, setOperatorFilter] = useState("Tous");

  // =========================
  // Helpers
  // =========================
  const getCustomer = (customerId) => {
    return customers.find(
      (customer) => customer.id === customerId
    );
  };

  const getReservation = (reservationId) => {
    return reservations.find(
      (reservation) => reservation.id === reservationId
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("fr-FR").format(amount) + " Ar";
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Intl.DateTimeFormat("fr-FR").format(
      new Date(`${date}T00:00:00`)
    );
  };

  // =========================
  // Calculs statistiques
  // =========================
  const totalPaid = payments
    .filter((payment) => payment.status === "Payé")
    .reduce((sum, payment) => sum + payment.amount, 0);

  const totalPending = payments
    .filter((payment) => payment.status === "En attente")
    .reduce((sum, payment) => sum + payment.amount, 0);

  const totalPartial = payments
    .filter((payment) => payment.status === "Partiel")
    .reduce((sum, payment) => sum + payment.amount, 0);

  const totalRefunded = payments
    .filter((payment) => payment.status === "Remboursé")
    .reduce((sum, payment) => sum + payment.amount, 0);

  // =========================
  // Filtrage
  // =========================
  const filteredPayments = payments.filter((payment) => {
    const customer = getCustomer(payment.customerId);
    const reservation = getReservation(payment.reservationId);

    const searchValue = search.toLowerCase().trim();

    const customerName = customer
      ? `${customer.firstName} ${customer.lastName}`.toLowerCase()
      : "";

    const matchesSearch =
      payment.reference.toLowerCase().includes(searchValue) ||
      customerName.includes(searchValue) ||
      reservation?.reference
        ?.toLowerCase()
        .includes(searchValue) ||
      payment.operator.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "Tous" ||
      payment.status === statusFilter;

    const matchesMethod =
      methodFilter === "Tous" ||
      payment.method === methodFilter;

    const matchesOperator =
      operatorFilter === "Tous" ||
      payment.operator === operatorFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesMethod &&
      matchesOperator
    );
  });

  // =========================
  // Ajouter
  // =========================
  const handleAddPayment = (newPayment) => {
    setPayments((currentPayments) => [
      ...currentPayments,
      newPayment,
    ]);

    setShowForm(false);
  };

  // =========================
  // Modifier
  // =========================
  const handleEditPayment = (payment) => {
    setEditingPayment(payment);
    setShowForm(true);
  };

  // =========================
  // Enregistrer modification
  // =========================
  const handleSavePayment = (updatedPayment) => {
    setPayments((currentPayments) =>
      currentPayments.map((payment) =>
        payment.id === updatedPayment.id
          ? updatedPayment
          : payment
      )
    );

    setEditingPayment(null);
    setShowForm(false);
  };

  // =========================
  // Supprimer
  // =========================
  const handleDeletePayment = (paymentId) => {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer ce paiement ?"
    );

    if (!confirmed) return;

    setPayments((currentPayments) =>
      currentPayments.filter(
        (payment) => payment.id !== paymentId
      )
    );
  };

  // =========================
  // Réinitialiser filtres
  // =========================
  const resetFilters = () => {
    setSearch("");
    setStatusFilter("Tous");
    setMethodFilter("Tous");
    setOperatorFilter("Tous");
  };

  return (
    <div className="payments-page">

      {/* =========================
          HEADER
      ========================== */}
      <div className="page-header payment-page-header">
        <div>
          <h1>Paiements</h1>

          <p>
            Gérez les paiements et transactions de l'hôtel
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingPayment(null);
            setShowForm(true);
          }}
        >
          <i className="fas fa-plus me-2"></i>
          Nouveau paiement
        </button>
      </div>

      {/* =========================
          STATISTIQUES
      ========================== */}
      <div className="payment-statistics">

        <div className="payment-stat-card">
          <div className="payment-stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>

          <div>
            <span>Total payé</span>
            <strong>{formatCurrency(totalPaid)}</strong>
          </div>
        </div>

        <div className="payment-stat-card">
          <div className="payment-stat-icon">
            <i className="fas fa-clock"></i>
          </div>

          <div>
            <span>En attente</span>
            <strong>{formatCurrency(totalPending)}</strong>
          </div>
        </div>

        <div className="payment-stat-card">
          <div className="payment-stat-icon">
            <i className="fas fa-coins"></i>
          </div>

          <div>
            <span>Paiements partiels</span>
            <strong>{formatCurrency(totalPartial)}</strong>
          </div>
        </div>

        <div className="payment-stat-card">
          <div className="payment-stat-icon">
            <i className="fas fa-undo"></i>
          </div>

          <div>
            <span>Remboursé</span>
            <strong>{formatCurrency(totalRefunded)}</strong>
          </div>
        </div>

      </div>

      {/* =========================
          FILTRES
      ========================== */}
      <div className="payment-toolbar">

        <div className="search-box payment-search">
          <i className="fas fa-search"></i>

          <input
            type="text"
            placeholder="Rechercher client, référence..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="payment-filters">

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="Tous">
              Tous les statuts
            </option>

            <option value="Payé">
              Payé
            </option>

            <option value="En attente">
              En attente
            </option>

            <option value="Partiel">
              Partiel
            </option>

            <option value="Remboursé">
              Remboursé
            </option>

            <option value="Annulé">
              Annulé
            </option>
          </select>

          <select
            className="form-select"
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
          >
            <option value="Tous">
              Toutes les méthodes
            </option>

            <option value="Espèces">
              Espèces
            </option>

            <option value="Carte bancaire">
              Carte bancaire
            </option>

            <option value="Mobile Money">
              Mobile Money
            </option>

            <option value="Virement bancaire">
              Virement bancaire
            </option>

            <option value="Chèque">
              Chèque
            </option>
          </select>

          <select
            className="form-select"
            value={operatorFilter}
            onChange={(e) => setOperatorFilter(e.target.value)}
          >
            <option value="Tous">
              Tous les opérateurs
            </option>

            <option value="MVola">
              MVola
            </option>

            <option value="Orange Money">
              Orange Money
            </option>

            <option value="Airtel Money">
              Airtel Money
            </option>
          </select>

          <button
            type="button"
            className="btn btn-light payment-reset-btn"
            onClick={resetFilters}
            title="Réinitialiser les filtres"
          >
            <i className="fas fa-sync-alt"></i>
          </button>

        </div>
      </div>

      {/* =========================
          TABLEAU
      ========================== */}
      <div className="payments-card">

        <div className="table-responsive">

          <table className="table payments-table">

            <thead>
              <tr>
                <th>Référence</th>
                <th>Client</th>
                <th>Réservation</th>
                <th>Date</th>
                <th>Méthode</th>
                <th>Opérateur</th>
                <th>Montant</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredPayments.map((payment) => {
                const customer = getCustomer(
                  payment.customerId
                );

                const reservation = getReservation(
                  payment.reservationId
                );

                return (
                  <tr key={payment.id}>

                    {/* Référence */}
                    <td>
                      <strong className="payment-reference">
                        {payment.reference}
                      </strong>
                    </td>

                    {/* Client */}
                    <td>
                      <div className="payment-customer">
                        <div className="payment-customer-avatar">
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

                    {/* Réservation */}
                    <td>
                      <strong>
                        {reservation?.reference || "-"}
                      </strong>

                      <small className="d-block text-secondary">
                        Chambre {reservation?.roomNumber || "-"}
                      </small>
                    </td>

                    {/* Date */}
                    <td>
                      {formatDate(payment.date)}
                    </td>

                    {/* Méthode */}
                    <td>
                      <div className="payment-method">
                        <i
                          className={
                            payment.method === "Mobile Money"
                              ? "fas fa-mobile-alt"
                              : payment.method === "Carte bancaire"
                              ? "fas fa-credit-card"
                              : payment.method === "Espèces"
                              ? "fas fa-money-bill-wave"
                              : payment.method === "Virement bancaire"
                              ? "fas fa-university"
                              : "fas fa-file-invoice"
                          }
                        ></i>

                        <span>
                          {payment.method}
                        </span>
                      </div>
                    </td>

                    {/* Opérateur */}
                    <td>
                      {payment.method === "Mobile Money" ? (
                        <span className="payment-operator">
                          {payment.operator}
                        </span>
                      ) : (
                        <span className="text-secondary">
                          —
                        </span>
                      )}
                    </td>

                    {/* Montant */}
                    <td>
                      <strong className="payment-amount">
                        {formatCurrency(payment.amount)}
                      </strong>
                    </td>

                    {/* Statut */}
                    <td>
                      <span
                        className={`payment-status ${
                          payment.status === "Payé"
                            ? "payment-status-paid"
                            : payment.status === "En attente"
                            ? "payment-status-pending"
                            : payment.status === "Partiel"
                            ? "payment-status-partial"
                            : payment.status === "Remboursé"
                            ? "payment-status-refunded"
                            : "payment-status-cancelled"
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td>
                      <div className="payment-actions">

                        <button
                          type="button"
                          className="btn btn-sm btn-light"
                          title="Modifier"
                          onClick={() =>
                            handleEditPayment(payment)
                          }
                        >
                          <i className="fas fa-edit"></i>
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-light"
                          title="Supprimer"
                          onClick={() =>
                            handleDeletePayment(payment.id)
                          }
                        >
                          <i className="fas fa-trash"></i>
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })}

              {filteredPayments.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="text-center py-5"
                  >
                    <i className="fas fa-receipt fs-2 text-secondary"></i>

                    <p className="mt-2 mb-0">
                      Aucun paiement trouvé.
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
        <PaymentForm
          customers={customers}
          reservations={reservations}
          editingPayment={editingPayment}
          onClose={() => {
            setShowForm(false);
            setEditingPayment(null);
          }}
          onSavePayment={
            editingPayment
              ? handleSavePayment
              : handleAddPayment
          }
        />
      )}

    </div>
  );
}

export default Payments;