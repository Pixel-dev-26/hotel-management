function Login({ navigate }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    /*
      Pour le moment :
      connexion simulée.

      Plus tard :
      API → authentification → rôle CLIENT
      → redirection vers /client
    */

    alert(
      "La connexion sera connectée au système d'authentification."
    );
  };

  return (
    <main className="visitor-login-page">

      <div className="visitor-login-card">

        <div className="login-icon">
          <i className="fa-solid fa-hotel"></i>
        </div>

        <span className="section-label">
          ESPACE CLIENT
        </span>

        <h1>Bienvenue</h1>

        <p>
          Connectez-vous pour gérer vos réservations,
          paiements et factures.
        </p>

        <form onSubmit={handleSubmit}>

          <label>
            Adresse email

            <input
              type="email"
              placeholder="vous@email.com"
              required
            />

          </label>

          <label>
            Mot de passe

            <input
              type="password"
              placeholder="••••••••"
              required
            />

          </label>

          <div className="login-options">

            <label className="remember-me">
              <input type="checkbox" />
              <span>Se souvenir de moi</span>
            </label>

            <button
              type="button"
              className="forgot-password"
            >
              Mot de passe oublié ?
            </button>

          </div>

          <button
            type="submit"
            className="visitor-primary-button login-submit"
          >
            Se connecter
            <i className="fa-solid fa-arrow-right"></i>
          </button>

        </form>

        <div className="login-separator">
          <span>OU</span>
        </div>

        <div className="new-client">

          <span>
            Vous n'avez pas encore de compte ?
          </span>

          <button
            onClick={() => navigate("booking")}
          >
            Faire une réservation
          </button>

        </div>

      </div>

    </main>
  );
}

export default Login;