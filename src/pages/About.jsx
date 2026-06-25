import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Target, Eye, Award, Users, MapPin, Phone, Mail,
  CheckCircle, Building2, Shield, Truck, Clock,
  ChevronRight, ArrowRight, Send, Zap, Loader2,
} from 'lucide-react';
import NeuralMesh from '../components/NeuralMesh';

function useInView(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.1, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeSection({ children, className = '', delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      ...style,
    }}>{children}</div>
  );
}

function Stagger({ children, className = '' }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <div key={i} style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(28px)',
              transition: `opacity 0.6s ease ${i * 100}ms, transform 0.6s ease ${i * 100}ms`,
            }}>{child}</div>
          ))
        : children}
    </div>
  );
}

const whyItems = [
  { Icon: Clock,     text: '12+ years of ICT industry experience in Zimbabwe'                        },
  { Icon: Award,     text: 'Certified engineers — Sophos, VMware, HP, Dell, IBM/Lenovo'             },
  { Icon: Shield,    text: 'PRAZ registered across 6 procurement categories'                        },
  { Icon: Truck,     text: 'Strong procurement & logistics capability for timely delivery'           },
  { Icon: Building2, text: 'Proven track record with government, NGOs & major corporates'           },
  { Icon: Users,     text: 'End-to-end support from procurement through to deployment'              },
];

const partners = [
  { name: 'Dell Technologies', level: 'Authorized Partner',              desc: 'Enterprise hardware, servers, storage, and networking solutions.'              },
  { name: 'HP',                level: 'Business Partner FY26',           desc: 'PCs, laptops, printers, and enterprise infrastructure.'                        },
  { name: 'Lenovo',            level: 'Business Partner',                desc: 'ThinkPad laptops, ThinkCentre desktops, and ThinkSystem servers.'              },
  { name: 'Kaspersky',         level: 'Authorized Partner',              desc: 'Endpoint security, EDR, and threat intelligence platforms.'                    },
  { name: 'Veeam',             level: 'Silver Cloud & Service Provider', desc: 'Backup, replication, and disaster recovery solutions.'                         },
  { name: 'Zebra',             level: 'Authorized Reseller',             desc: 'Rugged mobile computers, barcode scanners, and printers.'                      },
  { name: 'Microsoft',         level: 'Cloud Solution Provider',         desc: 'Microsoft 365, Azure, Windows Server, and SQL Server licensing.'               },
  { name: 'Sophos',            level: 'Certified Partner',               desc: 'Next-generation firewall, endpoint, and email security.'                       },
  { name: 'VMware',            level: 'VMware Solution Provider',        desc: 'Virtualisation, VDI, and software-defined infrastructure.'                     },
];

const inputStyle = {
  width: '100%',
  background: '#FFFFFF',
  border: '1px solid #E8E8E8',
  borderRadius: '10px',
  padding: '12px 16px',
  color: '#000000',
  fontSize: '14px',
  fontFamily: 'Manrope, sans-serif',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
};

