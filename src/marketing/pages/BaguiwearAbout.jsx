import React, { useEffect, useRef, useState } from 'react';
import {
  Heart,
  Sparkles,
  Leaf,
  Wind,
  Feather,
  Droplets,
  Shield,
  Users,
  Star,
  Quote,
  Instagram,
  Music2,
  Facebook,
  ChevronDown,
  Award,
  Gem,
  Flower2,
  Waves,
  Zap,
  Coffee,
  Sunset,
  Moon,
  Sun,
  ArrowRight
} from 'lucide-react';

const BaguiwearAbout = () => {
  const [isVisible, setIsVisible] = useState({});
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observers = sectionRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setIsVisible(prev => ({ ...prev, [index]: true }));
            }
          });
        },
        { threshold: 0.2, rootMargin: '0px' }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  const values = [
    {
      icon: Heart,
      title: 'Bienestar',
      description: 'Diseñamos para que te sientas bien, cómoda y auténtica en cada momento.',
      color: 'text-rose-500',
      bgColor: 'bg-rose-50',
      gradient: 'from-rose-400 to-rose-600'
    },
    {
      icon: Feather,
      title: 'Libertad',
      description: 'Prendas que te acompañan con suavidad y libertad de movimiento.',
      color: 'text-amber-500',
      bgColor: 'bg-amber-50',
      gradient: 'from-amber-400 to-amber-600'
    },
    {
      icon: Shield,
      title: 'Protección',
      description: 'Textiles antialérgicos que cuidan de tu piel con suavidad.',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50',
      gradient: 'from-emerald-400 to-emerald-600'
    },
    {
      icon: Wind,
      title: 'Frescura',
      description: 'Tecnología que permite respirar a tu piel durante todo el día.',
      color: 'text-sky-500',
      bgColor: 'bg-sky-50',
      gradient: 'from-sky-400 to-sky-600'
    },
    {
      icon: Waves,
      title: 'Fluidez',
      description: 'Tejidos que se adaptan a cada movimiento con naturalidad.',
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-50',
      gradient: 'from-indigo-400 to-indigo-600'
    },
    {
      icon: Flower2,
      title: 'Naturalidad',
      description: 'Diseños que realzan tu belleza más auténtica.',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      gradient: 'from-purple-400 to-purple-600'
    },
    {
      icon: Zap,
      title: 'Energía',
      description: 'Prendas que te acompañan en tu día a día con vitalidad.',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
      gradient: 'from-yellow-400 to-yellow-600'
    },
    {
      icon: Coffee,
      title: 'Ritual',
      description: 'Cada prenda es parte de tu rutina de bienestar diario.',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      gradient: 'from-orange-400 to-orange-600'
    }
  ];

  const stats = [
    { value: '100%', label: 'Textiles antialérgicos', icon: Shield },
    { value: '24/7', label: 'Frescura garantizada', icon: Droplets },
    { value: '15K+', label: 'Mujeres en comunidad', icon: Users },
    { value: '5⭐', label: 'Bienestar y confort', icon: Star }
  ];

  const journey = [
    {
      year: '2025',
      title: 'Primera colección',
      description: 'Presentamos nuestra primera colección: una fusión de diseño, innovación y propósito. Cada prenda fue creada para adaptarse al cuerpo, destacar su esencia y ofrecer una experiencia única de comodidad y estilo.',
      icon: Sparkles,
      color: 'from-amber-400 to-amber-600'
    },
    {
      year: '2025',
      title: 'Comunidad',
      description: 'Más que una marca, nace una comunidad de mujeres que comparten una misma esencia: amor por la moda, el bienestar y la confianza en sí mismas.',
      icon: Users,
      color: 'from-rose-400 to-rose-600'
    },
    {
      year: '2025',
      title: 'Innovación textil',
      description: 'Desarrollamos una tecnología textil antialérgica con costuras inteligentes que moldean y realzan la figura de forma natural.',
      icon: Shield,
      color: 'from-emerald-400 to-emerald-600'
    },
    {
      year: '2026',
      title: 'Expansión global',
      description: 'Bagui cruza fronteras y llega a nuevas ciudades, llevando su esencia a más mujeres. Seguimos creciendo juntas, evolucionando y creando un movimiento que va más allá de la moda.',
      icon: Star,
      color: 'from-sky-400 to-sky-600'
    }
  ];

  const testimonials = [
    {
      text: "Desde que descubrí Bagui, mi forma de vestir cambió por completo. La comodidad que ofrecen es increíble, y saber que sus tejidos cuidan mi piel me da total tranquilidad.",
      author: "María González",
      role: "Clienta desde 2023",
      avatar: "MG",
      color: "bg-rose-500"
    },
    {
      text: "No solo compro ropa, siento que formo parte de algo más grande. La comunidad Bagui me ha dado confianza y me ha ayudado a expresar mi verdadera esencia.",
      author: "Elena Martínez",
      role: "Embajadora Bagui",
      avatar: "EM",
      color: "bg-amber-500"
    },
    {
      text: "Los textiles son increíbles. Puedo usarlos todo el día, del gimnasio a la oficina, y siempre me siento fresca y cómoda. Es magia pura.",
      author: "Patricia Sánchez",
      role: "Clienta desde 2022",
      avatar: "PS",
      color: "bg-emerald-500"
    },
    {
      text: "Cada prenda Bagui me recuerda que merezco sentirme bien. La calidad y el diseño son simplemente perfectos.",
      author: "Laura Méndez",
      role: "Clienta desde 2024",
      avatar: "LM",
      color: "bg-sky-500"
    }
  ];

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600;700;800;900&family=Montserrat:wght@200;300;400;500;600;700&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .about-container {
      font-family: 'Montserrat', sans-serif;
      overflow-x: hidden;
      background: #ffffff;
    }

    /* Animaciones premium */
    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-15px) rotate(2deg); }
    }

    @keyframes floatSlow {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    @keyframes pulseGlow {
      0%, 100% { opacity: 0.4; transform: scale(1); }
      50% { opacity: 0.8; transform: scale(1.05); }
    }

    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(60px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-60px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(60px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes scaleIn {
      from {
        opacity: 0;
        transform: scale(0.85);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes gradientFlow {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }

    @keyframes borderGlow {
      0%, 100% { border-color: rgba(184, 134, 11, 0.2); box-shadow: 0 0 0 0 rgba(184, 134, 11, 0); }
      50% { border-color: rgba(184, 134, 11, 0.6); box-shadow: 0 0 20px 0 rgba(184, 134, 11, 0.2); }
    }

    @keyframes textReveal {
      0% { clip-path: polygon(0 0, 0 0, 0 100%, 0 100%); }
      100% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
    }

    /* Clases de animación */
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }

    .animate-float-slow {
      animation: floatSlow 8s ease-in-out infinite;
    }

    .animate-pulse-glow {
      animation: pulseGlow 3s ease-in-out infinite;
    }

    .section-enter {
      opacity: 0;
      transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .section-enter.visible {
      opacity: 1;
    }

    /* Hero title premium */
    .hero-title {
      font-family: 'Playfair Display', serif;
      background: linear-gradient(135deg, #b8860b, #daa520, #cd9a2b, #e6b422, #b8860b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-size: 300% 300%;
      animation: gradientFlow 10s ease infinite;
    }

    /* Value Cards premium */
    .value-card {
      position: relative;
      transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
      overflow: hidden;
    }

    .value-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(184,134,11,0.05), transparent);
      opacity: 0;
      transition: opacity 0.6s ease;
      z-index: 0;
    }

    .value-card:hover {
      transform: translateY(-12px);
      box-shadow: 0 35px 50px -25px rgba(184, 134, 11, 0.35);
    }

    .value-card:hover::before {
      opacity: 1;
    }

    .value-card:hover .value-icon {
      transform: scale(1.1) rotate(5deg);
    }

    .value-icon {
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Stat Cards premium */
    .stat-card {
      position: relative;
      overflow: hidden;
      transition: all 0.5s ease;
      animation: scaleIn 0.6s ease-out forwards;
      opacity: 0;
      animation-fill-mode: forwards;
    }

    .stat-card:nth-child(1) { animation-delay: 0.1s; }
    .stat-card:nth-child(2) { animation-delay: 0.2s; }
    .stat-card:nth-child(3) { animation-delay: 0.3s; }
    .stat-card:nth-child(4) { animation-delay: 0.4s; }

    .stat-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 25px 40px -20px rgba(184, 134, 11, 0.35);
    }

    .stat-card::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: linear-gradient(45deg, transparent, rgba(184,134,11,0.08), transparent);
      transform: rotate(45deg);
      transition: transform 0.8s;
    }

    .stat-card:hover::after {
      transform: rotate(45deg) translate(50%, 50%);
    }

    /* Timeline premium - Responsive */
    .timeline-item {
      position: relative;
      transition: all 0.4s ease;
    }

    .timeline-item:hover .timeline-dot {
      transform: scale(1.5);
      box-shadow: 0 0 30px rgba(184, 134, 11, 0.6);
    }

    .timeline-item:hover .timeline-content {
      transform: translateX(8px);
    }

    .timeline-dot {
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      animation: pulseGlow 2s ease-in-out infinite;
    }

    .timeline-content {
      transition: transform 0.4s ease;
    }

    /* Testimonial Cards premium */
    .testimonial-card {
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      border: 1px solid rgba(184, 134, 11, 0.1);
      position: relative;
      overflow: hidden;
    }

    .testimonial-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #b8860b, #daa520, #e6b422, #b8860b);
      transform: translateX(-100%);
      transition: transform 0.6s ease;
    }

    .testimonial-card:hover {
      transform: translateY(-10px);
      border-color: #b8860b;
      box-shadow: 0 35px 50px -25px rgba(184, 134, 11, 0.3);
    }

    .testimonial-card:hover::before {
      transform: translateX(0);
    }

    /* Social Buttons premium */
    .social-button {
      position: relative;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 1;
    }

    .social-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #b8860b, #daa520);
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: -1;
    }

    .social-button:hover {
      transform: translateY(-4px) scale(1.05);
      box-shadow: 0 15px 30px -10px rgba(184, 134, 11, 0.4);
    }

    .social-button:hover::before {
      transform: scaleX(1);
      transform-origin: left;
    }

    .social-button.instagram:hover {
      background: linear-gradient(45deg, #f09433, #d62976, #962fbf);
    }

    .social-button.tiktok:hover {
      background: linear-gradient(45deg, #000000, #25f4ee, #fe2c55);
    }

    .social-button.facebook:hover {
      background: #1877F2;
    }

    /* Image Overlay premium */
    .image-overlay {
      background: linear-gradient(to top, rgba(0,0,0,0.6), transparent, rgba(184,134,11,0.2));
      opacity: 0;
      transition: opacity 0.7s ease;
    }

    .image-container:hover .image-overlay {
      opacity: 1;
    }

    /* Scroll indicator */
    .scroll-indicator {
      animation: floatSlow 3s ease-in-out infinite;
    }

    /* Gradient text */
    .gradient-text {
      background: linear-gradient(135deg, #b8860b, #daa520, #e6b422);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    /* Responsive Design mejorado */
    @media (max-width: 1024px) {
      .hero-title {
        font-size: 5rem !important;
      }
      
      .timeline-content {
        max-width: 100% !important;
      }
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 3.5rem !important;
      }
      
      .value-card {
        padding: 1.25rem !important;
      }
      
      .value-card:hover {
        transform: translateY(-5px);
      }
      
      .timeline-item {
        flex-direction: column !important;
        align-items: flex-start !important;
        padding-left: 2rem;
      }
      
      .timeline-item .w-1\/2 {
        width: 100% !important;
        padding: 0 !important;
      }
      
      .timeline-dot {
        left: -1.25rem !important;
        transform: translateX(0) !important;
      }
      
      .timeline-item:hover .timeline-content {
        transform: translateX(0);
      }
      
      .timeline-content {
        margin-bottom: 1.5rem;
      }
      
      .timeline-content.text-right {
        text-align: left !important;
      }
      
      .timeline-content .float-right {
        float: left !important;
        margin-right: 1rem !important;
        margin-left: 0 !important;
      }
      
      .stats-grid {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 1rem !important;
      }
      
      .testimonials-grid {
        grid-template-columns: 1fr !important;
      }
      
      .values-grid {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 1rem !important;
      }
      
      .social-buttons {
        flex-direction: column !important;
        width: 100% !important;
      }
      
      .social-button {
        width: 100% !important;
        justify-content: center !important;
      }
      
      .image-container {
        margin-top: 2rem;
      }
      
      .image-container .h-\[700px\] {
        height: 500px !important;
      }
    }

    @media (max-width: 640px) {
      .hero-title {
        font-size: 2.5rem !important;
      }
      
      .values-grid {
        grid-template-columns: 1fr !important;
      }
      
      .stats-grid {
        grid-template-columns: 1fr !important;
      }
      
      .section-padding {
        padding: 3rem 1rem !important;
      }
      
      .heading-responsive {
        font-size: 2rem !important;
      }
      
      .text-responsive {
        font-size: 1rem !important;
      }
      
      .image-container .h-\[700px\] {
        height: 400px !important;
      }
      
      .quote-text {
        font-size: 1.2rem !important;
      }
      
      .cta-stats {
        grid-template-columns: 1fr !important;
        gap: 1.5rem !important;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 2rem !important;
      }
      
      .hero-description {
        font-size: 1rem !important;
      }
      
      .value-card {
        padding: 1rem !important;
      }
      
      .timeline-dot {
        width: 2.5rem !important;
        height: 2.5rem !important;
      }
      
      .timeline-dot svg {
        width: 1.2rem !important;
        height: 1.2rem !important;
      }
      
      .image-container .h-\[700px\] {
        height: 300px !important;
      }
    }

    /* Custom scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }

    ::-webkit-scrollbar-track {
      background: #f5f5f5;
    }

    ::-webkit-scrollbar-thumb {
      background: linear-gradient(135deg, #b8860b, #daa520);
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background: #b8860b;
    }
  `;

  return (
    <div className="about-container">
      <style>{styles}</style>

      {/* Hero Section - Mejorada */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-amber-50/20 via-white to-white">
        {/* Fondo decorativo */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl animate-pulse-glow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-300/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-100/10 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`section-enter ${isVisible[0] ? 'visible' : ''}`}
               ref={el => sectionRefs.current[0] = el}>
            
            {/* Icono animado */}
            <div className="flex justify-center mb-6 sm:mb-10">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full blur-2xl animate-pulse-glow"></div>
                <div className="relative bg-gradient-to-r from-amber-400 to-amber-600 p-6 sm:p-8 rounded-full animate-float">
                  <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-white" strokeWidth={1.5} />
                </div>
              </div>
            </div>

            {/* Título principal */}
            <h1 className="hero-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-6 sm:mb-8 leading-[1.1] tracking-tight px-4">
              Sobre Nosotras
            </h1>

            {/* Descripción */}
            <p className="text-xl sm:text-2xl md:text-3xl text-stone-600 mb-8 sm:mb-12 max-w-4xl mx-auto font-light leading-relaxed px-4">
              Bienvenida a{' '}
              <span className="gradient-text font-semibold">Bagui</span>
              , donde la{' '}
              <span className="text-amber-600 font-medium relative inline-block group">
                sensación
                <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
              </span>{' '}
              que te proporciona tu ropa realmente importa.
            </p>

            {/* Línea decorativa */}
            <div className="w-32 sm:w-40 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full animate-pulse"></div>

            {/* Frase inspiradora */}
            <div className="mt-12 sm:mt-16 max-w-2xl mx-auto px-4">
              <div className="relative">
                <Quote className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-8 h-8 sm:w-12 sm:h-12 text-amber-200/50" />
                <p className="text-base sm:text-xl text-stone-500 italic font-light leading-relaxed">
                  "Viste como si fueras a encontrarte con tu mejor versión. Porque en Bagui, 
                  cada prenda es un paso más hacia la mujer que quieres ser."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2 scroll-indicator">
          <div className="flex flex-col items-center gap-2 sm:gap-3 text-stone-400">
            <span className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-light">Explora</span>
            <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-amber-400/50 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-amber-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Inspiración Section - Mejorada */}
      <section className="relative py-16 sm:py-24 md:py-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className={`section-enter ${isVisible[1] ? 'visible' : ''} order-2 lg:order-1`}
                 ref={el => sectionRefs.current[1] = el}
                 style={{ animation: 'slideInLeft 1s ease-out' }}>
              <div className="relative">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.3em] text-amber-500 mb-4 sm:mb-6">
                  <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                  Nuestra Inspiración
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-stone-800 mb-6 sm:mb-8 leading-[1.2]">
                  Inspirados en la{' '}
                  <span className="gradient-text relative inline-block">
                    vida activa
                    <span className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-0.5 sm:h-1 bg-gradient-to-r from-amber-400 to-transparent"></span>
                  </span>
                </h2>
                <div className="space-y-4 sm:space-y-6">
                  <p className="text-base sm:text-lg md:text-xl text-stone-600 leading-relaxed">
                    En Bagui, cada prenda nace de la pasión por el movimiento y la tranquilidad del día a día. 
                    Diseñamos para mujeres que viven intensamente, que buscan comodidad sin renunciar al estilo.
                  </p>
                  <p className="text-base sm:text-lg md:text-xl text-stone-600 leading-relaxed">
                    Desde el momento en que te despiertas hasta que cierras los ojos, nuestras creaciones 
                    te acompañan, adaptándose a tu ritmo y celebrando tu autenticidad.
                  </p>
                </div>
                
                <div className="mt-8 sm:mt-12 p-6 sm:p-8 bg-gradient-to-br from-amber-50 to-white rounded-2xl sm:rounded-3xl border border-amber-200/50 shadow-xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <Quote className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-16 sm:h-16 text-amber-200/50" />
                  <p className="text-lg sm:text-xl md:text-2xl italic text-stone-700 font-light relative z-10 leading-relaxed">
                    "La verdadera elegancia no está en lo que vistes, sino en cómo te hace sentir. 
                    En Bagui, diseñamos emociones, no solo ropa."
                  </p>
                  <p className="mt-3 sm:mt-4 text-amber-600 font-medium text-sm sm:text-base">— Bagui Team</p>
                </div>
              </div>
            </div>

            <div className="relative group image-container order-1 lg:order-2">
              <div className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl transform group-hover:scale-105 transition-all duration-700">
                <img 
                  src="/imagenes/bagui.jpeg"
                  alt="Mujer con estilo Bagui"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  onError={(e) => {
                    e.target.src = '/imagenes/placeholder.jpg';
                  }}
                />
                <div className="absolute inset-0 image-overlay"></div>
                
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 text-white transform translate-y-0 group-hover:translate-y-[-10px] transition-transform duration-500">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-8 sm:w-12 h-0.5 bg-amber-400"></div>
                    <p className="text-xs sm:text-sm uppercase tracking-wider text-amber-900">Vida activa</p>
                  </div>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-tight">Cada momento importa,<br />cada prenda te abraza</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestra Esencia - Mejorada con más valores */}
      <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-br from-stone-50 via-white to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full blur-xl animate-pulse-glow"></div>
                <div className="relative bg-gradient-to-r from-amber-400 to-amber-600 p-4 sm:p-5 rounded-full">
                  <Gem className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" />
                </div>
              </div>
            </div>
            <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-amber-500 mb-3 sm:mb-4 block">
              Lo que nos define
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-stone-800 mb-4 sm:mb-6">
              Nuestra{' '}
              <span className="gradient-text">esencia</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-stone-500 max-w-3xl mx-auto leading-relaxed px-4">
              En Bagui, la ropa es mucho más que moda: es confianza, bienestar y la expresión más auténtica de quien eres.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-12 sm:mb-16 md:mb-20">
            <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
              <div className="relative p-6 sm:p-8 md:p-10 bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-amber-100/50 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="flex items-center gap-3 sm:gap-5 mb-4 sm:mb-6">
                  <div className="p-3 sm:p-4 bg-gradient-to-br from-amber-100 to-amber-50 rounded-xl sm:rounded-2xl">
                    <Award className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-amber-600" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-stone-800">Tecnología textil innovadora</h3>
                </div>
                <p className="text-sm sm:text-base md:text-lg text-stone-600 leading-relaxed">
                  Nuestros textiles son antialérgicos y aptos para todo tipo de piel. Permiten que 
                  el aire circule para mantener la piel fresca, mientras ayudan a controlar y contener 
                  los olores, brindando una sensación de frescura, higiene y confort durante todo el día.
                </p>
                <div className="mt-4 sm:mt-6 flex flex-wrap gap-2">
                  <span className="px-2 py-1 sm:px-3 sm:py-1 bg-amber-100 text-amber-700 text-xs sm:text-sm rounded-full">Hipoalergénico</span>
                  <span className="px-2 py-1 sm:px-3 sm:py-1 bg-amber-100 text-amber-700 text-xs sm:text-sm rounded-full">Transpirable</span>
                  <span className="px-2 py-1 sm:px-3 sm:py-1 bg-amber-100 text-amber-700 text-xs sm:text-sm rounded-full">Anti-olor</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="p-4 sm:p-5 bg-gradient-to-br from-amber-50 to-white rounded-xl sm:rounded-2xl border border-amber-100/50 text-center">
                  <p className="text-2xl sm:text-3xl font-serif text-amber-600 mb-1">15K+</p>
                  <p className="text-xs sm:text-sm text-stone-500">Mujeres confían en nosotras</p>
                </div>
                <div className="p-4 sm:p-5 bg-gradient-to-br from-amber-50 to-white rounded-xl sm:rounded-2xl border border-amber-100/50 text-center">
                  <p className="text-2xl sm:text-3xl font-serif text-amber-600 mb-1">50+</p>
                  <p className="text-xs sm:text-sm text-stone-500">Diseños exclusivos</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 order-1 lg:order-2">
              {values.map((value, idx) => (
                <div
                  key={idx}
                  className="value-card group p-4 sm:p-5 md:p-6 bg-white rounded-xl sm:rounded-2xl shadow-lg border border-stone-200 text-center"
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className={`value-icon inline-flex p-2 sm:p-3 md:p-4 ${value.bgColor} rounded-lg sm:rounded-xl mb-2 sm:mb-3 md:mb-4`}>
                    <value.icon className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 ${value.color}`} />
                  </div>
                  <h3 className="font-semibold text-sm sm:text-base text-stone-800 mb-1 sm:mb-2">{value.title}</h3>
                  <p className="text-xs text-stone-500 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Mejorada */}
      <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-r from-amber-50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-card group text-center p-4 sm:p-6 md:p-8 bg-white rounded-2xl sm:rounded-3xl shadow-xl">
                <div className="relative mb-3 sm:mb-5">
                  <div className="absolute inset-0 bg-amber-400 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity"></div>
                  <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-amber-500 mx-auto relative z-10 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-stone-800 mb-1 sm:mb-2 group-hover:text-amber-600 transition-colors duration-300">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-stone-500 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline - Mejorada */}
      <section className="relative py-16 sm:py-24 md:py-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 text-amber-500 mb-3 sm:mb-4">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.3em]">Nuestro viaje</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-stone-800 mb-3 sm:mb-4">
              La historia de{' '}
              <span className="gradient-text">Bagui</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-stone-500 max-w-2xl mx-auto px-4">
              Un camino de innovación, comunidad y bienestar
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 sm:left-1/2 transform sm:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-200 hidden sm:block"></div>

            <div className="space-y-12 sm:space-y-16 md:space-y-20">
              {journey.map((item, idx) => (
                <div key={idx} className={`timeline-item relative flex flex-col sm:flex-row ${idx % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} items-start sm:items-center`}>
                  <div className="w-full sm:w-1/2 px-4 sm:px-12 mb-6 sm:mb-0">
                    <div className={`timeline-content p-6 sm:p-8 bg-white rounded-2xl shadow-xl border border-amber-100/50 ${idx % 2 === 0 ? 'sm:text-right' : 'sm:text-left'} max-w-md mx-auto`}>
                      <div className={`inline-flex p-2 bg-gradient-to-r ${item.color} rounded-lg mb-4 ${idx % 2 === 0 ? 'sm:float-right sm:ml-4' : 'sm:float-left sm:mr-4'}`}>
                        <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                      <div className="clear-both hidden sm:block"></div>
                      <span className="text-xs sm:text-sm text-amber-600 font-medium block mb-2">{item.year}</span>
                      <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-2 sm:mb-3">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-0 sm:left-1/2 transform sm:-translate-x-1/2 flex items-center justify-center z-10">
                    <div className={`timeline-dot w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white border-4 border-amber-400 rounded-full flex items-center justify-center z-10 shadow-lg`}>
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-amber-600" />
                    </div>
                  </div>

                  <div className="w-full sm:w-1/2 hidden sm:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios - Mejorada con más testimonios */}
      <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-br from-stone-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-amber-500 mb-3 sm:mb-4 block">
              Voces auténticas
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-stone-800 mb-3 sm:mb-4">
              Lo que dicen de{' '}
              <span className="gradient-text">nosotras</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-stone-500">Historias reales de nuestra comunidad</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card group p-5 sm:p-6 bg-white rounded-2xl shadow-lg">
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 ${testimonial.color} rounded-lg sm:rounded-xl flex items-center justify-center text-white text-base sm:text-lg font-bold group-hover:scale-110 transition-transform duration-300`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800 text-sm sm:text-base">{testimonial.author}</p>
                    <p className="text-xs text-amber-600">{testimonial.role}</p>
                  </div>
                </div>
                <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-amber-200 mb-2 sm:mb-3" />
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex gap-1 mt-3 sm:mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comunidad CTA - Mejorada */}
      <section className="relative py-24 sm:py-32 md:py-40 overflow-hidden bg-gradient-to-br from-stone-900 via-amber-900 to-stone-900">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDgwIDgwIj48cGF0aCBkPSJNMjAgMjBoNDB2NDBIMjB6IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] opacity-20"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center text-white px-4">
          <div className="mb-8 sm:mb-10 animate-float-slow">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-amber-400 rounded-full blur-2xl animate-pulse-glow"></div>
              <Heart className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto text-amber-400 fill-amber-400/20 relative" strokeWidth={1.5} />
            </div>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-4 sm:mb-6 leading-tight">
            Aquí hay un lugar para ti
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 opacity-90 leading-relaxed max-w-2xl mx-auto">
            Tu estilo, tu historia, tu trayectoria. Juntas creamos más que ropa: 
            creamos pertenencia, fuerza, feminidad y autoexpresión.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center mb-12 sm:mb-16 md:mb-20 social-buttons">
            <a 
              href="https://www.instagram.com/officialbagui" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-button instagram group px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-full transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 text-base sm:text-lg min-w-[180px] sm:min-w-[200px] md:min-w-[220px]"
            >
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
              <span>@bagui</span>
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>

            <a 
              href="https://www.tiktok.com/@official.bagui" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-button tiktok group px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-full transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 text-base sm:text-lg min-w-[180px] sm:min-w-[200px] md:min-w-[220px]"
            >
              <Music2 className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
              <span>@bagui</span>
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>

            <a 
              href="https://facebook.com/official.bagui" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-button facebook group px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-full transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 text-base sm:text-lg min-w-[180px] sm:min-w-[200px] md:min-w-[220px]"
            >
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
              <span>Bagui</span>
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-10 max-w-3xl mx-auto cta-stats">
            <div className="text-center group cursor-pointer">
              <p className="text-2xl sm:text-3xl md:text-4xl font-serif mb-1 sm:mb-2 group-hover:text-amber-400 transition-colors duration-300">50K+</p>
              <p className="text-xs sm:text-sm opacity-80 uppercase tracking-wider">Seguidoras</p>
            </div>
            <div className="text-center group cursor-pointer">
              <p className="text-2xl sm:text-3xl md:text-4xl font-serif mb-1 sm:mb-2 group-hover:text-amber-400 transition-colors duration-300">10K+</p>
              <p className="text-xs sm:text-sm opacity-80 uppercase tracking-wider">Clientas felices</p>
            </div>
            <div className="text-center group cursor-pointer">
              <p className="text-2xl sm:text-3xl md:text-4xl font-serif mb-1 sm:mb-2 group-hover:text-amber-400 transition-colors duration-300">5K+</p>
              <p className="text-xs sm:text-sm opacity-80 uppercase tracking-wider">Looks compartidos</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BaguiwearAbout;