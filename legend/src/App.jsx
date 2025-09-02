import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import DateSelector from "./components/DateSelector";
import MoviesSection from "./components/MovieSection";
import PromoSection from "./components/PromoSection";
import Footer from "./components/Footer";




export default function App() {
  return (
    <div className="font-sans bg-gray-50">
      <Header />
      <HeroSlider />
      <DateSelector />
      <MoviesSection />
      <PromoSection />
      <Footer />
    </div>
  );
}
