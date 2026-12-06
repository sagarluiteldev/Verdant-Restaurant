import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { NAV_LINKS } from '../data/siteData';
import { useLenis } from '../hooks/useLenis';
import { Reveal } from './Reveal';
import { VerticalLineBottom, VerticalLineTop } from './DecorativeLines';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const overflowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const scrollLockedRef = useRef(false);
  const isClosingRef = useRef(false);
  const location = useLocation();
  const { stopScroll, startScroll } = useLenis();

  const releaseScrollLock = () => {
    if (scrollLockedRef.current) {
      scrollLockedRef.current = false;
      startScroll();
    }
  };

  const openMenu = () => {
    if (isOpen) return;
    isClosingRef.current = false;
    setIsOpen(true);
    scrollLockedRef.current = true;
    stopScroll();

    const menuEl = menuRef.current;
    const gridEl = gridRef.current;
    const links = overflowRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!menuEl || !gridEl) return;

    tlRef.current?.kill();

    gsap.set(menuEl, { display: 'block', opacity: 0 });
    gsap.set(gridEl, { opacity: 0 });
    gsap.set(links, { height: 0 });

    const tl = gsap.timeline();
    tl.to(menuEl, {
      opacity: 1,
      duration: 0.45,
      ease: 'power2.out',
    })
      .to(
        gridEl,
        {
          opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
        },
        0.35
      )
      .to(
        links,
        {
          height: 'auto',
          duration: 0.5,
          stagger: 0.04,
          ease: 'power2.out',
        },
        0.4
      );

    tlRef.current = tl;
  };

  const closeMenu = () => {
    if (!isOpen || isClosingRef.current) return;
    isClosingRef.current = true;

    const menuEl = menuRef.current;
    const gridEl = gridRef.current;
    const links = overflowRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!menuEl || !gridEl) {
      isClosingRef.current = false;
      setIsOpen(false);
      releaseScrollLock();
      return;
    }

    tlRef.current?.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(menuEl, { display: 'none' });
        isClosingRef.current = false;
        setIsOpen(false);
        releaseScrollLock();
      },
    });

    tl.to(
      links,
      {
        height: 0,
        duration: 0.55,
        ease: 'power2.inOut',
      },
      0
    )
      .to(
        gridEl,
        {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
        },
        0
      )
      .to(
        menuEl,
        {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut',
        },
        0.25
      );

    tlRef.current = tl;
  };

  // Close menu on route change (in case Navbar stays mounted across routes)
  useEffect(() => {
    if (isOpen) {
      closeMenu();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Ensure scroll lock and GSAP timeline are cleaned up if Navbar unmounts during route change
  useEffect(() => {
    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      isClosingRef.current = false;
      if (scrollLockedRef.current) {
        scrollLockedRef.current = false;
        startScroll();
      }
    };
  }, [startScroll]);

  // Close menu on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeMenu();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <header className="navbar">
      <div className="w-layout-grid grid-navbar">
        {/* Left side: Contact button + decorative line */}
        <div className="block-navbar">
          <Reveal delay={0.1} className="nav-block-button">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `nav-button w-button${isActive ? ' w--current' : ''}`
              }
            >
              Contact
            </NavLink>
          </Reveal>
          <Reveal delay={0.2} className="nav-line">
            <div className="circle" />
            <div className="line-horizontal" />
            <div className="circle" />
          </Reveal>
        </div>

        {/* Center: Verdant Logo */}
        <Reveal delay={0.3}>
          <Link to="/" className="brand" aria-label="Verdant Home">
            <span className="logo-text">Verdant</span>
          </Link>
        </Reveal>

        {/* Right side: decorative line + Menu button */}
        <div className="block-navbar">
          <Reveal delay={0.2} className="nav-line">
            <div className="circle" />
            <div className="line-horizontal" />
            <div className="circle" />
          </Reveal>
          <Reveal delay={0.1} className="nav-block-button">
            <button
              type="button"
              className="menu-button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
            >
              <span className="text-menu">Menu</span>
            </button>
          </Reveal>
        </div>
      </div>

      {/* Fullscreen Blurred Navigation Overlay */}
      <nav
        ref={menuRef}
        className={`nav-menu${isOpen ? ' is-open' : ''}`}
        aria-hidden={!isOpen}
      >
        <div ref={gridRef} className="w-layout-grid grid-menu">
          <VerticalLineTop animate={false} />

          <div className="menu-links">
            {NAV_LINKS.map((item, idx) => (
              <div
                key={item.to}
                ref={(el) => {
                  overflowRefs.current[idx] = el;
                }}
                className="overflow-link"
              >
                <NavLink
                  to={item.to}
                  onClick={() => {
                    if (location.pathname === item.to) closeMenu();
                  }}
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' w--current' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </div>
            ))}
          </div>

          <VerticalLineBottom animate={false} />

          <button
            type="button"
            className="menu-button-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <span className="text-menu">Close</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
