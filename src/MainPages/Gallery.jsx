
import { useState } from "react";
import galleryWedding from "../assets/gallery1.png"
import galleryWedding2 from "../assets/gallery2.png"
import galleryWedding3 from "../assets/gallery3.png"
import galleryWedding4 from "../assets/gallery4.png"
import galleryWedding5 from "../assets/gallery5.png"
import galleryWedding6 from "../assets/gallery6.png"
import galleryWedding7 from "../assets/gallery7.png"
import galleryWedding8 from "../assets/gallery8.png"
import galleryWedding9 from "../assets/gallery9.png"
import galleryWedding10 from "../assets/gallery10.png"
import galleryWedding11 from "../assets/gallery11.png"
import galleryWedding12 from "../assets/gallery12.png"
import corporateEvent1 from "../assets/corporate-event-1.png"
import corporateEvent2 from "../assets/corporate-event-2.webp"
import corporateEvent3 from "../assets/corporate-event-3.png"
import corporateEvent4 from "../assets/corporate-event-4.webp"
import corporateEvent5 from "../assets/corporate-event-5.png"
import corporateEvent6 from "../assets/corporate-event-6.webp"
import corporateEvent7 from "../assets/corporate-event-7.png"
import corporateEvent8 from "../assets/corporate-event-8.png"
import galleryBanner from "../assets/gallery-banner.png"

const galleryImages = [
 {
     id: "01",
     title: "The Royal Wedding",
     category: "Wedding",
     image: galleryWedding,
     size: "row-span-2",
   },
   {
     id: "02",
     title: "Beautiful Beginnings",
     category: "Wedding",
     image: galleryWedding2,
     size: "",
   },
   {
     id: "03",
     title: "A Golden Affair",
     category: "Decoration",
     image: galleryWedding3,
     size: "",
   },
   {
     id: "04",
     title: "Forever Together",
     category: "Bridal",
     image: galleryWedding4,
     size: "row-span-2",
   },
   {
     id: "05",
     title: "Dreamy Details",
     category:  "Decoration",
     image: galleryWedding5,
     size: "",
   },
   {
     id: "06",
     title: "Timeless Memories",
     category: "Photography",
     image: galleryWedding6,
     size: "",
   },
  {
    id: 7,
    image:  galleryWedding7,
    title: "Wedding",
    category: "Photography",
  },
  {
    id: 8,
    image: galleryWedding8,
    title: "Wedding Moments",
    category:"Photography",
  },
  {
    id: 9,
    image: galleryWedding9,
    title: "Grand Reception",
    category: "Bridal",
  },
  {
    id: 10,
    image: galleryWedding10,
    title: "Candid Memories",
    category: "Photography",
  },
  {
    id: 11,
    image:  galleryWedding11,
    title: "Wedding Celebration",
    category: "Wedding",
  },
  {
    id: 12,
    image:  galleryWedding12,
    title: "Beautiful Mandap",
    category: "Decoration",
  },
  {
    id: "13",
    title: "Corporate Event 1",
    category: "Corporate",
    image: corporateEvent1,
  },
  {
    id: "14",
    title: "Corporate Event 2",
    category: "Corporate",
    image: corporateEvent2,
  },
  {
    id: "15",
    title: "Corporate Event 3",
    category: "Corporate",
    image: corporateEvent3,
  },
  {
    id: "16",
    title: "Corporate Event 4",
    category: "Corporate",
    image: corporateEvent4,
  },
  {
    id: "17",
    title: "Corporate Event 5",
    category: "Corporate",
    image: corporateEvent5,
  },
  {
    id: "18",
    title: "Corporate Event 6",
    category: "Corporate",
    image: corporateEvent6,
  },
  {
    id: "19",
    title: "Corporate Event 7",
    category: "Corporate",
    image: corporateEvent7,
  },
  {
    id: "20",
    title: "Corporate Event 8",
    category: "Corporate",
    image: corporateEvent8,
  },
];

