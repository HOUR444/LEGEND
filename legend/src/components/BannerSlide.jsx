import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function BannerSlider() {
  const banners = [
    "/banner1.jpg",
    "/banner2.jpg",
    "/banner3.jpg"
  ];

  return (
    <Swiper autoplay={{ delay: 3000 }} loop className="mt-16">
      {banners.map((banner, idx) => (
        <SwiperSlide key={idx}>
          <img src={banner} alt={`Banner ${idx}`} className="w-full h-[400px] object-cover" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
