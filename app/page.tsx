import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import Yumyoo from "@/components/sections/Yumyoo";
import Hearly from "@/components/sections/Hearly";
import Learning from "@/components/sections/Learning";
import Swift from "@/components/sections/Swift";
import Reflection from "@/components/sections/Reflection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Cursor />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Journey />
        <Yumyoo />
        <Hearly />
        <Learning />
        <Swift />
        <Reflection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