const categories = [
  "All",
  "Wedding",
  "Decoration",
  "Bridal",
  "Photography",
  "Corporate",
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  const showNext = () => {
    const currentIndex = filteredImages.findIndex(
      (item) => item.id === selectedImage.id
    );

    const nextIndex = (currentIndex + 1) % filteredImages.length;

    setSelectedImage(filteredImages[nextIndex]);
  };

  const showPrevious = () => {
    const currentIndex = filteredImages.findIndex(
      (item) => item.id === selectedImage.id
    );

    const previousIndex =
      (currentIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  };

  return (
    <main className="bg-[#FAF5E9]">

      {/* Hero Section */}
      <section className="relative h-[480px] flex items-center justify-center">

        <img
          src={galleryBanner}
          alt="Wedding gallery"
          className="absolute inset-0 w-full h-full object-cover"
        />
         <div className="absolute inset-0 bg-[#351014]/70"></div>

        <div className="relative text-center px-6">

          <p className="text-[#D7BB7A] uppercase tracking-[5px] text-xs mb-6">
            Our Beautiful Collection
          </p>

          <h1 className="font-serif text-5xl md:text-7xl text-white">
            Wedding Gallery
          </h1>

          <div className="w-20 h-[2px] bg-[#D7BB7A] mx-auto my-7"></div>

          <p className="text-white/80 text-xs tracking-[3px]">
            EVERY PICTURE TELLS A STORY
          </p>

        </div>

       

      </section>

      {/* Introduction */}
      <section className="text-center py-20 px-6">

        <p className="text-[#AD9256] uppercase tracking-[5px] text-xs mb-5">
          Moments That Matter
        </p>

        <h2 className="font-serif text-4xl md:text-6xl text-[#641C23]">
          A World of Beautiful Memories
        </h2>

        <div className="w-20 h-[2px] bg-[#AD9256] mx-auto my-7"></div>

        <p className="text-[#756A5E] max-w-2xl mx-auto leading-8">
          Explore our collection of beautiful celebrations,
          wedding decorations, bridal moments and timeless
          photographs that capture the magic of every occasion.
        </p>

      </section>

      {/* Category Filters */}
      <section className="px-6 pb-12">

        <div className="flex flex-wrap justify-center gap-3">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 text-xs uppercase tracking-[2px]
                border transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#641C23] border-[#641C23] text-[#FAF5E9]"
                    : "border-[#AD9256]/50 text-[#641C23] hover:bg-[#641C23] hover:text-white"
                }`}
            >
              {category}
            </button>

          ))}

        </div>

      </section>

      {/* Gallery Grid */}
      <section className="px-6 md:px-16 pb-24">

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredImages.map((item) => (

            <button
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="relative group h-[350px] overflow-hidden text-left"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover
                transition-transform duration-700
                group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t
                from-[#351014]/80 via-transparent to-transparent
                opacity-70 group-hover:opacity-100 transition-all">
              </div>

              <div className="absolute bottom-0 left-0 p-7">

                <p className="text-[#D7BB7A] text-xs uppercase tracking-[3px]">
                  {item.category}
                </p>

                <h3 className="font-serif text-2xl text-white mt-2">
                  {item.title}
                </h3>

                <p className="text-white/70 text-xs mt-3
                  tracking-widest uppercase">
                  View Photograph ↗
                </p>

              </div>

            </button>

          ))}

        </div>

      </section>

      {/* Lightbox */}
      {selectedImage && (

        <div
          className="fixed inset-0 z-[100] bg-black/95
          flex items-center justify-center p-5"
          onClick={() => setSelectedImage(null)}
        >

          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-7 text-white text-4xl"
            aria-label="Close image"
          >
            ×
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            className="absolute left-3 md:left-10 text-white text-4xl"
            aria-label="Previous image"
          >
            ‹
          </button>

          <div
            className="max-w-5xl w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[75vh] w-full object-contain"
            />

            <h3 className="font-serif text-3xl text-white mt-5">
              {selectedImage.title}
            </h3>

            <p className="text-[#D7BB7A] uppercase tracking-[3px] text-xs mt-3">
              {selectedImage.category}
            </p>

          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 md:right-10 text-white text-4xl"
            aria-label="Next image"
          >
            ›
          </button>

        </div>

      )}

    </main>
  );
};

export default Gallery;
