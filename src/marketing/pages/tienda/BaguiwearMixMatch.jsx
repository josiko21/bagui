import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Heart,
  Feather,
  Star,
  ArrowRight,
  Shirt,
  ShoppingBag,
  Combine,
  Palette,
  Zap,
  Award,
  Gem,
  Leaf,
  Wind,
  Droplets,
  Check,
  X,
  Plus,
  Minus,
  RefreshCw,
  Eye,
  Layers,
  Grid3x3,
  Infinity,
  ArrowLeftRight,
  CircleDot,
  Scissors,
  Ruler,
  Sun,
  Moon,
  Coffee,
  Sunset,
  Quote
} from 'lucide-react';

const BaguiwearMixMatch = () => {
  const [selectedCombination, setSelectedCombination] = useState(0);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isVisible, setIsVisible] = useState({});
  const [activeInspiration, setActiveInspiration] = useState(0);
  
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
        { threshold: 0.2 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  // Combinaciones de ejemplo
  const combinaciones = [
    {
      id: 1,
      nombre: "Elegancia Contemporánea",
      descripcion: "Un top de seda de nuestra colección 'Fluir Eterno' con unos leggings de la colección 'Urban Comfort'. La combinación perfecta entre lo sofisticado y lo cotidiano.",
      prendas: [
        { tipo: "Top", nombre: "Top Seda Flowing", coleccion: "Fluir Eterno", color: "from-amber-200 to-amber-400", imagen: "top-seda" },
        { tipo: "Leggings", nombre: "Leggings Premium", coleccion: "Urban Comfort", color: "from-stone-700 to-stone-900", imagen: "leggings" },
        { tipo: "Complemento", nombre: "Chaleco Ligero", coleccion: "Capas Esenciales", color: "from-emerald-200 to-emerald-400", imagen: "chaleco" }
      ],
      estilo: "Moderno · Versátil",
      ocasiones: ["Oficina creativa", "Cena informal", "Eventos de día"],
      colores: ["#b8860b", "#4a4a4a", "#2e8b57"]
    },
    {
      id: 2,
      nombre: "Deportivo Chic",
      descripcion: "Un top deportivo de nuestra colección 'Active Wellness' combinado con unos leggings de la colección 'Night Elegance'. Rompe las reglas con estilo.",
      prendas: [
        { tipo: "Top", nombre: "Top Deportivo Breath", coleccion: "Active Wellness", color: "from-sky-200 to-sky-400", imagen: "top-deportivo" },
        { tipo: "Leggings", nombre: "Leggings Noche", coleccion: "Night Elegance", color: "from-purple-700 to-purple-900", imagen: "leggings-noche" },
        { tipo: "Complemento", nombre: "Cazadora Denim", coleccion: "Urban Style", color: "from-blue-500 to-blue-700", imagen: "cazadora" }
      ],
      estilo: "Deportivo · Elegante",
      ocasiones: ["Brunch", "Afterwork", "Finde"],
      colores: ["#87CEEB", "#4B0082", "#1E3A8A"]
    },
    {
      id: 3,
      nombre: "Bohemia Urbana",
      descripcion: "Un top de algodón orgánico con unos leggings de cuero ecológico. Contraste de texturas para un look único.",
      prendas: [
        { tipo: "Top", nombre: "Top Algodón Orgánico", coleccion: "Sostenible", color: "from-stone-200 to-stone-400", imagen: "top-algodon" },
        { tipo: "Leggings", nombre: "Leggings Cuero Eco", coleccion: "Urban Edge", color: "from-stone-800 to-black", imagen: "leggings-cuero" },
        { tipo: "Complemento", nombre: "Kimono Floral", coleccion: "Primavera", color: "from-rose-200 to-rose-400", imagen: "kimono" }
      ],
      estilo: "Bohemio · Urbano",
      ocasiones: ["Festivales", "Paseos", "Quedadas"],
      colores: ["#9ca3af", "#1f2937", "#fda4af"]
    }
  ];

  // Beneficios del mix & match
  const beneficios = [
    {
      icon: Infinity,
      titulo: "Posibilidades infinitas",
      descripcion: "Con solo 10 prendas puedes crear más de 30 looks diferentes. Tu armario se multiplica.",
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      icon: Palette,
      titulo: "Expresa tu creatividad",
      descripcion: "Combina texturas, colores y estilos. Tu personalidad no tiene límites.",
      color: "text-rose-600",
      bgColor: "bg-rose-50"
    },
    {
      icon: Leaf,
      titulo: "Consumo consciente",
      descripcion: "Compra menos, combina más. Una forma sostenible y responsable de vestir.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      icon: Zap,
      titulo: "Siempre original",
      descripcion: "Nadie tendrá tu mismo look. La originalidad está en cómo combinas.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ];

  // Testimonios de clientas
  const testimonios = [
    {
      texto: "Nunca imaginé que un top de deporte pudiera quedar tan bien con unos leggings elegantes. Es mi look favorito para ir del gimnasio a la oficina.",
      autora: "Elena Martínez",
      edad: "32 años",
      ciudad: "Madrid",
      avatar: "EM",
      color: "bg-amber-500"
    },
    {
      texto: "Tengo 5 prendas de Baguiwear y siento que tengo un armario infinito. Cada día descubro una combinación nueva.",
      autora: "Carla Ruiz",
      edad: "28 años",
      ciudad: "Barcelona",
      avatar: "CR",
      color: "bg-emerald-500"
    },
    {
      texto: "Lo mejor es que puedo ser yo misma sin seguir reglas. Me encanta mezclar lo deportivo con lo elegante.",
      autora: "Patricia Sánchez",
      edad: "35 años",
      ciudad: "Valencia",
      avatar: "PS",
      color: "bg-rose-500"
    }
  ];

  // Inspiraciones por momento del día
  const inspiraciones = [
    {
      momento: "Mañana",
      icon: Sun,
      descripcion: "Top deportivo + Leggings urbanos. Energía para empezar el día.",
      imagen: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600",
      color: "from-amber-400 to-amber-600"
    },
    {
      momento: "Tarde",
      icon: Coffee,
      descripcion: "Top de seda + Leggings elegantes. Perfecto para una reunión.",
      imagen: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600",
      color: "from-emerald-400 to-emerald-600"
    },
    {
      momento: "Atardecer",
      icon: Sunset,
      descripcion: "Top bohemio + Leggings de cuero. Para quedar con amigas.",
      imagen: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
      color: "from-rose-400 to-rose-600"
    },
    {
      momento: "Noche",
      icon: Moon,
      descripcion: "Top elegante + Leggings de seda. Una velada especial.",
      imagen: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
      color: "from-purple-400 to-purple-600"
    }
  ];

  // Consejos de estilismo
  const consejos = [
    {
      titulo: "Contraste de texturas",
      descripcion: "Combina prendas suaves como la seda con otras más estructuradas como el cuero ecológico. El contraste crea interés visual.",
      icon: Feather
    },
    {
      titulo: "Juego de colores",
      descripcion: "Si tu top tiene un color llamativo, combínalo con leggings neutros. Si buscas atrevimiento, mezcla colores complementarios.",
      icon: Palette
    },
    {
      titulo: "Capas estratégicas",
      descripcion: "Añade una tercera prenda como un chaleco o una cazadora para dar profundidad a tu look.",
      icon: Layers
    },
    {
      titulo: "De día a noche",
      descripcion: "Un mismo conjunto puede transformarse cambiando los complementos. De deportiva a elegante en segundos.",
      icon: Sun
    }
  ];

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600;700&family=Montserrat:wght@200;300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .mixmatch-container {
      font-family: 'Montserrat', sans-serif;
      background: linear-gradient(135deg, #ffffff 0%, #faf7f5 100%);
      overflow-x: hidden;
      color: #2d2d2d; /* Color base más oscuro para mejor legibilidad */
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

    @keyframes rotateSlow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes combine {
      0% { transform: translateX(0) translateY(0); }
      25% { transform: translateX(10px) translateY(-5px); }
      50% { transform: translateX(20px) translateY(0); }
      75% { transform: translateX(10px) translateY(5px); }
      100% { transform: translateX(0) translateY(0); }
    }

    /* Hero Section */
    .hero-mixmatch {
      position: relative;
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      background: linear-gradient(135deg, #b8860b, #daa520);
      color: white;
      overflow: hidden;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDgwIDgwIj48cGF0aCBkPSJNMjAgMjBoNDB2NDBIMjB6IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+');
      opacity: 0.2;
    }

    .hero-content {
      position: relative;
      z-index: 10;
      max-width: 800px;
      padding: 0 2rem;
    }

    .hero-icon {
      animation: float 4s ease-in-out infinite;
      margin-bottom: 2rem;
    }

    .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: 4rem;
      margin-bottom: 1.5rem;
      text-shadow: 2px 2px 20px rgba(0,0,0,0.3);
      color: white;
    }

    .hero-subtitle {
      font-size: 1.2rem;
      color: rgba(255,255,255,0.95);
      margin-bottom: 2rem;
      font-weight: 300;
    }

    /* Combination Cards */
    .combination-container {
      display: flex;
      gap: 2rem;
      overflow-x: auto;
      padding: 2rem 0;
      scrollbar-width: none;
    }

    .combination-container::-webkit-scrollbar {
      display: none;
    }

    .combination-card {
      min-width: 350px;
      background: white;
      border-radius: 2rem;
      overflow: hidden;
      box-shadow: 0 20px 40px -15px rgba(184,134,11,0.2);
      transition: all 0.4s ease;
      cursor: pointer;
      border: 1px solid rgba(184,134,11,0.1);
    }

    .combination-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 30px 50px -20px rgba(184,134,11,0.4);
    }

    .combination-card.active {
      border: 2px solid #b8860b;
    }

    .combination-preview {
      padding: 2rem;
      background: linear-gradient(135deg, #faf7f5, #f8f4f2);
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    .preview-item {
      width: 60px;
      height: 60px;
      border-radius: 1rem;
      transition: all 0.3s ease;
    }

    .preview-item:hover {
      transform: scale(1.1) rotate(5deg);
    }

    .combination-info {
      padding: 1.5rem;
    }

    .combination-info h3 {
      color: #1e1e1e;
      font-weight: 600;
    }

    .combination-info p {
      color: #4a4a4a; /* Gris más oscuro para mejor legibilidad */
      line-height: 1.5;
    }

    /* Item Cards */
    .item-card {
      background: white;
      border-radius: 1.5rem;
      padding: 1rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: all 0.3s ease;
      border: 1px solid rgba(184,134,11,0.1);
    }

    .item-card:hover {
      transform: translateX(5px);
      border-color: #b8860b;
      box-shadow: 0 10px 20px -10px rgba(184,134,11,0.2);
    }

    .item-card p:first-of-type {
      color: #1e1e1e;
      font-weight: 500;
    }

    .item-card p:last-of-type {
      color: #6b7280; /* Gris más visible */
    }

    .item-color {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #b8860b, #daa520);
    }

    /* Inspiration Cards */
    .inspiration-card {
      position: relative;
      overflow: hidden;
      border-radius: 2rem;
      transition: all 0.5s ease;
      cursor: pointer;
    }

    .inspiration-card:hover {
      transform: scale(1.02);
      box-shadow: 0 30px 40px -20px rgba(0,0,0,0.3);
    }

    .inspiration-card:hover .inspiration-image {
      transform: scale(1.1);
    }

    .inspiration-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.7s ease;
    }

    .inspiration-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      padding: 2rem;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      color: white;
    }

    .inspiration-overlay h3 {
      color: white;
      font-weight: 600;
    }

    .inspiration-overlay p {
      color: rgba(255,255,255,0.9);
    }

    /* Consejo Cards */
    .consejo-card {
      background: white;
      border-radius: 1.5rem;
      padding: 2rem;
      transition: all 0.4s ease;
      border: 1px solid rgba(184,134,11,0.1);
    }

    .consejo-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 30px -15px rgba(184,134,11,0.2);
      border-color: #b8860b;
    }

    .consejo-card h3 {
      color: #1e1e1e;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .consejo-card p {
      color: #4a4a4a; /* Gris más oscuro */
      line-height: 1.6;
    }

    /* Testimonial Cards */
    .testimonial-card {
      background: white;
      border-radius: 2rem;
      padding: 2rem;
      transition: all 0.4s ease;
      border: 1px solid rgba(184,134,11,0.1);
    }

    .testimonial-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 30px 40px -20px rgba(184,134,11,0.2);
      border-color: #b8860b;
    }

    .testimonial-card p.font-medium {
      color: #1e1e1e;
      font-weight: 600;
    }

    .testimonial-card .text-xs {
      color: #6b7280; /* Gris más visible */
    }

    .testimonial-card .text-stone-600 {
      color: #4a4a4a; /* Gris más oscuro para el texto del testimonio */
      line-height: 1.6;
    }

    /* Benefit Cards */
    .benefit-card {
      background: white;
      border-radius: 1.5rem;
      padding: 2rem;
      text-align: center;
      transition: all 0.4s ease;
      border: 1px solid rgba(184,134,11,0.1);
    }

    .benefit-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 30px 40px -20px rgba(184,134,11,0.2);
      border-color: #b8860b;
    }

    .benefit-card:hover .benefit-icon {
      transform: scale(1.1) rotate(5deg);
    }

    .benefit-icon {
      transition: transform 0.3s ease;
    }

    .benefit-card h3 {
      color: #1e1e1e;
      font-weight: 600;
      margin-bottom: 0.75rem;
    }

    .benefit-card p {
      color: #4a4a4a; /* Gris más oscuro */
      line-height: 1.6;
    }

    /* Section titles and subtitles */
    .section-subtitle {
      color: #b8860b;
      font-weight: 500;
      letter-spacing: 0.3em;
    }

    .section-title {
      font-family: 'Playfair Display', serif;
      color: #1e1e1e;
    }

    .section-title span {
      color: #b8860b;
    }

    .text-stone-500 {
      color: #6b7280; /* Gris más visible */
    }

    .text-stone-600 {
      color: #4a4a4a; /* Gris más oscuro */
    }

    .text-stone-800 {
      color: #1e1e1e; /* Casi negro */
    }

    .text-amber-600 {
      color: #b8860b;
    }

    .bg-amber-50 {
      background-color: #fefce8;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }
      
      .combination-card {
        min-width: 280px;
      }

      .hero-subtitle {
        font-size: 1rem;
      }
    }
  `;

  return (
    <div className="mixmatch-container">
      <style>{styles}</style>

      {/* Hero Section */}
      <section className="hero-mixmatch">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-icon">
            <Combine className="w-20 h-20 mx-auto text-white/80" />
          </div>
          <h1 className="hero-title">
            Mix & Match
          </h1>
          <p className="hero-subtitle">
            Rompe las reglas, crea tu propio estilo. Combina tops de una colección con leggings de otra. 
            Tu armario, tus reglas, tu esencia.
          </p>
          <button className="px-8 py-4 bg-white text-amber-700 rounded-full hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-2 group">
            <span>Descubre combinaciones infinitas</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Filosofía Mix & Match */}
      <section 
        className="py-24 bg-white"
        ref={el => sectionRefs.current[0] = el}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-amber-600 mb-4 block section-subtitle">
                Filosofía Baguiwear
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-6 section-title">
                Tu estilo no entiende de{' '}
                <span className="text-amber-600">colecciones</span>
              </h2>
              <p className="text-stone-700 text-lg leading-relaxed mb-6">
                En Baguiwear creemos que la moda no debería tener reglas. ¿Por qué limitarte a llevar prendas 
                de una misma colección cuando puedes crear combinaciones únicas que reflejen tu personalidad?
              </p>
              <p className="text-stone-700 text-lg leading-relaxed mb-8">
                Un top de nuestra colección más elegante puede ser el complemento perfecto para unos leggings 
                deportivos. Una blusa bohemia puede transformar unos leggings urbanos en un look de fiesta. 
                Tú decides, tú creas, tú brillas.
              </p>
              
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center">
                  <Infinity className="w-8 h-8 text-amber-600" />
                </div>
                <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center">
                  <Palette className="w-8 h-8 text-rose-600" />
                </div>
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-[500px] rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800" 
                  alt="Mix & Match Baguiwear"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              
              {/* Elementos flotantes */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-amber-500 rounded-2xl rotate-12 flex items-center justify-center text-white animate-float">
                <Shirt className="w-8 h-8" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-rose-500 rounded-2xl -rotate-12 flex items-center justify-center text-white animate-float" style={{ animationDelay: '1s' }}>
                <ShoppingBag className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {beneficios.map((beneficio, index) => (
              <div
                key={index}
                className="benefit-card"
                style={{
                  animation: isVisible[1] ? `fadeInUp 0.6s ease forwards` : 'none',
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0
                }}
                ref={el => sectionRefs.current[1 + index] = el}
              >
                <div className={`benefit-icon inline-flex p-4 ${beneficio.bgColor} rounded-2xl mb-4`}>
                  <beneficio.icon className={`w-8 h-8 ${beneficio.color}`} />
                </div>
                <h3 className="text-lg font-serif mb-2">{beneficio.titulo}</h3>
                <p className="text-sm text-stone-600">{beneficio.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Combinaciones destacadas */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-600 mb-4 block section-subtitle">
              Inspírate
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4 section-title">
              Combinaciones que{' '}
              <span className="text-amber-600">funcionan</span>
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Te mostramos algunas ideas para que empieces a experimentar. Desliza para ver más.
            </p>
          </div>

          <div className="combination-container">
            {combinaciones.map((combo, index) => (
              <div
                key={combo.id}
                className={`combination-card ${selectedCombination === index ? 'active' : ''}`}
                onClick={() => setSelectedCombination(index)}
                style={{
                  animation: isVisible[5] ? `fadeInUp 0.6s ease forwards` : 'none',
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0
                }}
                ref={el => sectionRefs.current[5 + index] = el}
              >
                <div className="combination-preview">
                  {combo.prendas.map((prenda, idx) => (
                    <div
                      key={idx}
                      className={`preview-item bg-gradient-to-br ${prenda.color}`}
                      onMouseEnter={() => setHoveredItem(`${combo.id}-${idx}`)}
                      onMouseLeave={() => setHoveredItem(null)}
                      style={{
                        transform: hoveredItem === `${combo.id}-${idx}` ? 'scale(1.2) rotate(5deg)' : 'scale(1)'
                      }}
                    />
                  ))}
                </div>
                <div className="combination-info">
                  <h3 className="text-xl font-serif mb-2">{combo.nombre}</h3>
                  <p className="text-sm text-stone-700 mb-3">{combo.descripcion}</p>
                  <p className="text-xs text-amber-600 mb-3">{combo.estilo}</p>
                  
                  <div className="space-y-2 mb-4">
                    {combo.prendas.map((prenda, idx) => (
                      <div key={idx} className="item-card">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${prenda.color}`} />
                        <div>
                          <p className="text-sm font-medium text-stone-800">{prenda.nombre}</p>
                          <p className="text-xs text-stone-500">{prenda.coleccion}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {combo.ocasiones.map((ocasion, idx) => (
                      <span key={idx} className="px-3 py-1 bg-stone-100 rounded-full text-xs text-stone-700">
                        {ocasion}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consejos de estilismo */}
      <section className="py-24 bg-gradient-to-br from-stone-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-600 mb-4 block section-subtitle">
              Aprende a combinar
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4 section-title">
              Consejos de{' '}
              <span className="text-amber-600">estilismo</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {consejos.map((consejo, index) => (
              <div
                key={index}
                className="consejo-card"
                style={{
                  animation: isVisible[9] ? `fadeInUp 0.6s ease forwards` : 'none',
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0
                }}
                ref={el => sectionRefs.current[9 + index] = el}
              >
                <consejo.icon className="w-8 h-8 text-amber-600 mb-4" />
                <h3 className="text-lg font-serif mb-2">{consejo.titulo}</h3>
                <p className="text-sm text-stone-700">{consejo.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inspiraciones por momento del día */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-600 mb-4 block section-subtitle">
              Para cada momento
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4 section-title">
              Inspiración para tu{' '}
              <span className="text-amber-600">día</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {inspiraciones.map((inspiracion, index) => (
              <div
                key={index}
                className="inspiration-card h-80"
                onMouseEnter={() => setActiveInspiration(index)}
                onMouseLeave={() => setActiveInspiration(0)}
              >
                <img src={inspiracion.imagen} alt={inspiracion.momento} className="inspiration-image" />
                <div className={`inspiration-overlay bg-gradient-to-t ${inspiracion.color}`}>
                  <inspiracion.icon className="w-6 h-6 text-amber-400 mb-2" />
                  <h3 className="text-xl font-serif mb-1">{inspiracion.momento}</h3>
                  <p className="text-sm text-white/90">{inspiracion.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-24 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm uppercase tracking-[0.3em] text-amber-600 mb-4 block section-subtitle">
              Lo que dicen ellas
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4 section-title">
              Experiencias que{' '}
              <span className="text-amber-600">inspiran</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonios.map((testimonio, index) => (
              <div
                key={index}
                className="testimonial-card"
                style={{
                  animation: isVisible[13] ? `fadeInUp 0.6s ease forwards` : 'none',
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0
                }}
                ref={el => sectionRefs.current[13 + index] = el}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 ${testimonio.color} rounded-xl flex items-center justify-center text-white font-bold`}>
                    {testimonio.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-stone-800">{testimonio.autora}</p>
                    <p className="text-xs text-stone-600">{testimonio.edad} · {testimonio.ciudad}</p>
                  </div>
                </div>
                <Quote className="w-6 h-6 text-amber-200 mb-2" />
                <p className="text-stone-700 text-sm italic leading-relaxed">"{testimonio.texto}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200" 
            alt="Mix & Match Baguiwear"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/80 to-stone-900/80"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center text-white px-4">
          <Combine className="w-16 h-16 mx-auto mb-6 text-amber-400" />
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">
            Empieza a crear tu propio estilo
          </h2>
          <p className="text-xl text-white/90 mb-8">
            No hay reglas. Solo tú y tu creatividad. Descubre todas las posibilidades que Baguiwear tiene para ti.
          </p>
          <button className="px-8 py-4 bg-white text-amber-700 rounded-full hover:shadow-2xl transition-all duration-300 text-lg font-medium">
            Explorar colecciones
          </button>
        </div>
      </section>
    </div>
  );
};

export default BaguiwearMixMatch;