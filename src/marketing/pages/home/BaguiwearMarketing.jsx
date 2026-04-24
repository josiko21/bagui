// BaguiwearMarketing.jsx
import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Feather,
  Wind,
  Shield,
  Star,
  Quote,
  ChevronDown,
  Waves,
  Sun,
  Moon,
  Leaf,
  Users,
  Clock,
  Zap,
  Coffee,
  Sunset,
  Droplets,
  Compass,
  Palette
} from 'lucide-react';

const BaguiwearMarketing = () => {
  const [isVisible, setIsVisible] = useState({});
  const [hoveredCollection, setHoveredCollection] = useState(null);
  const [activeMoment, setActiveMoment] = useState(null);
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

  // Colecciones destacadas
  const collections = [
    {
      id: 1,
      name: 'Esencia Natural',
      description: 'Prendas que abrazan tu esencia más pura',
      image: '/imagenes/nueva1.jpeg',
      color: 'from-emerald-400 to-emerald-600',
      icon: Leaf,
      items: 2
    },
    {
      id: 2,
      name: 'Fluir Eterno',
      description: 'Movimiento y libertad en cada prenda',
      image: '/imagenes/nueva2.jpeg',
      color: 'from-sky-400 to-sky-600',
      icon: Waves,
      items: 1
    },
    {
      id: 3,
      name: 'Brillo Interior',
      description: 'Para los momentos que merecen brillar',
      image: '/imagenes/conjuntoblanco3.jpeg',
      color: 'from-amber-400 to-amber-600',
      icon: Sparkles,
      items: 1
    },
    {
      id: 4,
      name: 'Paz Interior',
      description: 'La comodidad que tu alma necesita',
      image: '/imagenes/nueva4.jpeg',
      color: 'from-purple-400 to-purple-600',
      icon: Feather,
      items: 2
    }
  ];

  // Beneficios de la marca
  const benefits = [
    {
      icon: Shield,
      title: 'Textiles Antialérgicos',
      description: 'Cuidamos tu piel con la mejor tecnología textil',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50'
    },
    {
      icon: Wind,
      title: 'Transpirabilidad',
      description: 'Tejidos que permiten respirar a tu piel',
      color: 'text-sky-500',
      bgColor: 'bg-sky-50'
    },
    {
      icon: Feather,
      title: 'Ligereza',
      description: 'Sientes la prenda, no el peso',
      color: 'text-amber-500',
      bgColor: 'bg-amber-50'
    },
    {
      icon: Sparkles,
      title: 'Amor por los detalles',
      description: 'Cada puntada está hecha con pasión',
      color: 'text-rose-500',
      bgColor: 'bg-rose-50'
    },
    {
      icon: Droplets,
      title: 'Hidratación Natural',
      description: 'Tejidos que cuidan tu piel',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Zap,
      title: 'Energía Vital',
      description: 'Libertad en cada movimiento',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50'
    }
  ];

  // Momentos Bagui
  const moments = [
    {
      title: 'Mañana de paz',
      description: 'Comienza tu día con la suavidad que mereces',
      image: '/imagenes/bagui5.jpeg',
      icon: Sun,
      time: '08:00 AM',
      mood: 'Serenidad'
    },
    {
      title: 'Creatividad en movimiento',
      description: 'Libre para crear, libre para ser',
      image: '/imagenes/bagui6.jpeg',
      icon: Feather,
      time: '12:30 PM',
      mood: 'Inspiración'
    },
    {
      title: 'Café y conexión',
      description: 'Pequeños momentos, grandes sensaciones',
      image: '/imagenes/bagui7.jpeg',
      icon: Coffee,
      time: '16:00 PM',
      mood: 'Conexión'
    },
    {
      title: 'Atardecer dorado',
      description: 'Cuando la luz te abraza',
      image: '/imagenes/bagui8.jpeg',
      icon: Sunset,
      time: '19:45 PM',
      mood: 'Magia'
    },
    {
      title: 'Noche de sueños',
      description: 'Descansa con la tranquilidad que ofrecemos',
      image: '/imagenes/bagui9.jpeg',
      icon: Moon,
      time: '23:00 PM',
      mood: 'Calma'
    }
  ];

  // Testimonios de comunidad
  const testimonials = [
    {
      text: "Bagui no es solo ropa, es una forma de sentirme yo misma. Cada prenda me abraza y me recuerda quién soy.",
      author: "Carmen Ruiz",
      role: "Clienta desde 2025",
      image: "CR",
      color: "bg-amber-500"
    },
    {
      text: "Descubrí que la comodidad y la elegancia pueden ir de la mano. Bagui me enseñó eso.",
      author: "Laura Méndez",
      role: "Clienta desde 2025",
      image: "LM",
      color: "bg-emerald-500"
    },
    {
      text: "Mis mañanas son más hermosas desde que uso Bagui. Es mi ritual de amor propio.",
      author: "Patricia Sánchez",
      role: "Clienta desde 2025",
      image: "PS",
      color: "bg-rose-500"
    },
    {
      text: "La suavidad de sus tejidos es incomparable. Siento que me abrazan en cada momento.",
      author: "Ana García",
      role: "Clienta desde 2025",
      image: "AG",
      color: "bg-sky-500"
    }
  ];

  // Estadísticas de impacto
  const stats = [
    { value: '25K+', label: 'Mujeres felices', icon: Users },
    { value: '100%', label: 'Textiles sostenibles', icon: Leaf },
    { value: '24/7', label: 'Comodidad garantizada', icon: Clock },
    { value: '5⭐', label: 'Experiencia Bagui', icon: Star },
    { value: '5+', label: 'Diseños exclusivos', icon: Palette },
    { value: '50+', label: 'Países', icon: Compass }
  ];

  // Valores de marca
  const brandValues = [
    {
      title: 'Autenticidad',
      description: 'Ser tú misma es tu mayor belleza',
      icon: Sparkles
    },
    {
      title: 'Bienestar',
      description: 'Tu comodidad es nuestra prioridad',
      icon: Feather
    },
    {
      title: 'Conexión',
      description: 'Tejemos lazos, no solo ropa',
      icon: Users
    },
    {
      title: 'Innovación',
      description: 'Tecnología al servicio de tu piel',
      icon: Zap
    }
  ];

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600;700&family=Montserrat:wght@200;300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .marketing-container {
      font-family: 'Montserrat', sans-serif;
      overflow-x: hidden;
      background: linear-gradient(135deg, #ffffff 0%, #faf7f5 100%);
    }

    /* Animaciones */
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInScale {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      25% { transform: translateY(-8px) rotate(1deg); }
      75% { transform: translateY(8px) rotate(-1deg); }
    }

    @keyframes gradientFlow {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes pulseGlow {
      0%, 100% { opacity: 0.3; transform: scale(1); }
      50% { opacity: 0.6; transform: scale(1.05); }
    }

    .animate-float {
      animation: float 6s ease-in-out infinite;
    }

    .animate-pulse-glow {
      animation: pulseGlow 2s ease-in-out infinite;
    }

    .section-enter {
      opacity: 0;
      transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .section-enter.visible {
      opacity: 1;
    }

    /* Hero Title */
    .hero-title {
      font-family: 'Playfair Display', serif;
      background: linear-gradient(135deg, #b8860b, #daa520, #cd9a2b, #b8860b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-size: 300% 300%;
      animation: gradientFlow 8s ease infinite;
      letter-spacing: -0.02em;
      line-height: 1.1;
    }

    /* Collection Cards */
    .collection-card {
      position: relative;
      overflow: hidden;
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
      border-radius: 1.5rem;
      background: #f5f5f5;
    }

    .collection-image-container {
      position: relative;
      width: 100%;
      padding-bottom: 125%;
      overflow: hidden;
    }

    .collection-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.7s ease;
    }

    .collection-card:hover .collection-image {
      transform: scale(1.08);
    }

    .collection-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.7), transparent, rgba(184,134,11,0.2));
      opacity: 0;
      transition: opacity 0.5s ease;
      z-index: 1;
      border-radius: 1.5rem;
    }

    .collection-card:hover::before {
      opacity: 1;
    }

    .collection-content {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 1.5rem;
      z-index: 2;
      transition: transform 0.5s ease;
    }

    .collection-card:hover .collection-content {
      transform: translateY(-5px);
    }

    /* Benefit Cards */
    .benefit-card {
      transition: all 0.4s ease;
      position: relative;
      overflow: hidden;
      border-radius: 1.5rem;
    }

    .benefit-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 25px 35px -15px rgba(184, 134, 11, 0.25);
    }

    /* Moment Cards */
    .moment-card {
      position: relative;
      overflow: hidden;
      border-radius: 1.5rem;
      transition: all 0.5s ease;
      background: #2d2d2d;
    }

    .moment-image-container {
      position: relative;
      width: 100%;
      padding-bottom: 125%;
      overflow: hidden;
    }

    .moment-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.7s ease;
    }

    .moment-card:hover .moment-image {
      transform: scale(1.08);
    }

    .moment-card:hover {
      transform: scale(1.02);
      box-shadow: 0 30px 40px -15px rgba(0,0,0,0.3);
    }

    .moment-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.8), transparent, rgba(184,134,11,0.2));
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.5s ease;
      display: flex;
      align-items: flex-end;
      padding: 1.5rem;
      border-radius: 1.5rem;
    }

    .moment-card:hover .moment-overlay {
      opacity: 1;
      transform: translateY(0);
    }

    /* Testimonial Cards */
    .testimonial-card {
      transition: all 0.4s ease;
      border: 1px solid rgba(184, 134, 11, 0.1);
      border-radius: 1.5rem;
    }

    .testimonial-card:hover {
      transform: translateY(-8px);
      border-color: #b8860b;
      box-shadow: 0 25px 35px -15px rgba(184, 134, 11, 0.2);
    }

    /* Stat Cards */
    .stat-card {
      transition: all 0.3s ease;
      animation: fadeInScale 0.6s ease-out forwards;
      opacity: 0;
      border-radius: 1.5rem;
    }

    .stat-card:nth-child(1) { animation-delay: 0.1s; }
    .stat-card:nth-child(2) { animation-delay: 0.2s; }
    .stat-card:nth-child(3) { animation-delay: 0.3s; }
    .stat-card:nth-child(4) { animation-delay: 0.4s; }
    .stat-card:nth-child(5) { animation-delay: 0.5s; }
    .stat-card:nth-child(6) { animation-delay: 0.6s; }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 30px -10px rgba(184, 134, 11, 0.2);
    }

    /* Value Cards */
    .value-card {
      transition: all 0.3s ease;
      border-radius: 1.5rem;
    }

    .value-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 30px -10px rgba(184, 134, 11, 0.15);
    }

    /* Imagen con frase - FORMATO PANORÁMICO 16:9 CON IMAGEN COMPLETA */
    .image-with-text {
      position: relative;
      border-radius: 1.5rem;
      overflow: hidden;
      box-shadow: 0 30px 40px -20px rgba(0,0,0,0.3);
      background: #f5f5f5;
      cursor: pointer;
    }

    .image-with-text-container {
      position: relative;
      width: 100%;
      padding-bottom: 56.25%; /* 16:9 - formato panorámico */
      overflow: hidden;
      background: #000;
    }

    .image-with-text img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: contain; /* Muestra la imagen completa sin recortes */
      transition: transform 0.7s ease;
      background: #f5f5f5;
    }

    .image-with-text:hover img {
      transform: scale(1.05);
    }

    .image-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.7), rgba(184,134,11,0.3));
      display: flex;
      align-items: flex-end;
      padding: 3rem;
      border-radius: 1.5rem;
    }

    .image-quote {
      max-width: 600px;
      color: white;
      z-index: 2;
    }

    .image-quote h3 {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      line-height: 1.2;
      margin-bottom: 0.5rem;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }

    .image-quote p {
      font-size: 1rem;
      opacity: 0.9;
      font-style: italic;
    }

    /* Filosofía imagen */
    .philosophy-image-container {
      position: relative;
      width: 100%;
      padding-bottom: 100%;
      overflow: hidden;
      border-radius: 1.5rem;
    }

    .philosophy-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }
      
      .image-quote h3 {
        font-size: 1.2rem;
      }

      .image-overlay {
        padding: 1.5rem;
      }

      .collection-content {
        padding: 1rem;
      }

      .collection-content h3 {
        font-size: 1.2rem;
      }
    }

    /* Custom scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }

    ::-webkit-scrollbar-track {
      background: #f1f1f1;
    }

    ::-webkit-scrollbar-thumb {
      background: #b8860b;
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background: #daa520;
    }
  `;

  return (
    <div className="marketing-container">
      <style>{styles}</style>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-transparent to-amber-900/5"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDgwIDgwIj48cGF0aCBkPSJNMjAgMjBoNDB2NDBIMjB6IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMTg0LDEzNCwxMSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`section-enter ${isVisible[0] ? 'visible' : ''}`} ref={el => sectionRefs.current[0] = el}>
            <div className="text-sm uppercase tracking-[0.3em] text-amber-500 mb-4 animate-float">Bagui</div>
            <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-light mb-6">
              La elegancia de ser tú
            </h1>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto my-6"></div>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto mb-8">
              No es solo ropa. Es bienestar, es libertad, es sentirte tú misma en cada prenda.
            </p>
            <div className="text-amber-600 italic">"Viste como si fueras a encontrarte con tu mejor versión"</div>
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
              <ChevronDown className="w-5 h-5 text-stone-400 animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Filosofía */}
      <section className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`section-enter ${isVisible[1] ? 'visible' : ''}`} ref={el => sectionRefs.current[1] = el}>
              <span className="text-sm uppercase tracking-[0.3em] text-amber-500 mb-4 block">Nuestra filosofía</span>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-6">
                Ropa para <span className="text-amber-600">sentir</span>, no solo lo que ves
              </h2>
              <p className="text-stone-600 mb-6 leading-relaxed">
                En Bagui creemos que la verdadera belleza está en cómo te hace sentir lo que llevas puesto. Cada prenda está diseñada pensando en tu bienestar.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {benefits.slice(0, 4).map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-stone-50 rounded-lg">
                    <div className={`p-1.5 ${benefit.bgColor} rounded-lg`}>
                      <benefit.icon className={`w-4 h-4 ${benefit.color}`} />
                    </div>
                    <span className="text-xs text-stone-600">{benefit.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="philosophy-image-container rounded-2xl shadow-xl overflow-hidden">
                <img src="/imagenes/nueva3.jpeg" alt="Mujer Baguiwear" className="philosophy-image" />
              </div>
              <div className="absolute -bottom-6 left-8 right-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                <Quote className="w-5 h-5 text-amber-500 mb-1" />
                <p className="text-stone-700 italic text-sm">"Cuando te sientes bien, lo reflejas. Esa es la magia de Bagui."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {brandValues.map((value, idx) => (
              <div key={idx} className="value-card text-center p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition">
                <div className="inline-flex p-2 bg-amber-100 rounded-full mb-2">
                  <value.icon className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="font-serif text-stone-800 text-sm font-medium">{value.title}</h3>
                <p className="text-xs text-stone-500 mt-1">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-500">Por qué nos eligen</span>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-800 mt-2">Más que moda, <span className="text-amber-600">bienestar</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="text-center p-4 bg-stone-50 rounded-xl hover:shadow-md transition">
                <div className={`inline-flex p-2 ${benefit.bgColor} rounded-lg mb-2`}>
                  <benefit.icon className={`w-5 h-5 ${benefit.color}`} />
                </div>
                <h3 className="text-xs font-semibold text-stone-700">{benefit.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colecciones */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-500">Descubre</span>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-800 mt-2">Colecciones que <span className="text-amber-600">inspiran</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {collections.map((collection) => (
              <div key={collection.id} className="collection-card group">
                <div className="collection-image-container">
                  <img src={collection.image} alt={collection.name} className="collection-image" />
                </div>
                <div className="collection-content text-white">
                  <div className={`inline-flex p-1.5 bg-gradient-to-r ${collection.color} rounded-lg mb-2`}>
                    <collection.icon className="w-3 h-3 text-white" />
                  </div>
                  <h3 className="text-xl font-serif mb-1">{collection.name}</h3>
                  <p className="text-white/80 text-sm">{collection.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Momentos Bagui */}
      <section className="py-20 bg-gradient-to-br from-stone-900 to-amber-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-400">Tu día con Bagui</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white mt-2">Momentos que <span className="text-amber-400">importan</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {moments.map((moment, idx) => (
              <div key={idx} className="moment-card group">
                <div className="moment-image-container">
                  <img src={moment.image} alt={moment.title} className="moment-image" />
                </div>
                <div className="moment-overlay">
                  <div>
                    <div className="flex items-center gap-2 text-amber-400 mb-1">
                      <moment.icon className="w-3 h-3" />
                      <span className="text-xs">{moment.time}</span>
                    </div>
                    <h3 className="text-sm font-serif font-medium">{moment.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Imagen con frase - FORMATO PANORÁMICO 16:9 CON IMAGEN COMPLETA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="image-with-text">
            <div className="image-with-text-container">
              <img src="/imagenes/bagui4.jpeg" alt="Baguiwear - Esencia femenina" />
            </div>
            <div className="image-overlay">
              <div className="image-quote">
                <h3>La elegancia no es llamar la atención, sino ser recordada</h3>
                <p className="text-amber-300">— Bagui</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-500">Voces auténticas</span>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-800 mt-2">Lo que dicen de <span className="text-amber-600">nosotras</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card p-5 bg-white rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 ${testimonial.color} rounded-xl flex items-center justify-center text-white text-sm font-bold`}>
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-medium text-stone-800 text-sm">{testimonial.author}</p>
                    <p className="text-xs text-amber-600">{testimonial.role}</p>
                  </div>
                </div>
                <Quote className="w-4 h-4 text-amber-200 mb-2" />
                <p className="text-stone-600 text-xs leading-relaxed italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-card text-center p-4 bg-white rounded-xl shadow-sm">
                <stat.icon className="w-6 h-6 text-amber-500 mx-auto mb-2" />
                <p className="font-serif text-xl text-stone-800">{stat.value}</p>
                <p className="text-xs text-stone-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BaguiwearMarketing;