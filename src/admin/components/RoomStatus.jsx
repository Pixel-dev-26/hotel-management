function RoomStatus({ label, count, icon, className }) {
  return (
    <div className="room-status-item">

      <div className={`room-status-icon ${className}`}>
        <i className={icon}></i>
      </div>

      <div className="room-status-info">
        <span>{label}</span>
      </div>

      <strong>{count}</strong>

    </div>
  );
}

export default RoomStatus;