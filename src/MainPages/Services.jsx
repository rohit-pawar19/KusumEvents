
import { Link } from "react-router-dom";
import serviceWedding from "../assets/service-wedding.png";
import serviceDecoration from "../assets/service-weeding2.png";
import servicePhotography from "../assets/service-wedding3.png";
import serviceManagement from "../assets/service-wedding4.png";
import serviceCorporate from "../assets/corporate-events.png";
import serviceHaldi from "../assets/service-haldi.png";
import serviceDestination from "../assets/service-destination.png";
import serviceEntertainment from "../assets/service-entertainment.png";
import servicesBanner from "../assets/weeding1.png";




const services = [
  {
    number: "01",
    title: "Wedding Planning",
    subtitle: "Every Detail, Thoughtfully Planned",
    description:
      "From the first conversation to the final celebration, we help bring your wedding vision to life. Every detail is thoughtfully coordinated to create a seamless and memorable experience.",
    image: serviceWedding,
    features: [
      "Wedding concept and planning",
      "Venue selection assistance",
      "Timeline and event coordination",
      "Guest management",
    ],
  },
  {
    number: "02",
    title: "Wedding Decoration",
    subtitle: "Spaces That Tell Beautiful Stories",
    description:
      "Transform your wedding venue into a beautiful setting with carefully selected colours, flowers, lighting and decorative details that reflect your personal style.",
    image: serviceDecoration,
    features: [
      "Mandap and stage decoration",
      "Floral arrangements",
      "Wedding entrance decoration",
      "Lighting and venue styling",
    ],
  },
  {
    number: "03",
    title: "Photography & Videography",
    subtitle: "Memories Preserved Forever",
    description:
      "Every smile, emotion and special moment deserves to be remembered. Capture your wedding journey through beautiful photographs and cinematic films.",
    image: servicePhotography,
    features: [
      "Wedding photography",
      "Candid photography",
      "Pre-wedding shoots",
      "Cinematic wedding films",
    ],
  },
  {
    number: "04",
    title: "Event Management",
    subtitle: "Beautifully Managed Celebrations",
    description:
      "From intimate gatherings to grand celebrations, we coordinate the important details to ensure your events run smoothly and beautifully.",
    image: serviceManagement,
    features: [
      "Wedding event coordination",
      "Guest hospitality",
      "Vendor coordination",
      "On-site event management",
    ],
  },

{
  number: "05",
  title: "Mehendi & Haldi Ceremony",
  subtitle: "Celebrating Beautiful Traditions",
  description:
    "Make your pre-wedding celebrations memorable with vibrant themes, beautiful floral arrangements and thoughtfully designed traditional setups for your Mehendi and Haldi ceremonies.",
  image: serviceHaldi,
  features: [
    "Mehendi ceremony decoration",
    "Haldi ceremony setup",
    "Floral and traditional decor",
    "Themed photo backdrops",
  ],
},
{
  number: "06",
  title: "Destination Weddings",
  subtitle: "Celebrate Love At Extraordinary Locations",
  description:
    "Turn your dream destination wedding into reality. From beautiful venues to guest experiences, we help coordinate celebrations in stunning locations.",
  image: serviceDestination,
  features: [
    "Destination venue coordination",
    "Travel and accommodation assistance",
    "Wedding event planning",
    "Guest hospitality management",
  ],
},
{
  number: "07",
  title: "Corporate Events",
  subtitle: "Professional Events, Thoughtfully Delivered",
  description:
    "Create polished, memorable experiences for your team, clients and partners. We coordinate corporate gatherings from planning through on-site delivery, with every detail aligned to your goals.",
  image: serviceCorporate,
  features: [
    "Conferences and seminars",
    "Product launches and corporate celebrations",
    "Venue, vendor and guest coordination",
    "On-site event management",
  ],
},
{
  number: "08",
  title: "Wedding Entertainment",
  subtitle: "Making Every Celebration Come Alive",
  description:
    "Add energy and excitement to your wedding celebrations with entertainment experiences that bring family and friends together.",
  image: serviceEntertainment,
  features: [
    "Live music and DJs",
    "Dance performances",
    "Wedding couple entries",
    "Entertainment coordination",
  ],
},

];

