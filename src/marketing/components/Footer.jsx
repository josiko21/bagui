import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Instagram,
  Facebook,
  Music2,
  Heart,
  Shield,
  Truck,
  RefreshCw,
  CreditCard,
  Mail,
  ChevronRight,
  ArrowRight,
  Lock,
  Phone,
  MapPin,
  Clock,
  Star,
  Award,
  Gem,
  Leaf,
  Package,
  Gift,
  Moon,
  Sun,
  Users,
  Store
} from 'lucide-react';

const BaguiwearFooter = () => {
  const currentYear = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detectar móvil para acordeones
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  // NUEVA COLECCIÓN
  const nuevaColeccion = [
    { name: 'Primavera-Verano 2024', href: '/Tienda', icon: Sun, isNew: true },
    { name: 'Otoño-Invierno 2024', href: '/Tienda', icon: Moon },
    { name: 'Cápsula Esencial', href: '/Tienda', icon: Package },
    { name: 'Edición Limitada', href: '/Tienda', icon: Gem, isExclusive: true },
    { name: 'Pre-Collection', href: '/Tienda', icon: Star },
  ];

  // TIENDA
  const tienda = [
    { name: 'Tienda', href: '/tienda' },
  ];

  // CONTACTO
  const contacto = [
    { icon: Mail, text: 'contacto@baguiwear.com', href: 'mailto:contacto@baguiwear.com', detail: 'Respuesta en 24h' },
    { icon: Phone, text: '+34 607 083 882', href: 'tel:+34607083882', detail: 'Atención personalizada' },
    { icon: MapPin, text: 'Madrid, España', href: '#', detail: 'Showroom con cita' },
  ];

  // NOSOTROS
  const nosotros = [
    { name: 'Nuestra Historia', href: '/sobrenosotros', icon: Users },
  ];

  // Redes sociales
  const socials = [
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/officialbagui?igsh=NnQwNm4zbXluOTc4', username: '@bagui' },
    { name: 'TikTok', icon: Music2, href: 'https://www.tiktok.com/@official.bagui?_r=1&_t=ZG-93rHaGpuK3d', username: '@bagui' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/baguiwear', username: 'bagui' },
  ];

  // Beneficios minimalistas
  const benefits = [
    { icon: Truck, text: 'Envío gratis', subtext: 'desde 100€' },
    { icon: RefreshCw, text: 'Devoluciones', subtext: '30 días' },
    { icon: Shield, text: 'Pago seguro', subtext: '100% protegido' },
    { icon: Clock, text: 'Atención', subtext: 'Lun-Vie 10-19h' },
  ];

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

    .footer-minimal {
      font-family: 'Inter', sans-serif;
      background-color: #fafafa;
      border-top: 1px solid #eaeaea;
    }

    .footer-link-minimal {
      color: #666;
      font-size: 0.9rem;
      font-weight: 300;
      transition: color 0.2s ease;
      padding: 0.25rem 0;
      display: inline-block;
    }

    .footer-link-minimal:hover {
      color: #000;
    }

    .footer-title {
      color: #000;
      font-size: 0.7rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 1.25rem;
    }

    .social-link-minimal {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid #eaeaea;
      border-radius: 50%;
      color: #666;
      transition: all 0.2s ease;
    }

    .social-link-minimal:hover {
      border-color: #999;
      color: #000;
      transform: translateY(-2px);
    }

    .benefit-minimal {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 0;
    }

    .back-to-top-minimal {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 44px;
      height: 44px;
      background: white;
      border: 1px solid #eaeaea;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      opacity: 0;
      visibility: hidden;
      color: #666;
      z-index: 50;
    }

    .back-to-top-minimal.visible {
      opacity: 1;
      visibility: visible;
    }

    .back-to-top-minimal:hover {
      border-color: #999;
      color: #000;
      transform: translateY(-2px);
    }

    .divider-minimal {
      height: 1px;
      background: linear-gradient(90deg, transparent, #eaeaea, transparent);
      margin: 2rem 0;
    }

    .newsletter-input {
      border: 1px solid #eaeaea;
      padding: 0.75rem 1rem;
      font-size: 0.9rem;
      width: 100%;
      transition: border-color 0.2s ease;
    }

    .newsletter-input:focus {
      outline: none;
      border-color: #999;
    }

    .newsletter-button {
      position: absolute;
      right: 0.5rem;
      top: 50%;
      transform: translateY(-50%);
      color: #666;
      transition: color 0.2s ease;
    }

    .newsletter-button:hover {
      color: #000;
    }

    .badge-new {
      font-size: 0.6rem;
      background: #000;
      color: white;
      padding: 0.15rem 0.4rem;
      border-radius: 12px;
      margin-left: 0.5rem;
      text-transform: uppercase;
    }

    .badge-exclusive {
      font-size: 0.6rem;
      background: #f5f5f5;
      color: #666;
      padding: 0.15rem 0.4rem;
      border-radius: 12px;
      margin-left: 0.5rem;
      text-transform: uppercase;
    }
  `;

  return (
    <>
      <style>{styles}</style>
      
      <footer className="footer-minimal pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Beneficios minimalistas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 pb-8 border-b border-[#eaeaea]">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-minimal">
                <benefit.icon className="w-4 h-4 text-[#666]" />
                <div>
                  <p className="text-xs font-medium text-[#333]">{benefit.text}</p>
                  <p className="text-[10px] text-[#999]">{benefit.subtext}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter - Elemento elegante */}
          <div className="text-center max-w-md mx-auto mb-16">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#666] mb-3">
              Newsletter
            </h3>
            <p className="text-sm text-[#666] mb-4">
              Suscríbete para conocer las novedades antes que nadie
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Tu email"
                className="newsletter-input bg-transparent"
              />
              <button className="newsletter-button">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Footer - Nuevas secciones */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
            
            {/* NUEVA COLECCIÓN */}
            <div>
              <h3 className="footer-title">Nueva Colección</h3>
              <ul className="space-y-2">
                {nuevaColeccion.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <Link to={item.href} className="footer-link-minimal text-sm">
                      {item.name}
                    </Link>
                    {item.isNew && <span className="badge-new">Nuevo</span>}
                    {item.isExclusive && <span className="badge-exclusive">Exclusive</span>}
                  </li>
                ))}
              </ul>
            </div>

            {/* TIENDA */}
            <div>
              <h3 className="footer-title">Tienda</h3>
              <ul className="space-y-2">
                {tienda.map((item, index) => (
                  <li key={index}>
                    <Link to={item.href} className="footer-link-minimal text-sm">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACTO */}
            <div>
              <h3 className="footer-title">Contacto</h3>
              <ul className="space-y-3">
                {contacto.map((item, index) => (
                  <li key={index}>
                    <a href={item.href} className="footer-link-minimal text-sm flex items-start gap-2">
                      <item.icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>
                        <span className="block">{item.text}</span>
                        <span className="text-[10px] text-[#999]">{item.detail}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* NOSOTROS */}
            <div>
              <h3 className="footer-title">Nosotros</h3>
              <ul className="space-y-2">
                {nosotros.map((item, index) => (
                  <li key={index}>
                    <Link to={item.href} className="footer-link-minimal text-sm flex items-center gap-2">
                      <item.icon className="w-3 h-3" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAS (Preguntas Frecuentes) */}
            <div>
              <h3 className="footer-title">Ayuda</h3>
              <ul className="space-y-2">
                <li><Link to="/FAQ" className="footer-link-minimal text-sm">Preguntas Frecuentes</Link></li>
              </ul>
            </div>
          </div>

          {/* Separador minimalista */}
          <div className="divider-minimal"></div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            {/* Social Media */}
            <div className="flex gap-3">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-minimal"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-xs text-[#999] order-first md:order-none">
              © {currentYear} Bagui. Todos los derechos reservados.
            </p>

            {/* Legal Links */}
            <div className="flex gap-4 text-[10px] text-[#999]">
              <Link to="/privacidad" className="hover:text-[#666] transition-colors">
                Privacidad
              </Link>
              <Link to="/terminos" className="hover:text-[#666] transition-colors">
                Términos
              </Link>
              <Link to="/cookies" className="hover:text-[#666] transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className={`back-to-top-minimal ${showBackToTop ? 'visible' : ''}`}
          aria-label="Volver arriba"
        >
          <ChevronRight className="w-5 h-5 rotate-[-90deg]" />
        </button>
      </footer>
    </>
  );
};

export default BaguiwearFooter;