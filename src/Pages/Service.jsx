import { Link } from 'react-router-dom';
import serviceWedding from "../assets/service-wedding.png";
import serviceDecoration from "../assets/service-weeding2.png";
import servicePhotography from "../assets/service-wedding3.png";
import serviceManagement from "../assets/service-wedding4.png";

function Service() {

  const services = [
    {
      number: "01",
      title: "Wedding Planning",
      description:
        "Thoughtfully planned celebrations where every detail comes together beautifully.",
      image: serviceWedding,
    },
    {
      number: "02",
      title: "Wedding Decoration",
      description:
        "Beautiful spaces transformed into magical settings for your special day.",
      image: serviceDecoration,
    },
    {
      number: "03",
      title: "Photography",
      description:
        "Capturing genuine emotions and unforgettable moments through timeless frames.",
      image: servicePhotography,
    },
    {
      number: "04",
      title: "Event Management",
      description:
        "Seamless celebrations with thoughtful coordination and flawless execution.",
      image: serviceManagement,
    },
  ];

  return (
    <section className="bg-[#F5EEDF] py-24 px-6 md:px-16">

      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-16">

        <p className="text-[#AD9256] uppercase tracking-[5px] text-xs mb-5">
          What We Create
        </p>

        <h2 className="font-serif text-4xl md:text-6xl text-[#641C23]">
          Our Signature Services
        </h2>

        <div className="w-20 h-[2px] bg-[#AD9256] mx-auto my-7"></div>

        <p className="text-[#756A5E] leading-7">
          From the first inspiration to the final celebration,
          we bring your dream wedding to life with elegance,
          creativity and attention to every detail.
        </p>

      </div>
       <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

        {
          services.map((service)=>(
            <div key={service.number}  className="group bg-[#FAF5E9] overflow-hiddentransition-all duration-500 hover:-translate-y-3 hover:shadow-[0_15px_35px_rgba(100,28,35,0.12)]">
              <div className='relative h-[320px] overflow-hidden'>
                <img src={service.image} alt={service.description} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
                 <div className="absolute inset-0 bg-gradient-to-t from-[#641C23]/70 via-transparent to-transparent"></div>
                  <span className="absolute top-5 left-5 text-white text-sm tracking-widest">
                    {service.number}
                  </span>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-2xl text-[#641C23] group-hover:text-[#AD9256] transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-sm text-[#756A5E] leading-7 mt-4">
                  {service.description}
                </p>
                <div className="w-12 h-[1px] bg-[#AD9256] mt-6 transition-all duration-500 group-hover:w-full">
                </div>
              </div>

            </div>
          ))
        }
       </div>
       <div className="text-center mt-14">
        <Link to="/service"className="inline-block border border-[#641C23] text-[#641C23] px-10 py-4 text-xs tracking-[3px] uppercase transition-all duration-300 hover:bg-[#641C23] hover:text-[#FAF5E9]"
        >
          Explore All Services
        </Link>
      </div>



    </section>

  )
}

export default Service
