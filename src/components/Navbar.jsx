import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/main.scss';

const Navbar = () => {
  return (
    <nav className="main-nav">
      <div className="nav-container">
        <Link to="/akcije">Akcija</Link>
        <Link to="/o-nama">Naša priča</Link>
        
        <div className="nav-logo">
          <Link to="/ponuda?auto=dream">
            <span role="img" aria-label="car">🚕</span>
          </Link>
        </div>

        <Link to="/informacije">Informacije</Link>
        <Link to="/ponuda">Ponuda</Link>
      </div>
    </nav>
  );
};

export default Navbar;