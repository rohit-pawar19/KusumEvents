import weeding2 from "../assets/weeding2.png"
import { Link } from 'react-router-dom'
function About() {
  return (
   <section className="bg-[#FAF5E9] py-24 px-6 md:px-16">
      <div  className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div className="relative">
          <img src={weeding2} alt=""  className="w-full h-[520px] object-cover rounded-sm" />
           <div className="absolute -bottom-6 -right-5 bg-[#641C23] text-[#FAF5E9] p-7 md:p-9">
            <p className="font-serif text-4xl">10+</p>
            <p className="text-xs tracking-[3px] mt-2 uppercase">
              Years of Excellence
            </p>
          </div>
        </div>
        <div className="md:pl-8">
          <p className="text-[#AD9256] uppercase tracking-[5px] text-sm mb-5">
            Welcome to Kusum
          </p>

          <h2 className="font-serif text-4xl md:text-6xl text-[#641C23] leading-tight">
            Creating Memories
            <span className="block italic text-[#AD9256]">
              That Last Forever
            </span>
          </h2>

          <div className="w-20 h-[2px] bg-[#AD9256] my-8"></div>

          <p className="text-[#6B6258] leading-8 text-base">
            Every wedding tells a beautiful story. At Kusum, we believe
            in turning your dreams into unforgettable celebrations.
            From thoughtful planning to beautiful details, we bring
            elegance, creativity and perfection to every occasion.
          </p>

          <p className="text-[#6B6258] leading-8 mt-5">
            Our passion is to make every celebration personal,
            meaningful and truly memorable.
          </p>

          <Link
            to="/about"
            className="inline-block mt-9 border border-[#641C23] text-[#641C23] px-9 py-4 uppercase tracking-[3px] text-xs hover:bg-[#641C23] hover:text-[#FAF5E9] transition-all duration-300"
          >
            Discover Our Story
          </Link>
        </div>

      </div>

      
   </section>
  )
}

export default About
