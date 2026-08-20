function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    alert(
      "Votre message a été envoyé avec succès."
    );
  };

  return (
    <main className="visitor-page">

      <section className="visitor-page-header">

        <div className="visitor-container">

          <span>CONTACT</span>

          <h1>Contactez-nous</h1>

          <p>
            Notre équipe est à votre disposition.
          </p>

        </div>

      </section>

      <section className="visitor-page-section">

        <div className="visitor-container contact-grid">

          <div className="contact-information">

            <span className="section-label">
              NOUS CONTACTER
            </span>

            <h2>
              Nous sommes à votre
              <span> disposition.</span>
            </h2>

            <p>
              Une question concernant une réservation ?
              Notre équipe est disponible pour vous
              accompagner.
            </p>

            <div className="contact-item">

              <i className="fa-solid fa-location-dot"></i>

              <div>
                <strong>Adresse</strong>
                <span>
                  Antananarivo, Madagascar
                </span>
              </div>

            </div>

            <div className="contact-item">

              <i className="fa-solid fa-phone"></i>

              <div>
                <strong>Téléphone</strong>
                <span>
                  +261 34 00 000 00
                </span>
              </div>

            </div>

            <div className="contact-item">

              <i className="fa-solid fa-envelope"></i>

              <div>
                <strong>Email</strong>
                <span>
                  contact@royalhotel.com
                </span>
              </div>

            </div>

          </div>


          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <label>
              Nom complet
              <input
                type="text"
                placeholder="Votre nom"
                required
              />
            </label>

            <label>
              Adresse email
              <input
                type="email"
                placeholder="vous@email.com"
                required
              />
            </label>

            <label>
              Sujet
              <input
                type="text"
                placeholder="Sujet de votre message"
                required
              />
            </label>

            <label>
              Message
              <textarea
                rows="7"
                placeholder="Votre message..."
                required
              ></textarea>
            </label>

            <button
              type="submit"
              className="visitor-primary-button"
            >
              Envoyer le message
              <i className="fa-solid fa-paper-plane"></i>
            </button>

          </form>

        </div>

      </section>

    </main>
  );
}

export default Contact;