function SearchBooking({ openBooking }) {
  return (
    <div className="visitor-search-container visitor-container">
      <div className="visitor-search-box">

        <div className="search-item">
          <i className="fa-regular fa-calendar"></i>

          <div>
            <span>ARRIVÉE</span>
            <input type="date" />
          </div>
        </div>

        <div className="search-item">
          <i className="fa-regular fa-calendar"></i>

          <div>
            <span>DÉPART</span>
            <input type="date" />
          </div>
        </div>

        <div className="search-item">
          <i className="fa-solid fa-users"></i>

          <div>
            <span>VOYAGEURS</span>

            <select defaultValue="2">
              <option value="1">1 personne</option>
              <option value="2">2 personnes</option>
              <option value="3">3 personnes</option>
              <option value="4">4 personnes</option>
              <option value="5">5 personnes</option>
            </select>
          </div>
        </div>

        <button
          className="search-submit"
          onClick={openBooking}
        >
          <i className="fa-solid fa-magnifying-glass"></i>
          Rechercher
        </button>

      </div>
    </div>
  );
}

export default SearchBooking;