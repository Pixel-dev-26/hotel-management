function RecentReservations() {
  const reservations = [
    {
      id: 1,
      client: "Jean Rakoto",
      room: "102",
      arrival: "12/08/2026",
      departure: "15/08/2026",
      status: "Confirmée",
    },
    {
      id: 2,
      client: "Marie",
      room: "205",
      arrival: "13/08/2026",
      departure: "17/08/2026",
      status: "En attente",
    },
    {
      id: 3,
      client: "Paul",
      room: "301",
      arrival: "14/08/2026",
      departure: "16/08/2026",
      status: "Confirmée",
    },
    {
      id: 4,
      client: "Sophie",
      room: "108",
      arrival: "15/08/2026",
      departure: "18/08/2026",
      status: "Annulée",
    },
  ];

  return (
    <div className="recent-reservations-card">

      <div className="recent-reservations-header">
        <div>
          <h5>Dernières réservations</h5>
          <p>Les réservations les plus récentes</p>
        </div>

        <button className="btn btn-outline-primary btn-sm">
          Voir tout
        </button>
      </div>

      <div className="table-responsive">

        <table className="table reservation-table">

          <thead>
            <tr>
              <th>Client</th>
              <th>Chambre</th>
              <th>Arrivée</th>
              <th>Départ</th>
              <th>Statut</th>
            </tr>
          </thead>

          <tbody>

            {reservations.map((reservation) => (
              <tr key={reservation.id}>

                <td>
                  <div className="client-name">
                    <div className="client-avatar">
                      <i className="fas fa-user"></i>
                    </div>

                    <span>{reservation.client}</span>
                  </div>
                </td>

                <td>
                  <strong>#{reservation.room}</strong>
                </td>

                <td>{reservation.arrival}</td>

                <td>{reservation.departure}</td>

                <td>
                  <span
                    className={`reservation-status ${reservation.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {reservation.status}
                  </span>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RecentReservations;