import weeding1 from "../assets/weeding1.png"
import { Link } from 'react-router-dom'
import About from './About'
import Service from './Service'
import Gallery from './Gallery'
import Testimonials from './Testimonial'

function Home() {
  return (
    <div>
        <div className="hero-section">
            <img src={weeding1} alt="weeding-image" className='hero-image' />
            <div className="hero-overlay"></div>
            <div className="hero-content flex flex-col justify-center items-center text-center px-10">

                <p className="hero-subtitle">
                    KUSUM EVENT & WEDDING PLANNERS
                </p>
                <div className="flex justify-center items-center gap-3 mb-6">

                    <div className="hero-golden-line"></div>

                    <div className="hero-diamond"></div>

                    <div className="hero-golden-line"></div>

                </div>

                <h1 className="hero-title">
                    Where Dreams Become
                    <br />
                    Celebrations.
                </h1>

                <p className="hero-description">
                    From intimate gatherings to grand celebrations,
                    we craft unforgettable experiences with elegance,
                    emotion and perfection.
                </p>
                <div className="flex justify-center items-center gap-5 mt-8">

                <Link to="/contact" className="hero-primary-btn">
                    Plan Your Celebration
                </Link>

                <Link to="/gallery" className="hero-secondary-btn">
                    View Gallery
                </Link>

            </div>

            </div>
        </div>
         <About/>
        <Service/>
        <Gallery/>
        <Testimonials/>
        
      
    </div>
  )
}

export default Home
