import { formatPrice } from "../VisitorApp";

function RoomCard({
  room,
  openBooking,
  openRoomDetails,
}) {
  return (
    <article className="visitor-room-card">

      <div className="visitor-room-image">

        <img
          src={room.image}
          alt={room.name}
        />

        <span className="room-type-badge">
          {room.type}
        </span>

        <button
          className="room-details-button"
          onClick={() => openRoomDetails(room)}
          aria-label={`Voir ${room.name}`}
        >
          <i className="fa-solid fa-expand"></i>
        </button>

      </div>

      <div className="visitor-room-content">

        <div className="room-heading">

          <div>
            <h3>{room.name}</h3>

            <span className="room-capacity">
              <i className="fa-solid fa-user-group"></i>
              Jusqu'à {room.capacity} personnes
            </span>
          </div>

          <div className="room-price">
            <strong>{formatPrice(room.price)}</strong>
            <span>/ nuit</span>
          </div>

        </div>

        <p className="room-description">
          {room.description}
        </p>

        <div className="room-features">

          {room.features.slice(0, 3).map((feature) => (
            <span key={feature}>
              <i className="fa-solid fa-check"></i>
              {feature}
            </span>
          ))}

        </div>

        <button
          className="room-book-button"
          onClick={() => openBooking(room)}
        >
          Réserver
          <i className="fa-solid fa-arrow-right"></i>
        </button>

      </div>
    </article>
  );
}

export default RoomCard;