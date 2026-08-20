function ClientSidebar({
  activePage,
  navigate,
  logout,
  sidebarOpen,
}) {
  const menuItems = [
    {
      id: "dashboard",
      label: "Tableau de bord",
      icon: "fa-gauge-high",
    },
    {
      id: "reservations",
      label: "Mes réservations",
      icon: "fa-calendar-check",
    },
    {
      id: "invoices",
      label: "Mes factures",
      icon: "fa-file-invoice-dollar",
    },
    {
      id: "profile",
      label: "Mon profil",
      icon: "fa-user",
    },
    {
      id: "settings",
      label: "Paramètres",
      icon: "fa-gear",
    },
  ];

  return (
    <aside
      className={`client-sidebar ${
        sidebarOpen
          ? "client-sidebar-open"
          : ""
      }`}
    >

      {/* LOGO */}

      <div className="client-sidebar-header">

        <button
          className="client-logo"
          onClick={() =>
            navigate("dashboard")
          }
        >

          <span className="client-logo-icon">
            <i className="fa-solid fa-hotel"></i>
          </span>

          <span className="client-logo-text">
            <strong>ROYAL</strong>
            <small>HOTEL & RESORT</small>
          </span>

        </button>

      </div>


      {/* PROFIL RAPIDE */}

      <div className="client-sidebar-profile">

        <div className="client-sidebar-avatar">
          <i className="fa-solid fa-user"></i>
        </div>

        <div>

          <strong>
            Jean Rakoto
          </strong>

          <span>
            Client
          </span>

        </div>

      </div>


      {/* MENU */}

      <div className="client-menu-section">

        <span className="client-menu-title">
          MENU PRINCIPAL
        </span>

        <nav className="client-sidebar-menu">

          {menuItems.map((item) => (
            <button
              key={item.id}
              className={
                activePage === item.id
                  ? "client-menu-active"
                  : ""
              }
              onClick={() =>
                navigate(item.id)
              }
            >

              <i
                className={`fa-solid ${item.icon}`}
              ></i>

              <span>
                {item.label}
              </span>

            </button>
          ))}

        </nav>

      </div>


      {/* AIDE */}

      <div className="client-sidebar-help">

        <div className="help-icon">
          <i className="fa-solid fa-headset"></i>
        </div>

        <strong>
          Besoin d'aide ?
        </strong>

        <p>
          Notre équipe est disponible
          pour vous accompagner.
        </p>

        <button
          onClick={() =>
            navigate("contact")
          }
        >
          Contacter le support
        </button>

      </div>


      {/* DÉCONNEXION */}

      <div className="client-sidebar-footer">

        <button
          className="client-logout-button"
          onClick={logout}
        >

          <i className="fa-solid fa-right-from-bracket"></i>

          <span>
            Déconnexion
          </span>

        </button>

      </div>

    </aside>
  );
}

export default ClientSidebar;