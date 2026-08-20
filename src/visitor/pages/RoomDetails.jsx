import { formatPrice } from "../VisitorApp";

function RoomDetails({
  room,
  openBooking,
  navigate,
}) {
  return (
    <main className="visitor-page">

      <section className="visitor-page-header">

        <div className="visitor-container">

          <span>CHAMBRE</span>

          <h1>{room.name}</h1>

          <p>{room.type}</p>

        </div>

      </section>

      <section className="visitor-page-section">

        <div className="visitor-container room-details-grid">

          <div className="room-details-image">

            <img
              src={room.image}
              alt={room.name}
            />

          </div>

          <div className="room-details-content">

            <span className="section-label">
              {room.type}
            </span>

            <h2>{room.name}</h2>

            <p>{room.description}</p>

            <div className="details-price">
              <strong>
                {formatPrice(room.price)}
              </strong>

              <span>/ nuit</span>
            </div>

            <div className="room-information">

              <div>
                <i className="fa-solid fa-users"></i>
                <span>
                  Jusqu'à {room.capacity} personnes
                </span>
              </div>

              <div>
                <i className="fa-solid fa-bed"></i>
                <span>{room.beds}</span>
              </div>

            </div>

            <h3>Équipements</h3>

            <div className="amenities-list">

              {room.features.map((feature) => (
                <span key={feature}>
                  <i className="fa-solid fa-check"></i>
                  {feature}
                </span>
              ))}

            </div>

            <div className="details-actions">

              <button
                className="visitor-primary-button"
                onClick={() => openBooking(room)}
              >
                Réserver cette chambre
                <i className="fa-solid fa-arrow-right"></i>
              </button>

              <button
                className="visitor-secondary-button"
                onClick={() => navigate("rooms")}
              >
                Retour aux chambres
              </button>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default RoomDetails;