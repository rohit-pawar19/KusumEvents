import logo from "../assets/logo.png"
import {Link, NavLink} from "react-router-dom"

function Navbar() {
  return (
    <div>
        <header className='kusum-header'>
           <div className="relative flex justify-center items-center gap-8 py-4 px-4">

    {/* Left Decoration */}

    <div className="hidden md:flex items-center">
        <div className="golden-line"></div>
        <div className="golden-diamond"></div>
    </div>

    {/* Logo */}

    <Link to="/">
        <img
            src={logo}
            alt="Kusum Logo"
            className="w-[150px] md:w-[200px] lg:w-[240px] object-contain"
        />
    </Link>

    {/* Right Decoration */}

    <div className="hidden md:flex items-center">
        <div className="golden-diamond"></div>
        <div className="golden-line"></div>
    </div>

</div>
            <nav className='flex  justify-center items-center gap-10 py-4 border-t border-[#AD9256]' >
                <NavLink to="/" className="nav-link">Home</NavLink>
                <NavLink to="/about" className="nav-link">About</NavLink>
                <NavLink to="/service" className="nav-link">Service</NavLink>
                <NavLink to="/gallery" className="nav-link">Gallery</NavLink>
                <Link to="/contact" className="event-btn">Plan Your Event</Link>
            </nav>

        </header>
      
    </div>
  )
}

export default Navbar
