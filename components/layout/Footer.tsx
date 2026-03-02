import Link from "next/link"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div>
          <h4>Sklep</h4>
          <Link href="#">Smartfony</Link>
          <Link href="#">Akcesoria</Link>
          <Link href="#">Promocje</Link>
        </div>

        <div>
          <h4>Informacje</h4>
          <Link href="#">O nas</Link>
          <Link href="#">Regulamin</Link>
          <Link href="#">Polityka prywatności</Link>
        </div>

        <div>
          <h4>Kontakt</h4>
          <p>+48 000 000 000</p>
          <p>kontakt@lapstart.pl</p>
          <p>ul. Przykładowa 10, Warszawa</p>
        </div>

        <div>
          <h4>Social</h4>
          <Link href="#">Facebook</Link>
          <Link href="#">Instagram</Link>
          <Link href="#">TikTok</Link>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} LapStart. Wszelkie prawa zastrzeżone.
      </div>
    </footer>
  )
}