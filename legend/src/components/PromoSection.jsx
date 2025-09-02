import Slider from "react-slick";
import promo1 from "../assets/images/promo1.jpeg"; 
import promo2 from "../assets/images/promo2.jpeg";

export default function PromoSection() {
  const promos = [
    { id: 1, img: promo1, title: "Chocolate Popcorn Combo", desc: "Try our new Chocolate Popcorn. Each piece is coated with rich chocolate for a crunchy and sweet experience.", button: "Learn More" },
    { id: 2, img: promo2, title: "Weekend Special", desc: "Get special deals for the weekend with discounted tickets and snacks.", button: "Learn More" },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12" id="promos">
      <h2 className="text-2xl font-bold mb-6 text-white">What's new?</h2>
      <Slider {...settings}>
        {promos.map(p => (
          <div key={p.id} className="relative rounded-xl overflow-hidden">
            <img src={p.img} alt={p.title} className="w-full h-64 md:h-96 object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 via-red-900/40 to-transparent p-6 flex flex-col justify-center md:justify-end md:items-start">
              <h3 className="text-white text-2xl font-bold">{p.title}</h3>
              <p className="text-white mt-2 hidden md:block max-w-md">{p.desc}</p>
              <button className="mt-4 bg-white text-red-700 font-semibold px-4 py-2 rounded">{p.button}</button>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
