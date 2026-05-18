import Nav from "../components/web/Nav";
import Hero from "@/components/web/hero/HeroSection";
import Services from "@/components/web/services/ServicesSection";
import Price from "@/components/web/pricing/PricingSection";
import Faq from "@/components/web/faq/FAQSection";
import About from "@/components/web/about/AboutSection";
import Contact from "@/components/web/contact/ContactSection";
import Footer from "@/components/web/footer/Footer";

export default function UsersPage() {
  return (
    <>
      {/* Navbar */}
      <Nav />

      {/* Page Content */}
      <main className="scroll-smooth">

        {/* Hero Section */}
        <section id="home">
          <Hero />
        </section>

        {/* Services Section */}
        <section id="services">
          <Services />
        </section>

        {/* Pricing Section */}
        <section id="booking">
          <Price />
        </section>

        {/* FAQ Section */}
        <section id="faq">
          <Faq />
        </section>

        {/* About Section */}
        <section id="about">
          <About />
        </section>

        {/* Contact Section */}
        <section id="contact">
          <Contact />
        </section>

        {/* Footer */}
        <Footer />

      </main>
    </>
  );
}