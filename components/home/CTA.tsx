import Link from "next/link"

export default function CTA() {
  return (
    <section className="cta">
      <div className="container cta-box">
        <h2>Gotowy na zmianę telefonu?</h2>
        <Link href="/sklep" className="cta-button">
          Sprawdź wszystkie modele
        </Link>
      </div>
    </section>
  )
}