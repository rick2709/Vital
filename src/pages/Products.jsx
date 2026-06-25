import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Cpu, HardDrive, Network, Layers, Code,
  Monitor, Laptop, Tablet, Smartphone,
  Printer, ScanLine, Projector, FileText,
  Shield, Cloud, Lock, Mail, Database,
  Settings, Users, BarChart3, ArrowRight,
  ChevronRight, Server, Zap,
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
              transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
            }}>{child}</div>
          ))
        : children}
    </div>
  );
}

const categories = [
  {
    id: 'enterprise',
    label: 'Enterprise Infrastructure',
    Icon: Server,
    intro: "Mission-critical infrastructure built for performance, resilience, and AI readiness. From hyperscale data centres to edge deployments, we deliver solutions that underpin Zimbabwe's most demanding workloads.",
    products: [
      { Icon: Cpu,       name: 'AI Server Solutions', desc: 'High-performance compute platforms for AI, ML, and HPC workloads. Dell PowerEdge, HP ProLiant, Lenovo ThinkSystem.' },
      { Icon: HardDrive, name: 'Storage Systems',     desc: 'Enterprise SAN, NAS, and all-flash arrays for mission-critical data. Dell EMC, HP Nimble, Lenovo ThinkSystem DS.'    },
      { Icon: Network,   name: 'Networking',          desc: 'Core, distribution and access switching, SD-WAN, and wireless infrastructure for high-availability environments.'     },
      { Icon: Layers,    name: 'Virtualisation',      desc: 'VMware vSphere, Microsoft Hyper-V and container platforms that maximise resource utilisation and business agility.'  },
    ],
  },
  {
    id: 'personal',
    label: 'Personal Business Systems',
    Icon: Monitor,
    intro: 'Enterprise-grade end-user devices that empower your workforce — from high-performance workstations for power users to rugged mobile computers for field teams.',
    products: [
      { Icon: Monitor,    name: 'Desktop Workstations', desc: 'Dell OptiPlex, HP EliteDesk, and Lenovo ThinkCentre systems built for reliability and long-term deployment cycles.'    },
      { Icon: Laptop,     name: 'Laptops & Notebooks',  desc: 'Business-class laptops with enterprise management, security chips, and extended warranty from Dell, HP, and Lenovo.'  },
      { Icon: Tablet,     name: 'Tablets',              desc: 'Microsoft Surface, HP Elite x2, and Lenovo ThinkPad X-series detachables for mobile professionals.'                   },
      { Icon: Smartphone, name: 'Mobile Computers',     desc: 'Zebra rugged handheld computers and barcode scanners for retail, logistics, and field service operations.'            },
    ],
  },
  {
    id: 'imaging',
    label: 'Imaging & Printing Systems',
    Icon: Printer,
    intro: 'Complete document management and output solutions — from high-volume office printing to wide-format design output and intelligent document capture.',
    products: [
      { Icon: Printer,   name: 'LaserJet Printers',       desc: 'HP LaserJet Enterprise MFP solutions for high-volume mono and colour printing with advanced security features.'     },
      { Icon: FileText,  name: 'DesignJet Printers',       desc: 'HP DesignJet wide-format plotters for engineering, architecture, and creative professional output.'                },
      { Icon: ScanLine,  name: 'Document Scanners',        desc: 'High-speed departmental and production scanners for digitisation, archiving, and workflow automation.'              },
      { Icon: Projector, name: 'Projectors & Displays',    desc: 'Laser projectors and large-format displays for boardrooms, training centres, and public venues.'                   },
    ],
  },
  {
    id: 'software',
    label: 'Software & Services',
    Icon: Code,
    intro: 'End-to-end software licensing, cybersecurity, cloud, and managed services — everything you need to protect, optimise, and transform your digital operations.',
    products: [
      { Icon: Shield,    name: 'Microsoft Licensing',         desc: 'Microsoft 365, Azure, Windows Server, and SQL Server licensing via CSP and EA agreements with local billing.'    },
      { Icon: Lock,      name: 'Kaspersky Endpoint Security', desc: 'Enterprise-grade endpoint protection, EDR, and threat intelligence for workstations, servers, and mobile.'      },
      { Icon: Users,     name: 'PAM Solutions',               desc: 'Privileged Access Management — secure, control, and audit privileged account activity across your infrastructure.' },
      { Icon: Mail,      name: 'Proofpoint Email Security',   desc: 'Advanced threat protection, DLP, and email continuity for the modern threat landscape.'                           },
      { Icon: Database,  name: 'Backup & Recovery (Veeam)',   desc: 'Veeam-powered backup, replication, and disaster recovery for virtual, physical, and cloud workloads.'            },
      { Icon: Cloud,     name: 'Cloud & Hybrid Services',     desc: 'Azure-led hybrid cloud architecture, migration, and optimisation tailored for Zimbabwean connectivity.'           },
      { Icon: Settings,  name: 'Managed Support Services',    desc: 'Proactive monitoring, patch management, helpdesk, and on-site support with defined SLA commitments.'             },
      { Icon: BarChart3, name: 'ICT Consulting',              desc: 'Technology roadmap planning, procurement advisory, and digital transformation strategy for CIOs and IT leaders.' },
    ],
  },
];

