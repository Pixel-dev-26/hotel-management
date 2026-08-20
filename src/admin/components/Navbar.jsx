function Navbar({ onToggleSidebar }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="topbar-menu-button"
          onClick={onToggleSidebar}
          aria-label="Ouvrir le menu"
        >
          <i className="fas fa-bars"></i>
        </button>

        <h5>Hotel Management System</h5>
      </div>

      <div className="topbar-right">
        <button type="button" className="notification-button" aria-label="Notifications">
          <i className="fas fa-bell"></i>
        </button>

        <div className="user-profile">
          <div className="user-avatar">
            <i className="fas fa-user"></i>
          </div>

          <div className="user-info">
            <strong>Administrateur</strong>
            <small>Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
