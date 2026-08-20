import { useEffect, useState } from "react";

function PaymentForm({
  customers,
  reservations,
  editingPayment,
  onClose,
  onSavePayment,
}) {
  const [formData, setFormData] = useState({
    reservationId:
      editingPayment?.reservationId || "",

    customerId:
      editingPayment?.customerId || "",

    date:
      editingPayment?.date ||
      new Date().toISOString().split("T")[0],

    amount:
      editingPayment?.amount || "",

    method:
      editingPayment?.method || "Espèces",

    operator:
      editingPayment?.operator || "",

    status:
      editingPayment?.status || "Payé",

    note:
      editingPayment?.note || "",
  });

  // =========================
  // Référence automatique
  // =========================
  const generateReference = () => {
    if (editingPayment?.reference) {
      return editingPayment.reference;
    }

    return `PAY-${Date.now().toString().slice(-6)}`;
  };

  // =========================
  // Changement formulaire
  // =========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    // Lorsqu'une réservation est sélectionnée,
    // on récupère automatiquement le client.
    if (name === "reservationId") {
      const reservation = reservations.find(
        (item) => item.id === Number(value)
      );

      if (reservation) {
        setFormData((currentData) => ({
          ...currentData,
          reservationId: value,
          customerId: reservation.customerId,
        }));
      }
    }

    // Si on quitte Mobile Money,
    // l'opérateur est supprimé.
    if (
      name === "method" &&
      value !== "Mobile Money"
    ) {
      setFormData((currentData) => ({
        ...currentData,
        method: value,
        operator: "",
      }));
    }
  };

  // =========================
  // Réservation sélectionnée
  // =========================
  const selectedReservation =
    reservations.find(
      (reservation) =>
        reservation.id ===
        Number(formData.reservationId)
    );

  // =========================
  // Client sélectionné
  // =========================
  const selectedCustomer =
    customers.find(
      (customer) =>
        customer.id ===
        Number(formData.customerId)
    );

  // =========================
  // Montant réservation
  // =========================
  const reservationTotal =
    selectedReservation?.total || 0;

  // =========================
  // Validation
  // =========================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.reservationId) {
      alert(
        "Veuillez sélectionner une réservation."
      );
      return;
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      alert(
        "Veuillez saisir un montant valide."
      );
      return;
    }

    if (
      formData.method === "Mobile Money" &&
      !formData.operator
    ) {
      alert(
        "Veuillez sélectionner l'opérateur Mobile Money."
      );
      return;
    }

    const payment = {
      id:
        editingPayment?.id ||
        Date.now(),

      reference:
        editingPayment?.reference ||
        generateReference(),

      reservationId:
        Number(formData.reservationId),

      customerId:
        Number(formData.customerId),

      date:
        formData.date,

      amount:
        Number(formData.amount),

      method:
        formData.method,

      operator:
        formData.method === "Mobile Money"
          ? formData.operator
          : "",

      status:
        formData.status,

      note:
        formData.note.trim(),
    };

    onSavePayment(payment);
  };

  // =========================
  // Format Ariary
  // =========================
  const formatCurrency = (amount) => {
    return (
      new Intl.NumberFormat("fr-FR").format(
        amount
      ) + " Ar"
    );
  };

  // =========================
  // Pré-remplir le client
  // =========================
  useEffect(() => {
    if (selectedReservation) {
      setFormData((currentData) => ({
        ...currentData,
        customerId:
          selectedReservation.customerId,
      }));
    }
  }, [selectedReservation?.id]);

  return (
    <div className="modal-overlay">

      <div className="payment-form-modal">

        {/* =========================
            HEADER
        ========================== */}
        <div className="payment-form-header">

          <div>
            <h4>
              {editingPayment
                ? "Modifier le paiement"
                : "Nouveau paiement"}
            </h4>

            <p>
              Enregistrez les informations du paiement
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
          >
            <i className="fas fa-times"></i>
          </button>

        </div>

        {/* =========================
            FORM
        ========================== */}
        <form
          className="payment-form"
          onSubmit={handleSubmit}
        >

          <div className="row g-3">

            {/* Réservation */}
            <div className="col-md-6">

              <label className="form-label">
                Réservation
                <span className="required-star">*</span>
              </label>

              <select
                name="reservationId"
                className="form-select"
                value={formData.reservationId}
                onChange={handleChange}
                required
              >

                <option value="">
                  Sélectionner une réservation
                </option>

                {reservations.map(
                  (reservation) => (
                    <option
                      key={reservation.id}
                      value={reservation.id}
                    >
                      {reservation.reference} —
                      Chambre{" "}
                      {reservation.roomNumber}
                    </option>
                  )
                )}

              </select>

            </div>

            {/* Client */}
            <div className="col-md-6">

              <label className="form-label">
                Client
              </label>

              <div className="payment-selected-customer">

                <div className="payment-selected-avatar">
                  <i className="fas fa-user"></i>
                </div>

                <div>
                  {selectedCustomer ? (
                    <>
                      <strong>
                        {selectedCustomer.firstName}{" "}
                        {selectedCustomer.lastName}
                      </strong>

                      <small>
                        {selectedCustomer.phone}
                      </small>
                    </>
                  ) : (
                    <span className="text-secondary">
                      Le client sera sélectionné
                      automatiquement
                    </span>
                  )}
                </div>

              </div>

            </div>

            {/* Date */}
            <div className="col-md-6">

              <label className="form-label">
                Date du paiement
                <span className="required-star">*</span>
              </label>

              <input
                type="date"
                name="date"
                className="form-control"
                value={formData.date}
                onChange={handleChange}
                required
              />

            </div>

            {/* Montant */}
            <div className="col-md-6">

              <label className="form-label">
                Montant payé
                <span className="required-star">*</span>
              </label>

              <div className="payment-amount-input">

                <input
                  type="number"
                  name="amount"
                  className="form-control"
                  min="1"
                  step="1"
                  placeholder="Ex : 250000"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />

                <span>Ar</span>

              </div>

            </div>

            {/* Méthode */}
            <div className="col-md-6">

              <label className="form-label">
                Méthode de paiement
                <span className="required-star">*</span>
              </label>

              <select
                name="method"
                className="form-select"
                value={formData.method}
                onChange={handleChange}
                required
              >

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

            </div>

            {/* Opérateur Mobile Money */}
            {formData.method === "Mobile Money" && (
              <div className="col-md-6">

                <label className="form-label">
                  Opérateur Mobile Money
                  <span className="required-star">*</span>
                </label>

                <select
                  name="operator"
                  className="form-select"
                  value={formData.operator}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Sélectionner un opérateur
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

              </div>
            )}

            {/* Statut */}
            <div className="col-md-6">

              <label className="form-label">
                Statut
                <span className="required-star">*</span>
              </label>

              <select
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
                required
              >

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

            </div>

            {/* Note */}
            <div className="col-12">

              <label className="form-label">
                Note
              </label>

              <textarea
                name="note"
                className="form-control"
                rows="3"
                placeholder="Ajouter une note concernant le paiement..."
                value={formData.note}
                onChange={handleChange}
              ></textarea>

            </div>

          </div>

          {/* =========================
              RÉSUMÉ
          ========================== */}
          {selectedReservation && (
            <div className="payment-summary">

              <div className="payment-summary-item">

                <span>
                  Total réservation
                </span>

                <strong>
                  {formatCurrency(
                    reservationTotal
                  )}
                </strong>

              </div>

              <div className="payment-summary-item">

                <span>
                  Montant payé
                </span>

                <strong>
                  {formatCurrency(
                    Number(formData.amount) || 0
                  )}
                </strong>

              </div>

              <div className="payment-summary-item">

                <span>
                  Reste à payer
                </span>

                <strong
                  className={
                    reservationTotal -
                      Number(formData.amount || 0) <=
                    0
                      ? "payment-paid"
                      : "payment-remaining"
                  }
                >
                  {formatCurrency(
                    Math.max(
                      reservationTotal -
                        Number(
                          formData.amount || 0
                        ),
                      0
                    )
                  )}
                </strong>

              </div>

            </div>
          )}

          {/* =========================
              FOOTER
          ========================== */}
          <div className="payment-form-footer">

            <button
              type="button"
              className="btn btn-light"
              onClick={onClose}
            >
              Annuler
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >

              <i className="fas fa-save me-2"></i>

              {editingPayment
                ? "Enregistrer les modifications"
                : "Enregistrer le paiement"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default PaymentForm;