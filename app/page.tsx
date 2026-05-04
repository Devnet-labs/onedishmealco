import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Process from "@/components/Process";
import WhatsAppOptIn from "@/components/WhatsAppOptIn";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Process />
        <WhatsAppOptIn />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
