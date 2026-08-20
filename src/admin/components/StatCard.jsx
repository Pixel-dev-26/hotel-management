function StatCard({ title, value, icon, description }) {
  return (
    <div className="stat-card">

      <div className="stat-card-content">

        <div>
          <p className="stat-card-title">{title}</p>

          <h2 className="stat-card-value">
            {value}
          </h2>

          <small className="stat-card-description">
            {description}
          </small>
        </div>

        <div className="stat-card-icon">
          <i className={icon}></i>
        </div>

      </div>

    </div>
  );
}

export default StatCard;