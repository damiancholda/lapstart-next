import Image from "next/image"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: "5499 zł",
    image: "/hero-iphone.png",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: "4999 zł",
    image: "/hero-iphone.png",
  },
  {
    id: 3,
    name: "AirPods Pro",
    price: "1199 zł",
    image: "/hero-iphone.png",
  },
  {
    id: 4,
    name: "Powerbank 20 000mAh",
    price: "199 zł",
    image: "/hero-iphone.png",
  },
]

export default function Bestsellers() {
  return (
    <section className="bestsellers section">
      <div className="container">
        <h2>Bestsellery</h2>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <Image
                src={product.image}
                alt={product.name}
                width={120}
                height={200}
              />

              <h3>{product.name}</h3>
              <p>{product.price}</p>

              <Link href="/sklep" className="product-btn">
                Zobacz produkt
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}