import StatCard from "../components/StatCard";
import RoomStatus from "../components/RoomStatus";
import RecentReservations from "../components/RecentReservations";

function Dashboard() {
  return (
    <div>

      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Vue générale de votre hôtel</p>
        </div>
      </div>

      {/* Statistiques */}

      <div className="row g-4">

        <div className="col-md-6 col-xl-3">
          <StatCard
            title="Chambres"
            value="48"
            icon="fas fa-bed"
            description="Total des chambres"
          />
        </div>

        <div className="col-md-6 col-xl-3">
          <StatCard
            title="Réservations"
            value="12"
            icon="fas fa-calendar-check"
            description="Aujourd'hui"
          />
        </div>

        <div className="col-md-6 col-xl-3">
          <StatCard
            title="Clients"
            value="156"
            icon="fas fa-users"
            description="Clients enregistrés"
          />
        </div>

        <div className="col-md-6 col-xl-3">
          <StatCard
            title="Revenus"
            value="12 500 Ar"
            icon="fas fa-money-bill-wave"
            description="Ce mois"
          />
        </div>

      </div>

      {/* État des chambres */}

      <div className="row g-4 mt-1">

        <div className="col-lg-6">

          <div className="room-status-card">

            <div className="room-status-header">
              <h5>État des chambres</h5>
              <p>Situation actuelle des chambres</p>
            </div>

            <RoomStatus
              label="Disponibles"
              count="20"
              icon="fas fa-check-circle"
              className="available"
            />

            <RoomStatus
              label="Occupées"
              count="22"
              icon="fas fa-user"
              className="occupied"
            />

            <RoomStatus
              label="En nettoyage"
              count="4"
              icon="fas fa-broom"
              className="cleaning"
            />

            <RoomStatus
              label="En maintenance"
              count="2"
              icon="fas fa-tools"
              className="maintenance"
            />

          </div>

        </div>

      </div>
        {/* Réservations récentes */}
      <RecentReservations />

    </div>
  );
}

export default Dashboard;