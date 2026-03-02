import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faTruck, faShieldAlt, faCreditCard, faHeadset } from "@fortawesome/free-solid-svg-icons"

export default function WhyTrust() {
  return (
    <section className="why section">
      <div className="container">
        <h2>Dlaczego warto nam zaufać?</h2>

        <div className="why-grid">

          <div className="why-item">
            <FontAwesomeIcon icon={faTruck} className="why-icon" />
            <h3>Darmowa dostawa</h3>
            <p>Przy zamówieniach powyżej 800 zł</p>
          </div>

          <div className="why-item">
            <FontAwesomeIcon icon={faShieldAlt} className="why-icon" />
            <h3>Gwarancja jakości</h3>
            <p>Wyłącznie sprawdzone produkty</p>
          </div>

          <div className="why-item">
            <FontAwesomeIcon icon={faCreditCard} className="why-icon" />
            <h3>Bezpieczne płatności</h3>
            <p>Szyfrowane i szybkie transakcje</p>
          </div>

          <div className="why-item">
            <FontAwesomeIcon icon={faHeadset} className="why-icon" />
            <h3>Wsparcie 24/7</h3>
            <p>Pomoc techniczna zawsze dostępna</p>
          </div>

        </div>
      </div>
    </section>
  )
}