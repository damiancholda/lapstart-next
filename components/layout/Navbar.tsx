"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShoppingCart, faUser } from '@fortawesome/free-solid-svg-icons'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container navbar-inner">

        <Link href="/" className="logo">
          LAPSTART
        </Link>

        <nav className="nav-desktop">
          <Link href="/sklep">Sklep</Link>
          <Link href="#">Smartfony</Link>
          <Link href="#">Akcesoria</Link>
          <Link href="#">Kontakt</Link>
        </nav>

        <div className="nav-actions">
          <button className="icon-btn">
            <FontAwesomeIcon icon={faShoppingCart} />
          </button>

          <button className="icon-btn">
            <FontAwesomeIcon icon={faUser} />
          </button>

          <button
            className={`burger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        {/* MOBILE MENU */}
      </div>
      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <Link href="#" onClick={() => setMenuOpen(false)}>Sklep</Link>
        <Link href="#" onClick={() => setMenuOpen(false)}>Smartfony</Link>
        <Link href="#" onClick={() => setMenuOpen(false)}>Akcesoria</Link>
        <Link href="#" onClick={() => setMenuOpen(false)}>Kontakt</Link>
      </div>
    </header>
  )
}