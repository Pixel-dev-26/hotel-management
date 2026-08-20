import { useState } from "react";
import RoomForm from "../components/RoomForm";

function Rooms() {
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("Tous");

  const [typeFilter, setTypeFilter] = useState("Tous");

  const [rooms, setRooms] = useState([
    {
      id: 1,
      number: "101",
      type: "Standard",
      capacity: 2,
      price: 120000,
      floor: 1,
      status: "Disponible",
    },
    {
      id: 2,
      number: "102",
      type: "Deluxe",
      capacity: 2,
      price: 180000,
      floor: 1,
      status: "Occupée",
    },
    {
      id: 3,
      number: "201",
      type: "Suite",
      capacity: 4,
      price: 350000,
      floor: 2,
      status: "Disponible",
    },
    {
      id: 4,
      number: "202",
      type: "Standard",
      capacity: 2,
      price: 120000,
      floor: 2,
      status: "Nettoyage",
    },
    {
      id: 5,
      number: "301",
      type: "Suite Deluxe",
      capacity: 4,
      price: 450000,
      floor: 3,
      status: "Maintenance",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const [editingRoom, setEditingRoom] = useState(null);

 const filteredRooms = rooms.filter((room) => {

  const matchesSearch =
    room.number.toLowerCase().includes(search.toLowerCase()) ||
    room.type.toLowerCase().includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === "Tous" ||
    room.status === statusFilter;

  const matchesType =
    typeFilter === "Tous" ||
    room.type === typeFilter;

  return matchesSearch && matchesStatus && matchesType;
});

  const formatPrice = (price) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " Ar";
  };

  const handleAddRoom = (newRoom) => {
    setRooms((currentRooms) => [
      ...currentRooms,
      newRoom,
    ]);

    setShowForm(false);
  };
  const handleDeleteRoom = (roomId) => {
  const confirmed = window.confirm(
    "Voulez-vous vraiment supprimer cette chambre ?"
  );

  if (!confirmed) {
    return;
  }

  setRooms((currentRooms) =>
    currentRooms.filter((room) => room.id !== roomId)
  );
};

const handleEditRoom = (room) => {
  setEditingRoom(room);
  setShowForm(true);
};

const handleSaveRoom = (updatedRoom) => {
  setRooms((currentRooms) =>
    currentRooms.map((room) =>
      room.id === updatedRoom.id
        ? updatedRoom
        : room
    )
  );

  setEditingRoom(null);
  setShowForm(false);
};

const totalRooms = rooms.length;

const availableRooms = rooms.filter(
  (room) => room.status === "Disponible"
).length;

const occupiedRooms = rooms.filter(
  (room) => room.status === "Occupée"
).length;

const cleaningRooms = rooms.filter(
  (room) => room.status === "Nettoyage"
).length;

const maintenanceRooms = rooms.filter(
  (room) => room.status === "Maintenance"
).length;


  return (
    <div>

      {/* En-tête */}

      <div className="page-header room-page-header">

        <div>
          <h1>Chambres</h1>
          <p>Gérez les chambres de votre hôtel</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          <i className="fas fa-plus me-2"></i>
          Ajouter une chambre
        </button>

      </div>

      <div className="room-statistics">

  <div className="room-stat-card">
    <div className="room-stat-icon">
      <i className="fas fa-door-open"></i>
    </div>

    <div>
      <span>Total chambres</span>
      <strong>{totalRooms}</strong>
    </div>
  </div>

  <div className="room-stat-card">
    <div className="room-stat-icon">
      <i className="fas fa-check-circle"></i>
    </div>

    <div>
      <span>Disponibles</span>
      <strong>{availableRooms}</strong>
    </div>
  </div>

  <div className="room-stat-card">
    <div className="room-stat-icon">
      <i className="fas fa-bed"></i>
    </div>

    <div>
      <span>Occupées</span>
      <strong>{occupiedRooms}</strong>
    </div>
  </div>

  <div className="room-stat-card">
    <div className="room-stat-icon">
      <i className="fas fa-tools"></i>
    </div>

    <div>
      <span>Maintenance</span>
      <strong>{maintenanceRooms}</strong>
    </div>
  </div>

</div>

      {/* Recherche */}

     <div className="room-toolbar">

  <div className="search-box">

    <i className="fas fa-search"></i>

    <input
      type="text"
      placeholder="Rechercher une chambre..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

  </div>

  <div className="room-filters">

    <select
      className="form-select"
      value={statusFilter}
      onChange={(e) => setStatusFilter(e.target.value)}
    >
      <option value="Tous">Tous les statuts</option>
      <option value="Disponible">Disponible</option>
      <option value="Occupée">Occupée</option>
      <option value="Nettoyage">Nettoyage</option>
      <option value="Maintenance">Maintenance</option>
    </select>

    <select
      className="form-select"
      value={typeFilter}
      onChange={(e) => setTypeFilter(e.target.value)}
    >
        <option value="Tous">Tous les types</option>
        <option value="Standard">Standard</option>
        <option value="Deluxe">Deluxe</option>
        <option value="Suite">Suite</option>
        <option value="Suite Deluxe">Suite Deluxe</option>
        <option value="Familiale">Familiale</option>
      </select>

    </div>

    </div>

      {/* Tableau */}

      <div className="rooms-card">

        <div className="table-responsive">

          <table className="table rooms-table">

            <thead>
              <tr>
                <th>Chambre</th>
                <th>Type</th>
                <th>Capacité</th>
                <th>Étage</th>
                <th>Tarif / nuit</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredRooms.map((room) => (

                <tr key={room.id}>

                  <td>
                    <strong>#{room.number}</strong>
                  </td>

                  <td>
                    {room.type}
                  </td>

                  <td>
                    <i className="fas fa-users me-2 text-secondary"></i>
                    {room.capacity} personnes
                  </td>

                  <td>
                    {room.floor}
                  </td>

                  <td>
                    <strong>{formatPrice(room.price)}</strong>
                  </td>

                  <td>
                    <span
                      className={`room-status-badge ${room.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {room.status}
                    </span>
                  </td>

                  <td>

                   <button
                         className="btn btn-sm btn-light me-2"
                         title="Modifier"
                          onClick={() => handleEditRoom(room)}
                        >
                        <i className="fas fa-edit"></i>
                    </button>

                    <button
                        className="btn btn-sm btn-light"
                        title="Supprimer"
                        onClick={() => handleDeleteRoom(room.id)}
                        >
                        <i className="fas fa-trash"></i>
                    </button>

                  </td>

                </tr>

              ))}

              {filteredRooms.length === 0 && (

                <tr>
                  <td colSpan="7" className="text-center py-4">
                    Aucune chambre trouvée.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Formulaire */}

     {showForm && (
            <RoomForm
            onClose={() => {
            setShowForm(false);
            setEditingRoom(null);
                }}
            onSaveRoom={editingRoom ? handleSaveRoom : handleAddRoom}
            editingRoom={editingRoom}
            />
            )}

    </div>
  );
}

export default Rooms;