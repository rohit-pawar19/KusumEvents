
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Ananya & Rohan",
    location: "Pune, Maharashtra",
    review:
      "Everything was beyond our expectations. The decoration, planning and attention to detail made our wedding truly magical. We couldn't have asked for a better experience.",
    occasion: "Wedding Celebration",
  },
  {
    name: "Priya & Arjun",
    location: "Mumbai, Maharashtra",
    review:
      "From the initial planning to the final moments, everything was handled beautifully. Our wedding looked exactly like the dream we had imagined.",
    occasion: "Royal Wedding",
  },
  {
    name: "Sneha & Aditya",
    location: "Nashik, Maharashtra",
    review:
      "The creativity and dedication were exceptional. Every little detail was thoughtfully managed, allowing us to enjoy our special day without any worries.",
    occasion: "Wedding Ceremony",
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const current = testimonials[active];

  return (
    <section className="relative overflow-hidden bg-[#641C23] py-24 px-6 md:px-16">

      {/* Decorative Elements */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full border border-[#AD9256]/20" />
      <div className="absolute -bottom-40 -right-20 w-96 h-96 rounded-full border border-[#AD9256]/20" />

      <div className="relative max-w-5xl mx-auto text-center">

        <p className="text-[#D7BB7A] uppercase tracking-[5px] text-xs mb-5">
          Words From Our Couples
        </p>

        <h2 className="font-serif text-4xl md:text-6xl text-[#FAF5E9]">
          Love Stories & Memories
        </h2>

        <div className="w-20 h-[1px] bg-[#AD9256] mx-auto mt-8 mb-12" />

        {/* Quote */}
        <div className="text-[#D7BB7A] font-serif text-8xl leading-none">
          “
        </div>

        <div
          key={active}
          className="animate-[fadeIn_0.8s_ease-in-out]"
        >

          <p className="font-serif italic text-xl md:text-3xl
            leading-relaxed text-[#FAF5E9] max-w-4xl mx-auto">
            {current.review}
          </p>

          {/* Stars */}
          <div className="flex justify-center gap-2 mt-9 text-[#D7BB7A] text-xl">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>★</span>
            ))}
          </div>

          <h3 className="font-serif text-2xl text-[#FAF5E9] mt-7">
            {current.name}
          </h3>

          <p className="text-[#D7BB7A] text-xs uppercase tracking-[3px] mt-3">
            {current.location}
          </p>

          <p className="text-white/50 text-xs tracking-widest mt-2">
            {current.occasion}
          </p>

        </div>

        {/* Slider Controls */}
        <div className="flex justify-center items-center gap-5 mt-12">

          <button
            onClick={() =>
              setActive((prev) =>
                (prev - 1 + testimonials.length) % testimonials.length
              )
            }
            className="w-10 h-10 rounded-full border border-[#AD9256]
            text-[#D7BB7A] hover:bg-[#AD9256] hover:text-[#641C23]
            transition-all"
            aria-label="Previous testimonial"
          >
            ←
          </button>

          <div className="flex gap-3">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                onClick={() => setActive(index)}
                aria-label={`Show testimonial ${index + 1}`}
                className={`h-[3px] transition-all duration-300 ${
                  active === index
                    ? "w-10 bg-[#D7BB7A]"
                    : "w-5 bg-[#FAF5E9]/30"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() =>
              setActive((prev) => (prev + 1) % testimonials.length)
            }
            className="w-10 h-10 rounded-full border border-[#AD9256]
            text-[#D7BB7A] hover:bg-[#AD9256] hover:text-[#641C23]
            transition-all"
            aria-label="Next testimonial"
          >
            →
          </button>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
