import { useState } from "react";
import RoomCard from "../components/RoomCard";
import { roomsData } from "../VisitorApp";

function Rooms({
  openBooking,
  openRoomDetails,
}) {
  const [filter, setFilter] = useState("Toutes");

  const filteredRooms =
    filter === "Toutes"
      ? roomsData
      : roomsData.filter((room) => room.type === filter);

  return (
    <main className="visitor-page">

      <section className="visitor-page-header">

        <div className="visitor-container">

          <span>HÉBERGEMENT</span>

          <h1>Nos chambres</h1>

          <p>
            Choisissez l'hébergement qui correspond
            parfaitement à vos besoins.
          </p>

        </div>

      </section>

      <section className="visitor-page-section">

        <div className="visitor-container">

          <div className="rooms-filter">

            {["Toutes", "Standard", "Deluxe", "Suite"].map(
              (item) => (
                <button
                  key={item}
                  className={
                    filter === item
                      ? "filter-active"
                      : ""
                  }
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              )
            )}

          </div>

          <div className="visitor-rooms-grid">

            {filteredRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                openBooking={openBooking}
                openRoomDetails={openRoomDetails}
              />
            ))}

          </div>

        </div>

      </section>

    </main>
  );
}

export default Rooms;