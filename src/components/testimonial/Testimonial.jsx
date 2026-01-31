import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import TestimonialTemplate from "./TestimonialTemplate";
import "./testimonial.css";

const testimonialData = [
  {
    message:
      "Hunain's SEO expertise completely turned our business around. We saw a 200% increase in organic traffic within just a few months.",
    quote: `The detailed audit and strategic implementation were game-changers. We are now ranking on the first page for our competitive keywords. Highly recommended for anyone looking to grow online.`,
    name: "Sarah Jenkins",
    designation: "Marketing Director, TechFlow",
  },
  {
    message:
      "The new website is faster, looks amazing, and has significantly improved our conversion rates.",
    quote: `Hunain listened to our needs and delivered a website that perfectly represents our brand. The performance optimization he did has made the site lightning fast.`,
    name: "Ali Raza",
    designation: "CEO, Creative Solutions",
  },
  {
    message:
      "A true professional who delivers results. The technical SEO audit revealed issues we didn't even know existed.",
    quote: `Working with Hunain was effortless. He is knowledgeable, improved our site health, and fixed critical errors that were holding us back.`,
    name: "Michael Chen",
    designation: "Founder, StartUp Hub",
  },
];

const Testimonial = () => {
  return (
    <div className="flex mx-auto justify-center px-2 max-w-218 pb-10 md:pb-25">
      <div className="w-full h-full cursor-grab">
        <p className="section-title mb-6 text-center">Testimonial</p>
        <Swiper
          id="testimonialSwiper"
          spaceBetween={30}
          navigation={false}
          pagination={{
            clickable: true,
          }}
          modules={[EffectFade, Navigation, Pagination]}
        >
          {testimonialData.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <TestimonialTemplate testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonial;
