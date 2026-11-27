import React, { useState, useEffect, useRef } from 'react';
import { Link  } from 'react-router-dom';
import { styles } from '../styles';
import { navLinks  } from '../constants';
import { logo, menu, close  } from '../assets';

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  // While the menu is open, close it on an outside tap or Escape.
  useEffect(() => {
    if (!toggle) return undefined;

    const handlePointerDown = (event) => {
      if (!menuRef.current.contains(event.target)) setToggle(false);
    };
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setToggle(false);
      buttonRef.current.focus();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [toggle]);

  return (
    <nav
      className={`site-nav ${styles.paddingX} w-full flex
      items-center fixed top-0 z-20
      bg-primary`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => {
            setActive("");
            setToggle(false);
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt='logo' className='w-9 h-9 object-contain' />
          <p className='text-white text-[18px] font-bold cursor-pointer flex '>
            Pradeep Kumar &nbsp;
            <span className='sm:block hidden'> | Senior Backend Engineer</span>
          </p>
        </Link>

        {/* Full link row from 1024px; a menu below that, including iPhone landscape. */}
        <ul className='list-none hidden lg:flex gap-8 xl:gap-10 flex-row'>
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title
                ? "text-white"
                : "text-secondary"
              } hover:text-white  text-[18px] font-medium  cursor-pointer`}
              onClick={() => setActive(link.title)}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>

        <div ref={menuRef} className='lg:hidden relative flex justify-end items-center'>
          <button
            ref={buttonRef}
            type='button'
            aria-label={toggle ? 'Close menu' : 'Open menu'}
            aria-expanded={toggle}
            aria-controls='mobile-menu'
            className='w-11 h-11 flex justify-center items-center cursor-pointer'
            onClick={() => setToggle(!toggle)}
          >
            <img
              src={toggle ? close : menu}
              alt=''
              className='w-[28px] h-[28px] object-contain'
            />
          </button>

          <div
            id='mobile-menu'
            className={`${
              !toggle ? "hidden" : "flex"
            } mobile-menu px-6 py-3 black-gradient absolute top-full right-0 mt-2 min-w-[160px] z-10 rounded-xl`}
          >
              <ul className='list-none w-full flex justify-start items-stretch flex-col'>
                {navLinks.map((link) => (
                  <li
                    key={link.id}
                    className={`${
                      active === link.title
                      ? "text-white"
                      : "text-secondary"
                    } font-poppins font-medium text-[16px]`}
                  >
                    <a
                      href={`#${link.id}`}
                      className='flex items-center min-h-[44px] cursor-pointer'
                      onClick={() => {
                        setToggle(false);
                        setActive(link.title);
                      }}
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
