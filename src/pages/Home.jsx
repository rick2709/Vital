import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Headphones, Building2, RefreshCw,
  Cpu, Monitor, Printer, Layers,
  ArrowRight, CheckCircle, Zap,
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

function Counter({ target, suffix = '' }) {
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true;
        const num = parseInt(target, 10);
        const dur = 2000;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(ease * num) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

function FadeSection({ children, className = '', delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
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

const valueProps = [
  {
    Icon: Shield,
    title: 'Certified & Accredited Partner',
    desc: 'Recognised for meeting industry standards and delivering trusted, compliant solutions.',
    img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80',
  },
  {
    Icon: Headphones,
    title: 'Nationwide Support',
    desc: 'Qualified technicians supporting desktops, servers, storage & networking across Zimbabwe.',
    img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&q=80',
  },
  {
    Icon: Building2,
    title: 'Trusted by Leading Institutions',
    desc: 'RBZ, UNICEF, NMB, ZIMSEC, Parirenyatwa, ZHI — organisations that depend on us daily.',
    img: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80',
  },
  {
    Icon: RefreshCw,
    title: 'End-to-End ICT Solutions',
    desc: 'From procurement to deployment and ongoing support — one partner for the full lifecycle.',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80',
  },
];

const solutionCards = [
  {
    Icon: Cpu,
    title: 'Enterprise Infrastructure',
    desc: 'AI servers, storage systems, networking & virtualisation for mission-critical workloads.',
    path: '/products#enterprise',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
  },
  {
    Icon: Monitor,
    title: 'Personal Business Systems',
    desc: 'Workstations, laptops, tablets and mobile computers that power your workforce.',
    path: '/products#personal',
    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
  },
  {
    Icon: Printer,
    title: 'Imaging & Printing Systems',
    desc: 'LaserJet, DesignJet, document scanners and projectors for the modern office.',
    path: '/products#imaging',
    img: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800&q=80',
  },
  {
    Icon: Layers,
    title: 'Software & Services',
    desc: 'Microsoft licensing, cybersecurity, cloud, backup, and managed ICT consulting.',
    path: '/products#software',
    img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
  },
];

const partners = [
  'Dell Technologies', 'HP', 'Lenovo', 'Kaspersky',
  'Veeam', 'Zebra', 'Microsoft', 'Sophos', 'VMware', 'IBM',
];

const stats = [
  { value: '12',  suffix: '+', label: 'Years in ICT'          },
  { value: '7',   suffix: '',  label: 'Global OEM Partners'   },
  { value: '100', suffix: '+', label: 'Organisations Served'  },
  { value: '6',   suffix: '',  label: 'PRAZ Categories'       },
];

export default function Home() {
  return (
    <main style={{ background: '#FFFFFF' }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>

      {/* ══ HERO ══ */}
      <section style={{ background: '#FFFFFF', paddingTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 0' }}>
          <div style={{ background: '#F7F7F7', borderRadius: '24px', overflow: 'hidden', position: 'relative', minHeight: '540px', display: 'flex', alignItems: 'center' }}>
            {/* Background image */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
              <img
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80"
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12 }}
              />
            </div>

            <div style={{ position: 'relative', zIndex: 1, padding: '80px 64px', maxWidth: '700px' }}>
              <div style={{ animation: 'fadeInUp 0.5s ease 0.1s both', opacity: 0 }}>
                <span className="label-eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
                  <span style={{ width: '6px', height: '6px', background: '#D9881E', borderRadius: '50%', display: 'inline-block' }} />
                  Enterprise ICT Solutions — Zimbabwe
                </span>
              </div>

              <h1 style={{ animation: 'fadeInUp 0.6s ease 0.25s both', opacity: 0, marginBottom: '20px' }}>
                Powering the Future of Business Through Intelligent Technology
              </h1>

              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '18px', color: '#636363', lineHeight: 1.7, maxWidth: '520px', marginBottom: '36px', animation: 'fadeInUp 0.6s ease 0.4s both', opacity: 0 }}>
                AI-driven ICT solutions designed for performance, security, and digital transformation —
                empowering organisations to operate smarter and scale confidently.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '40px', animation: 'fadeInUp 0.6s ease 0.55s both', opacity: 0 }}>
                <Link to="/about#contact" className="btn-green">
                  Request a Quote <ArrowRight size={15} />
                </Link>
                <Link to="/products" className="btn-outline">
                  Explore Solutions
                </Link>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', animation: 'fadeInUp 0.6s ease 0.7s both', opacity: 0 }}>
                {['PRAZ Registered', 'Dell Partner', 'HP Authorized', 'Microsoft Partner'].map((b) => (
                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle size={13} color="#20A45A" />
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: '#636363' }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ VALUE PROPS ══ */}
      <section style={{ padding: '100px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <FadeSection style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span className="label-eyebrow" style={{ display: 'block', marginBottom: '12px' }}>Why Vital Computers</span>
            <h2 style={{ maxWidth: '480px', margin: '0 auto' }}>Built on trust. Driven by technology.</h2>
          </FadeSection>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {valueProps.map(({ Icon, title, desc, img }) => (
              <div key={title} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ height: '180px', overflow: 'hidden' }}>
                  <img
                    src={img}
                    alt={title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0, transition: 'opacity 0.5s ease, transform 0.4s ease' }}
                    onLoad={e => { e.currentTarget.style.opacity = '1'; }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
                  />
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{ width: '36px', height: '36px', background: '#E9F6EF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                    <Icon size={16} color="#20A45A" />
                  </div>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '8px' }}>{title}</h3>
                  <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#636363', lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ══ SOLUTIONS ══ */}
      <section style={{ padding: '100px 0', background: '#F7F7F7' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <FadeSection style={{ marginBottom: '56px' }}>
            <span className="label-eyebrow" style={{ display: 'block', marginBottom: '12px' }}>Our Portfolio</span>
            <h2 style={{ maxWidth: '520px' }}>Intelligent Solutions for Every Layer of Your Business</h2>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: '#636363', marginTop: '12px', maxWidth: '440px' }}>
              From edge to cloud — certified, enterprise-grade technology across your full IT stack.
            </p>
          </FadeSection>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {solutionCards.map(({ Icon, title, desc, path, img }) => (
              <Link key={title} to={path} style={{ textDecoration: 'none', display: 'block' }}>
                <div className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}>
                  <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={img}
                      alt={title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0, transition: 'opacity 0.5s ease, transform 0.4s ease' }}
                      onLoad={e => { e.currentTarget.style.opacity = '1'; }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
                    />
                  </div>
                  <div style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <div style={{ width: '32px', height: '32px', background: '#E9F6EF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={15} color="#20A45A" />
                      </div>
                      <h3 style={{ fontSize: '16px', fontWeight: 600 }}>{title}</h3>
                    </div>
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#636363', lineHeight: 1.6, marginBottom: '14px' }}>{desc}</p>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', fontWeight: 600, color: '#20A45A', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      Explore <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </Stagger>

          <FadeSection style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/products" className="btn-dark">View All Solutions</Link>
          </FadeSection>
        </div>
      </section>

      {/* ══ PARTNERS STRIP ══ */}
      <section style={{ padding: '80px 0', background: '#FFFFFF', borderTop: '1px solid #E8E8E8', borderBottom: '1px solid #E8E8E8' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', marginBottom: '40px' }}>
          <FadeSection style={{ textAlign: 'center' }}>
            <span className="label-muted" style={{ display: 'block', marginBottom: '10px' }}>Our Partners</span>
            <h2>Trusted Global OEM Partnerships</h2>
          </FadeSection>
        </div>

        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: '16px', width: 'max-content', animation: 'scrollLeft 28s linear infinite' }}>
            {[...partners, ...partners].map((name, i) => (
              <div key={i} style={{
                flexShrink: 0, padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '180px',
                borderRadius: '50px', background: '#F7F7F7', border: '1px solid #E8E8E8',
                transition: 'border-color 0.2s, background 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#20A45A'; e.currentTarget.style.background = '#E9F6EF'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#E8E8E8'; e.currentTarget.style.background = '#F7F7F7'; }}
              >
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '14px', color: '#636363', whiteSpace: 'nowrap' }}>{name}</span>
              </div>
            ))}
          </div>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '80px', background: 'linear-gradient(to right, #FFFFFF, transparent)', pointerEvents: 'none', zIndex: 1 }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '80px', background: 'linear-gradient(to left, #FFFFFF, transparent)', pointerEvents: 'none', zIndex: 1 }} />
        </div>
      </section>

      {/* ══ STATS — Dark ══ */}
      <section className="section-dark" style={{ padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        <NeuralMesh className="opacity-20" />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <Stagger className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map(({ value, suffix, label }, i) => (
              <div key={label} style={{
                textAlign: 'center', padding: '40px 24px',
                borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
              }}>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(2.8rem, 5vw, 4rem)', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '8px' }}>
                  <Counter target={value} suffix={suffix} />
                </div>
                <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{label}</p>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ══ CLIENTS ══ */}
      <section style={{ padding: '100px 0', background: '#FFFFFF' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <FadeSection style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="label-muted" style={{ display: 'block', marginBottom: '10px' }}>Proven Track Record</span>
            <h2>Trusted by Zimbabwe's Leading Institutions</h2>
          </FadeSection>
          <Stagger className="flex flex-wrap justify-center gap-3">
            {['Reserve Bank of Zimbabwe', 'UNICEF', 'NMB Bank', 'ZIMSEC', 'Parirenyatwa Hospital', 'Zimbabwe Health Institute', 'Government Ministries', 'Leading Corporates'].map((name) => (
              <div key={name} className="badge" style={{ fontSize: '13px', fontWeight: 500, padding: '10px 20px' }}>
                {name}
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ══ CTA — Dark ══ */}
      <section className="section-dark" style={{ padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
        <NeuralMesh className="opacity-20" />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <div style={{ width: '600px', height: '300px', borderRadius: '50%', background: 'rgba(32,164,90,0.06)', filter: 'blur(80px)' }} />
        </div>

        <div style={{ maxWidth: '640px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <FadeSection>
            <div style={{ width: '48px', height: '48px', background: '#20A45A', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Zap size={24} color="#FFFFFF" />
            </div>
            <span className="label-eyebrow" style={{ display: 'block', marginBottom: '16px' }}>Take the Next Step</span>
            <h2 style={{ color: '#FFFFFF', marginBottom: '20px' }}>
              Ready to Transform Your IT Infrastructure?
            </h2>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '17px', color: 'rgba(255,255,255,0.6)', maxWidth: '440px', margin: '0 auto 40px', lineHeight: 1.7 }}>
              Partner with Zimbabwe's most trusted ICT solutions provider and unlock the power of intelligent technology.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
              <Link to="/about#contact" className="btn-green">
                Get in Touch <ArrowRight size={15} />
              </Link>
              <Link to="/products" className="btn-outline" style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}>
                View All Solutions
              </Link>
            </div>
          </FadeSection>
        </div>
      </section>
    </main>
  );
}
