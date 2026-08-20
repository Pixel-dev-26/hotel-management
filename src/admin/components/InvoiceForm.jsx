import { useState } from "react";

function InvoiceForm({
  customers,
  reservations,
  editingInvoice,
  onClose,
  onSaveInvoice,
}) {
  const [formData, setFormData] = useState({
    reservationId:
      editingInvoice?.reservationId || "",

    customerId:
      editingInvoice?.customerId || "",

    issueDate:
      editingInvoice?.issueDate ||
      new Date().toISOString().split("T")[0],

    dueDate:
      editingInvoice?.dueDate ||
      new Date().toISOString().split("T")[0],

    taxRate:
      editingInvoice?.taxRate ?? 10,

    paidAmount:
      editingInvoice?.paidAmount ?? 0,

    status:
      editingInvoice?.status || "Impayée",

    note:
      editingInvoice?.note || "",

    items:
      editingInvoice?.items || [
        {
          id: Date.now(),
          description: "Hébergement",
          quantity: 1,
          unitPrice: 0,
        },
      ],
  });

  // ==========================================
  // FORMAT MONNAIE
  // ==========================================
  const formatCurrency = (amount) => {
    return (
      new Intl.NumberFormat("fr-FR").format(
        amount || 0
      ) + " Ar"
    );
  };

  // ==========================================
  // RÉSERVATION
  // ==========================================
  const selectedReservation =
    reservations.find(
      (reservation) =>
        reservation.id ===
        Number(formData.reservationId)
    );

  // ==========================================
  // CLIENT
  // ==========================================
  const selectedCustomer =
    customers.find(
      (customer) =>
        customer.id ===
        Number(formData.customerId)
    );

  // ==========================================
  // SOUS-TOTAL
  // ==========================================
  const calculateSubtotal = () => {
    return formData.items.reduce(
      (total, item) =>
        total +
        Number(item.quantity || 0) *
          Number(item.unitPrice || 0),
      0
    );
  };

  // ==========================================
  // TAXE
  // ==========================================
  const calculateTax = () => {
    return (
      calculateSubtotal() *
      (Number(formData.taxRate || 0) / 100)
    );
  };

  // ==========================================
  // TOTAL
  // ==========================================
  const calculateTotal = () => {
    return (
      calculateSubtotal() +
      calculateTax()
    );
  };

  // ==========================================
  // RESTE
  // ==========================================
  const calculateRemaining = () => {
    return Math.max(
      calculateTotal() -
        Number(formData.paidAmount || 0),
      0
    );
  };

  // ==========================================
  // CHANGEMENT CHAMP
  // ==========================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    // Sélection réservation
    if (name === "reservationId") {
      const reservation =
        reservations.find(
          (item) =>
            item.id === Number(value)
        );

      if (reservation) {
        setFormData((currentData) => ({
          ...currentData,
          reservationId: value,
          customerId:
            reservation.customerId,
        }));
      }
    }
  };

  // ==========================================
  // CHANGEMENT ARTICLE
  // ==========================================
  const handleItemChange = (
    itemId,
    field,
    value
  ) => {
    setFormData((currentData) => ({
      ...currentData,

      items: currentData.items.map(
        (item) =>
          item.id === itemId
            ? {
                ...item,
                [field]: value,
              }
            : item
      ),
    }));
  };

  // ==========================================
  // AJOUTER ARTICLE
  // ==========================================
  const addItem = () => {
    setFormData((currentData) => ({
      ...currentData,

      items: [
        ...currentData.items,
        {
          id: Date.now(),
          description: "",
          quantity: 1,
          unitPrice: 0,
        },
      ],
    }));
  };

  // ==========================================
  // SUPPRIMER ARTICLE
  // ==========================================
  const removeItem = (itemId) => {
    if (formData.items.length === 1) {
      alert(
        "Une facture doit contenir au moins une ligne."
      );

      return;
    }

    setFormData((currentData) => ({
      ...currentData,

      items: currentData.items.filter(
        (item) => item.id !== itemId
      ),
    }));
  };

  // ==========================================
  // RÉFÉRENCE
  // ==========================================
  const generateReference = () => {
    return `FAC-${Date.now()
      .toString()
      .slice(-6)}`;
  };

  // ==========================================
  // VALIDATION
  // ==========================================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.reservationId) {
      alert(
        "Veuillez sélectionner une réservation."
      );
      return;
    }

    if (formData.items.length === 0) {
      alert(
        "Ajoutez au moins une ligne à la facture."
      );
      return;
    }

    const invalidItem = formData.items.some(
      (item) =>
        !item.description.trim() ||
        Number(item.quantity) <= 0 ||
        Number(item.unitPrice) < 0
    );

    if (invalidItem) {
      alert(
        "Veuillez vérifier les lignes de la facture."
      );
      return;
    }

    const invoice = {
      id:
        editingInvoice?.id ||
        Date.now(),

      reference:
        editingInvoice?.reference ||
        generateReference(),

      reservationId:
        Number(formData.reservationId),

      customerId:
        Number(formData.customerId),

      issueDate:
        formData.issueDate,

      dueDate:
        formData.dueDate,

      items:
        formData.items.map((item) => ({
          ...item,
          quantity:
            Number(item.quantity),
          unitPrice:
            Number(item.unitPrice),
        })),

      taxRate:
        Number(formData.taxRate || 0),

      paidAmount:
        Number(formData.paidAmount || 0),

      status:
        formData.status,

      note:
        formData.note.trim(),
    };

    onSaveInvoice(invoice);
  };

  return (
    <div className="modal-overlay">

      <div className="invoice-form-modal">

        {/* ======================================
            HEADER
        ======================================= */}
        <div className="invoice-form-header">

          <div>
            <h4>
              {editingInvoice
                ? "Modifier la facture"
                : "Nouvelle facture"}
            </h4>

            <p>
              Créez une facture pour une
              réservation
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

        {/* ======================================
            FORMULAIRE
        ======================================= */}
        <form
          className="invoice-form"
          onSubmit={handleSubmit}
        >

          <div className="row g-3">

            {/* Réservation */}
            <div className="col-md-6">

              <label className="form-label">
                Réservation
                <span className="required-star">
                  *
                </span>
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
                      {reservation.reference} -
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

              <div className="invoice-selected-customer">

                <div className="invoice-selected-avatar">
                  <i className="fas fa-user"></i>
                </div>

                <div>

                  {selectedCustomer ? (
                    <>
                      <strong>
                        {
                          selectedCustomer.firstName
                        }{" "}
                        {
                          selectedCustomer.lastName
                        }
                      </strong>

                      <small>
                        {selectedCustomer.phone}
                      </small>
                    </>
                  ) : (
                    <span className="text-secondary">
                      Le client sera
                      sélectionné
                      automatiquement
                    </span>
                  )}

                </div>

              </div>

            </div>

            {/* Date émission */}
            <div className="col-md-6">

              <label className="form-label">
                Date d'émission
                <span className="required-star">
                  *
                </span>
              </label>

              <input
                type="date"
                name="issueDate"
                className="form-control"
                value={formData.issueDate}
                onChange={handleChange}
                required
              />

            </div>

            {/* Date échéance */}
            <div className="col-md-6">

              <label className="form-label">
                Date d'échéance
              </label>

              <input
                type="date"
                name="dueDate"
                className="form-control"
                value={formData.dueDate}
                onChange={handleChange}
              />

            </div>

          </div>

          {/* ======================================
              LIGNES DE FACTURE
          ======================================= */}
          <div className="invoice-items-section">

            <div className="invoice-section-header">

              <div>
                <h5>
                  Articles et services
                </h5>

                <p>
                  Ajoutez les prestations
                  facturées au client.
                </p>
              </div>

              <button
                type="button"
                className="btn btn-light btn-sm"
                onClick={addItem}
              >
                <i className="fas fa-plus me-1"></i>
                Ajouter une ligne
              </button>

            </div>

            <div className="invoice-items-table-wrapper">

              <table className="table invoice-items-table">

                <thead>
                  <tr>
                    <th>Description</th>
                    <th width="100">
                      Quantité
                    </th>
                    <th width="180">
                      Prix unitaire
                    </th>
                    <th width="170">
                      Total
                    </th>
                    <th width="50"></th>
                  </tr>
                </thead>

                <tbody>

                  {formData.items.map(
                    (item) => (
                      <tr key={item.id}>

                        <td>

                          <input
                            type="text"
                            className="form-control"
                            placeholder="Ex : Hébergement"
                            value={
                              item.description
                            }
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "description",
                                e.target.value
                              )
                            }
                            required
                          />

                        </td>

                        <td>

                          <input
                            type="number"
                            className="form-control"
                            min="1"
                            value={
                              item.quantity
                            }
                            onChange={(e) =>
                              handleItemChange(
                                item.id,
                                "quantity",
                                e.target.value
                              )
                            }
                            required
                          />

                        </td>

                        <td>

                          <div className="invoice-price-input">

                            <input
                              type="number"
                              className="form-control"
                              min="0"
                              value={
                                item.unitPrice
                              }
                              onChange={(e) =>
                                handleItemChange(
                                  item.id,
                                  "unitPrice",
                                  e.target.value
                                )
                              }
                              required
                            />

                            <span>
                              Ar
                            </span>

                          </div>

                        </td>

                        <td>

                          <strong className="invoice-line-total">

                            {formatCurrency(
                              Number(
                                item.quantity
                              ) *
                                Number(
                                  item.unitPrice
                                )
                            )}

                          </strong>

                        </td>

                        <td>

                          <button
                            type="button"
                            className="btn btn-sm btn-light invoice-delete-line"
                            onClick={() =>
                              removeItem(
                                item.id
                              )
                            }
                            title="Supprimer"
                          >
                            <i className="fas fa-trash"></i>
                          </button>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

          {/* ======================================
              FINANCES
          ======================================= */}
          <div className="invoice-financial-section">

            <div className="row g-3">

              {/* Taxe */}
              <div className="col-md-4">

                <label className="form-label">
                  Taxe (%)
                </label>

                <input
                  type="number"
                  name="taxRate"
                  className="form-control"
                  min="0"
                  max="100"
                  step="0.01"
                  value={formData.taxRate}
                  onChange={handleChange}
                />

              </div>

              {/* Montant payé */}
              <div className="col-md-4">

                <label className="form-label">
                  Montant payé
                </label>

                <div className="invoice-price-input">

                  <input
                    type="number"
                    name="paidAmount"
                    className="form-control"
                    min="0"
                    step="1"
                    value={formData.paidAmount}
                    onChange={handleChange}
                  />

                  <span>
                    Ar
                  </span>

                </div>

              </div>

              {/* Statut */}
              <div className="col-md-4">

                <label className="form-label">
                  Statut
                </label>

                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >

                  <option value="Payée">
                    Payée
                  </option>

                  <option value="Partiellement payée">
                    Partiellement payée
                  </option>

                  <option value="Impayée">
                    Impayée
                  </option>

                  <option value="Annulée">
                    Annulée
                  </option>

                </select>

              </div>

            </div>

          </div>

          {/* ======================================
              RÉSUMÉ
          ======================================= */}
          <div className="invoice-form-summary">

            <div className="invoice-summary-row">

              <span>
                Sous-total
              </span>

              <strong>
                {formatCurrency(
                  calculateSubtotal()
                )}
              </strong>

            </div>

            <div className="invoice-summary-row">

              <span>
                Taxe ({formData.taxRate}%)
              </span>

              <strong>
                {formatCurrency(
                  calculateTax()
                )}
              </strong>

            </div>

            <div className="invoice-summary-row invoice-summary-total">

              <span>
                Total
              </span>

              <strong>
                {formatCurrency(
                  calculateTotal()
                )}
              </strong>

            </div>

            <div className="invoice-summary-row">

              <span>
                Montant payé
              </span>

              <strong>
                {formatCurrency(
                  formData.paidAmount
                )}
              </strong>

            </div>

            <div className="invoice-summary-row invoice-summary-remaining">

              <span>
                Reste à payer
              </span>

              <strong>
                {formatCurrency(
                  calculateRemaining()
                )}
              </strong>

            </div>

          </div>

          {/* ======================================
              NOTE
          ======================================= */}
          <div className="mt-3">

            <label className="form-label">
              Note
            </label>

            <textarea
              name="note"
              className="form-control"
              rows="3"
              placeholder="Ajouter une note..."
              value={formData.note}
              onChange={handleChange}
            ></textarea>

          </div>

          {/* ======================================
              FOOTER
          ======================================= */}
          <div className="invoice-form-footer">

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

              {editingInvoice
                ? "Enregistrer les modifications"
                : "Créer la facture"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default InvoiceForm;