import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../../../app/providers/MotionProvider';
import { useScramble } from '../../../hooks/useScramble';
import { MOBILE_MENU_LINKS, PRIMARY_NAV_LINKS, SITE_META, SOCIAL_LINKS, START_PROJECT } from '../../../data/siteData';
import { Button } from '../../common/Button/Button';
import './Navbar.css';

export function Navbar() {
  const location = useLocation();
  const isActivePath = (item) =>
    item.match === 'exact'
      ? location.pathname === item.to
      : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  const navRef = useRef(null);
  const menuRef = useRef(null);

  const { motion, navigateWithCurtain, toggleMenu, menuTlRef } = useMotion();
  useScramble(navRef);

  // Scroll hide/scrolled & active section tracking
  useEffect(() => {
    if (!motion || !navRef.current) return undefined;

    const navEl = navRef.current;
    const triggers = [];

    triggers.push(
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const y = self.scroll();
          navEl.classList.toggle('tanvox-layout-navbar-is-scrolled', y > 40);
          if (!document.body.classList.contains('tanvox-layout-navbar-menu-open')) {
            navEl.classList.toggle('tanvox-layout-navbar-is-hidden', self.direction === 1 && y > 400);
          }
        },
      })
    );

    const links = [...navEl.querySelectorAll('.tanvox-layout-navbar-nav-links a[data-hash]')];
    links.forEach((link) => {
      const hashId = link.getAttribute('data-hash');
      const sec = hashId ? document.getElementById(hashId) : null;
      if (!sec) {
        link.classList.remove('tanvox-layout-navbar-is-active');
        return;
      }
      triggers.push(
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => link.classList.toggle('tanvox-layout-navbar-is-active', self.isActive),
        })
      );
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [motion, location.pathname]);

  // Mobile menu timeline & Escape handler
  useEffect(() => {
    if (!motion || !menuRef.current) {
      menuTlRef.current = null;
      return undefined;
    }

    const menuEl = menuRef.current;
    const tl = gsap
      .timeline({ paused: true })
      .to(menuEl.querySelector('.tanvox-layout-navbar-menu-bg'), {
        clipPath: 'circle(150% at calc(100% - 44px) 40px)',
        duration: 0.9,
        ease: 'expo.inOut',
      })
      .from(
        menuEl.querySelectorAll('.tanvox-layout-navbar-menu-links span'),
        { yPercent: 110, duration: 0.9, stagger: 0.06, ease: 'expo.out' },
        0.35
      )
      .from(
        menuEl.querySelectorAll('.tanvox-layout-navbar-menu-links small, .tanvox-layout-navbar-menu-foot'),
        { opacity: 0, duration: 0.6, stagger: 0.04 },
        0.5
      );

    menuTlRef.current = tl;

    return () => {
      tl.kill();
      menuTlRef.current = null;
    };
  }, [motion, menuTlRef]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('tanvox-layout-navbar-menu-open')) {
        toggleMenu(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [toggleMenu]);

  const handleLinkClick = (e, to) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithCurtain(to);
  };

  return (
    <>
      <header ref={navRef} className="tanvox-layout-navbar-nav">
        <div className="tanvox-layout-navbar-nav-inner tanvox-layout-navbar-container">
          <a
            href="/"
            className="tanvox-layout-navbar-brand"
            aria-label="Tanvox Technologies home"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <img
              className="tanvox-layout-navbar-brand-logo"
              src={SITE_META.logo}
              alt={SITE_META.name}
              width="914"
              height="387"
            />
          </a>

          <nav className="tanvox-layout-navbar-nav-links" aria-label="Primary">
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = isActivePath(item);
              return (
                <a
                  key={item.label}
                  href={item.to}
                  className={active ? 'tanvox-layout-navbar-is-active' : undefined}
                  aria-current={active ? 'page' : undefined}
                  data-scramble=""
                  onClick={(e) => handleLinkClick(e, item.to)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="tanvox-layout-navbar-nav-right">
            <Button to={START_PROJECT.to} variant="primary" size="sm">
              {START_PROJECT.label}
            </Button>
            <button
              type="button"
              className="tanvox-layout-navbar-burger"
              aria-label="Open menu"
              aria-expanded="false"
              aria-controls="menu"
              onClick={() => toggleMenu()}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div ref={menuRef} className="tanvox-layout-navbar-menu" id="menu" aria-hidden="true">
        <div className="tanvox-layout-navbar-menu-bg" />
        <div className="tanvox-layout-navbar-menu-inner tanvox-layout-navbar-container">
          <nav className="tanvox-layout-navbar-menu-links" aria-label="Mobile">
            {MOBILE_MENU_LINKS.map((item) => (
              <a
                key={item.num}
                href={item.to}
                aria-current={location.pathname === item.to ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.to)}
              >
                <small>{item.num}</small>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <div className="tanvox-layout-navbar-menu-foot">
            <a
              href={START_PROJECT.to}
              className="tanvox-layout-navbar-menu-cta"
              onClick={(e) => handleLinkClick(e, START_PROJECT.to)}
            >
              {START_PROJECT.label}
            </a>
            <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
            <div className="tanvox-layout-navbar-menu-social">
              {SOCIAL_LINKS.map((social) => (
                <a key={social.label} href={social.href}>
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
