import { useMemo, useState } from "react";

function Reports() {
  // =========================================================
  // DONNÉES DE DÉMONSTRATION
  // =========================================================

  const [period, setPeriod] = useState("month");

  // Revenus mensuels de démonstration
  const revenueData = [
    {
      month: "Jan",
      revenue: 4200000,
      reservations: 32,
    },
    {
      month: "Fév",
      revenue: 5100000,
      reservations: 38,
    },
    {
      month: "Mar",
      revenue: 4700000,
      reservations: 35,
    },
    {
      month: "Avr",
      revenue: 6200000,
      reservations: 44,
    },
    {
      month: "Mai",
      revenue: 6800000,
      reservations: 49,
    },
    {
      month: "Juin",
      revenue: 7300000,
      reservations: 53,
    },
    {
      month: "Juil",
      revenue: 8100000,
      reservations: 59,
    },
    {
      month: "Août",
      revenue: 9200000,
      reservations: 67,
    },
  ];

  // Performance des chambres
  const roomPerformance = [
    {
      room: "101",
      type: "Standard",
      nights: 24,
      revenue: 2880000,
      occupancy: 77,
    },
    {
      room: "102",
      type: "Standard",
      nights: 21,
      revenue: 2520000,
      occupancy: 68,
    },
    {
      room: "201",
      type: "Deluxe",
      nights: 26,
      revenue: 3510000,
      occupancy: 84,
    },
    {
      room: "202",
      type: "Deluxe",
      nights: 23,
      revenue: 3105000,
      occupancy: 74,
    },
    {
      room: "301",
      type: "Suite",
      nights: 27,
      revenue: 4860000,
      occupancy: 87,
    },
    {
      room: "302",
      type: "Suite",
      nights: 20,
      revenue: 3600000,
      occupancy: 65,
    },
  ];

  // =========================================================
  // FORMAT MONNAIE
  // =========================================================

  const formatCurrency = (amount) => {
    return (
      new Intl.NumberFormat("fr-FR").format(
        amount || 0
      ) + " Ar"
    );
  };

  // =========================================================
  // FORMAT NOMBRE
  // =========================================================

  const formatNumber = (number) => {
    return new Intl.NumberFormat("fr-FR").format(
      number || 0
    );
  };

  // =========================================================
  // DONNÉES PRINCIPALES
  // =========================================================

  const statistics = useMemo(() => {
    if (period === "today") {
      return {
        revenue: 420000,
        payments: 390000,
        reservations: 6,
        customers: 8,
        occupancy: 72,
        invoices: 5,
        unpaid: 30000,
      };
    }

    if (period === "week") {
      return {
        revenue: 2450000,
        payments: 2180000,
        reservations: 21,
        customers: 29,
        occupancy: 76,
        invoices: 18,
        unpaid: 270000,
      };
    }

    if (period === "year") {
      return {
        revenue: 71600000,
        payments: 65200000,
        reservations: 487,
        customers: 612,
        occupancy: 79,
        invoices: 431,
        unpaid: 6400000,
      };
    }

    return {
      revenue: 9200000,
      payments: 8470000,
      reservations: 67,
      customers: 84,
      occupancy: 82,
      invoices: 59,
      unpaid: 730000,
    };
  }, [period]);

  // =========================================================
  // TOTAL REVENUS GRAPHIQUE
  // =========================================================

  const maxRevenue = Math.max(
    ...revenueData.map(
      (item) => item.revenue
    )
  );

  // =========================================================
  // TOTAL RÉSERVATIONS
  // =========================================================

  const totalReservations = revenueData.reduce(
    (total, item) =>
      total + item.reservations,
    0
  );

  // =========================================================
  // TOTAL CHAMBRES
  // =========================================================

  const totalRoomRevenue =
    roomPerformance.reduce(
      (total, room) =>
        total + room.revenue,
      0
    );

  // =========================================================
  // TOTAL NUITS
  // =========================================================

  const totalRoomNights =
    roomPerformance.reduce(
      (total, room) =>
        total + room.nights,
      0
    );

  // =========================================================
  // OCCUPATION MOYENNE
  // =========================================================

  const averageOccupancy =
    Math.round(
      roomPerformance.reduce(
        (total, room) =>
          total + room.occupancy,
        0
      ) / roomPerformance.length
    );

  // =========================================================
  // IMPRESSION
  // =========================================================

  const handlePrint = () => {
    window.print();
  };

  // =========================================================
  // LABEL PÉRIODE
  // =========================================================

  const getPeriodLabel = () => {
    if (period === "today") {
      return "Aujourd'hui";
    }

    if (period === "week") {
      return "Cette semaine";
    }

    if (period === "year") {
      return "Cette année";
    }

    return "Ce mois";
  };

  return (
    <div className="reports-page">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="reports-header">

        <div>
          <h1>Rapports</h1>

          <p>
            Analyse et suivi des performances
            de l'hôtel
          </p>
        </div>

        <div className="reports-header-actions">

          <select
            className="form-select reports-period-select"
            value={period}
            onChange={(e) =>
              setPeriod(e.target.value)
            }
          >
            <option value="today">
              Aujourd'hui
            </option>

            <option value="week">
              Cette semaine
            </option>

            <option value="month">
              Ce mois
            </option>

            <option value="year">
              Cette année
            </option>
          </select>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handlePrint}
          >
            <i className="fas fa-print me-2"></i>
            Imprimer
          </button>

        </div>

      </div>

      {/* =====================================================
          PÉRIODE
      ====================================================== */}

      <div className="report-period-info">

        <div>
          <i className="fas fa-calendar-alt"></i>

          <span>
            Période analysée :
          </span>

          <strong>
            {getPeriodLabel()}
          </strong>
        </div>

        <span className="report-demo-badge">
          Mode démonstration
        </span>

      </div>

      {/* =====================================================
          STATISTIQUES
      ====================================================== */}

      <div className="reports-statistics">

        {/* Revenus */}
        <div className="report-stat-card">

          <div className="report-stat-icon">
            <i className="fas fa-money-bill-wave"></i>
          </div>

          <div className="report-stat-content">

            <span>
              Chiffre d'affaires
            </span>

            <strong>
              {formatCurrency(
                statistics.revenue
              )}
            </strong>

            <small className="report-positive">
              <i className="fas fa-arrow-up"></i>
              +12,5 %
            </small>

          </div>

        </div>

        {/* Paiements */}
        <div className="report-stat-card">

          <div className="report-stat-icon">
            <i className="fas fa-wallet"></i>
          </div>

          <div className="report-stat-content">

            <span>
              Paiements encaissés
            </span>

            <strong>
              {formatCurrency(
                statistics.payments
              )}
            </strong>

            <small className="report-positive">
              <i className="fas fa-arrow-up"></i>
              +9,8 %
            </small>

          </div>

        </div>

        {/* Réservations */}
        <div className="report-stat-card">

          <div className="report-stat-icon">
            <i className="fas fa-calendar-check"></i>
          </div>

          <div className="report-stat-content">

            <span>
              Réservations
            </span>

            <strong>
              {formatNumber(
                statistics.reservations
              )}
            </strong>

            <small className="report-positive">
              <i className="fas fa-arrow-up"></i>
              +8,2 %
            </small>

          </div>

        </div>

        {/* Occupation */}
        <div className="report-stat-card">

          <div className="report-stat-icon">
            <i className="fas fa-bed"></i>
          </div>

          <div className="report-stat-content">

            <span>
              Taux d'occupation
            </span>

            <strong>
              {statistics.occupancy} %
            </strong>

            <small className="report-positive">
              <i className="fas fa-arrow-up"></i>
              +5,4 %
            </small>

          </div>

        </div>

      </div>

      {/* =====================================================
          GRAPHIQUES
      ====================================================== */}

      <div className="reports-chart-grid">

        {/* ===================================================
            GRAPHIQUE REVENUS
        ==================================================== */}

        <div className="report-card">

          <div className="report-card-header">

            <div>
              <h3>
                Évolution des revenus
              </h3>

              <p>
                Revenus mensuels en Ariary
              </p>
            </div>

            <div className="report-card-icon">
              <i className="fas fa-chart-line"></i>
            </div>

          </div>

          <div className="revenue-chart">

            <div className="chart-y-axis">

              <span>
                10M
              </span>

              <span>
                7.5M
              </span>

              <span>
                5M
              </span>

              <span>
                2.5M
              </span>

              <span>
                0
              </span>

            </div>

            <div className="chart-area">

              <div className="chart-grid-lines">

                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>

              </div>

              <div className="chart-bars">

                {revenueData.map(
                  (item) => {
                    const height =
                      (item.revenue /
                        maxRevenue) *
                      100;

                    return (
                      <div
                        className="chart-column"
                        key={item.month}
                      >

                        <div
                          className="chart-bar"
                          style={{
                            height: `${height}%`,
                          }}
                          title={`${formatCurrency(
                            item.revenue
                          )}`}
                        >
                          <span>
                            {formatCurrency(
                              item.revenue
                            )}
                          </span>
                        </div>

                        <small>
                          {item.month}
                        </small>

                      </div>
                    );
                  }
                )}

              </div>

            </div>

          </div>

        </div>

        {/* ===================================================
            RÉSERVATIONS
        ==================================================== */}

        <div className="report-card">

          <div className="report-card-header">

            <div>
              <h3>
                Réservations
              </h3>

              <p>
                Nombre de réservations par mois
              </p>
            </div>

            <div className="report-card-icon">
              <i className="fas fa-chart-bar"></i>
            </div>

          </div>

          <div className="reservation-report-summary">

            <div className="reservation-total">

              <span>
                Total
              </span>

              <strong>
                {totalReservations}
              </strong>

              <small>
                réservations
              </small>

            </div>

            <div className="reservation-mini-chart">

              {revenueData.map(
                (item) => {

                  const height =
                    (item.reservations /
                      Math.max(
                        ...revenueData.map(
                          (data) =>
                            data.reservations
                        )
                      )) *
                    100;

                  return (
                    <div
                      className="reservation-column"
                      key={item.month}
                    >

                      <div
                        className="reservation-bar"
                        style={{
                          height: `${height}%`,
                        }}
                        title={`${item.reservations} réservations`}
                      ></div>

                      <small>
                        {item.month}
                      </small>

                    </div>
                  );
                }
              )}

            </div>

          </div>

          <div className="reservation-insight">

            <div>
              <i className="fas fa-arrow-up"></i>
            </div>

            <div>

              <strong>
                +14,3 %
              </strong>

              <span>
                de réservations par rapport
                à la période précédente
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          RÉSUMÉ FINANCIER
      ====================================================== */}

      <div className="report-card financial-report-card">

        <div className="report-card-header">

          <div>
            <h3>
              Résumé financier
            </h3>

            <p>
              Situation financière de
              l'hôtel
            </p>
          </div>

          <div className="report-card-icon">
            <i className="fas fa-file-invoice-dollar"></i>
          </div>

        </div>

        <div className="financial-report-grid">

          <div className="financial-item">

            <span>
              Chiffre d'affaires
            </span>

            <strong>
              {formatCurrency(
                statistics.revenue
              )}
            </strong>

          </div>

          <div className="financial-item">

            <span>
              Paiements encaissés
            </span>

            <strong className="financial-success">
              {formatCurrency(
                statistics.payments
              )}
            </strong>

          </div>

          <div className="financial-item">

            <span>
              Montant impayé
            </span>

            <strong className="financial-danger">
              {formatCurrency(
                statistics.unpaid
              )}
            </strong>

          </div>

          <div className="financial-item">

            <span>
              Factures émises
            </span>

            <strong>
              {formatNumber(
                statistics.invoices
              )}
            </strong>

          </div>

        </div>

      </div>

      {/* =====================================================
          PERFORMANCE DES CHAMBRES
      ====================================================== */}

      <div className="report-card room-performance-card">

        <div className="report-card-header">

          <div>
            <h3>
              Performance des chambres
            </h3>

            <p>
              Revenus et taux d'occupation
              par chambre
            </p>
          </div>

          <div className="report-card-icon">
            <i className="fas fa-hotel"></i>
          </div>

        </div>

        <div className="table-responsive">

          <table className="table room-performance-table">

            <thead>

              <tr>

                <th>
                  Chambre
                </th>

                <th>
                  Type
                </th>

                <th>
                  Nuits occupées
                </th>

                <th>
                  Revenus
                </th>

                <th>
                  Occupation
                </th>

                <th>
                  Performance
                </th>

              </tr>

            </thead>

            <tbody>

              {roomPerformance.map(
                (room) => (
                  <tr key={room.room}>

                    <td>

                      <div className="room-number">

                        <div>
                          <i className="fas fa-bed"></i>
                        </div>

                        <strong>
                          {room.room}
                        </strong>

                      </div>

                    </td>

                    <td>
                      {room.type}
                    </td>

                    <td>
                      {room.nights} nuits
                    </td>

                    <td>

                      <strong>
                        {formatCurrency(
                          room.revenue
                        )}
                      </strong>

                    </td>

                    <td>

                      <div className="occupancy-value">

                        <strong>
                          {room.occupancy} %
                        </strong>

                      </div>

                    </td>

                    <td>

                      <div className="performance-progress">

                        <div className="progress">

                          <div
                            className="progress-bar"
                            style={{
                              width: `${room.occupancy}%`,
                            }}
                          ></div>

                        </div>

                      </div>

                    </td>

                  </tr>
                )
              )}

            </tbody>

            <tfoot>

              <tr>

                <td colSpan="2">
                  <strong>
                    Total / Moyenne
                  </strong>
                </td>

                <td>
                  <strong>
                    {totalRoomNights} nuits
                  </strong>
                </td>

                <td>
                  <strong>
                    {formatCurrency(
                      totalRoomRevenue
                    )}
                  </strong>
                </td>

                <td>
                  <strong>
                    {averageOccupancy} %
                  </strong>
                </td>

                <td></td>

              </tr>

            </tfoot>

          </table>

        </div>

      </div>

      {/* =====================================================
          INDICATEURS SUPPLÉMENTAIRES
      ====================================================== */}

      <div className="reports-bottom-grid">

        {/* Clients */}
        <div className="report-card report-small-card">

          <div className="small-card-icon">
            <i className="fas fa-users"></i>
          </div>

          <div>

            <span>
              Clients
            </span>

            <strong>
              {formatNumber(
                statistics.customers
              )}
            </strong>

            <small>
              clients enregistrés
            </small>

          </div>

        </div>

        {/* Factures */}
        <div className="report-card report-small-card">

          <div className="small-card-icon">
            <i className="fas fa-file-invoice"></i>
          </div>

          <div>

            <span>
              Factures
            </span>

            <strong>
              {formatNumber(
                statistics.invoices
              )}
            </strong>

            <small>
              factures émises
            </small>

          </div>

        </div>

        {/* Nuits */}
        <div className="report-card report-small-card">

          <div className="small-card-icon">
            <i className="fas fa-moon"></i>
          </div>

          <div>

            <span>
              Nuits occupées
            </span>

            <strong>
              {formatNumber(
                totalRoomNights
              )}
            </strong>

            <small>
              nuits enregistrées
            </small>

          </div>

        </div>

        {/* Revenu moyen */}
        <div className="report-card report-small-card">

          <div className="small-card-icon">
            <i className="fas fa-coins"></i>
          </div>

          <div>

            <span>
              Revenu moyen / réservation
            </span>

            <strong>
              {formatCurrency(
                statistics.reservations
                  ? Math.round(
                      statistics.revenue /
                        statistics.reservations
                    )
                  : 0
              )}
            </strong>

            <small>
              estimation
            </small>

          </div>

        </div>

      </div>

      {/* =====================================================
          NOTE DÉMONSTRATION
      ====================================================== */}

      <div className="report-demo-note">

        <i className="fas fa-info-circle"></i>

        <div>

          <strong>
            Mode démonstration
          </strong>

          <p>
            Les données affichées dans cette
            page sont fictives et servent
            uniquement à présenter
            l'interface du système. Aucune
            donnée réelle ou transaction
            financière n'est effectuée.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Reports;