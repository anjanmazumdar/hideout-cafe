import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Reservation from "@/components/Reservation";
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

        {/* Online Delivery Section */}
        <section className="delivery">
          <div className="container">
            <h2>Order Online</h2>

            <p>
              Craving your favorite dishes from{" "}
              <strong>The HideOut Café</strong>? Enjoy delicious food from the
              comfort of your home. Order quickly and securely through{" "}
              <strong>Swiggy</strong> or <strong>Zomato</strong>.
            </p>

            <div className="delivery-apps">
              <a
                href="https://www.swiggy.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="delivery-card"
              >
                🛵 Swiggy
              </a>

              <a
                href="https://www.zomato.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="delivery-card"
              >
                🍽️ Zomato
              </a>
            </div>

            <p className="delivery-note">
              Fast Delivery • Freshly Prepared • Secure Online Ordering
            </p>
          </div>
        </section>

        <Gallery />

        <Reviews />

        <Reservation />

        <Contact />
      </main>

      <Footer />
    </>
  );
}