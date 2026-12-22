
import { Link } from "react-router-dom";
import about1 from "../assets/weeding1.png"
import about2 from "../assets/weeding2.png"
import about3 from "../assets/weeding3.png"

const About = () => {
  return (
    <main className="bg-[#FAF5E9]">

      {/* Hero Banner */}
      <section className="relative h-[550px] flex items-center justify-center">

        <img
          src={about1}
          alt="Elegant wedding celebration"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#351014]/65"></div>

        <div className="relative text-center px-6">

          <p className="text-[#D7BB7A] tracking-[6px] uppercase text-xs mb-6">
            Discover Our Journey
          </p>

          <h1 className="font-serif text-5xl md:text-7xl text-white">
            About Kusum
          </h1>

          <div className="w-20 h-[2px] bg-[#D7BB7A] mx-auto my-7"></div>

          <p className="text-white/80 tracking-widest text-sm">
            WHERE DREAMS BECOME BEAUTIFUL MEMORIES
          </p>

        </div>

      </section>

      {/* Our Story */}
      <section className="py-24 px-6 md:px-16">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          <div className="relative">

            <img
              src={about2}
              alt="Traditional wedding decoration"
              className="w-full h-[520px] object-cover"
            />

            <div className="absolute -bottom-5 -right-5
              border-[8px] border-[#FAF5E9] bg-[#641C23]
              text-[#FAF5E9] p-8">
              <p className="font-serif text-4xl">K</p>
              <p className="text-xs tracking-[3px] mt-2">
                EST. 2020
              </p>
            </div>

          </div>

          <div>

            <p className="text-[#AD9256] uppercase tracking-[5px] text-xs mb-5">
              Our Story
            </p>

            <h2 className="font-serif text-4xl md:text-6xl
              text-[#641C23] leading-tight">
              More Than Events,
              <span className="block italic text-[#AD9256]">
                We Create Memories.
              </span>
            </h2>

            <div className="w-20 h-[2px] bg-[#AD9256] my-8"></div>

            <p className="text-[#756A5E] leading-8">
              At Kusum, we believe every celebration deserves
              to be extraordinary. Every wedding has its own
              personality, emotions and beautiful story.
            </p>

            <p className="text-[#756A5E] leading-8 mt-5">
              Our approach combines creativity, thoughtful
              planning and attention to detail to create
              celebrations that are elegant, meaningful
              and unforgettable.
            </p>

            <Link
              to="/contact"
              className="inline-block mt-9 bg-[#641C23]
              text-[#FAF5E9] px-9 py-4 text-xs
              tracking-[3px] uppercase hover:bg-[#AD9256]
              transition-all duration-300"
            >
              Let's Connect
            </Link>

          </div>

        </div>

      </section>

      {/* Our Philosophy */}
      <section className="bg-[#641C23] py-24 px-6 md:px-16">

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-[#D7BB7A] tracking-[5px] uppercase text-xs mb-6">
            Our Philosophy
          </p>

          <h2 className="font-serif text-4xl md:text-6xl
            text-[#FAF5E9] leading-tight">
            Every Detail Matters.
            <span className="block italic text-[#D7BB7A]">
              Every Moment Counts.
            </span>
          </h2>

          <div className="w-20 h-[1px] bg-[#D7BB7A] mx-auto my-8"></div>

          <p className="text-[#FAF5E9]/75 leading-8">
            We believe that the most beautiful celebrations
            are created when creativity meets passion.
            Our goal is to make every occasion a reflection
            of the people and stories behind it.
          </p>

        </div>

      </section>

      {/* Our Values */}
      <section className="py-24 px-6 md:px-16">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <p className="text-[#AD9256] tracking-[5px]
              uppercase text-xs mb-5">
              What Defines Us
            </p>

            <h2 className="font-serif text-4xl md:text-6xl text-[#641C23]">
              Our Core Values
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                number: "01",
                title: "Creativity",
                desc: "Unique ideas and thoughtful details that make every celebration special.",
              },
              {
                number: "02",
                title: "Excellence",
                desc: "A commitment to quality, perfection and beautiful execution.",
              },
              {
                number: "03",
                title: "Personal Touch",
                desc: "Understanding your vision and bringing your individual story to life.",
              },
            ].map((value) => (

              <div
                key={value.number}
                className="border border-[#AD9256]/40 p-10
                text-center hover:bg-[#641C23]
                group transition-all duration-500"
              >

                <p className="font-serif text-4xl text-[#AD9256]">
                  {value.number}
                </p>

                <h3 className="font-serif text-3xl
                  text-[#641C23] group-hover:text-[#FAF5E9]
                  mt-6 transition-colors">
                  {value.title}
                </h3>

                <p className="text-[#756A5E] group-hover:text-white/70
                  leading-7 mt-5 transition-colors">
                  {value.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Closing Banner */}
      <section className="relative py-28 px-6 text-center">

        <img
          src={about3}
          alt="Beautiful wedding celebration"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#351014]/75"></div>

        <div className="relative max-w-3xl mx-auto">

          <h2 className="font-serif text-4xl md:text-6xl text-white">
            Let's Create Something
            <span className="block italic text-[#D7BB7A]">
              Beautiful Together.
            </span>
          </h2>

          <Link
            to="/contact"
            className="inline-block mt-9 border border-[#D7BB7A]
            text-[#FAF5E9] px-10 py-4 uppercase
            tracking-[3px] text-xs hover:bg-[#D7BB7A]
            hover:text-[#641C23] transition-all duration-300"
          >
            Get In Touch
          </Link>

        </div>

      </section>

    </main>
  );
};

export default About;
