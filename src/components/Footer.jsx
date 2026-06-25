import { Link } from 'react-router-dom';
import { Zap, MapPin, Phone, Mail } from 'lucide-react';

const links = {
  Solutions: [
    { label: 'Enterprise Infrastructure', path: '/products#enterprise' },
    { label: 'Personal Business Systems', path: '/products#personal'   },
    { label: 'Imaging & Printing',         path: '/products#imaging'   },
    { label: 'Software & Services',        path: '/products#software'  },
  ],
  Company: [
    { label: 'Who We Are',      path: '/about'          },
    { label: 'Our Partners',    path: '/about#partners' },
    { label: 'Contact Us',      path: '/about#contact'  },
    { label: 'Request a Quote', path: '/about#contact'  },
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: '#242424', color: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '48px', marginBottom: '64px' }}>

          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', marginBottom: '20px' }}>
              <div style={{ width: '36px', height: '36px', background: '#20A45A', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Zap size={18} color="#FFFFFF" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '16px', color: '#FFFFFF', letterSpacing: '-0.02em' }}>VITAL</span>
                <span style={{ fontFamily: 'Geist Mono, monospace', fontWeight: 400, fontSize: '9px', color: '#20A45A', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1px' }}>COMPUTERS</span>
              </div>
            </Link>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: '220px' }}>
              Powering the future of business through intelligent technology. Zimbabwe's premier enterprise ICT solutions provider.
            </p>
          </div>

          {/* Nav columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.4)', marginBottom: '20px' }}>
                {section}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
                      onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.4)', marginBottom: '20px' }}>
              Contact
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={14} color="#20A45A" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
                  2nd Floor Executive Chambers,<br />
                  16 George Silundika Ave,<br />
                  Harare, Zimbabwe
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={14} color="#20A45A" style={{ flexShrink: 0 }} />
                <a href="tel:+26324 2783616"
                  style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                >+263 24 278 3616</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={14} color="#20A45A" style={{ flexShrink: 0 }} />
                <a href="mailto:sales@vitalcomputers.co.zw"
                  style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                >sales@vitalcomputers.co.zw</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>
            © 2026 Vital Computers. All Rights Reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service'].map(l => (
              <a key={l} href="#"
                style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
