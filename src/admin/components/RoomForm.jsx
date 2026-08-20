import { useState } from "react";

function RoomForm({ onClose, onSaveRoom, editingRoom }) {
  const [formData, setFormData] = useState({
    number: editingRoom?.number || "",
    type: editingRoom?.type || "",
    capacity: editingRoom?.capacity || "",
    floor: editingRoom?.floor || "",
    price: editingRoom?.price || "",
    status: editingRoom?.status || "Disponible",
    description: editingRoom?.description || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSaveRoom({
      ...formData,
      id: editingRoom?.id || Date.now(),
      capacity: Number(formData.capacity),
      floor: Number(formData.floor),
      price: Number(formData.price),
    });

    onClose();
  };

  const isEditing = Boolean(editingRoom);

  return (
    <div className="modal-overlay">

      <div className="room-form-modal">

        <div className="room-form-header">

          <div>
            <h4>
              {isEditing
                ? "Modifier la chambre"
                : "Ajouter une chambre"}
            </h4>

            <p>
              {isEditing
                ? "Modifiez les informations de la chambre"
                : "Enregistrez une nouvelle chambre"}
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

        <form onSubmit={handleSubmit}>

          <div className="row g-3">

            <div className="col-md-6">

              <label className="form-label">
                Numéro de chambre
              </label>

              <input
                type="text"
                name="number"
                className="form-control"
                placeholder="Ex : 101"
                value={formData.number}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6">

              <label className="form-label">
                Type de chambre
              </label>

              <select
                name="type"
                className="form-select"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionner</option>
                <option value="Standard">Standard</option>
                <option value="Deluxe">Deluxe</option>
                <option value="Suite">Suite</option>
                <option value="Suite Deluxe">Suite Deluxe</option>
                <option value="Familiale">Familiale</option>
              </select>

            </div>

            <div className="col-md-4">

              <label className="form-label">
                Capacité
              </label>

              <input
                type="number"
                name="capacity"
                className="form-control"
                min="1"
                value={formData.capacity}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-4">

              <label className="form-label">
                Étage
              </label>

              <input
                type="number"
                name="floor"
                className="form-control"
                min="0"
                value={formData.floor}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-4">

              <label className="form-label">
                Tarif / nuit (Ar)
              </label>

              <input
                type="number"
                name="price"
                className="form-control"
                min="0"
                value={formData.price}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-12">

              <label className="form-label">
                Statut
              </label>

              <select
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Disponible">Disponible</option>
                <option value="Occupée">Occupée</option>
                <option value="Nettoyage">Nettoyage</option>
                <option value="Maintenance">Maintenance</option>
              </select>

            </div>

            <div className="col-md-12">

              <label className="form-label">
                Description
              </label>

              <textarea
                name="description"
                className="form-control"
                rows="3"
                placeholder="Description de la chambre..."
                value={formData.description}
                onChange={handleChange}
              ></textarea>

            </div>

          </div>

          <div className="room-form-footer">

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

              {isEditing ? "Enregistrer les modifications" : "Enregistrer"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default RoomForm;