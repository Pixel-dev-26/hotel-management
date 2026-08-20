import { useEffect, useState } from "react";

function ReservationForm({
  customers,
  rooms,
  editingReservation,
  onClose,
  onSaveReservation,
}) {

  const [formData, setFormData] = useState({
    customerId:
      editingReservation?.customerId || "",

    roomId:
      editingReservation?.roomId || "",

    checkIn:
      editingReservation?.checkIn || "",

    checkOut:
      editingReservation?.checkOut || "",

    guests:
      editingReservation?.guests || 1,

    status:
      editingReservation?.status ||
      "En attente",
  });


  const [total, setTotal] = useState(
    editingReservation?.total || 0
  );


  // =========================
  // Calcul du nombre de nuits
  // =========================

  const calculateNights = () => {

    if (
      !formData.checkIn ||
      !formData.checkOut
    ) {
      return 0;
    }

    const start = new Date(
      formData.checkIn
    );

    const end = new Date(
      formData.checkOut
    );

    const difference =
      end.getTime() -
      start.getTime();

    const nights =
      difference /
      (1000 * 60 * 60 * 24);

    return nights > 0 ? nights : 0;
  };


  // =========================
  // Calcul automatique du prix
  // =========================

  useEffect(() => {

    const selectedRoom =
      rooms.find(
        (room) =>
          room.id ===
          Number(formData.roomId)
      );

    const nights =
      calculateNights();

    if (!selectedRoom || nights <= 0) {

      setTotal(0);

      return;
    }

    const calculatedTotal =
      selectedRoom.price * nights;

    setTotal(calculatedTotal);

  }, [
    formData.roomId,
    formData.checkIn,
    formData.checkOut,
    rooms,
  ]);


  // =========================
  // Modifier les champs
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


    if (!formData.customerId) {

      alert("Veuillez sélectionner un client.");

      return;
    }


    if (!formData.roomId) {

      alert("Veuillez sélectionner une chambre.");

      return;
    }


    if (!formData.checkIn) {

      alert("Veuillez sélectionner la date d'arrivée.");

      return;
    }


    if (!formData.checkOut) {

      alert("Veuillez sélectionner la date de départ.");

      return;
    }


    const nights =
      calculateNights();


    if (nights <= 0) {

      alert(
        "La date de départ doit être après la date d'arrivée."
      );

      return;
    }


    const reservation = {

      ...formData,

      id:
        editingReservation?.id ||
        Date.now(),

      customerId:
        Number(formData.customerId),

      roomId:
        Number(formData.roomId),

      guests:
        Number(formData.guests),

      total,

    };


    onSaveReservation(reservation);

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


  const nights =
    calculateNights();


  return (

    <div className="modal-overlay">

      <div className="reservation-form-modal">


        {/* =========================
            HEADER
        ========================== */}

        <div className="reservation-form-header">

          <div>

            <h4>

              {editingReservation
                ? "Modifier la réservation"
                : "Nouvelle réservation"}

            </h4>

            <p>
              Enregistrez les informations de séjour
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
          className="reservation-form"
        >

          <div className="row g-3">


            {/* Client */}

            <div className="col-md-6">

              <label className="form-label">
                Client
              </label>

              <select
                name="customerId"
                className="form-select"
                value={formData.customerId}
                onChange={handleChange}
                required
              >

                <option value="">
                  Sélectionner un client
                </option>

                {customers.map(
                  (customer) => (

                    <option
                      key={customer.id}
                      value={customer.id}
                    >

                      {customer.firstName}{" "}
                      {customer.lastName}

                    </option>

                  )
                )}

              </select>

            </div>


            {/* Chambre */}

            <div className="col-md-6">

              <label className="form-label">
                Chambre
              </label>

              <select
                name="roomId"
                className="form-select"
                value={formData.roomId}
                onChange={handleChange}
                required
              >

                <option value="">
                  Sélectionner une chambre
                </option>

                {rooms.map(
                  (room) => (

                    <option
                      key={room.id}
                      value={room.id}
                    >

                      #{room.number} —{" "}
                      {room.type} —{" "}
                      {formatCurrency(
                        room.price
                      )}/nuit

                    </option>

                  )
                )}

              </select>

            </div>


            {/* Date arrivée */}

            <div className="col-md-6">

              <label className="form-label">
                Date d'arrivée
              </label>

              <input
                type="date"
                name="checkIn"
                className="form-control"
                value={formData.checkIn}
                onChange={handleChange}
                required
              />

            </div>


            {/* Date départ */}

            <div className="col-md-6">

              <label className="form-label">
                Date de départ
              </label>

              <input
                type="date"
                name="checkOut"
                className="form-control"
                value={formData.checkOut}
                onChange={handleChange}
                required
              />

            </div>


            {/* Nombre personnes */}

            <div className="col-md-6">

              <label className="form-label">
                Nombre de personnes
              </label>

              <input
                type="number"
                name="guests"
                className="form-control"
                min="1"
                max="20"
                value={formData.guests}
                onChange={handleChange}
                required
              />

            </div>


            {/* Statut */}

            <div className="col-md-6">

              <label className="form-label">
                Statut
              </label>

              <select
                name="status"
                className="form-select"
                value={formData.status}
                onChange={handleChange}
              >

                <option value="En attente">
                  En attente
                </option>

                <option value="Confirmée">
                  Confirmée
                </option>

                <option value="Annulée">
                  Annulée
                </option>

              </select>

            </div>

          </div>


          {/* =========================
              RÉSUMÉ
          ========================== */}

          <div className="reservation-summary">

            <div>

              <span>
                Nombre de nuits
              </span>

              <strong>
                {nights}
              </strong>

            </div>


            <div>

              <span>
                Montant total
              </span>

              <strong>
                {formatCurrency(total)}
              </strong>

            </div>

          </div>


          {/* =========================
              FOOTER
          ========================== */}

          <div className="reservation-form-footer">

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

              {editingReservation
                ? "Enregistrer les modifications"
                : "Enregistrer la réservation"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default ReservationForm;