import React, { useState, useEffect } from 'react';
import { styles } from '../styles';

const Navbar = () => {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 ${
        scrolled ? 'bg-primary' : 'bg-transparent'
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[#915EFF] flex items-center justify-center">
            <span className="text-white font-bold text-lg">R</span>
          </div>
          <p className="text-white text-[18px] font-bold cursor-pointer flex">
            Ray &nbsp;
            <span className="sm:block hidden">| Panganiban</span>
          </p>
        </div>

        <ul className="list-none hidden sm:flex flex-row gap-10">
          {['About', 'Work', 'Contact'].map((item) => (
            <li
              key={item}
              className={`${
                active === item ? 'text-white' : 'text-secondary'
              } hover:text-white text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(item)}
            >
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;