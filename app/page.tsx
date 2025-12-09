import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProductsSection from "@/components/ProductsSection";
import Image from "next/image";

export default function Home() {
  return (

    <div className="bg-gradient-to-b from-yellow-400 via-orange-500 to-yellow-600 min-h-screen">

      <Navbar/>
      <Hero/>
      <ProductsSection/>
      <Footer/>

    </div>
    
  );
}
