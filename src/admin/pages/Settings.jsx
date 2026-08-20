import { useState } from "react";
import "./Settings.css";

function Settings() {
  // =========================================================
  // PARAMÈTRES GÉNÉRAUX
  // =========================================================

  const [hotelSettings, setHotelSettings] = useState({
    hotelName: "Hotel Management",
    hotelType: "Hôtel",
    address: "Antananarivo, Madagascar",
    phone: "+261 34 00 000 00",
    email: "contact@hotelmanagement.mg",
    website: "www.hotelmanagement.mg",
    currency: "MGA",
    language: "Français",
    timezone: "Indian/Antananarivo",
  });

  // =========================================================
  // FACTURATION
  // =========================================================

  const [invoiceSettings, setInvoiceSettings] = useState({
    prefix: "FACT-",
    tax: 20,
    paymentDue: 7,
    footer:
      "Merci pour votre confiance et votre séjour.",
  });

  // =========================================================
  // NOTIFICATIONS
  // =========================================================

  const [notifications, setNotifications] = useState({
    newReservation: true,
    reservationCancellation: true,
    paymentReceived: true,
    invoiceCreated: true,
    lowAvailability: true,
    dailyReport: false,
  });

  // =========================================================
  // SÉCURITÉ
  // =========================================================

  const [security, setSecurity] = useState({
    sessionTimeout: "30",
    loginNotification: true,
    twoFactor: false,
  });

  // =========================================================
  // APPARENCE
  // =========================================================

  const [appearance, setAppearance] = useState({
    theme: "light",
    compactMode: false,
    sidebarCollapsed: false,
  });

  // =========================================================
  // MESSAGE
  // =========================================================

  const [message, setMessage] = useState("");

  // =========================================================
  // GESTION DES CHANGEMENTS
  // =========================================================

  const handleHotelChange = (e) => {
    const { name, value } = e.target;

    setHotelSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleInvoiceChange = (e) => {
    const { name, value } = e.target;

    setInvoiceSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSecurityChange = (e) => {
    const { name, value } = e.target;

    setSecurity((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =========================================================
  // CHECKBOX NOTIFICATIONS
  // =========================================================

  const handleNotificationChange = (name) => {
    setNotifications((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  };

  // =========================================================
  // CHECKBOX SÉCURITÉ
  // =========================================================

  const handleSecurityToggle = (name) => {
    setSecurity((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  };

  // =========================================================
  // APPARENCE
  // =========================================================

  const handleAppearanceToggle = (name) => {
    setAppearance((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  };

  // =========================================================
  // ENREGISTRER
  // =========================================================

  const handleSave = () => {
    setMessage(
      "Les paramètres ont été enregistrés avec succès."
    );

    setTimeout(() => {
      setMessage("");
    }, 4000);
  };

  // =========================================================
  // ANNULER
  // =========================================================

  const handleCancel = () => {
    setMessage(
      "Les modifications ont été annulées."
    );

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="settings-page">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="settings-header">

        <div>
          <h1>Paramètres</h1>

          <p>
            Configurez les paramètres de votre
            système de gestion de l'hôtel.
          </p>
        </div>

        <div className="settings-header-icon">
          <i className="fas fa-cog"></i>
        </div>

      </div>

      {/* =====================================================
          MESSAGE
      ====================================================== */}

      {message && (
        <div className="settings-message">

          <i className="fas fa-check-circle"></i>

          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage("")}
          >
            <i className="fas fa-times"></i>
          </button>

        </div>
      )}

      {/* =====================================================
          INFORMATIONS HÔTEL
      ====================================================== */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-section-icon">
            <i className="fas fa-hotel"></i>
          </div>

          <div>
            <h2>Informations de l'hôtel</h2>

            <p>
              Informations générales de votre
              établissement.
            </p>
          </div>

        </div>

        <div className="settings-form-grid">

          {/* Nom */}
          <div className="settings-form-group">

            <label htmlFor="hotelName">
              Nom de l'hôtel
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-building"></i>

              <input
                id="hotelName"
                type="text"
                name="hotelName"
                value={hotelSettings.hotelName}
                onChange={handleHotelChange}
                placeholder="Nom de l'hôtel"
              />

            </div>

          </div>

          {/* Type */}
          <div className="settings-form-group">

            <label htmlFor="hotelType">
              Type d'établissement
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-star"></i>

              <select
                id="hotelType"
                name="hotelType"
                value={hotelSettings.hotelType}
                onChange={handleHotelChange}
              >
                <option value="Hôtel">
                  Hôtel
                </option>

                <option value="Résidence">
                  Résidence
                </option>

                <option value="Auberge">
                  Auberge
                </option>

                <option value="Resort">
                  Resort
                </option>

              </select>

            </div>

          </div>

          {/* Adresse */}
          <div className="settings-form-group settings-full-width">

            <label htmlFor="address">
              Adresse
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-map-marker-alt"></i>

              <input
                id="address"
                type="text"
                name="address"
                value={hotelSettings.address}
                onChange={handleHotelChange}
                placeholder="Adresse de l'hôtel"
              />

            </div>

          </div>

          {/* Téléphone */}
          <div className="settings-form-group">

            <label htmlFor="phone">
              Téléphone
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-phone"></i>

              <input
                id="phone"
                type="text"
                name="phone"
                value={hotelSettings.phone}
                onChange={handleHotelChange}
                placeholder="+261..."
              />

            </div>

          </div>

          {/* Email */}
          <div className="settings-form-group">

            <label htmlFor="email">
              Adresse e-mail
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-envelope"></i>

              <input
                id="email"
                type="email"
                name="email"
                value={hotelSettings.email}
                onChange={handleHotelChange}
                placeholder="contact@example.com"
              />

            </div>

          </div>

          {/* Site */}
          <div className="settings-form-group">

            <label htmlFor="website">
              Site web
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-globe"></i>

              <input
                id="website"
                type="text"
                name="website"
                value={hotelSettings.website}
                onChange={handleHotelChange}
                placeholder="www.example.com"
              />

            </div>

          </div>

          {/* Devise */}
          <div className="settings-form-group">

            <label htmlFor="currency">
              Devise
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-coins"></i>

              <select
                id="currency"
                name="currency"
                value={hotelSettings.currency}
                onChange={handleHotelChange}
              >
                <option value="MGA">
                  Ariary (Ar)
                </option>

                <option value="EUR">
                  Euro (€)
                </option>

                <option value="USD">
                  Dollar américain ($)
                </option>

              </select>

            </div>

            <small className="settings-help">
              Devise utilisée pour les prix et
              les factures.
            </small>

          </div>

          {/* Langue */}
          <div className="settings-form-group">

            <label htmlFor="language">
              Langue
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-language"></i>

              <select
                id="language"
                name="language"
                value={hotelSettings.language}
                onChange={handleHotelChange}
              >
                <option value="Français">
                  Français
                </option>

                <option value="English">
                  English
                </option>

              </select>

            </div>

          </div>

          {/* Fuseau horaire */}
          <div className="settings-form-group settings-full-width">

            <label htmlFor="timezone">
              Fuseau horaire
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-clock"></i>

              <select
                id="timezone"
                name="timezone"
                value={hotelSettings.timezone}
                onChange={handleHotelChange}
              >
                <option value="Indian/Antananarivo">
                  Antananarivo (GMT+3)
                </option>

                <option value="Africa/Nairobi">
                  Nairobi (GMT+3)
                </option>

                <option value="Europe/Paris">
                  Paris (GMT+1/GMT+2)
                </option>

              </select>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          FACTURATION
      ====================================================== */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-section-icon">
            <i className="fas fa-file-invoice-dollar"></i>
          </div>

          <div>
            <h2>Paramètres de facturation</h2>

            <p>
              Configurez les informations utilisées
              pour les factures.
            </p>
          </div>

        </div>

        <div className="settings-form-grid">

          {/* Préfixe */}
          <div className="settings-form-group">

            <label htmlFor="prefix">
              Préfixe des factures
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-hashtag"></i>

              <input
                id="prefix"
                type="text"
                name="prefix"
                value={invoiceSettings.prefix}
                onChange={handleInvoiceChange}
              />

            </div>

            <small className="settings-help">
              Exemple : FACT-0001
            </small>

          </div>

          {/* TVA */}
          <div className="settings-form-group">

            <label htmlFor="tax">
              TVA (%)
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-percent"></i>

              <input
                id="tax"
                type="number"
                name="tax"
                min="0"
                max="100"
                value={invoiceSettings.tax}
                onChange={handleInvoiceChange}
              />

            </div>

          </div>

          {/* Délai */}
          <div className="settings-form-group">

            <label htmlFor="paymentDue">
              Délai de paiement
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-calendar-day"></i>

              <input
                id="paymentDue"
                type="number"
                name="paymentDue"
                min="0"
                value={invoiceSettings.paymentDue}
                onChange={handleInvoiceChange}
              />

              <span className="input-suffix">
                jours
              </span>

            </div>

          </div>

          {/* Pied facture */}
          <div className="settings-form-group settings-full-width">

            <label htmlFor="footer">
              Message sur les factures
            </label>

            <textarea
              id="footer"
              name="footer"
              rows="4"
              value={invoiceSettings.footer}
              onChange={handleInvoiceChange}
              placeholder="Message affiché sur les factures..."
            ></textarea>

          </div>

        </div>

      </div>

      {/* =====================================================
          NOTIFICATIONS
      ====================================================== */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-section-icon">
            <i className="fas fa-bell"></i>
          </div>

          <div>
            <h2>Notifications</h2>

            <p>
              Choisissez les notifications que
              vous souhaitez recevoir.
            </p>
          </div>

        </div>

        <div className="settings-options">

          {/* Nouvelle réservation */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-calendar-plus"></i>
              </div>

              <div>
                <strong>
                  Nouvelle réservation
                </strong>

                <span>
                  Recevoir une notification lors
                  d'une nouvelle réservation.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                notifications.newReservation
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleNotificationChange(
                  "newReservation"
                )
              }
              aria-label="Activer nouvelle réservation"
            >
              <span></span>
            </button>

          </div>

          {/* Annulation */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-calendar-times"></i>
              </div>

              <div>
                <strong>
                  Annulation de réservation
                </strong>

                <span>
                  Être informé lorsqu'une
                  réservation est annulée.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                notifications.reservationCancellation
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleNotificationChange(
                  "reservationCancellation"
                )
              }
            >
              <span></span>
            </button>

          </div>

          {/* Paiement */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-money-check-alt"></i>
              </div>

              <div>
                <strong>
                  Paiement reçu
                </strong>

                <span>
                  Notification lorsqu'un paiement
                  est enregistré.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                notifications.paymentReceived
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleNotificationChange(
                  "paymentReceived"
                )
              }
            >
              <span></span>
            </button>

          </div>

          {/* Facture */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-file-invoice"></i>
              </div>

              <div>
                <strong>
                  Nouvelle facture
                </strong>

                <span>
                  Notification lorsqu'une facture
                  est créée.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                notifications.invoiceCreated
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleNotificationChange(
                  "invoiceCreated"
                )
              }
            >
              <span></span>
            </button>

          </div>

          {/* Disponibilité */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-bed"></i>
              </div>

              <div>
                <strong>
                  Faible disponibilité
                </strong>

                <span>
                  Être averti lorsque peu de
                  chambres sont disponibles.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                notifications.lowAvailability
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleNotificationChange(
                  "lowAvailability"
                )
              }
            >
              <span></span>
            </button>

          </div>

          {/* Rapport */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-chart-line"></i>
              </div>

              <div>
                <strong>
                  Rapport quotidien
                </strong>

                <span>
                  Recevoir un résumé quotidien
                  des activités de l'hôtel.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                notifications.dailyReport
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleNotificationChange(
                  "dailyReport"
                )
              }
            >
              <span></span>
            </button>

          </div>

        </div>

      </div>

      {/* =====================================================
          SÉCURITÉ
      ====================================================== */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-section-icon">
            <i className="fas fa-shield-alt"></i>
          </div>

          <div>
            <h2>Sécurité</h2>

            <p>
              Configurez les options de sécurité
              de votre compte.
            </p>
          </div>

        </div>

        <div className="settings-form-grid">

          <div className="settings-form-group">

            <label htmlFor="sessionTimeout">
              Expiration de session
            </label>

            <div className="settings-input-wrapper">

              <i className="fas fa-hourglass-half"></i>

              <select
                id="sessionTimeout"
                name="sessionTimeout"
                value={security.sessionTimeout}
                onChange={handleSecurityChange}
              >
                <option value="15">
                  15 minutes
                </option>

                <option value="30">
                  30 minutes
                </option>

                <option value="60">
                  1 heure
                </option>

                <option value="120">
                  2 heures
                </option>

              </select>

            </div>

          </div>

        </div>

        <div className="settings-options">

          {/* Notification connexion */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-sign-in-alt"></i>
              </div>

              <div>
                <strong>
                  Notification de connexion
                </strong>

                <span>
                  Être informé lorsqu'une nouvelle
                  connexion est détectée.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                security.loginNotification
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleSecurityToggle(
                  "loginNotification"
                )
              }
            >
              <span></span>
            </button>

          </div>

          {/* 2FA */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>

              <div>
                <strong>
                  Authentification à deux facteurs
                </strong>

                <span>
                  Ajouter une protection
                  supplémentaire au compte.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                security.twoFactor
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleSecurityToggle(
                  "twoFactor"
                )
              }
            >
              <span></span>
            </button>

          </div>

        </div>

      </div>

      {/* =====================================================
          APPARENCE
      ====================================================== */}

      <div className="settings-card">

        <div className="settings-card-header">

          <div className="settings-section-icon">
            <i className="fas fa-palette"></i>
          </div>

          <div>
            <h2>Apparence</h2>

            <p>
              Personnalisez l'apparence de votre
              interface.
            </p>
          </div>

        </div>

        {/* Thème */}

        <div className="settings-theme">

          <div className="settings-theme-label">

            <strong>
              Thème de l'interface
            </strong>

            <span>
              Choisissez le thème de votre
              application.
            </span>

          </div>

          <div className="theme-options">

            <button
              type="button"
              className={`theme-option ${
                appearance.theme === "light"
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                setAppearance((previous) => ({
                  ...previous,
                  theme: "light",
                }))
              }
            >
              <i className="fas fa-sun"></i>

              <span>
                Clair
              </span>

            </button>

            <button
              type="button"
              className={`theme-option ${
                appearance.theme === "dark"
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                setAppearance((previous) => ({
                  ...previous,
                  theme: "dark",
                }))
              }
            >
              <i className="fas fa-moon"></i>

              <span>
                Sombre
              </span>

            </button>

          </div>

        </div>

        <div className="settings-options">

          {/* Mode compact */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-compress-alt"></i>
              </div>

              <div>
                <strong>
                  Mode compact
                </strong>

                <span>
                  Réduire l'espace entre les
                  éléments de l'interface.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                appearance.compactMode
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleAppearanceToggle(
                  "compactMode"
                )
              }
            >
              <span></span>
            </button>

          </div>

          {/* Sidebar */}
          <div className="settings-option">

            <div className="settings-option-info">

              <div className="settings-option-icon">
                <i className="fas fa-bars"></i>
              </div>

              <div>
                <strong>
                  Sidebar réduite
                </strong>

                <span>
                  Afficher la barre latérale en
                  mode réduit.
                </span>
              </div>

            </div>

            <button
              type="button"
              className={`settings-switch ${
                appearance.sidebarCollapsed
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleAppearanceToggle(
                  "sidebarCollapsed"
                )
              }
            >
              <span></span>
            </button>

          </div>

        </div>

      </div>

      {/* =====================================================
          ZONE ADMINISTRATEUR
      ====================================================== */}

      <div className="settings-card admin-settings-card">

        <div className="settings-card-header">

          <div className="settings-section-icon">
            <i className="fas fa-user-shield"></i>
          </div>

          <div>
            <h2>Compte administrateur</h2>

            <p>
              Informations du compte actuellement
              connecté.
            </p>
          </div>

        </div>

        <div className="admin-profile">

          <div className="admin-avatar">
            <i className="fas fa-user"></i>
          </div>

          <div className="admin-profile-info">

            <strong>
              Administrateur
            </strong>

            <span>
              admin@hotelmanagement.mg
            </span>

            <small>
              Administrateur principal
            </small>

          </div>

          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() =>
              setMessage(
                "Fonction de modification du profil en mode démonstration."
              )
            }
          >
            <i className="fas fa-user-edit me-2"></i>
            Modifier le profil
          </button>

        </div>

      </div>

      {/* =====================================================
          ACTIONS
      ====================================================== */}

      <div className="settings-actions">

        <button
          type="button"
          className="btn btn-light settings-cancel-btn"
          onClick={handleCancel}
        >
          <i className="fas fa-times me-2"></i>
          Annuler
        </button>

        <button
          type="button"
          className="btn btn-primary settings-save-btn"
          onClick={handleSave}
        >
          <i className="fas fa-save me-2"></i>
          Enregistrer les modifications
        </button>

      </div>

      {/* =====================================================
          MODE DÉMONSTRATION
      ====================================================== */}

      <div className="settings-demo-note">

        <i className="fas fa-info-circle"></i>

        <div>

          <strong>
            Mode démonstration
          </strong>

          <p>
            Les paramètres affichés sont
            actuellement gérés uniquement dans
            l'interface. Ils ne sont pas encore
            enregistrés dans une base de données
            réelle.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Settings;