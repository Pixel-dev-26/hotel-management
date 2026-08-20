function About() {
  return (
    <main className="visitor-page">

      <section className="visitor-page-header">

        <div className="visitor-container">

          <span>NOTRE HISTOIRE</span>

          <h1>À propos de nous</h1>

          <p>
            Découvrez l'histoire et les valeurs
            de notre établissement.
          </p>

        </div>

      </section>

      <section className="visitor-page-section">

        <div className="visitor-container about-grid">

          <div className="about-content">

            <span className="section-label">
              ROYAL HOTEL
            </span>

            <h2>
              Une hospitalité pensée
              <span> pour vous.</span>
            </h2>

            <p>
              Royal Hotel est un établissement moderne
              qui associe confort, élégance et qualité
              de service.
            </p>

            <p>
              Notre objectif est de proposer à chaque
              visiteur une expérience agréable, simple
              et mémorable.
            </p>

            <div className="about-statistics">

              <div>
                <strong>15+</strong>
                <span>Années d'expérience</span>
              </div>

              <div>
                <strong>50+</strong>
                <span>Chambres</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Service</span>
              </div>

            </div>

          </div>

          <div className="about-image">

            <img
              src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=85"
              alt="Royal Hotel"
            />

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;