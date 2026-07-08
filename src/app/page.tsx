import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import ScrollShowcase from "@/components/sections/ScrollShowcase";
import BestPizza from "@/components/sections/BestPizza";
import BehindSlice from "@/components/sections/BehindSlice";
import Ingredients from "@/components/sections/Ingredients";
import Featured from "@/components/sections/Featured";
import MenuExplore from "@/components/sections/MenuExplore";
import Approach from "@/components/sections/Approach";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import CtaFinal from "@/components/sections/CtaFinal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ScrollShowcase />
        <BestPizza />
        <BehindSlice />
        <Ingredients />
        <Featured />
        <MenuExplore />
        <Approach />
        <Testimonials />
        <Blog />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
