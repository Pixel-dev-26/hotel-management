import { useState } from "react";

function CustomerForm({
  onClose,
  onSaveCustomer,
  editingCustomer,
}) {

  const [formData, setFormData] = useState({

    firstName:
      editingCustomer?.firstName || "",

    lastName:
      editingCustomer?.lastName || "",

    phone:
      editingCustomer?.phone || "",

    email:
      editingCustomer?.email || "",

    address:
      editingCustomer?.address || "",

    nationality:
      editingCustomer?.nationality || "",

    documentType:
      editingCustomer?.documentType || "CIN",

    documentNumber:
      editingCustomer?.documentNumber || "",

  });


  const isEditing = Boolean(editingCustomer);


  // =========================
  // Modifier un champ
  // =========================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((currentData) => ({

      ...currentData,

      [name]: value,

    }));

  };


  // =========================
  // Enregistrer
  // =========================

  const handleSubmit = (e) => {

    e.preventDefault();

    const customerData = {

      ...formData,

      id:
        editingCustomer?.id ||
        Date.now(),

    };

    onSaveCustomer(customerData);

  };


  return (

    <div className="modal-overlay">

      <div className="customer-form-modal">


        {/* =========================
            HEADER
        ========================== */}

        <div className="customer-form-header">

          <div>

            <h4>

              {isEditing
                ? "Modifier le client"
                : "Ajouter un client"}

            </h4>

            <p>

              {isEditing
                ? "Modifiez les informations du client"
                : "Enregistrez un nouveau client"}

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
            FORMULAIRE
        ========================== */}

        <form
          onSubmit={handleSubmit}
          className="customer-form"
        >

          <div className="row g-3">


            {/* Prénom */}

            <div className="col-md-6">

              <label className="form-label">
                Prénom
              </label>

              <input
                type="text"
                name="firstName"
                className="form-control"
                placeholder="Ex : Jean"
                value={formData.firstName}
                onChange={handleChange}
                required
              />

            </div>


            {/* Nom */}

            <div className="col-md-6">

              <label className="form-label">
                Nom
              </label>

              <input
                type="text"
                name="lastName"
                className="form-control"
                placeholder="Ex : Rakoto"
                value={formData.lastName}
                onChange={handleChange}
                required
              />

            </div>


            {/* Téléphone */}

            <div className="col-md-6">

              <label className="form-label">
                Téléphone
              </label>

              <input
                type="tel"
                name="phone"
                className="form-control"
                placeholder="Ex : 034 12 345 67"
                value={formData.phone}
                onChange={handleChange}
                required
              />

            </div>


            {/* Email */}

            <div className="col-md-6">

              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Ex : client@email.com"
                value={formData.email}
                onChange={handleChange}
              />

            </div>


            {/* Adresse */}

            <div className="col-md-12">

              <label className="form-label">
                Adresse
              </label>

              <input
                type="text"
                name="address"
                className="form-control"
                placeholder="Ex : Antananarivo"
                value={formData.address}
                onChange={handleChange}
              />

            </div>


            {/* Nationalité */}

            <div className="col-md-6">

              <label className="form-label">
                Nationalité
              </label>

              <input
                type="text"
                name="nationality"
                className="form-control"
                placeholder="Ex : Malagasy"
                value={formData.nationality}
                onChange={handleChange}
                required
              />

            </div>


            {/* Type document */}

            <div className="col-md-6">

              <label className="form-label">
                Type de pièce d'identité
              </label>

              <select
                name="documentType"
                className="form-select"
                value={formData.documentType}
                onChange={handleChange}
                required
              >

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

            </div>


            {/* Numéro document */}

            <div className="col-md-12">

              <label className="form-label">
                Numéro de pièce d'identité
              </label>

              <input
                type="text"
                name="documentNumber"
                className="form-control"
                placeholder="Ex : 101234567890"
                value={formData.documentNumber}
                onChange={handleChange}
                required
              />

            </div>

          </div>


          {/* =========================
              FOOTER
          ========================== */}

          <div className="customer-form-footer">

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

              {isEditing
                ? "Enregistrer les modifications"
                : "Enregistrer"}

            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default CustomerForm;