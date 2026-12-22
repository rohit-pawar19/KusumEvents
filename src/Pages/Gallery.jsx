import { Link } from 'react-router-dom'
import galleryWedding from "../assets/gallery1.png"
import galleryWedding2 from "../assets/gallery2.png"
import galleryWedding3 from "../assets/gallery3.png"
import galleryWedding4 from "../assets/gallery4.png"
import galleryWedding5 from "../assets/gallery5.png"
import galleryWedding6 from "../assets/gallery6.png"
function Gallery() {
  const galleryImages=[
    {
    id: "01",
    title: "The Royal Wedding",
    category: "Wedding Celebration",
    image: galleryWedding,
    size: "row-span-2",
  },
  {
    id: "02",
    title: "Beautiful Beginnings",
    category: "Wedding Ceremony",
    image: galleryWedding2,
    size: "",
  },
  {
    id: "03",
    title: "A Golden Affair",
    category: "Wedding Decoration",
    image: galleryWedding3,
    size: "",
  },
  {
    id: "04",
    title: "Forever Together",
    category: "Couple Moments",
    image: galleryWedding4,
    size: "row-span-2",
  },
  {
    id: "05",
    title: "Dreamy Details",
    category: "Floral Decoration",
    image: galleryWedding5,
    size: "",
  },
  {
    id: "06",
    title: "Timeless Memories",
    category: "Wedding Photography",
    image: galleryWedding6,
    size: "",
  },
];

  return (
    <section className="bg-[#FAF5E9] py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto text-center mb-16">

        <p className="text-[#AD9256] uppercase tracking-[5px] text-xs mb-5">
          Moments To Remember
        </p>
         <h2 className="font-serif text-4xl md:text-6xl text-[#641C23]">
          A Glimpse of Elegance
        </h2>

        <div className="w-20 h-[2px] bg-[#AD9256] mx-auto my-7"></div>
        <p className="max-w-xl mx-auto text-[#756A5E] leading-7">
          Every celebration has a story. Explore the beautiful
          moments, details and emotions that make every wedding
          unforgettable.
        </p>

      </div>
      <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[250px] gap-5'>
        {galleryImages.map((item) => (
          <div
            key={item.id}
            className={`group relative overflow-hidden ${item.size}`}
          >
           <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover
              transition-transform duration-1000
              group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t
              from-[#351014]/90 via-[#351014]/10 to-transparent
              opacity-70 group-hover:opacity-100
              transition-opacity duration-500">
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6
              translate-y-4 group-hover:translate-y-0
              transition-transform duration-500">

              <span className="text-[#D7BB7A] text-xs tracking-[3px]">
                {item.id} / 06
              </span>

              <h3 className="font-serif text-2xl text-white mt-2">
                {item.title}
              </h3>

              <p className="text-white/70 text-xs tracking-widest mt-2 uppercase">
                {item.category}
              </p>

              <div className="w-0 group-hover:w-14 h-[1px]
                bg-[#D7BB7A] mt-4 transition-all duration-500">
              </div>

            </div>

          </div>
        ))}
      </div>
          <div className="text-center mt-14">

        <Link
          to="/gallery"
          className="inline-block border border-[#641C23]
          text-[#641C23] px-10 py-4 text-xs tracking-[3px]
          uppercase transition-all duration-300
          hover:bg-[#641C23] hover:text-[#FAF5E9]"
        >
          View Full Gallery
        </Link>

      </div>
    </section>
  )
}

export default Gallery
