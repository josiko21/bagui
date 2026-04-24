import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Sparkles,
  Feather,
  Wind,
  Shield,
  Star,
  ArrowRight,
  Play,
  Mail,
  MapPin,
  Phone,
  Clock,
  Award,
  Gem,
  Users,
  Eye,
  Check,
  X,
  Menu,
  Search,
  User,
  Bookmark,
  Share2,
  Globe,
  Sun,
  Moon,
  Cloud,
  Leaf,
  Flower2,
  Waves,
  Zap,
  Coffee,
  Sunset,
  Compass,
  Camera,
  Film,
  Quote,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Maximize2
} from 'lucide-react';

const BaguiwearHomeMarketing = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [email, setEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState({});
  const [activeMood, setActiveMood] = useState('todas');
  const [isMuted, setIsMuted] = useState(true);
  
  const sectionRefs = useRef([]);
  const videoRef = useRef(null);

  // Detectar visibilidad de secciones para animaciones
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
        { threshold: 0.2 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  // Auto-rotación del slider de historias
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStory((prev) => (prev + 1) % brandStories.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setNewsletterSubmitted(true);
    setEmail('');
    setTimeout(() => {
      setNewsletterSubmitted(false);
    }, 3000);
  };

  const toggleVideo = () => {
    setShowVideo(!showVideo);
    if (!showVideo) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  // Slides del hero visual
  const heroSlides = [
    {
      id: 1,
      title: 'Belleza en cada línea',
      subtitle: 'Donde la moda encuentra el bienestar',
      description: 'Descubre una nueva forma de sentir la ropa, donde cada prenda está diseñada para abrazar tu esencia',
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200',
      color: 'from-amber-900/70 to-stone-900/70',
      mood: 'Serenidad',
      icon: Feather
    },
    {
      id: 2,
      title: 'Libertad de movimiento',
      subtitle: 'Siente la fluidez',
      description: 'Tejidos que respiran contigo, diseñados para tu día a día más activo',
      image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200',
      color: 'from-emerald-900/70 to-stone-900/70',
      mood: 'Libertad',
      icon: Wind
    },
    {
      id: 3,
      title: 'Cuidado personal',
      subtitle: 'Tu piel, nuestra prioridad',
      description: 'Textiles antialérgicos que cuidan de ti mientras te vistes',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200',
      color: 'from-rose-900/70 to-stone-900/70',
      mood: 'Bienestar',
      icon: Shield
    }
  ];

  // Historias de marca (sin productos)
  const brandStories = [
    {
      id: 1,
      title: 'Nuestro origen',
      description: 'Baguiwear nace de la necesidad de crear prendas que no solo se vean bien, sino que se sientan bien. Fundada por mujeres para mujeres.',
      image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800',
      icon: Sparkles,
      color: 'from-amber-500 to-amber-600'
    },
    {
      id: 2,
      title: 'La esencia',
      description: 'Cada colección cuenta una historia de empoderamiento, autenticidad y conexión con una misma.',
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800',
      icon: Heart,
      color: 'from-rose-500 to-rose-600'
    },
    {
      id: 3,
      title: 'Nuestra comunidad',
      description: 'Miles de mujeres que han encontrado en Baguiwear más que ropa: una forma de expresar quienes son.',
      image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800',
      icon: Users,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      id: 4,
      title: 'Innovación textil',
      description: 'Tecnología al servicio de tu bienestar: tejidos que cuidan, protegen y acompañan.',
      image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800',
      icon: Award,
      color: 'from-sky-500 to-sky-600'
    }
  ];

  // Valores de marca - CORREGIDO: URLs de imágenes actualizadas y textos en blanco
  const brandValues = [
    {
      icon: Shield,
      title: 'Textiles antialérgicos',
      description: 'Cuidamos tu piel con la mejor tecnología',
      color: 'text-emerald-300',
      bgColor: 'bg-emerald-500/30 backdrop-blur-sm',
      image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&auto=format&fit=crop'
    },
    {
      icon: Wind,
      title: 'Transpirabilidad',
      description: 'Tejidos que respiran contigo',
      color: 'text-sky-300',
      bgColor: 'bg-sky-500/30 backdrop-blur-sm',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&auto=format&fit=crop'
    },
    {
      icon: Feather,
      title: 'Ligereza',
      description: 'Sientes la prenda, no el peso',
      color: 'text-amber-300',
      bgColor: 'bg-amber-500/30 backdrop-blur-sm',
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&auto=format&fit=crop'
    },
    {
      icon: Heart,
      title: 'Amor por los detalles',
      description: 'Cada puntada con pasión',
      color: 'text-rose-300',
      bgColor: 'bg-rose-500/30 backdrop-blur-sm',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&auto=format&fit=crop'
    }
  ];

  // Momentos del día (lifestyle)
  const dayMoments = [
    {
      time: '08:00',
      title: 'Mañana de calma',
      description: 'Comienza tu día con suavidad',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600',
      icon: Sun,
      mood: 'Serenidad'
    },
    {
      time: '12:30',
      title: 'Energía creativa',
      description: 'Libre para crear, libre para ser',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
      icon: Zap,
      mood: 'Creatividad'
    },
    {
      time: '16:00',
      title: 'Pausa consciente',
      description: 'Momentos para reconectar',
      image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600',
      icon: Coffee,
      mood: 'Conexión'
    },
    {
      time: '19:45',
      title: 'Magia del atardecer',
      description: 'Cuando la luz te abraza',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
      icon: Sunset,
      mood: 'Magia'
    },
    {
      time: '23:00',
      title: 'Noche de sueños',
      description: 'Descansa con tranquilidad',
      image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600',
      icon: Moon,
      mood: 'Calma'
    }
  ];

  // Testimonios emocionales (sin mencionar productos)
  const testimonials = [
    {
      text: "Baguiwear me ha enseñado que la moda puede ser una herramienta de autocuidado. Cada prenda me recuerda que merezco sentirme bien.",
      author: "Carmen Ruiz",
      role: "Arquitecta",
      image: "CR",
      color: "bg-amber-500"
    },
    {
      text: "Más que una marca, es una filosofía de vida. La forma en que me hace sentir me ha ayudado a reconectar conmigo misma.",
      author: "Laura Méndez",
      role: "Diseñadora",
      image: "LM",
      color: "bg-emerald-500"
    },
    {
      text: "Descubrí que la verdadera elegancia está en cómo te sientes, no en cómo te ves. Baguiwear me lo recordó.",
      author: "Patricia Sánchez",
      role: "Fotógrafa",
      image: "PS",
      color: "bg-rose-500"
    }
  ];

  // Estadísticas de impacto
  const impactStats = [
    { value: '15K+', label: 'Mujeres', icon: Users, description: 'en nuestra comunidad' },
    { value: '100%', label: 'Textiles', icon: Leaf, description: 'cuidan tu piel' },
    { value: '24/7', label: 'Bienestar', icon: Heart, description: 'garantizado' },
    { value: '5⭐', label: 'Experiencia', icon: Star, description: 'de bienestar' }
  ];

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600;700&family=Montserrat:wght@200;300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .marketing-home {
      font-family: 'Montserrat', sans-serif;
      overflow-x: hidden;
      background: #ffffff;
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

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes scaleIn {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    @keyframes pulseGlow {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.6; }
    }

    @keyframes gradientFlow {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    @keyframes shimmer {
      0% { background-position: -1000px 0; }
      100% { background-position: 1000px 0; }
    }

    /* Hero Slider */
    .hero-slider {
      position: relative;
      height: 100vh;
      overflow: hidden;
    }

    .hero-slide {
      position: absolute;
      inset: 0;
      opacity: 0;
      transition: opacity 1s ease;
      background-size: cover;
      background-position: center;
    }

    .hero-slide.active {
      opacity: 1;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 100%);
    }

    .hero-content {
      position: relative;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: white;
      padding: 0 2rem;
    }

    /* Story Cards */
    .story-card {
      position: relative;
      overflow: hidden;
      border-radius: 2rem;
      cursor: pointer;
      transition: all 0.5s ease;
      height: 400px;
    }

    .story-card:hover {
      transform: scale(1.02);
      box-shadow: 0 30px 40px -20px rgba(0,0,0,0.3);
    }

    .story-card:hover .story-image {
      transform: scale(1.1);
    }

    .story-image {
      transition: transform 0.7s ease;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .story-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 2rem;
      color: white;
    }

    /* Value Cards - CORREGIDO: textos en blanco */
    .value-card {
      transition: all 0.4s ease;
      overflow: hidden;
      height: 300px;
      position: relative;
      border-radius: 1.5rem;
      cursor: pointer;
    }

    .value-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 30px -10px rgba(184,134,11,0.2);
    }

    .value-card:hover .value-image {
      transform: scale(1.1);
    }

    .value-image {
      transition: transform 0.6s ease;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .value-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4));
      padding: 2rem;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      color: white;
    }

    .value-overlay h3 {
      color: white;
      font-weight: 500;
      text-shadow: 0 2px 4px rgba(0,0,0,0.3);
    }

    .value-overlay p {
      color: rgba(255,255,255,0.9);
      text-shadow: 0 1px 2px rgba(0,0,0,0.3);
    }

    /* Moment Cards */
    .moment-card {
      position: relative;
      overflow: hidden;
      border-radius: 1.5rem;
      transition: all 0.4s ease;
      height: 300px;
      cursor: pointer;
    }

    .moment-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 30px -10px rgba(0,0,0,0.2);
    }

    .moment-card:hover .moment-image {
      transform: scale(1.05);
    }

    .moment-image {
      transition: transform 0.6s ease;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .moment-time {
      position: absolute;
      top: 1rem;
      left: 1rem;
      background: rgba(255,255,255,0.9);
      backdrop-filter: blur(5px);
      padding: 0.3rem 1rem;
      border-radius: 2rem;
      font-size: 0.8rem;
      font-weight: 600;
      color: #b8860b;
      z-index: 2;
    }

    .moment-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 1.5rem;
      background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
      color: white;
    }

    .moment-overlay h3 {
      color: white;
    }

    .moment-overlay p {
      color: rgba(255,255,255,0.8);
    }

    /* Testimonial Cards */
    .testimonial-card {
      transition: all 0.4s ease;
      border: 1px solid rgba(184,134,11,0.1);
      border-radius: 1.5rem;
      padding: 2rem;
    }

    .testimonial-card:hover {
      transform: translateY(-5px);
      border-color: #b8860b;
      box-shadow: 0 20px 30px -10px rgba(184,134,11,0.15);
    }

    /* Section Titles */
    .section-title {
      font-family: 'Playfair Display', serif;
      font-size: 2.5rem;
      color: #1e1e1e;
      margin-bottom: 1rem;
    }

    .section-subtitle {
      color: #b8860b;
      text-transform: uppercase;
      letter-spacing: 0.3em;
      font-size: 0.8rem;
      margin-bottom: 1rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .section-title {
        font-size: 2rem;
      }
      
      .hero-content h1 {
        font-size: 2.5rem;
      }

      .story-card {
        height: 300px;
      }

      .value-card {
        height: 250px;
      }
    }

    /* Scrollbar */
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

    /* Animaciones de entrada */
    .fade-in-up {
      animation: fadeInUp 0.8s ease forwards;
    }

    .slide-in-left {
      animation: slideInLeft 0.8s ease forwards;
    }

    .slide-in-right {
      animation: slideInRight 0.8s ease forwards;
    }

    /* Mini header flotante */
    .mini-brand {
      position: fixed;
      top: 2rem;
      left: 2rem;
      z-index: 40;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(8px);
      padding: 0.75rem 1.5rem;
      border-radius: 3rem;
      border: 1px solid rgba(255,255,255,0.3);
      color: white;
      pointer-events: none;
    }

    /* Cierre elegante */
    .elegant-closing {
      padding: 4rem 0;
      text-align: center;
      background: linear-gradient(to bottom, #ffffff, #faf7f5);
    }

    .closing-divider {
      width: 100px;
      height: 1px;
      background: linear-gradient(90deg, transparent, #b8860b, transparent);
      margin: 2rem auto;
    }

    .closing-text {
      font-family: 'Playfair Display', serif;
      font-size: 1rem;
      color: #b8860b;
      letter-spacing: 4px;
      text-transform: uppercase;
    }
  `;

  return (
    <div className="marketing-home">
      <style>{styles}</style>

      {/* Mini marca flotante (opcional - solo visual, no es header funcional) */}
      <div className="mini-brand">
        <Heart className="w-4 h-4 text-amber-400" />
        <span className="font-serif text-sm">baguiwear</span>
      </div>

      {/* Hero Slider Visual */}
      <section className="hero-slider">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${index === activeSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className={`hero-overlay bg-gradient-to-r ${slide.color}`}></div>
            <div className="hero-content">
              <div className="max-w-3xl">
                <div className="flex justify-center mb-6">
                  <slide.icon className="w-12 h-12 text-amber-400 animate-float" />
                </div>
                <p className="text-sm uppercase tracking-[0.3em] text-amber-400 mb-4">
                  {slide.mood}
                </p>
                <h1 className="font-serif text-5xl md:text-7xl mb-4">{slide.title}</h1>
                <p className="text-xl md:text-2xl mb-3 text-white/90">{slide.subtitle}</p>
                <p className="text-lg text-white/70 mb-8 max-w-xl mx-auto">{slide.description}</p>
                <button className="group px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white rounded-full hover:bg-white hover:text-stone-900 transition-all duration-300 flex items-center gap-2 mx-auto">
                  <span>Descubrir</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Controles del slider */}
        <button 
          onClick={() => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <button 
          onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Indicadores del slider */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === activeSlide ? 'w-8 bg-amber-500' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Sección de Filosofía */}
      <section 
        className="py-32 bg-white"
        ref={el => sectionRefs.current[0] = el}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-subtitle">Nuestra esencia</span>
            <h2 className="section-title">Más que moda,<br />una forma de sentir</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              En Bagui creemos que la verdadera belleza está en cómo te hace sentir lo que llevas puesto.
              Cada prenda está diseñada para conectar con tu esencia más auténtica.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <p className="text-lg text-stone-600 leading-relaxed">
                Diseñamos pensando en ti, en tu bienestar y en esa conexión especial entre tu cuerpo y tu alma. 
                Nuestros textiles innovadores cuidan de tu piel mientras te acompañan en cada momento.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                Porque mereces sentirte bien en tu propia piel, cada día, en cada instante.
              </p>
              
              <div className="flex gap-4 pt-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-white"></div>
                  ))}
                </div>
                <p className="text-sm text-stone-500">
                  <span className="font-medium text-stone-800">+15K mujeres</span> ya forman parte
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-96 rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800" 
                  alt="Mujer Baguiwear"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              
              {/* Cita flotante */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs">
                <Quote className="w-8 h-8 text-amber-500 mb-2" />
                <p className="text-stone-600 italic">
                  "Cuando te sientes bien, lo reflejas. Esa es la magia de Baguiwear."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historias de Marca */}
      <section 
        className="py-32 bg-gradient-to-br from-stone-50 to-white"
        ref={el => sectionRefs.current[1] = el}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-subtitle">Nuestro camino</span>
            <h2 className="section-title">Historias que nos definen</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              Cada capítulo de Baguiwear está escrito con pasión, dedicación y el deseo de hacer del mundo un lugar más consciente
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandStories.map((story, index) => (
              <div
                key={story.id}
                className={`story-card ${isVisible[1] ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img 
                  src={story.image}
                  alt={story.title}
                  className="story-image"
                />
                <div className={`story-overlay bg-gradient-to-t ${story.color}`}>
                  <story.icon className="w-8 h-8 text-white mb-3" />
                  <h3 className="text-xl font-serif mb-2">{story.title}</h3>
                  <p className="text-sm text-white/80">{story.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores de marca con imágenes lifestyle - CORREGIDO: textos en blanco */}
      <section 
        className="py-32 bg-white"
        ref={el => sectionRefs.current[2] = el}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-subtitle">Nuestros pilares</span>
            <h2 className="section-title">Valores que nos guían</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandValues.map((value, index) => (
              <div
                key={index}
                className={`value-card ${isVisible[2] ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img 
                  src={value.image}
                  alt={value.title}
                  className="value-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&auto=format&fit=crop';
                  }}
                />
                <div className="value-overlay">
                  <div className={`inline-flex p-3 ${value.bgColor} rounded-xl mb-3 w-fit`}>
                    <value.icon className={`w-6 h-6 text-white`} />
                  </div>
                  <h3 className="text-xl font-serif mb-2">{value.title}</h3>
                  <p className="text-sm text-white/90">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Momentos del día - Lifestyle */}
      <section 
        className="py-32 bg-stone-50"
        ref={el => sectionRefs.current[3] = el}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-subtitle">Tu día con Bagui</span>
            <h2 className="section-title">Momentos que importan</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              Desde que despiertas hasta que sueñas, estamos contigo en cada instante
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {dayMoments.map((moment, index) => (
              <div
                key={index}
                className={`moment-card ${isVisible[3] ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img 
                  src={moment.image}
                  alt={moment.title}
                  className="moment-image"
                />
                <div className="moment-time">{moment.time}</div>
                <div className="moment-overlay">
                  <moment.icon className="w-5 h-5 text-amber-400 mb-2" />
                  <h3 className="text-lg font-serif mb-1">{moment.title}</h3>
                  <p className="text-xs text-white/80">{moment.description}</p>
                  <p className="text-xs text-amber-400 mt-2">{moment.mood}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios emocionales */}
      <section 
        className="py-32 bg-white"
        ref={el => sectionRefs.current[4] = el}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-subtitle">Voces auténticas</span>
            <h2 className="section-title">Lo que dicen de nosotras</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card ${isVisible[4] ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 ${testimonial.color} rounded-2xl flex items-center justify-center text-white text-xl font-bold`}>
                    {testimonial.image}
                  </div>
                  <div>
                    <p className="font-medium text-stone-800">{testimonial.author}</p>
                    <p className="text-sm text-amber-600">{testimonial.role}</p>
                  </div>
                </div>
                <Quote className="w-8 h-8 text-amber-200 mb-4" />
                <p className="text-stone-600 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impacto social */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center p-6">
                <stat.icon className="w-10 h-10 text-amber-600 mx-auto mb-4" />
                <p className="font-serif text-3xl text-stone-800 mb-2">{stat.value}</p>
                <p className="text-sm text-stone-600 mb-1">{stat.label}</p>
                <p className="text-xs text-amber-600">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre elegante */}
      <section className="elegant-closing">
        <div className="closing-divider"></div>
        <p className="closing-text">bagui · bienestar que viste</p>
        <div className="mt-8">
          <Heart className="w-6 h-6 text-amber-400 mx-auto opacity-50" />
        </div>
      </section>
    </div>
  );
};

export default BaguiwearHomeMarketing;