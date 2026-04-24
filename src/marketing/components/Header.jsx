// Header.jsx - VERSIÓN DEFINITIVA - Diseño original con "bagui"
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Home,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Clock,
  Star,
  Gift,
  Truck,
  Percent,
  Award,
  Phone,
  Mail,
  MapPin,
  HelpCircle,
  Shield,
  CreditCard,
  RefreshCw,
  Headphones,
  FileText,
  Users,
  Gem
} from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hideHeader, setHideHeader] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showFaqDropdown, setShowFaqDropdown] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const faqRef = useRef(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const dropdownTimeout = useRef(null);

  // Detectar móvil
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Mensajes promocionales - EN ESPAÑOL (colores originales)
  const messages = useMemo(() => [
    {
      icon: Sparkles,
      text: 'Nueva colección',
      highlight: '20% de descuento',
      subtext: 'Por tiempo limitado',
      link: '/tienda',
      color: 'text-amber-600',
      bgColor: 'bg-gradient-to-r from-amber-50 via-amber-100/30 to-amber-50',
      borderColor: 'border-amber-200',
      glow: 'shadow-[0_4px_20px_rgba(245,158,11,0.15)]'
    },
    {
      icon: Truck,
      text: 'Envío gratuito',
      highlight: 'pedidos +100€',
      subtext: 'Peninsula y Baleares',
      link: '/tienda',
      color: 'text-amber-600',
      bgColor: 'bg-gradient-to-r from-amber-50 via-amber-100/30 to-amber-50',
      borderColor: 'border-amber-200',
      glow: 'shadow-[0_4px_20px_rgba(245,158,11,0.15)]'
    },
    {
      icon: Gift,
      text: 'Primera compra',
      highlight: '10% descuento',
      subtext: 'Bienvenida',
      link: '/tienda',
      color: 'text-amber-600',
      bgColor: 'bg-gradient-to-r from-amber-50 via-amber-100/30 to-amber-50',
      borderColor: 'border-amber-200',
      glow: 'shadow-[0_4px_20px_rgba(245,158,11,0.15)]'
    },
    {
      icon: Award,
      text: 'Programa VIP',
      highlight: 'Puntos dobles',
      subtext: 'Beneficios exclusivos',
      link: '/tienda',
      color: 'text-amber-600',
      bgColor: 'bg-gradient-to-r from-amber-50 via-amber-100/30 to-amber-50',
      borderColor: 'border-amber-200',
      glow: 'shadow-[0_4px_20px_rgba(245,158,11,0.15)]'
    },
    {
      icon: Percent,
      text: 'Rebajas privadas',
      highlight: 'Hasta 30% OFF',
      subtext: 'Selección especial',
      link: '/tienda',
      color: 'text-amber-600',
      bgColor: 'bg-gradient-to-r from-amber-50 via-amber-100/30 to-amber-50',
      borderColor: 'border-amber-200',
      glow: 'shadow-[0_4px_20px_rgba(245,158,11,0.15)]'
    }
  ], []);

  // FAQ Items - EN ESPAÑOL (colores originales)
  const faqItems = useMemo(() => [
    {
      icon: HelpCircle,
      title: 'Preguntas frecuentes',
      description: 'Todas tus dudas resueltas',
      link: '/FAQ',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      icon: Truck,
      title: 'Envíos y entregas',
      description: 'Plazos y seguimiento',
      link: '/FAQ#envios',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      icon: RefreshCw,
      title: 'Devoluciones',
      description: 'Cambios y reembolsos',
      link: '/FAQ#devoluciones',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      icon: Shield,
      title: 'Garantía',
      description: 'Productos de calidad',
      link: '/FAQ#garantia',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      icon: CreditCard,
      title: 'Pagos',
      description: 'Métodos seguros',
      link: '/FAQ#pagos',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      icon: Headphones,
      title: 'Atención al cliente',
      description: 'Estamos para ayudarte',
      link: '/contacto',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    }
  ], []);

  // Categorías principales para desktop
  const desktopCategories = useMemo(() => [
    { name: 'Inicio', href: '/', icon: Home },
    { name: 'Tienda', href: '/tienda', icon: Sparkles },
    { name: 'LookBook', href: '/lookbook', icon: Award },
    { name: 'Sobre Nosotros', href: '/sobrenosotros', icon: Users },
    { name: 'Contacto', href: '/contacto', icon: Phone },
    { name: 'FAQ', href: '/FAQ', icon: HelpCircle, hasDropdown: true }
  ], []);

  // Optimizar scroll
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          setHideHeader(currentScrollY > lastScrollY && currentScrollY > 100);
          setIsScrolled(currentScrollY > 10);
          setLastScrollY(currentScrollY);
          setShowFaqDropdown(false);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Rotación automática
  useEffect(() => {
    if (!isPaused && bannerVisible && messages.length > 0) {
      const interval = setInterval(() => {
        setCurrentMessage((prev) => (prev + 1) % messages.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused, bannerVisible, messages.length]);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (faqRef.current && !faqRef.current.contains(event.target)) {
        setShowFaqDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cerrar menú al cambiar ruta
  useEffect(() => {
    setIsMenuOpen(false);
    setShowFaqDropdown(false);
  }, [location]);

  // Prevenir scroll cuando menú abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Gestos táctiles mejorados
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (!isMenuOpen) return;
    
    const touchEndX = e.touches[0].clientX;
    const touchEndY = e.touches[0].clientY;
    const diffX = touchEndX - touchStartX.current;
    const diffY = Math.abs(touchEndY - touchStartY.current);
    
    if (diffX < -50 && diffY < 100) {
      setIsMenuOpen(false);
    }
  };

  // Navegación optimizada
  const handleNavigation = useCallback((path) => {
    setIsMenuOpen(false);
    setShowFaqDropdown(false);
    navigate(path);
  }, [navigate]);

  // Handlers para dropdown FAQ
  const handleFaqMouseEnter = () => {
    if (dropdownTimeout.current) {
      clearTimeout(dropdownTimeout.current);
    }
    setShowFaqDropdown(true);
  };

  const handleFaqMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setShowFaqDropdown(false);
    }, 200);
  };

  // Mensaje actual
  const message = messages[currentMessage];
  const MessageIcon = message?.icon;

  // Estilos originales - con colores ámbar/dorado
  const styles = useMemo(() => `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Cormorant+Garamond:wght@300;400;500;600&family=Montserrat:wght@300;400;500;600&display=swap');

    /* Animaciones base */
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-100%); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }

    @keyframes glow {
      0%, 100% { filter: drop-shadow(0 0 5px rgba(245,158,11,0.2)); }
      50% { filter: drop-shadow(0 0 15px rgba(245,158,11,0.4)); }
    }

    @keyframes gemPulse {
      0%, 100% { transform: scale(1); opacity: 0.8; }
      50% { transform: scale(1.2); opacity: 1; }
    }

    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }

    /* Header container */
    .header-container {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 50;
      transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      will-change: transform;
    }

    .header-container.hidden {
      transform: translateY(-100%);
    }

    /* Banner styles */
    .promo-banner {
      animation: slideDown 0.5s ease-out;
    }

    .dot-indicator {
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
    }

    .dot-indicator.active {
      width: 32px;
      background: linear-gradient(90deg, #f59e0b, #d97706);
    }

    /* Brand styles - BAGUI con colores originales */
    .brand-container {
      display: inline-flex;
      flex-direction: column;
      align-items: flex-start;
      text-decoration: none;
      animation: scaleIn 0.8s ease-out;
      position: relative;
      padding: 0 4px;
    }

    .brand-container::before {
      content: '';
      position: absolute;
      top: -8px;
      left: -12px;
      right: -12px;
      bottom: -8px;
      background: radial-gradient(circle at 30% 30%, rgba(245,158,11,0.08), transparent 70%);
      opacity: 0;
      transition: opacity 0.5s ease;
      pointer-events: none;
      border-radius: 20px;
    }

    .brand-container:hover::before {
      opacity: 1;
    }

    .brand-name {
      font-family: 'Playfair Display', 'Times New Roman', serif;
      font-size: 2.6rem;
      font-weight: 500;
      letter-spacing: 6px;
      background: linear-gradient(
        135deg,
        #1a1a1a 0%,
        #b45309 25%,
        #f59e0b 45%,
        #fbbf24 55%,
        #f59e0b 65%,
        #b45309 85%,
        #1a1a1a 100%
      );
      background-size: 250% 100%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmer 5s infinite linear;
      text-transform: lowercase;
      line-height: 1;
      margin: 0;
      padding: 0;
      position: relative;
    }

    .brand-name::after {
      content: '';
      position: absolute;
      bottom: 6px;
      left: 15%;
      width: 70%;
      height: 1px;
      background: linear-gradient(90deg, transparent, #f59e0b, #fbbf24, #f59e0b, transparent);
      transform: scaleX(0);
      transition: transform 0.5s ease;
    }

    .brand-container:hover .brand-name::after {
      transform: scaleX(1);
    }

    .brand-gem {
      display: inline-block;
      margin: 0 2px;
      animation: gemPulse 3s ease-in-out infinite;
    }

    .brand-dot {
      display: inline-block;
      width: 4px;
      height: 4px;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      border-radius: 50%;
      margin: 0 3px;
      animation: glow 2s ease-in-out infinite;
      opacity: 0.9;
      transition: all 0.3s ease;
      box-shadow: 0 0 8px rgba(245,158,11,0.6);
    }

    .brand-container:hover .brand-dot {
      transform: scale(1.8) translateY(-2px);
      margin: 0 5px;
      box-shadow: 0 0 12px rgba(245,158,11,0.8);
    }

    /* Navigation styles */
    .nav-item {
      position: relative;
      padding: 0.5rem 1rem;
      font-size: 0.95rem;
      font-weight: 500;
      color: #4b5563;
      transition: all 0.3s ease;
      border-radius: 0.5rem;
      font-family: 'Montserrat', sans-serif;
    }

    .nav-item::before {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 2px;
      background: linear-gradient(90deg, #f59e0b, #d97706);
      transition: width 0.3s ease;
    }

    .nav-item:hover {
      color: #f59e0b;
      background: rgba(245, 158, 11, 0.05);
    }

    .nav-item:hover::before {
      width: 60%;
    }

    .nav-item.active {
      color: #f59e0b;
      background: rgba(245, 158, 11, 0.1);
    }

    .nav-item.active::before {
      width: 60%;
    }

    /* FAQ Dropdown styles */
    .faq-dropdown {
      position: absolute;
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
      width: 520px;
      background: white;
      border-radius: 1rem;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(245,158,11,0.15);
      padding: 1.25rem;
      animation: slideUp 0.3s ease-out;
      z-index: 60;
      margin-top: 0.75rem;
      border: 1px solid rgba(245,158,11,0.2);
    }

    .faq-dropdown::before {
      content: '';
      position: absolute;
      top: -6px;
      left: 50%;
      transform: translateX(-50%) rotate(45deg);
      width: 14px;
      height: 14px;
      background: white;
      border-left: 1px solid rgba(245,158,11,0.2);
      border-top: 1px solid rgba(245,158,11,0.2);
    }

    .faq-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }

    .faq-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem;
      border-radius: 0.75rem;
      transition: all 0.3s ease;
      text-decoration: none;
      color: #4b5563;
      border: 1px solid transparent;
    }

    .faq-item:hover {
      background: #f9fafb;
      border-color: #f59e0b;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(245,158,11,0.12);
    }

    .faq-icon-wrapper {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .faq-item:hover .faq-icon-wrapper {
      transform: scale(1.1) rotate(5deg);
    }

    .faq-text {
      flex: 1;
    }

    .faq-title {
      font-size: 0.9rem;
      font-weight: 600;
      color: #1f2937;
    }

    .faq-description {
      font-size: 0.75rem;
      color: #6b7280;
      margin-top: 2px;
    }

    /* Mobile menu styles */
    .mobile-menu-overlay {
      backdrop-filter: blur(8px);
      transition: opacity 0.3s ease;
    }

    .mobile-menu {
      transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 10px 0 30px rgba(0, 0, 0, 0.2);
    }

    .mobile-menu-item {
      position: relative;
      overflow: hidden;
    }

    .mobile-menu-item::after {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(245,158,11,0.08), transparent);
      transition: left 0.5s ease;
    }

    .mobile-menu-item:hover::after {
      left: 100%;
    }

    .mobile-menu-item.active {
      background: linear-gradient(90deg, rgba(245,158,11,0.08), transparent);
    }

    /* Responsive */
    @media (max-width: 640px) {
      .brand-name {
        font-size: 2rem;
        letter-spacing: 4px;
      }
      .brand-dot {
        width: 3px;
        height: 3px;
        margin: 0 2px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `, []);

  return (
    <>
      <style>{styles}</style>

      {/* Skip link */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-xl z-[60] shadow-lg font-medium"
      >
        Saltar al contenido principal
      </a>

      {/* Header container */}
      <div className={`header-container ${hideHeader ? 'hidden' : ''}`}>
        
        {/* Banner promocional EN ESPAÑOL - colores originales */}
        {bannerVisible && (
          <div className={`${message.bgColor} border-b ${message.borderColor} w-full promo-banner ${message.glow}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-12 md:h-14">
                
                {/* Info desktop izquierda - EN ESPAÑOL */}
                <div className="hidden md:flex items-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <Clock className="w-4 h-4" />
                    <span>Ofertas limitadas</span>
                  </div>
                  <div className="w-px h-4 bg-stone-200"></div>
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>4.9/5 valoraciones</span>
                  </div>
                </div>

                {/* Mensaje central EN ESPAÑOL */}
                <div className="flex-1 flex justify-center">
                  <div 
                    className="flex items-center gap-2 max-w-full"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    {isMobile && (
                      <button
                        onClick={() => setCurrentMessage((prev) => (prev - 1 + messages.length) % messages.length)}
                        className="md:hidden w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200/50 active:bg-stone-200 transition-colors"
                        aria-label="Anterior"
                      >
                        <ChevronLeft className="w-4 h-4 text-stone-600" />
                      </button>
                    )}

                    <button 
                      onClick={() => handleNavigation(message.link)}
                      className="flex items-center gap-1.5 sm:gap-2 hover:opacity-80 transition-opacity group flex-1 justify-center px-1"
                    >
                      <MessageIcon className={`w-4 h-4 ${message.color} flex-shrink-0`} />
                      <span className="text-xs sm:text-sm text-stone-700 truncate font-medium">
                        {message.text}
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold ${message.color} whitespace-nowrap`}>
                        {message.highlight}
                      </span>
                      {!isMobile && (
                        <>
                          <span className="hidden md:inline text-xs text-stone-400">
                            {message.subtext}
                          </span>
                          <ChevronRight className={`w-4 h-4 ${message.color} opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0`} />
                        </>
                      )}
                    </button>

                    {isMobile && (
                      <button
                        onClick={() => setCurrentMessage((prev) => (prev + 1) % messages.length)}
                        className="md:hidden w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200/50 active:bg-stone-200 transition-colors"
                        aria-label="Siguiente"
                      >
                        <ChevronRight className="w-4 h-4 text-stone-600" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Indicadores y botón cerrar */}
                <div className="flex items-center gap-4">
                  {!isMobile && (
                    <div className="hidden md:flex items-center gap-1">
                      {messages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentMessage(index)}
                          className={`dot-indicator h-1.5 rounded-full transition-all duration-300 ${
                            index === currentMessage 
                              ? 'w-8 bg-amber-500' 
                              : 'w-1.5 bg-stone-300 hover:bg-stone-400'
                          }`}
                          aria-label={`Mensaje ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => setBannerVisible(false)}
                    className="p-1.5 rounded-full hover:bg-stone-200/50 active:bg-stone-200 transition-colors"
                    aria-label="Cerrar banner"
                  >
                    <X className="w-4 h-4 text-stone-400" />
                  </button>
                </div>
              </div>

              {/* Barra de progreso */}
              <div className="relative h-0.5 w-full bg-stone-100">
                <div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 transition-all duration-500 ease-out"
                  style={{ width: `${((currentMessage + 1) / messages.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Header principal - SIN CARRITO */}
        <header 
          className={`w-full transition-all duration-300 ${
            isScrolled 
              ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
              : 'bg-white py-3'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between">
              
              {/* Brand - BAGUI con colores originales */}
              <Link to="/" className="brand-container group" aria-label="Bagui - Inicio">
                <div className="relative">
                  <h1 className="brand-name">
                    <span>b</span>
                    <span className="brand-dot"></span>
                    <span>a</span>
                    <span className="brand-dot"></span>
                    <span>g</span>
                    <span className="brand-gem">
                      <Gem className="w-5 h-5 inline-block text-amber-500" style={{ animation: 'gemPulse 3s infinite' }} />
                    </span>
                    <span>i</span>
                  </h1>
                </div>
              </Link>

              {/* Navegación Desktop con FAQ incluido */}
              <nav className="hidden lg:flex items-center space-x-1">
                {desktopCategories.map((category) => (
                  <div
                    key={category.name}
                    className="relative"
                    onMouseEnter={category.name === 'FAQ' ? handleFaqMouseEnter : undefined}
                    onMouseLeave={category.name === 'FAQ' ? handleFaqMouseLeave : undefined}
                  >
                    {category.name === 'FAQ' ? (
                      <>
                        <button
                          ref={faqRef}
                          className={`nav-item flex items-center gap-1 ${
                            location.pathname.includes('FAQ') || location.pathname.includes('faq')
                              ? 'active'
                              : ''
                          }`}
                          onClick={() => handleNavigation(category.href)}
                        >
                          <category.icon className="w-4 h-4" />
                          <span>{category.name}</span>
                          <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${
                            showFaqDropdown ? 'rotate-90' : ''
                          }`} />
                        </button>

                        {/* FAQ Dropdown */}
                        {showFaqDropdown && (
                          <div className="faq-dropdown">
                            <div className="faq-grid">
                              {faqItems.map((item, index) => (
                                <Link
                                  key={index}
                                  to={item.link}
                                  className="faq-item"
                                  onClick={() => setShowFaqDropdown(false)}
                                >
                                  <div className={`faq-icon-wrapper ${item.bgColor}`}>
                                    <item.icon className={`w-5 h-5 ${item.color}`} />
                                  </div>
                                  <div className="faq-text">
                                    <div className="faq-title">{item.title}</div>
                                    <div className="faq-description">{item.description}</div>
                                  </div>
                                </Link>
                              ))}
                            </div>
                            
                            {/* Ver todas las FAQ */}
                            <Link
                              to="/FAQ"
                              className="block mt-3 pt-3 text-center text-sm text-amber-600 hover:text-amber-700 font-medium border-t border-amber-100 transition-colors"
                              onClick={() => setShowFaqDropdown(false)}
                            >
                              Ver todas las preguntas frecuentes
                              <ChevronRight className="w-4 h-4 inline ml-1" />
                            </Link>
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={category.href}
                        className={`nav-item flex items-center gap-1 ${
                          location.pathname === category.href ? 'active' : ''
                        }`}
                      >
                        <category.icon className="w-4 h-4" />
                        <span>{category.name}</span>
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* Solo botón menú móvil - SIN CARRITO */}
              <div className="flex items-center">
                <button
                  onClick={() => setIsMenuOpen(true)}
                  className="lg:hidden p-2.5 text-gray-600 hover:text-amber-600 transition-colors rounded-full hover:bg-amber-50 active:bg-amber-100"
                  aria-label="Abrir menú"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Menú Móvil Premium - SIN CARRITO */}
      <div 
        className={`
          fixed inset-0 mobile-menu-overlay z-50 transition-opacity duration-300 lg:hidden
          ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}
        `}
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
        onClick={() => setIsMenuOpen(false)}
      />

      <div 
        ref={menuRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        className={`
          fixed top-0 left-0 bottom-0 w-80 bg-white z-50 mobile-menu lg:hidden
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header menú móvil - BAGUI */}
          <div className="flex items-center justify-between p-5 border-b bg-gradient-to-r from-amber-50/30 to-transparent">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center group">
              <h2 style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: '2rem',
                fontWeight: 500,
                background: 'linear-gradient(135deg, #1a1a1a, #f59e0b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '3px'
              }}>
                bagui
              </h2>
              <Gem className="w-4 h-4 text-amber-500 ml-1" />
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-gray-500 hover:text-amber-600 rounded-full hover:bg-amber-50 active:bg-amber-100 transition-colors"
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navegación móvil - SOLO UN INICIO */}
          <nav className="flex-1 overflow-y-auto py-4">
            {/* Inicio - Única aparición */}
            <Link
              to="/"
              className={`mobile-menu-item flex items-center gap-4 px-5 py-4 transition-all border-l-4 ${
                location.pathname === '/'
                  ? 'border-amber-500 bg-amber-50/50 text-amber-600 active'
                  : 'border-transparent text-gray-600 hover:border-amber-200 hover:bg-amber-50/30'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Home className={`w-5 h-5 ${location.pathname === '/' ? 'text-amber-500' : 'text-gray-400'}`} />
              <span className="font-medium">Inicio</span>
            </Link>

            {/* Tienda */}
            <Link
              to="/tienda"
              className={`mobile-menu-item flex items-center gap-4 px-5 py-4 transition-all border-l-4 ${
                location.pathname === '/tienda'
                  ? 'border-amber-500 bg-amber-50/50 text-amber-600 active'
                  : 'border-transparent text-gray-600 hover:border-amber-200 hover:bg-amber-50/30'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Sparkles className={`w-5 h-5 ${location.pathname === '/tienda' ? 'text-amber-500' : 'text-gray-400'}`} />
              <span className="font-medium">Tienda</span>
            </Link>

            {/* LookBook */}
            <Link
              to="/lookbook"
              className={`mobile-menu-item flex items-center gap-4 px-5 py-4 transition-all border-l-4 ${
                location.pathname === '/lookbook'
                  ? 'border-amber-500 bg-amber-50/50 text-amber-600 active'
                  : 'border-transparent text-gray-600 hover:border-amber-200 hover:bg-amber-50/30'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Award className={`w-5 h-5 ${location.pathname === '/lookbook' ? 'text-amber-500' : 'text-gray-400'}`} />
              <span className="font-medium">LookBook</span>
            </Link>

            {/* Sobre Nosotros */}
            <Link
              to="/sobrenosotros"
              className={`mobile-menu-item flex items-center gap-4 px-5 py-4 transition-all border-l-4 ${
                location.pathname === '/sobrenosotros'
                  ? 'border-amber-500 bg-amber-50/50 text-amber-600 active'
                  : 'border-transparent text-gray-600 hover:border-amber-200 hover:bg-amber-50/30'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Users className={`w-5 h-5 ${location.pathname === '/sobrenosotros' ? 'text-amber-500' : 'text-gray-400'}`} />
              <span className="font-medium">Sobre Nosotros</span>
            </Link>

            {/* FAQ con subcategorías */}
            <div className="border-t border-amber-100 mt-2 pt-2">
              <div className="px-5 py-2 text-xs font-semibold text-amber-600 uppercase tracking-wider">
                Ayuda
              </div>
              
              <Link
                to="/FAQ"
                className={`mobile-menu-item flex items-center gap-4 px-5 py-4 transition-all border-l-4 ${
                  location.pathname === '/FAQ'
                    ? 'border-amber-500 bg-amber-50/50 text-amber-600 active'
                    : 'border-transparent text-gray-600 hover:border-amber-200 hover:bg-amber-50/30'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <HelpCircle className={`w-5 h-5 ${location.pathname === '/FAQ' ? 'text-amber-500' : 'text-gray-400'}`} />
                <span className="font-medium">FAQ - Preguntas</span>
              </Link>

              <Link
                to="/FAQ#envios"
                className="flex items-center gap-4 px-5 py-3 pl-14 text-sm text-gray-500 hover:text-amber-600 hover:bg-amber-50/30 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                <Truck className="w-4 h-4" />
                <span>Envíos y entregas</span>
              </Link>

              <Link
                to="/FAQ#devoluciones"
                className="flex items-center gap-4 px-5 py-3 pl-14 text-sm text-gray-500 hover:text-amber-600 hover:bg-amber-50/30 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                <RefreshCw className="w-4 h-4" />
                <span>Devoluciones</span>
              </Link>

              <Link
                to="/FAQ#pagos"
                className="flex items-center gap-4 px-5 py-3 pl-14 text-sm text-gray-500 hover:text-amber-600 hover:bg-amber-50/30 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                <CreditCard className="w-4 h-4" />
                <span>Métodos de pago</span>
              </Link>

              <Link
                to="/FAQ#garantia"
                className="flex items-center gap-4 px-5 py-3 pl-14 text-sm text-gray-500 hover:text-amber-600 hover:bg-amber-50/30 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                <Shield className="w-4 h-4" />
                <span>Garantía</span>
              </Link>
            </div>

            {/* Contacto */}
            <Link
              to="/contacto"
              className={`mobile-menu-item flex items-center gap-4 px-5 py-4 transition-all border-l-4 ${
                location.pathname === '/contacto'
                  ? 'border-amber-500 bg-amber-50/50 text-amber-600 active'
                  : 'border-transparent text-gray-600 hover:border-amber-200 hover:bg-amber-50/30'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Phone className={`w-5 h-5 ${location.pathname === '/contacto' ? 'text-amber-500' : 'text-gray-400'}`} />
              <span className="font-medium">Contacto</span>
            </Link>
          </nav>

          {/* Footer menú móvil */}
          <div className="p-5 border-t bg-gradient-to-t from-amber-50/30 to-transparent">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <Mail className="w-4 h-4 text-amber-500" />
              <span className="hover:text-amber-600 transition-colors">contacto@baguiwear.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-500 mt-3">
              <Phone className="w-4 h-4 text-amber-500" />
              <span className="hover:text-amber-600 transition-colors">+34 607 083 882</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-500 mt-3">
              <MapPin className="w-4 h-4 text-amber-500" />
              <span>Alicante, España</span>
            </div>
          </div>
        </div>
      </div>

      {/* Espaciador dinámico */}
      <div className={`
        transition-all duration-300
        ${bannerVisible 
          ? isMobile ? 'h-[104px]' : 'h-[116px]' 
          : 'h-16'
        }
      `} />
    </>
  );
};

export default Header;