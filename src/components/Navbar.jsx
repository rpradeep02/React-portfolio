import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { styles } from '../styles';
import { navLinks  } from '../constants';
import { posts } from '../content/library';
import { logo, menu, close  } from '../assets';
import LiteSwitch from './LiteSwitch';

// Home page sections, plus Writing (before Contact) once there is a post.
const LINKS = navLinks.flatMap((link) => {
  const section = { ...link, to: `/#${link.id}` };
  if (link.id !== 'contact' || posts.length === 0) return [section];
  return [{ id: 'writing', title: 'Writing', to: '/writing' }, section];
});

const Navbar = () => {
  const [clicked, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const { pathname } = useLocation();

  // Away from the home page, the address decides which link is highlighted.
  let active = clicked;
  if (pathname.startsWith('/writing')) active = 'Writing';
  else if (pathname.startsWith('/work/')) active = 'Work';
  else if (clicked === 'Writing') active = '';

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
      bg-primary border-b border-white/5`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => {
            setActive("");
            setToggle(false);
          }}
        >
          <img src={logo} alt='' width={36} height={36} className='w-9 h-9 object-contain' />
          <p className='text-white text-[18px] font-bold cursor-pointer flex '>
            Pradeep Kumar &nbsp;
            <span className='sm:block hidden'> | Senior Software Engineer</span>
          </p>
        </Link>

        {/* Full link row from 1280px; a menu below that. */}
        <div className='hidden xl:flex items-center gap-6'>
          <ul className='list-none flex gap-6 flex-row'>
            {LINKS.map((link) => (
              <li
                key={link.id}
                className={`${
                  active === link.title
                  ? "text-white"
                  : "text-secondary"
                } hover:text-white  text-[18px] font-medium  cursor-pointer`}
              >
                <Link to={link.to} onClick={() => setActive(link.title)}>{link.title}</Link>
              </li>
            ))}
          </ul>
          <LiteSwitch />
        </div>

        <div ref={menuRef} className='xl:hidden relative flex justify-end items-center'>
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
              width={28}
              height={28}
              className='w-[28px] h-[28px] object-contain'
            />
          </button>

          <div
            id='mobile-menu'
            className={`${
              !toggle ? "hidden" : "flex"
            } mobile-menu flex-col px-6 py-3 black-gradient absolute top-full right-0 mt-2 min-w-[180px] z-10 rounded-xl`}
          >
              <ul className='list-none w-full flex justify-start items-stretch flex-col'>
                {LINKS.map((link) => (
                  <li
                    key={link.id}
                    className={`${
                      active === link.title
                      ? "text-white"
                      : "text-secondary"
                    } font-poppins font-medium text-[16px]`}
                  >
                    <Link
                      to={link.to}
                      className='flex items-center min-h-[44px] cursor-pointer'
                      onClick={() => {
                        setToggle(false);
                        setActive(link.title);
                      }}
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className='mt-1 pt-1 border-t border-secondary/40'>
                <LiteSwitch />
              </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
