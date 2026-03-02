import Hero from "@/components/home/Hero"
import Categories from "@/components/home/Categories"
import Bestsellers from "@/components/home/Bestsellers"
import WhyTrust from "@/components/home/WhyTrust"
import CTA from "@/components/home/CTA"


export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Bestsellers />
      <WhyTrust />
      <CTA />
    </>
  )
}