const Services = () => {
  return (
    <main className="bg-[#FAF5E9]">

      {/* Hero Banner */}
      <section className="relative h-[500px] flex items-center justify-center">

        <img
          src={servicesBanner}
          alt="Luxury wedding venue"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#351014]/70"></div>

        <div className="relative text-center px-6">

          <p className="text-[#D7BB7A] uppercase tracking-[5px] text-xs mb-6">
            Thoughtfully Curated For You
          </p>

          <h1 className="font-serif text-5xl md:text-7xl text-white">
            Our Services
          </h1>

          <div className="w-20 h-[2px] bg-[#D7BB7A] mx-auto my-7"></div>

          <p className="text-white/80 text-sm tracking-widest">
            CREATING CELEBRATIONS THAT LAST FOREVER
          </p>

        </div>

      </section>

      {/* Introduction */}
      <section className="py-24 px-6 text-center">

        <div className="max-w-3xl mx-auto">

          <p className="text-[#AD9256] uppercase tracking-[5px] text-xs mb-5">
            What We Offer
          </p>

          <h2 className="font-serif text-4xl md:text-6xl text-[#641C23] leading-tight">
            Everything You Need
            <span className="block italic text-[#AD9256]">
              For Your Perfect Day
            </span>
          </h2>

          <div className="w-20 h-[2px] bg-[#AD9256] mx-auto my-8"></div>

          <p className="text-[#756A5E] leading-8">
            We bring together creativity, thoughtful planning
            and beautiful execution to make your special
            occasions truly unforgettable.
          </p>

        </div>

      </section>

      {/* Individual Services */}
      <section className="px-6 md:px-16 pb-24">

        <div className="max-w-7xl mx-auto space-y-24">

          {services.map((service, index) => (

            <div
              key={service.number}
              className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center`}
            >

              {/* Image */}
              <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="relative overflow-hidden group">

                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[420px] object-cover
                    transition-transform duration-700
                    group-hover:scale-105"
                  />

                  <div className="absolute top-5 left-5
                    bg-[#641C23] text-[#FAF5E9]
                    px-5 py-3 font-serif text-xl">
                    {service.number}
                  </div>

                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>

                <p className="text-[#AD9256] uppercase
                  tracking-[4px] text-xs mb-5">
                  {service.subtitle}
                </p>

                <h3 className="font-serif text-4xl md:text-5xl
                  text-[#641C23] leading-tight">
                  {service.title}
                </h3>

                <div className="w-16 h-[2px] bg-[#AD9256] my-7"></div>

                <p className="text-[#756A5E] leading-8">
                  {service.description}
                </p>

                <div className="mt-7 space-y-4">

                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-4">

                      <span className="text-[#AD9256]">✦</span>

                      <p className="text-[#641C23] text-sm tracking-wide">
                        {feature}
                      </p>

                    </div>
                  ))}

                </div>

                <Link
                  to="/contact"
                  className="inline-block mt-9 border border-[#641C23]
                  text-[#641C23] px-8 py-4 text-xs
                  tracking-[3px] uppercase
                  hover:bg-[#641C23] hover:text-[#FAF5E9]
                  transition-all duration-300"
                >
                  Enquire Now →
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Closing CTA */}
      <section className="bg-[#641C23] py-24 px-6 text-center">

        <p className="text-[#D7BB7A] uppercase tracking-[5px] text-xs mb-6">
          Your Celebration Begins Here
        </p>

        <h2 className="font-serif text-4xl md:text-6xl
          text-[#FAF5E9] max-w-3xl mx-auto leading-tight">
          Let's Make Your
          <span className="block italic text-[#D7BB7A]">
            Dream Wedding A Reality.
          </span>
        </h2>

        <Link
          to="/contact"
          className="inline-block mt-10 border border-[#D7BB7A]
          text-[#FAF5E9] px-10 py-4 text-xs
          tracking-[3px] uppercase
          hover:bg-[#D7BB7A] hover:text-[#641C23]
          transition-all duration-300"
        >
          Start Your Journey
        </Link>

      </section>

    </main>
  );
};

export default Services;
