import './Navbar.css';
import { NavLink } from 'react-router-dom';


function Navbar(){



    return (
    <nav className="navbar">
      <div className="navbar-inner">
        <h1>
          <NavLink className="Logoname" to="/">
            SECRET//SHARER
          </NavLink>
        </h1>

        <div className="nav-links">
          <NavLink to="/">HOME</NavLink>
          <NavLink to="/about">ABOUT</NavLink>
          <NavLink to="/how-it-works">HOW IT WORKS</NavLink>
          <NavLink to="/create">CREATE</NavLink>
          <NavLink to="/decrypt">DECRYPT</NavLink>
        </div>
      </div>
    </nav>
    )
}

export default Navbar