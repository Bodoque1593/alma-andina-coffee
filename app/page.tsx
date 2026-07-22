import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import LuxuryHero from "../components/LuxuryHero";
import CollectionsSection from "../components/CollectionsSection";
import BussinessSection from "../components/BussinessSection"; // Con doble 's' como tu archivo
import Process from "../components/Process";
import FeaturedProducts from "../components/FeaturedProducts";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <TopBar />
      <Navbar />
      
      <LuxuryHero />
      
      {/* Si estos archivos no existen todavía, coméntalos con // */}
      <FeaturedProducts />
      
      <CollectionsSection />
      
      <Process />
      
      <BussinessSection />
      
      <Footer />
    </main>
  );
}