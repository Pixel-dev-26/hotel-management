import { useState } from "react";
import CustomerForm from "../components/CustomerForm";

function Customers() {
  const [search, setSearch] = useState("");
  const [nationalityFilter, setNationalityFilter] = useState("Toutes");
  const [documentFilter, setDocumentFilter] = useState("Toutes");


  const [customers, setCustomers] = useState([
    {
      id: 1,
      firstName: "Jean",
      lastName: "Rakoto",
      phone: "034 12 345 67",
      email: "jean@example.com",
      address: "Antananarivo",
      nationality: "Malagasy",
      documentType: "CIN",
      documentNumber: "101234567890",
    },
    {
      id: 2,
      firstName: "Marie",
      lastName: "Rasoanaivo",
      phone: "032 98 765 43",
      email: "marie@example.com",
      address: "Antsirabe",
      nationality: "Malagasy",
      documentType: "CIN",
      documentNumber: "101987654321",
    },
    {
      id: 3,
      firstName: "Paul",
      lastName: "Dupont",
      phone: "06 12 34 56 78",
      email: "paul@example.com",
      address: "Paris",
      nationality: "Française",
      documentType: "Passeport",
      documentNumber: "FR123456",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [editingCustomer, setEditingCustomer] = useState(null);

  // Recherche
  const filteredCustomers = customers.filter((customer) => {
  const searchValue = search.toLowerCase().trim();

  const matchesSearch =
    customer.firstName.toLowerCase().includes(searchValue) ||
    customer.lastName.toLowerCase().includes(searchValue) ||
    customer.phone.toLowerCase().includes(searchValue) ||
    customer.email.toLowerCase().includes(searchValue) ||
    customer.nationality.toLowerCase().includes(searchValue) ||
    customer.documentNumber.toLowerCase().includes(searchValue);

  const matchesNationality =
    nationalityFilter === "Toutes" ||
    customer.nationality === nationalityFilter;

  const matchesDocument =
    documentFilter === "Toutes" ||
    customer.documentType === documentFilter;

  return (
    matchesSearch &&
    matchesNationality &&
    matchesDocument
  );
});

  // Ajouter un client
  const handleAddCustomer = (newCustomer) => {
    setCustomers((currentCustomers) => [
      ...currentCustomers,
      newCustomer,
    ]);

    setShowForm(false);
  };

  // Modifier un client
  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  // Enregistrer une modification
  const handleSaveCustomer = (updatedCustomer) => {
    setCustomers((currentCustomers) =>
      currentCustomers.map((customer) =>
        customer.id === updatedCustomer.id
          ? updatedCustomer
          : customer
      )
    );

    setEditingCustomer(null);
    setShowForm(false);
  };

  // Supprimer un client
  const handleDeleteCustomer = (customerId) => {
    const customer = customers.find(
      (item) => item.id === customerId
    );

    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer ${customer.firstName} ${customer.lastName} ?`
    );

    if (!confirmed) {
      return;
    }

    setCustomers((currentCustomers) =>
      currentCustomers.filter(
        (customer) => customer.id !== customerId
      )
    );
  };

  return (
    <div>

      {/* =========================
          EN-TÊTE
      ========================== */}

      <div className="page-header customer-page-header">

        <div>
          <h1>Clients</h1>

          <p>
            Gérez les clients de votre hôtel
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingCustomer(null);
            setShowForm(true);
          }}
        >
          <i className="fas fa-user-plus me-2"></i>

          Ajouter un client
        </button>

      </div>


      {/* =========================
          STATISTIQUES
      ========================== */}

      <div className="customer-statistics">

        <div className="customer-stat-card">

          <div className="customer-stat-icon">
            <i className="fas fa-users"></i>
          </div>

          <div>
            <span>Total clients</span>

            <strong>
              {customers.length}
            </strong>
          </div>

        </div>


        <div className="customer-stat-card">

          <div className="customer-stat-icon">
            <i className="fas fa-user-check"></i>
          </div>

          <div>
            <span>Clients affichés</span>

            <strong>
              {filteredCustomers.length}
            </strong>
          </div>

        </div>

      </div>


      {/* =========================
          RECHERCHE
      ========================== */}

      <div className="customer-toolbar">

            <div className="search-box">

              <i className="fas fa-search"></i>

              <input
                type="text"
                placeholder="Rechercher un client..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            <div className="customer-filters">

              <select
                className="form-select"
                value={nationalityFilter}
                onChange={(e) =>
                  setNationalityFilter(e.target.value)
                }
              >
                <option value="Toutes">
                  Toutes les nationalités
                </option>

                <option value="Malagasy">
                  Malagasy
                </option>

                <option value="Française">
                  Française
                </option>

                <option value="Mauricienne">
                  Mauricienne
                </option>

                <option value="Autre">
                  Autre
                </option>
              </select>


              <select
                className="form-select"
                value={documentFilter}
                onChange={(e) =>
                  setDocumentFilter(e.target.value)
                }
              >
                <option value="Toutes">
                  Toutes les pièces
                </option>

                <option value="CIN">
                  CIN
                </option>

                <option value="Passeport">
                  Passeport
                </option>

                <option value="Carte de séjour">
                  Carte de séjour
                </option>

                <option value="Permis de conduire">
                  Permis de conduire
                </option>
              </select>


              <button
                type="button"
                className="btn btn-light"
                onClick={() => {
                  setSearch("");
                  setNationalityFilter("Toutes");
                  setDocumentFilter("Toutes");
                }}
                title="Réinitialiser les filtres"
              >
                <i className="fas fa-sync-alt"></i>
              </button>

            </div>

          </div>


      {/* =========================
          TABLEAU
      ========================== */}

      <div className="customers-card">

        <div className="table-responsive">

          <table className="table customers-table">

            <thead>

              <tr>

                <th>Client</th>

                <th>Téléphone</th>

                <th>Email</th>

                <th>Nationalité</th>

                <th>Pièce d'identité</th>

                <th>Actions</th>

              </tr>

            </thead>


            <tbody>

              {filteredCustomers.map((customer) => (

                <tr key={customer.id}>

                  {/* Client */}

                  <td>

                    <div className="customer-name">

                      <div className="customer-avatar">

                        <i className="fas fa-user"></i>

                      </div>

                      <div>

                        <strong>
                          {customer.firstName}{" "}
                          {customer.lastName}
                        </strong>

                        <small>
                          {customer.address}
                        </small>

                      </div>

                    </div>

                  </td>


                  {/* Téléphone */}

                  <td>

                    <i className="fas fa-phone me-2 text-secondary"></i>

                    {customer.phone}

                  </td>


                  {/* Email */}

                  <td>

                    <i className="fas fa-envelope me-2 text-secondary"></i>

                    {customer.email}

                  </td>


                  {/* Nationalité */}

                  <td>

                    {customer.nationality}

                  </td>


                  {/* Document */}

                  <td>

                    <strong>
                      {customer.documentType}
                    </strong>

                    <br />

                    <small>
                      {customer.documentNumber}
                    </small>

                  </td>


                  {/* Actions */}

                  <td>

                    <button
                      className="btn btn-sm btn-light me-2"
                      title="Modifier"
                      onClick={() =>
                        handleEditCustomer(customer)
                      }
                    >
                      <i className="fas fa-edit"></i>
                    </button>


                    <button
                      className="btn btn-sm btn-light"
                      title="Supprimer"
                      onClick={() =>
                        handleDeleteCustomer(customer.id)
                      }
                    >
                      <i className="fas fa-trash"></i>
                    </button>

                  </td>

                </tr>

              ))}


              {/* Aucun résultat */}

              {filteredCustomers.length === 0 && (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-5"
                  >

                    <div className="empty-customers">

                      <i className="fas fa-user-slash"></i>

                      <p>
                        Aucun client trouvé.
                      </p>

                    </div>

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

        <CustomerForm

          onClose={() => {

            setShowForm(false);

            setEditingCustomer(null);

          }}

          onSaveCustomer={
            editingCustomer
              ? handleSaveCustomer
              : handleAddCustomer
          }

          editingCustomer={editingCustomer}

        />

      )}

    </div>
  );
}

export default Customers;