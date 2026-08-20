function ClientNavbar({
  client,
  openSidebar,
  navigate,
  logout,
}) {
  return (
    <header className="client-navbar">

      <div className="client-navbar-left">

        <button
          className="client-mobile-menu"
          onClick={openSidebar}
          aria-label="Ouvrir le menu"
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        <div className="client-breadcrumb">

          <span>
            Espace Client
          </span>

          <i className="fa-solid fa-chevron-right"></i>

          <strong>
            {getPageName()}
          </strong>

        </div>

      </div>


      <div className="client-navbar-right">

        {/* NOTIFICATION */}

        <button
          className="client-navbar-icon"
          title="Notifications"
        >

          <i className="fa-regular fa-bell"></i>

          <span className="notification-dot"></span>

        </button>


        {/* AIDE */}

        <button
          className="client-navbar-icon"
          title="Aide"
          onClick={() =>
            navigate("contact")
          }
        >
          <i className="fa-regular fa-circle-question"></i>
        </button>


        {/* SEPARATEUR */}

        <div className="client-navbar-separator"></div>


        {/* PROFIL */}

        <button
          className="client-navbar-profile"
          onClick={() =>
            navigate("profile")
          }
        >

          <div className="navbar-avatar">

            <i className="fa-solid fa-user"></i>

          </div>

          <div className="navbar-user-info">

            <strong>
              {client.firstName}{" "}
              {client.lastName}
            </strong>

            <span>
              Client
            </span>

          </div>

          <i className="fa-solid fa-chevron-down"></i>

        </button>


        {/* MENU RAPIDE */}

        <button
          className="navbar-logout"
          title="Déconnexion"
          onClick={logout}
        >

          <i className="fa-solid fa-right-from-bracket"></i>

        </button>

      </div>

    </header>
  );
}


/*
|--------------------------------------------------------------------------
| NOM DE LA PAGE
|--------------------------------------------------------------------------
*/

function getPageName() {
  const path =
    window.location.pathname;

  if (
    path.includes("reservations")
  ) {
    return "Mes réservations";
  }

  if (
    path.includes("invoices")
  ) {
    return "Mes factures";
  }

  if (
    path.includes("profile")
  ) {
    return "Mon profil";
  }

  if (
    path.includes("settings")
  ) {
    return "Paramètres";
  }

  return "Tableau de bord";
}

export default ClientNavbar;