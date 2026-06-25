import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Cpu, Monitor, Printer, Layers, Users, Phone, Zap } from 'lucide-react';

const productCategories = [
  { icon: Cpu,     name: 'Enterprise Infrastructure',  desc: 'Servers, storage, networking & virtualisation', path: '/products#enterprise' },
  { icon: Monitor, name: 'Personal Business Systems',  desc: 'Desktops, laptops, tablets & mobile devices',   path: '/products#personal'   },
  { icon: Printer, name: 'Imaging & Printing Systems', desc: 'LaserJet, DesignJet, scanners & projectors',    path: '/products#imaging'    },
  { icon: Layers,  name: 'Software & Services',        desc: 'Licensing, security, cloud & managed support',  path: '/products#software'   },
];

const aboutItems = [
  { icon: Users, name: 'Who We Are', path: '/about'         },
  { icon: Phone, name: 'Contact Us', path: '/about#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]               = useState(false);
  const [mobileOpen, setMobileOpen]           = useState(false);
  const [productsOpen, setProductsOpen]       = useState(false);
  const [aboutOpen, setAboutOpen]             = useState(false);
  const [mobileProdOpen, setMobileProdOpen]   = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const productsTimer = useRef(null);
  const aboutTimer    = useRef(null);
  const location = useLocation();

  const openProducts  = () => { clearTimeout(productsTimer.current); setProductsOpen(true); };
  const closeProducts = () => { productsTimer.current = setTimeout(() => setProductsOpen(false), 150); };
  const openAbout     = () => { clearTimeout(aboutTimer.current);    setAboutOpen(true); };
  const closeAbout    = () => { aboutTimer.current    = setTimeout(() => setAboutOpen(false),    150); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
    setAboutOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={scrolled
          ? { background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E8E8E8', boxShadow: '0 1px 12px rgba(0,0,0,0.06)' }
          : { background: '#FFFFFF', borderBottom: '1px solid #E8E8E8' }
        }
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
              <div style={{ width: '36px', height: '36px', background: '#20A45A', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Zap size={18} color="#FFFFFF" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '16px', color: '#000000', letterSpacing: '-0.02em' }}>VITAL</span>
                <span style={{ fontFamily: 'Geist Mono, monospace', fontWeight: 400, fontSize: '9px', color: '#636363', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1px' }}>COMPUTERS</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex" style={{ alignItems: 'center', gap: '32px' }}>

              <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>

              {/* Products dropdown */}
              <div
                style={{ position: 'relative' }}
                onMouseEnter={openProducts}
                onMouseLeave={closeProducts}
              >
                <button
                  className={`nav-link ${isActive('/products') ? 'active' : ''}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  Products & Solutions
                  <ChevronDown size={13} style={{ transition: 'transform 0.2s', transform: productsOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
                </button>

                <div
                  onMouseEnter={openProducts}
                  onMouseLeave={closeProducts}
                  style={{
                    position: 'absolute', top: '100%', left: '50%', width: '640px',
                    paddingTop: '12px',
                    opacity: productsOpen ? 1 : 0,
                    pointerEvents: productsOpen ? 'auto' : 'none',
                    transition: 'opacity 0.2s ease, transform 0.2s ease',
                    transform: `translateX(-50%) translateY(${productsOpen ? '0' : '6px'})`,
                  }}>
                  <div style={{ background: '#FFFFFF', border: '1px solid #E8E8E8', borderRadius: '16px', padding: '20px', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
                    <p className="label-muted" style={{ marginBottom: '12px', fontSize: '11px' }}>Solutions</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {productCategories.map((cat) => (
                        <Link
                          key={cat.name}
                          to={cat.path}
                          style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '12px', borderRadius: '10px', textDecoration: 'none', transition: 'background 0.15s' }}
                          onMouseEnter={e => e.currentTarget.style.background = '#F7F7F7'}
                          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >
                          <div style={{ width: '32px', height: '32px', background: '#E9F6EF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <cat.icon size={15} color="#20A45A" />
                          </div>
                          <div>
                            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', fontWeight: 600, color: '#000000', lineHeight: 1.3 }}>{cat.name}</p>
                            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#636363', marginTop: '2px', lineHeight: 1.4 }}>{cat.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #E8E8E8' }}>
                      <Link to="/products" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', fontWeight: 600, color: '#20A45A', textDecoration: 'none' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#189650'}
                        onMouseLeave={e => e.currentTarget.style.color = '#20A45A'}
                      >
                        View all solutions →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* About dropdown */}
              <div
                style={{ position: 'relative' }}
                onMouseEnter={openAbout}
                onMouseLeave={closeAbout}
              >
                <button
                  className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  About
                  <ChevronDown size={13} style={{ transition: 'transform 0.2s', transform: aboutOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
                </button>

                <div
                  onMouseEnter={openAbout}
                  onMouseLeave={closeAbout}
                  style={{
                    position: 'absolute', top: '100%', right: 0, width: '180px',
                    paddingTop: '12px',
                    opacity: aboutOpen ? 1 : 0,
                    pointerEvents: aboutOpen ? 'auto' : 'none',
                    transition: 'opacity 0.2s ease, transform 0.2s ease',
                    transform: `translateY(${aboutOpen ? '0' : '6px'})`,
                  }}>
                  <div style={{ background: '#FFFFFF', border: '1px solid #E8E8E8', borderRadius: '12px', padding: '8px', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
                    {aboutItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', textDecoration: 'none', transition: 'background 0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#F7F7F7'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <item.icon size={14} color="#20A45A" />
                        <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', fontWeight: 500, color: '#000000' }}>{item.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link to="/about#contact" className="btn-green" style={{ fontSize: '13px', padding: '10px 20px' }}>
                Get a Quote
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden"
              style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #E8E8E8', borderRadius: '10px', background: 'transparent', cursor: 'pointer', color: '#000' }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 lg:hidden ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', opacity: mobileOpen ? 1 : 0, transition: 'opacity 0.3s', backdropFilter: 'blur(4px)' }}
          onClick={() => setMobileOpen(false)}
        />

        <div
          style={{
            position: 'absolute', top: 0, right: 0, height: '100%', width: '300px', maxWidth: '100%',
            background: '#FFFFFF',
            borderLeft: '1px solid #E8E8E8',
            display: 'flex', flexDirection: 'column',
            transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid #E8E8E8' }}>
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', color: '#000' }}>Menu</span>
            <button onClick={() => setMobileOpen(false)} style={{ color: '#636363', background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={18} />
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
            <Link to="/"
              style={{ display: 'block', padding: '12px 16px', borderRadius: '8px', fontFamily: 'Manrope, sans-serif', fontSize: '14px', fontWeight: 500, color: isActive('/') ? '#20A45A' : '#000', textDecoration: 'none' }}
              onMouseEnter={e => e.currentTarget.style.background = '#F7F7F7'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              Home
            </Link>

            <div>
              <button
                onClick={() => setMobileProdOpen(!mobileProdOpen)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderRadius: '8px', fontFamily: 'Manrope, sans-serif', fontSize: '14px', fontWeight: 500, color: '#000', background: 'transparent', border: 'none', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = '#F7F7F7'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                Products & Solutions
                <ChevronDown size={13} style={{ transition: 'transform 0.2s', transform: mobileProdOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
              </button>
              {mobileProdOpen && (
                <div style={{ marginLeft: '16px', marginTop: '4px' }}>
                  {productCategories.map((cat) => (
                    <Link key={cat.name} to={cat.path}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#636363', textDecoration: 'none' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#F7F7F7'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <cat.icon size={13} color="#20A45A" />
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderRadius: '8px', fontFamily: 'Manrope, sans-serif', fontSize: '14px', fontWeight: 500, color: '#000', background: 'transparent', border: 'none', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = '#F7F7F7'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                About
                <ChevronDown size={13} style={{ transition: 'transform 0.2s', transform: mobileAboutOpen ? 'rotate(180deg)' : 'rotate(0)' }} />
              </button>
              {mobileAboutOpen && (
                <div style={{ marginLeft: '16px', marginTop: '4px' }}>
                  {aboutItems.map((item) => (
                    <Link key={item.name} to={item.path}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#636363', textDecoration: 'none' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#F7F7F7'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <item.icon size={13} color="#20A45A" />
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ padding: '16px 24px', borderTop: '1px solid #E8E8E8' }}>
            <Link to="/about#contact" className="btn-green" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
