import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">

        {/* LEWA STRONA */}
        <div className="hero-text">
          <span className="hero-badge">Nowości 2026</span>

          <h1>
            Najnowsze smartfony <br />
            i akcesoria premium
          </h1>

          <p>
            Odkryj sprawdzone modele, szybkie wysyłki
            i konkurencyjne ceny.
          </p>

          <div className="hero-buttons">
            <Link href="/sklep" className="primary-btn">
              Zobacz ofertę
            </Link>

            <Link href="/sklep?promo=true" className="secondary-btn">
              Promocje
            </Link>
          </div>
        </div>

        {/* PRAWA STRONA */}
        <div className="hero-image">
          <Image
            src="/hero-iphone.png"
            alt="Smartfon premium"
            width={500}
            height={600}
            priority
          />
        </div>

      </div>
    </section>
  );
}