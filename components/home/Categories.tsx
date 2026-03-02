import Link from "next/link"
import Image from "next/image"

export default function Categories() {
  return (
    <section className="categories section">
      <div className="container">

        <h2>Wybierz kategorię</h2>

        <div className="categories-grid">

          {/* SMARTFONY */}
          <Link href="/sklep?category=smartfony" className="category-card">
            <div className="category-image">
              <Image
                src="/phone.png"
                alt="Smartfony"
                width={100}
                height={150}
              />
            </div>
            <div className="category-overlay">
              <h3>Smartfony</h3>
            </div>
          </Link>

          {/* AKCESORIA */}
          <Link href="/sklep?category=akcesoria" className="category-card">
            <div className="category-image">
              <Image
                src="/accesories.png"
                alt="Akcesoria"
                width={50}
                height={100}
              />
            </div>
            <div className="category-overlay">
              <h3>Akcesoria</h3>
            </div>
          </Link>

        </div>
      </div>
    </section>
  )
}