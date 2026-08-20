import { useState } from "react";
import InvoiceForm from "../components/InvoiceForm";

function Invoices() {
  // ==========================================
  // CLIENTS - DONNÉES DE DÉMONSTRATION
  // ==========================================
  const [customers] = useState([
    {
      id: 1,
      firstName: "Jean",
      lastName: "Rakoto",
      phone: "034 12 345 67",
      email: "jean@example.com",
    },
    {
      id: 2,
      firstName: "Marie",
      lastName: "Rasoanaivo",
      phone: "032 98 765 43",
      email: "marie@example.com",
    },
    {
      id: 3,
      firstName: "Paul",
      lastName: "Dupont",
      phone: "06 12 34 56 78",
      email: "paul@example.com",
    },
    {
      id: 4,
      firstName: "Sophie",
      lastName: "Andriamihaja",
      phone: "033 45 67 89",
      email: "sophie@example.com",
    },
  ]);

  // ==========================================
  // RÉSERVATIONS - DONNÉES DE DÉMONSTRATION
  // ==========================================
  const [reservations] = useState([
    {
      id: 1,
      reference: "RES-0001",
      customerId: 1,
      roomNumber: "101",
      checkIn: "2026-08-20",
      checkOut: "2026-08-22",
      roomPrice: 120000,
    },
    {
      id: 2,
      reference: "RES-0002",
      customerId: 2,
      roomNumber: "102",
      checkIn: "2026-08-20",
      checkOut: "2026-08-23",
      roomPrice: 120000,
    },
    {
      id: 3,
      reference: "RES-0003",
      customerId: 3,
      roomNumber: "201",
      checkIn: "2026-08-21",
      checkOut: "2026-08-25",
      roomPrice: 135000,
    },
    {
      id: 4,
      reference: "RES-0004",
      customerId: 4,
      roomNumber: "301",
      checkIn: "2026-08-22",
      checkOut: "2026-08-24",
      roomPrice: 180000,
    },
  ]);

  // ==========================================
  // FACTURES - DONNÉES DE DÉMONSTRATION
  // ==========================================
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      reference: "FAC-0001",
      reservationId: 1,
      customerId: 1,
      issueDate: "2026-08-20",
      dueDate: "2026-08-20",
      items: [
        {
          id: 1,
          description: "Chambre 101 - 2 nuits",
          quantity: 2,
          unitPrice: 120000,
        },
        {
          id: 2,
          description: "Petit-déjeuner",
          quantity: 2,
          unitPrice: 25000,
        },
      ],
      taxRate: 10,
      paidAmount: 290000,
      status: "Payée",
      note: "Facture réglée.",
    },

    {
      id: 2,
      reference: "FAC-0002",
      reservationId: 2,
      customerId: 2,
      issueDate: "2026-08-20",
      dueDate: "2026-08-23",
      items: [
        {
          id: 1,
          description: "Chambre 102 - 3 nuits",
          quantity: 3,
          unitPrice: 120000,
        },
        {
          id: 2,
          description: "Service restaurant",
          quantity: 1,
          unitPrice: 60000,
        },
      ],
      taxRate: 10,
      paidAmount: 200000,
      status: "Partiellement payée",
      note: "Acompte reçu.",
    },

    {
      id: 3,
      reference: "FAC-0003",
      reservationId: 3,
      customerId: 3,
      issueDate: "2026-08-21",
      dueDate: "2026-08-25",
      items: [
        {
          id: 1,
          description: "Chambre 201 - 4 nuits",
          quantity: 4,
          unitPrice: 135000,
        },
      ],
      taxRate: 10,
      paidAmount: 0,
      status: "Impayée",
      note: "",
    },

    {
      id: 4,
      reference: "FAC-0004",
      reservationId: 4,
      customerId: 4,
      issueDate: "2026-08-22",
      dueDate: "2026-08-24",
      items: [
        {
          id: 1,
          description: "Chambre 301 - 2 nuits",
          quantity: 2,
          unitPrice: 180000,
        },
        {
          id: 2,
          description: "Service chambre",
          quantity: 1,
          unitPrice: 40000,
        },
      ],
      taxRate: 10,
      paidAmount: 0,
      status: "Annulée",
      note: "Réservation annulée.",
    },
  ]);

  // ==========================================
  // ÉTATS
  // ==========================================
  const [showForm, setShowForm] = useState(false);

  const [editingInvoice, setEditingInvoice] =
    useState(null);

  const [viewingInvoice, setViewingInvoice] =
    useState(null);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("Tous");

  // ==========================================
  // HELPERS
  // ==========================================
  const getCustomer = (customerId) => {
    return customers.find(
      (customer) => customer.id === customerId
    );
  };

  const getReservation = (reservationId) => {
    return reservations.find(
      (reservation) =>
        reservation.id === reservationId
    );
  };

  const formatCurrency = (amount) => {
    return (
      new Intl.NumberFormat("fr-FR").format(
        amount || 0
      ) + " Ar"
    );
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Intl.DateTimeFormat("fr-FR").format(
      new Date(`${date}T00:00:00`)
    );
  };

  const calculateSubtotal = (invoice) => {
    return invoice.items.reduce(
      (total, item) =>
        total +
        Number(item.quantity) *
          Number(item.unitPrice),
      0
    );
  };

  const calculateTax = (invoice) => {
    const subtotal = calculateSubtotal(invoice);

    return (
      subtotal *
      (Number(invoice.taxRate || 0) / 100)
    );
  };

  const calculateTotal = (invoice) => {
    return (
      calculateSubtotal(invoice) +
      calculateTax(invoice)
    );
  };

  const calculateRemaining = (invoice) => {
    return Math.max(
      calculateTotal(invoice) -
        Number(invoice.paidAmount || 0),
      0
    );
  };

  // ==========================================
  // STATISTIQUES
  // ==========================================
  const totalInvoiced = invoices
    .filter((invoice) => invoice.status !== "Annulée")
    .reduce(
      (total, invoice) =>
        total + calculateTotal(invoice),
      0
    );

  const totalPaid = invoices
    .filter((invoice) => invoice.status !== "Annulée")
    .reduce(
      (total, invoice) =>
        total + Number(invoice.paidAmount || 0),
      0
    );

  const totalPartial = invoices
    .filter(
      (invoice) =>
        invoice.status === "Partiellement payée"
    )
    .reduce(
      (total, invoice) =>
        total + calculateTotal(invoice),
      0
    );

  const totalUnpaid = invoices
    .filter(
      (invoice) => invoice.status === "Impayée"
    )
    .reduce(
      (total, invoice) =>
        total + calculateTotal(invoice),
      0
    );

  // ==========================================
  // FILTRAGE
  // ==========================================
  const filteredInvoices = invoices.filter(
    (invoice) => {
      const customer = getCustomer(
        invoice.customerId
      );

      const reservation = getReservation(
        invoice.reservationId
      );

      const searchValue =
        search.toLowerCase().trim();

      const customerName = customer
        ? `${customer.firstName} ${customer.lastName}`.toLowerCase()
        : "";

      const matchesSearch =
        invoice.reference
          .toLowerCase()
          .includes(searchValue) ||
        customerName.includes(searchValue) ||
        reservation?.reference
          ?.toLowerCase()
          .includes(searchValue) ||
        reservation?.roomNumber
          ?.toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        statusFilter === "Tous" ||
        invoice.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    }
  );

  // ==========================================
  // AJOUTER
  // ==========================================
  const handleAddInvoice = (newInvoice) => {
    setInvoices((currentInvoices) => [
      ...currentInvoices,
      newInvoice,
    ]);

    setShowForm(false);
  };

  // ==========================================
  // MODIFIER
  // ==========================================
  const handleEditInvoice = (invoice) => {
    setEditingInvoice(invoice);
    setShowForm(true);
  };

  // ==========================================
  // ENREGISTRER MODIFICATION
  // ==========================================
  const handleSaveInvoice = (updatedInvoice) => {
    setInvoices((currentInvoices) =>
      currentInvoices.map((invoice) =>
        invoice.id === updatedInvoice.id
          ? updatedInvoice
          : invoice
      )
    );

    setEditingInvoice(null);
    setShowForm(false);
  };

  // ==========================================
  // SUPPRIMER
  // ==========================================
  const handleDeleteInvoice = (invoiceId) => {
    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer cette facture ?"
    );

    if (!confirmed) return;

    setInvoices((currentInvoices) =>
      currentInvoices.filter(
        (invoice) => invoice.id !== invoiceId
      )
    );
  };

  // ==========================================
  // IMPRESSION - DÉMONSTRATION
  // ==========================================
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="invoices-page">

      {/* ======================================
          HEADER
      ======================================= */}
      <div className="page-header invoice-page-header">

        <div>
          <h1>Factures</h1>

          <p>
            Gestion des factures et de la
            facturation de l'hôtel
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setEditingInvoice(null);
            setShowForm(true);
          }}
        >
          <i className="fas fa-plus me-2"></i>
          Nouvelle facture
        </button>

      </div>

      {/* ======================================
          STATISTIQUES
      ======================================= */}
      <div className="invoice-statistics">

        <div className="invoice-stat-card">

          <div className="invoice-stat-icon">
            <i className="fas fa-file-invoice-dollar"></i>
          </div>

          <div>
            <span>Total facturé</span>

            <strong>
              {formatCurrency(totalInvoiced)}
            </strong>
          </div>

        </div>

        <div className="invoice-stat-card">

          <div className="invoice-stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>

          <div>
            <span>Total encaissé</span>

            <strong>
              {formatCurrency(totalPaid)}
            </strong>
          </div>

        </div>

        <div className="invoice-stat-card">

          <div className="invoice-stat-icon">
            <i className="fas fa-hourglass-half"></i>
          </div>

          <div>
            <span>Partiellement payées</span>

            <strong>
              {formatCurrency(totalPartial)}
            </strong>
          </div>

        </div>

        <div className="invoice-stat-card">

          <div className="invoice-stat-icon">
            <i className="fas fa-exclamation-circle"></i>
          </div>

          <div>
            <span>Impayées</span>

            <strong>
              {formatCurrency(totalUnpaid)}
            </strong>
          </div>

        </div>

      </div>

      {/* ======================================
          FILTRES
      ======================================= */}
      <div className="invoice-toolbar">

        <div className="invoice-search">

          <i className="fas fa-search"></i>

          <input
            type="text"
            placeholder="Rechercher facture, client, chambre..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="invoice-filter-group">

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

          <button
            type="button"
            className="btn btn-light invoice-reset-btn"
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

      {/* ======================================
          TABLEAU
      ======================================= */}
      <div className="invoices-card">

        <div className="table-responsive">

          <table className="table invoices-table">

            <thead>
              <tr>
                <th>Facture</th>
                <th>Client</th>
                <th>Réservation</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payé</th>
                <th>Reste</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredInvoices.map(
                (invoice) => {
                  const customer =
                    getCustomer(
                      invoice.customerId
                    );

                  const reservation =
                    getReservation(
                      invoice.reservationId
                    );

                  const total =
                    calculateTotal(invoice);

                  const remaining =
                    calculateRemaining(
                      invoice
                    );

                  return (
                    <tr key={invoice.id}>

                      {/* Facture */}
                      <td>
                        <strong className="invoice-reference">
                          {invoice.reference}
                        </strong>
                      </td>

                      {/* Client */}
                      <td>

                        <div className="invoice-customer">

                          <div className="invoice-customer-avatar">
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
                          {reservation?.reference ||
                            "-"}
                        </strong>

                        <small className="d-block text-secondary">
                          Chambre{" "}
                          {reservation?.roomNumber ||
                            "-"}
                        </small>

                      </td>

                      {/* Date */}
                      <td>
                        {formatDate(
                          invoice.issueDate
                        )}
                      </td>

                      {/* Total */}
                      <td>
                        <strong className="invoice-total">
                          {formatCurrency(total)}
                        </strong>
                      </td>

                      {/* Payé */}
                      <td>
                        {formatCurrency(
                          invoice.paidAmount
                        )}
                      </td>

                      {/* Reste */}
                      <td>

                        <strong
                          className={
                            remaining === 0
                              ? "invoice-paid-amount"
                              : "invoice-remaining-amount"
                          }
                        >
                          {formatCurrency(
                            remaining
                          )}
                        </strong>

                      </td>

                      {/* Statut */}
                      <td>

                        <span
                          className={`invoice-status ${
                            invoice.status ===
                            "Payée"
                              ? "invoice-status-paid"
                              : invoice.status ===
                                "Partiellement payée"
                              ? "invoice-status-partial"
                              : invoice.status ===
                                "Impayée"
                              ? "invoice-status-unpaid"
                              : "invoice-status-cancelled"
                          }`}
                        >
                          {invoice.status}
                        </span>

                      </td>

                      {/* Actions */}
                      <td>

                        <div className="invoice-actions">

                          <button
                            type="button"
                            className="btn btn-sm btn-light"
                            title="Voir"
                            onClick={() =>
                              setViewingInvoice(
                                invoice
                              )
                            }
                          >
                            <i className="fas fa-eye"></i>
                          </button>

                          <button
                            type="button"
                            className="btn btn-sm btn-light"
                            title="Modifier"
                            onClick={() =>
                              handleEditInvoice(
                                invoice
                              )
                            }
                          >
                            <i className="fas fa-edit"></i>
                          </button>

                          <button
                            type="button"
                            className="btn btn-sm btn-light"
                            title="Supprimer"
                            onClick={() =>
                              handleDeleteInvoice(
                                invoice.id
                              )
                            }
                          >
                            <i className="fas fa-trash"></i>
                          </button>

                        </div>

                      </td>

                    </tr>
                  );
                }
              )}

              {filteredInvoices.length === 0 && (
                <tr>

                  <td
                    colSpan="9"
                    className="text-center py-5"
                  >

                    <i className="fas fa-file-invoice fs-2 text-secondary"></i>

                    <p className="mt-2 mb-0">
                      Aucune facture trouvée.
                    </p>

                  </td>

                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ======================================
          FORMULAIRE
      ======================================= */}
      {showForm && (
        <InvoiceForm
          customers={customers}
          reservations={reservations}
          editingInvoice={editingInvoice}
          onClose={() => {
            setShowForm(false);
            setEditingInvoice(null);
          }}
          onSaveInvoice={
            editingInvoice
              ? handleSaveInvoice
              : handleAddInvoice
          }
        />
      )}

      {/* ======================================
          APERÇU FACTURE
      ======================================= */}
      {viewingInvoice && (
        <div className="modal-overlay">

          <div className="invoice-preview-modal">

            <div className="invoice-preview-header">

              <div>
                <h4>
                  Aperçu de la facture
                </h4>

                <p>
                  {viewingInvoice.reference}
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() =>
                  setViewingInvoice(null)
                }
              >
                <i className="fas fa-times"></i>
              </button>

            </div>

            <div className="invoice-preview-body">

              <div className="invoice-company">

                <div>
                  <h2>HOTEL MANAGEMENT</h2>
                  <p>
                    Gestion professionnelle
                    de l'hôtel
                  </p>
                </div>

                <div className="invoice-number">

                  <span>FACTURE</span>

                  <strong>
                    {viewingInvoice.reference}
                  </strong>

                </div>

              </div>

              <div className="invoice-preview-info">

                <div>
                  <span>Client</span>

                  <strong>
                    {
                      getCustomer(
                        viewingInvoice.customerId
                      )?.firstName
                    }{" "}
                    {
                      getCustomer(
                        viewingInvoice.customerId
                      )?.lastName
                    }
                  </strong>

                  <small>
                    {
                      getCustomer(
                        viewingInvoice.customerId
                      )?.phone
                    }
                  </small>
                </div>

                <div>
                  <span>Date d'émission</span>

                  <strong>
                    {formatDate(
                      viewingInvoice.issueDate
                    )}
                  </strong>
                </div>

                <div>
                  <span>Date d'échéance</span>

                  <strong>
                    {formatDate(
                      viewingInvoice.dueDate
                    )}
                  </strong>
                </div>

              </div>

              <div className="table-responsive">

                <table className="table invoice-preview-table">

                  <thead>
                    <tr>
                      <th>Description</th>
                      <th>Qté</th>
                      <th>Prix unitaire</th>
                      <th>Total</th>
                    </tr>
                  </thead>

                  <tbody>

                    {viewingInvoice.items.map(
                      (item) => (
                        <tr key={item.id}>

                          <td>
                            {item.description}
                          </td>

                          <td>
                            {item.quantity}
                          </td>

                          <td>
                            {formatCurrency(
                              item.unitPrice
                            )}
                          </td>

                          <td>
                            {formatCurrency(
                              item.quantity *
                                item.unitPrice
                            )}
                          </td>

                        </tr>
                      )
                    )}

                  </tbody>

                </table>

              </div>

              <div className="invoice-preview-totals">

                <div>
                  <span>Sous-total</span>

                  <strong>
                    {formatCurrency(
                      calculateSubtotal(
                        viewingInvoice
                      )
                    )}
                  </strong>
                </div>

                <div>
                  <span>
                    Taxe (
                    {viewingInvoice.taxRate}
                    %)
                  </span>

                  <strong>
                    {formatCurrency(
                      calculateTax(
                        viewingInvoice
                      )
                    )}
                  </strong>
                </div>

                <div className="invoice-preview-total">

                  <span>Total</span>

                  <strong>
                    {formatCurrency(
                      calculateTotal(
                        viewingInvoice
                      )
                    )}
                  </strong>

                </div>

                <div>
                  <span>Montant payé</span>

                  <strong>
                    {formatCurrency(
                      viewingInvoice.paidAmount
                    )}
                  </strong>
                </div>

                <div className="invoice-preview-remaining">

                  <span>Reste à payer</span>

                  <strong>
                    {formatCurrency(
                      calculateRemaining(
                        viewingInvoice
                      )
                    )}
                  </strong>

                </div>

              </div>

              {viewingInvoice.note && (
                <div className="invoice-preview-note">

                  <strong>Note :</strong>

                  <span>
                    {viewingInvoice.note}
                  </span>

                </div>
              )}

            </div>

            <div className="invoice-preview-footer">

              <button
                type="button"
                className="btn btn-light"
                onClick={() =>
                  setViewingInvoice(null)
                }
              >
                Fermer
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handlePrint}
              >
                <i className="fas fa-print me-2"></i>
                Imprimer
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Invoices;