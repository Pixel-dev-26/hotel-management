import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  const handleNavigate = () => {
    if (onClose) onClose();
  };

  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <i className="fas fa-hotel"></i>
          <span>Hotel Management</span>
        </div>

        <button
          type="button"
          className="sidebar-close-button"
          onClick={handleNavigate}
          aria-label="Fermer le menu"
        >
          <i className="fas fa-xmark"></i>
        </button>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/dashboard" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-chart-line"></i>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/rooms" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-bed"></i>
          <span>Chambres</span>
        </NavLink>

        <NavLink to="/reservations" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-calendar-check"></i>
          <span>Réservations</span>
        </NavLink>

        <NavLink to="/customers" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-users"></i>
          <span>Clients</span>
        </NavLink>

        <NavLink to="/payments" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-credit-card"></i>
          <span>Paiements</span>
        </NavLink>

        <NavLink to="/invoices" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-file-invoice"></i>
          <span>Factures</span>
        </NavLink>

        <NavLink to="/reports" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-chart-pie"></i>
          <span>Rapports</span>
        </NavLink>

        <NavLink to="/check-in-out" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-door-open"></i>
          <span>Arrivée / Départ</span>
        </NavLink>

        <NavLink to="/settings" className="sidebar-link" onClick={handleNavigate}>
          <i className="fas fa-cog"></i>
          <span>Paramètres</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;