export default function About() {
  const location = useLocation();
  const [formState, setFormState] = useState({
    name: '', organisation: '', email: '', phone: '',
    subject: 'Sales', message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash) {
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    }
  }, [location.hash]);

  const handleChange = (e) => setFormState(s => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1800);
  };

  return (
    <main style={{ background: '#FFFFFF' }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .contact-form input:focus,
        .contact-form select:focus,
        .contact-form textarea:focus {
          border-color: #20A45A !important;
          box-shadow: 0 0 0 3px rgba(32,164,90,0.1) !important;
        }
        .contact-form input::placeholder,
        .contact-form textarea::placeholder { color: #AAAAAA; }
        .contact-form select option { background: #FFFFFF; color: #000000; }
      `}</style>

      {/* ══ HERO ══ */}
      <section style={{ background: '#FFFFFF', paddingTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 0' }}>
          <div style={{ background: '#F7F7F7', borderRadius: '24px', overflow: 'hidden', position: 'relative', minHeight: '440px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.08 }}
              />
            </div>
            <div style={{ position: 'relative', zIndex: 1, padding: '80px 40px', textAlign: 'center', maxWidth: '640px' }}>
              <span className="label-eyebrow" style={{ display: 'block', marginBottom: '16px', animation: 'fadeInUp 0.5s ease 0.1s both', opacity: 0 }}>
                About Vital Computers
              </span>
              <h1 style={{ marginBottom: '20px', animation: 'fadeInUp 0.5s ease 0.25s both', opacity: 0 }}>
                Zimbabwe's Premier ICT Solutions Partner
              </h1>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '17px', color: '#636363', lineHeight: 1.7, animation: 'fadeInUp 0.5s ease 0.4s both', opacity: 0 }}>
                Trusted for over a decade by government, NGOs, and corporates to deliver intelligent technology that drives transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHO WE ARE ══ */}
      <section id="who-we-are" style={{ padding: '100px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeSection>
              <span className="label-eyebrow" style={{ display: 'block', marginBottom: '12px' }}>Our Story</span>
              <h2 style={{ marginBottom: '24px' }}>Who We Are</h2>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: '#636363', lineHeight: 1.8, marginBottom: '16px' }}>
                Vital Computers is a leading Zimbabwean ICT solutions provider delivering AI-ready enterprise hardware, security, mobility, and infrastructure technologies. Through strong global OEM partnerships, we integrate best-in-class solutions that help organisations operate smarter, faster, and more efficiently.
              </p>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: '#636363', lineHeight: 1.8, marginBottom: '32px' }}>
                Founded over 12 years ago, we have built an unmatched reputation for technical excellence, procurement capability, and post-sale support across Zimbabwe's corporate, government, and NGO sectors.
              </p>
              <Link to="/about#contact" className="btn-green">
                Get in Touch <ArrowRight size={15} />
              </Link>
            </FadeSection>

            <FadeSection delay={150}>
              <div style={{ position: 'relative' }}>
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=80"
                  alt="Vital Computers team"
                  style={{ borderRadius: '16px', width: '100%', height: '380px', objectFit: 'cover', border: '1px solid #E8E8E8', opacity: 0, transition: 'opacity 0.6s ease' }}
                  onLoad={e => { e.currentTarget.style.opacity = '1'; }}
                />
                <div style={{
                  position: 'absolute', bottom: '-20px', right: '-20px',
                  background: '#FFFFFF', border: '1px solid #E8E8E8',
                  borderRadius: '16px', padding: '20px 24px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                }}>
                  <p style={{ fontFamily: 'Manrope, sans-serif', color: '#20A45A', fontWeight: 700, fontSize: '2rem', letterSpacing: '-0.04em', lineHeight: 1 }}>12+</p>
                  <p style={{ fontFamily: 'Geist Mono, monospace', color: '#636363', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: '4px' }}>Years of Excellence</p>
                </div>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ══ MISSION & VISION ══ */}
      <section style={{ padding: '100px 0', background: '#F7F7F7' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <FadeSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="label-muted" style={{ display: 'block', marginBottom: '10px' }}>Our Purpose</span>
            <h2>Mission & Vision</h2>
          </FadeSection>

          <Stagger className="grid md:grid-cols-2 gap-6">
            {[
              {
                Icon: Target, title: 'Our Mission',
                text: "To deliver world-class, certified ICT solutions that empower Zimbabwean organisations to compete globally — providing intelligent technology that is reliable, secure, and transformative. We are committed to exceptional service, honest partnership, and long-term client success.",
              },
              {
                Icon: Eye, title: 'Our Vision',
                text: "To be Zimbabwe's most trusted and innovative ICT solutions provider — recognised for bridging the gap between global technology and local needs, and enabling a digitally empowered nation where every organisation has access to the tools they need to thrive.",
              },
            ].map(({ Icon, title, text }) => (
              <div key={title} className="card" style={{ padding: '40px' }}>
                <div style={{ width: '48px', height: '48px', background: '#E9F6EF', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                  <Icon size={22} color="#20A45A" />
                </div>
                <h3 style={{ marginBottom: '16px' }}>{title}</h3>
                <p style={{ fontFamily: 'Manrope, sans-serif', color: '#636363', lineHeight: 1.8, fontSize: '15px' }}>{text}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ══ WHY CHOOSE US — Dark ══ */}
      <section className="section-dark" style={{ padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80"
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0, transition: 'opacity 0.6s ease' }}
            onLoad={e => { e.currentTarget.style.opacity = '1'; }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(36,36,36,0.88)' }} />
        </div>
        <NeuralMesh className="opacity-20" />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeSection>
              <span className="label-eyebrow" style={{ display: 'block', marginBottom: '12px' }}>Our Differentiators</span>
              <h2 style={{ color: '#FFFFFF', marginBottom: '20px' }}>Why Choose Vital Computers?</h2>
              <p style={{ fontFamily: 'Manrope, sans-serif', color: 'rgba(255,255,255,0.6)', fontSize: '15px', lineHeight: 1.8, marginBottom: '32px' }}>
                We don't just sell technology — we build partnerships. Here's why Zimbabwe's most demanding organisations choose us.
              </p>
              <Link to="/about#contact" className="btn-green">
                Talk to Our Team <ChevronRight size={15} />
              </Link>
            </FadeSection>

            <Stagger className="space-y-5">
              {whyItems.map(({ Icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ width: '36px', height: '36px', background: 'rgba(32,164,90,0.15)', border: '1px solid rgba(32,164,90,0.3)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                    <Icon size={16} color="#20A45A" />
                  </div>
                  <span style={{ fontFamily: 'Manrope, sans-serif', color: '#FFFFFF', fontSize: '15px', fontWeight: 500, lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ══ PARTNERS ══ */}
      <section id="partners" style={{ padding: '100px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <FadeSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="label-muted" style={{ display: 'block', marginBottom: '10px' }}>OEM Partnerships</span>
            <h2>Our Global Partners</h2>
            <p style={{ fontFamily: 'Manrope, sans-serif', color: '#636363', marginTop: '12px', maxWidth: '440px', margin: '12px auto 0', lineHeight: 1.7 }}>
              Authorised to resell, deploy, and support the world's leading technology brands.
            </p>
          </FadeSection>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {partners.map(({ name, level, desc }) => (
              <div key={name} className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ width: '40px', height: '40px', background: '#E9F6EF', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Zap size={18} color="#20A45A" />
                  </div>
                  <span className="badge" style={{ fontSize: '11px', padding: '4px 10px' }}>{level}</span>
                </div>
                <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>{name}</h3>
                <p style={{ fontFamily: 'Manrope, sans-serif', color: '#636363', fontSize: '13px', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="contact" style={{ background: '#F7F7F7', padding: '100px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <FadeSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="label-eyebrow" style={{ display: 'block', marginBottom: '12px' }}>Get In Touch</span>
            <h2>Let's Work Together</h2>
            <p style={{ fontFamily: 'Manrope, sans-serif', color: '#636363', marginTop: '12px', maxWidth: '380px', margin: '12px auto 0', lineHeight: 1.7 }}>
              Whether you need a quote, technical advice, or want to explore a partnership — we're ready.
            </p>
          </FadeSection>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <FadeSection>
              <h3 style={{ marginBottom: '32px' }}>Contact Information</h3>
              <div className="space-y-6 mb-10">
                {[
                  { Icon: MapPin, label: 'Office Address', value: '2nd Floor Executive Chambers, 16 George Silundika Ave, Harare, Zimbabwe' },
                  { Icon: Phone,  label: 'Phone',          value: '+263 24 278 3616',            href: 'tel:+26324 2783616'               },
                  { Icon: Mail,   label: 'Email',           value: 'sales@vitalcomputers.co.zw', href: 'mailto:sales@vitalcomputers.co.zw' },
                ].map(({ Icon, label, value, href }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#E9F6EF', border: '1px solid rgba(32,164,90,0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={16} color="#20A45A" />
                    </div>
                    <div>
                      <p className="label-muted" style={{ marginBottom: '4px', fontSize: '11px' }}>{label}</p>
                      {href
                        ? <a href={href} style={{ fontFamily: 'Manrope, sans-serif', color: '#000000', fontWeight: 500, fontSize: '15px', textDecoration: 'none', transition: 'color 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.color = '#20A45A'}
                            onMouseLeave={e => e.currentTarget.style.color = '#000000'}
                          >{value}</a>
                        : <p style={{ fontFamily: 'Manrope, sans-serif', color: '#000000', fontWeight: 500, fontSize: '15px', lineHeight: 1.5 }}>{value}</p>
                      }
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderRadius: '16px', border: '1px solid #E8E8E8', overflow: 'hidden', height: '220px', background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <MapPin size={28} color="#20A45A" style={{ margin: '0 auto 8px' }} />
                  <p style={{ fontFamily: 'Manrope, sans-serif', color: '#000000', fontSize: '13px' }}>16 George Silundika Ave, Harare</p>
                  <p style={{ fontFamily: 'Manrope, sans-serif', color: '#636363', fontSize: '11px', marginTop: '4px' }}>Google Maps Embed Here</p>
                </div>
              </div>
            </FadeSection>

            {/* Contact Form */}
            <FadeSection delay={150}>
              <h3 style={{ marginBottom: '32px' }}>Send Us a Message</h3>

              {submitted ? (
                <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
                  <CheckCircle size={44} color="#20A45A" style={{ margin: '0 auto 16px' }} />
                  <h3 style={{ marginBottom: '8px' }}>Message Sent!</h3>
                  <p style={{ fontFamily: 'Manrope, sans-serif', color: '#636363' }}>Thank you for reaching out. A member of our team will be in touch within 24 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setFormState({ name: '', organisation: '', email: '', phone: '', subject: 'Sales', message: '' }); }}
                    className="btn-green"
                    style={{ marginTop: '24px' }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { name: 'name',         label: 'Full Name',    type: 'text',  placeholder: 'John Moyo'  },
                      { name: 'organisation', label: 'Organisation', type: 'text',  placeholder: 'Acme Corp'  },
                    ].map(({ name, label, type, placeholder }) => (
                      <div key={name}>
                        <label className="label-muted" style={{ display: 'block', marginBottom: '8px', fontSize: '11px' }}>{label}</label>
                        <input required type={type} name={name} value={formState[name]} onChange={handleChange} placeholder={placeholder} style={inputStyle} />
                      </div>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@company.com'  },
                      { name: 'phone', label: 'Phone Number',  type: 'tel',   placeholder: '+263 77 000 0000' },
                    ].map(({ name, label, type, placeholder }) => (
                      <div key={name}>
                        <label className="label-muted" style={{ display: 'block', marginBottom: '8px', fontSize: '11px' }}>{label}</label>
                        <input required type={type} name={name} value={formState[name]} onChange={handleChange} placeholder={placeholder} style={inputStyle} />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="label-muted" style={{ display: 'block', marginBottom: '8px', fontSize: '11px' }}>Subject</label>
                    <select name="subject" value={formState.subject} onChange={handleChange}
                      style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}>
                      {['Sales', 'Technical Support', 'Partnership', 'Other'].map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="label-muted" style={{ display: 'block', marginBottom: '8px', fontSize: '11px' }}>Message</label>
                    <textarea required name="message" value={formState.message} onChange={handleChange} rows={5}
                      placeholder="Tell us about your requirements..." style={{ ...inputStyle, resize: 'none' }} />
                  </div>

                  <button type="submit" disabled={submitting} className="btn-green"
                    style={{ opacity: submitting ? 0.7 : 1, cursor: submitting ? 'not-allowed' : 'pointer', justifyContent: 'center' }}>
                    {submitting
                      ? <><Loader2 size={15} className="animate-spin" /> Sending...</>
                      : <><Send size={15} /> Send Message</>
                    }
                  </button>
                </form>
              )}
            </FadeSection>
          </div>
        </div>
      </section>
    </main>
  );
}
