import Header from "../components/Header";
import Hero from "../components/Hero";
import NowShowing from "../components/NowShowing";
import Footer from "../components/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <NowShowing />
      {/* Add ComingSoon, Showtimes, Promotions here */}
      <Footer />
    </>
  );
}