import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import Button1 from './Button1.jsx';
import Services from '../pages/Services.jsx';
import About from '../pages/About.jsx';
import Project from '../pages/Project.jsx';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className='row'>
      <Link className='logo' to='/'>khalid.<span className='web'>Web</span></Link>

      <button
        className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMenuOpen((prev) => !prev)}
        aria-label='Toggle navigation'
        aria-expanded={isMenuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
        <Link to='/'>Home</Link>
        <Link to='/About'>About</Link>
        <Link to='/Services'>Services</Link>
        <Link to='/Project'>Projects</Link>
        <Link to='/'>Blogs</Link>
      </nav>

      <div className='header-actions'>
        <Button1 text='Contact Me' />
      </div>
    </header>
  );
}

export default Header;