function ProductCard({ Icon, name, desc }) {
  return (
    <div className="card" style={{ padding: '24px', height: '100%' }}>
      <div style={{ width: '40px', height: '40px', background: '#E9F6EF', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
        <Icon size={18} color="#20A45A" />
      </div>
      <h4 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '15px', color: '#000000', marginBottom: '8px', letterSpacing: '-0.01em' }}>{name}</h4>
      <p style={{ fontFamily: 'Manrope, sans-serif', color: '#636363', fontSize: '13px', lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

export default function Products() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('enterprise');

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash && categories.find(c => c.id === hash)) {
      setActiveTab(hash);
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [location.hash]);

  return (
    <main style={{ background: '#FFFFFF' }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ══ HERO ══ */}
      <section style={{ background: '#FFFFFF', paddingTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 0' }}>
          <div style={{ background: '#F7F7F7', borderRadius: '24px', overflow: 'hidden', position: 'relative', minHeight: '440px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: 0 }}>
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80"
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.07 }}
              />
            </div>
            <div style={{ position: 'relative', zIndex: 1, padding: '80px 40px', textAlign: 'center', maxWidth: '680px' }}>
              <span className="label-eyebrow" style={{ display: 'block', marginBottom: '16px', animation: 'fadeInUp 0.5s ease 0.1s both', opacity: 0 }}>
                Products & Solutions
              </span>
              <h1 style={{ marginBottom: '20px', animation: 'fadeInUp 0.5s ease 0.25s both', opacity: 0 }}>
                Empowering Your Business With Intelligent Technology
              </h1>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '17px', color: '#636363', lineHeight: 1.7, marginBottom: '36px', animation: 'fadeInUp 0.5s ease 0.4s both', opacity: 0 }}>
                From enterprise data centres to end-user devices — certified, end-to-end ICT solutions built for performance, security, and scale.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', animation: 'fadeInUp 0.5s ease 0.55s both', opacity: 0 }}>
                <Link to="/about#contact" className="btn-green">Request a Quote <ArrowRight size={15} /></Link>
                <a href="#enterprise" className="btn-outline">Explore Solutions</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STICKY TAB NAV ══ */}
      <div style={{
        position: 'sticky', top: '64px', zIndex: 30,
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E8E8E8',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="flex overflow-x-auto scrollbar-hide">
            {categories.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '16px 20px',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: activeTab === id ? '#000000' : '#636363',
                  borderBottom: activeTab === id ? '2px solid #20A45A' : '2px solid transparent',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: activeTab === id ? '2px solid #20A45A' : '2px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s',
                  outline: 'none',
                }}
              >
                <Icon size={14} color={activeTab === id ? '#20A45A' : '#636363'} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══ CATEGORY SECTIONS ══ */}
      <div>
        {categories.map(({ id, label, Icon, intro, products }, ci) => (
          <section
            key={id}
            id={id}
            style={{ padding: '100px 0', background: ci % 2 === 0 ? '#FFFFFF' : '#F7F7F7' }}
          >
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
              <FadeSection style={{ marginBottom: '48px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                  <div style={{ width: '52px', height: '52px', background: '#E9F6EF', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={24} color="#20A45A" />
                  </div>
                  <div>
                    <span className="label-muted" style={{ display: 'block', marginBottom: '8px', fontSize: '11px' }}>{`0${ci + 1} — Category`}</span>
                    <h2 style={{ marginBottom: '12px' }}>{label}</h2>
                    <p style={{ fontFamily: 'Manrope, sans-serif', color: '#636363', fontSize: '15px', lineHeight: 1.7, maxWidth: '580px' }}>{intro}</p>
                  </div>
                </div>
              </FadeSection>

              <Stagger className={`grid gap-4 ${id === 'software' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'}`}>
                {products.map((p) => (
                  <ProductCard key={p.name} {...p} />
                ))}
              </Stagger>

              <FadeSection delay={200} style={{ marginTop: '32px' }}>
                <Link to="/about#contact"
                  style={{ fontFamily: 'Manrope, sans-serif', display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '14px', fontWeight: 600, color: '#20A45A', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#189650'}
                  onMouseLeave={e => e.currentTarget.style.color = '#20A45A'}
                >
                  <ChevronRight size={15} />
                  Request a quote for {label}
                </Link>
              </FadeSection>
            </div>
          </section>
        ))}
      </div>

      {/* ══ BOTTOM CTA — Dark ══ */}
      <section className="section-dark" style={{ padding: '100px 0', position: 'relative', overflow: 'hidden' }}>
        <NeuralMesh className="opacity-20" />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <div style={{ width: '600px', height: '300px', borderRadius: '50%', background: 'rgba(32,164,90,0.06)', filter: 'blur(80px)' }} />
        </div>
        <div style={{ maxWidth: '640px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <FadeSection>
            <div style={{ width: '48px', height: '48px', background: '#20A45A', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Zap size={24} color="#FFFFFF" />
            </div>
            <span className="label-eyebrow" style={{ display: 'block', marginBottom: '16px' }}>Custom Solutions</span>
            <h2 style={{ color: '#FFFFFF', marginBottom: '16px' }}>Need a Custom Solution?</h2>
            <p style={{ fontFamily: 'Manrope, sans-serif', color: 'rgba(255,255,255,0.6)', fontSize: '16px', marginBottom: '32px', lineHeight: 1.7 }}>
              Our certified engineers will design an ICT solution tailored to your exact requirements, budget, and timeline.
            </p>
            <Link to="/about#contact" className="btn-green">
              Talk to an Expert <ArrowRight size={15} />
            </Link>
          </FadeSection>
        </div>
      </section>
    </main>
  );
}
