import React, { useState, useEffect, useRef } from 'react';
import { 
  Apple, 
  Star, 
  Sparkles,
  CreditCard,
  Truck,
  Heart,
  Camera,
  Users,
  Gift,
  ChevronRight,
  Zap,
  Shield,
  Gem,
  Award,
  Clock,
  ArrowRight,
  Instagram,
  Twitter,
  Facebook,
  MapPin,
  Calendar,
  Share2,
  MessageCircle,
  Music,
  Film,
  TrendingUp,
  Eye,
  Download,
  AlertCircle
} from 'lucide-react';

const BaguiAppComingSoon = () => {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [currentScreen, setCurrentScreen] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [isLaunched, setIsLaunched] = useState(false);
  const iphoneRef = useRef(null);

  // Detectar dispositivo móvil
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Fecha objetivo: 23 de junio del año actual
  const getTargetDate = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    let targetDate = new Date(currentYear, 5, 23, 23, 59, 59); // Junio es 5 (0-index), 23:59:59
    
    // Si ya pasó el 23 de junio de este año, usar el próximo año
    if (now > targetDate) {
      targetDate = new Date(currentYear + 1, 5, 23, 23, 59, 59);
    }
    
    return targetDate;
  };

  const targetDate = getTargetDate();

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        const daysLeft = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hoursLeft = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutesLeft = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const secondsLeft = Math.floor((difference % (1000 * 60)) / 1000);
        
        setDays(daysLeft);
        setHours(hoursLeft);
        setMinutes(minutesLeft);
        setSeconds(secondsLeft);
        setIsLaunched(false);
      } else {
        setIsLaunched(true);
        setDays(0);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
      }
    };

    // Calcular inmediatamente
    calculateTimeLeft();
    
    // Configurar intervalo
    const timer = setInterval(calculateTimeLeft, 1000);

    // Limpiar intervalo al desmontar
    return () => clearInterval(timer);
  }, [targetDate]);

  // Carrusel de pantallas
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScreen((prev) => (prev + 1) % screens.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Movimiento del iPhone con el mouse (solo en desktop)
  const handleMouseMove = (e) => {
    if (!iphoneRef.current || !isHovering || isMobile) return;
    const rect = iphoneRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePosition({ x: x * 15, y: y * 15 });
  };

  const screens = [
    {
      title: 'Lookbook AR',
      subtitle: 'Realidad Aumentada',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=700&fit=crop',
      bg: 'from-amber-500 to-orange-600'
    },
    {
      title: 'Wishlist',
      subtitle: 'Lista de Deseos',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=700&fit=crop',
      bg: 'from-rose-500 to-pink-600'
    },
    {
      title: 'Comunidad',
      subtitle: 'Bagui Lovers',
      image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&h=700&fit=crop',
      bg: 'from-purple-500 to-violet-600'
    },
    {
      title: 'Pago Rápido',
      subtitle: 'Apple Pay',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=700&fit=crop',
      bg: 'from-emerald-500 to-teal-600'
    }
  ];

  const features = [
    { icon: <Camera className="w-5 h-5" />, title: 'Realidad Aumentada', description: 'Prueba virtual de prendas' },
    { icon: <Heart className="w-5 h-5" />, title: 'Wishlist Inteligente', description: 'Alertas de stock' },
    { icon: <CreditCard className="w-5 h-5" />, title: 'Apple Pay', description: 'Pago con un toque' },
    { icon: <Truck className="w-5 h-5" />, title: 'Seguimiento Live', description: 'Rastrea tus pedidos' },
    { icon: <Users className="w-5 h-5" />, title: 'Comunidad', description: 'Comparte looks' },
    { icon: <Gift className="w-5 h-5" />, title: 'Exclusivos App', description: 'Ofertas únicas' }
  ];

  const benefits = [
    { icon: <Zap className="w-4 h-4" />, title: '-20% de descuento', description: 'En tu primera compra' },
    { icon: <Gem className="w-4 h-4" />, title: 'Envío gratis', description: 'En todos los pedidos' },
    { icon: <Award className="w-4 h-4" />, title: 'Puntos Bagui', description: 'Acumula y canjea' },
    { icon: <Clock className="w-4 h-4" />, title: 'Acceso anticipado', description: 'A nuevas colecciones' }
  ];

  const currentScreenData = screens[currentScreen];

  // Formatear fecha para mostrar
  const formattedDate = targetDate.toLocaleDateString('es-ES', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-950 via-stone-900 to-stone-950 overflow-x-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.3; filter: blur(40px); }
          50% { opacity: 0.6; filter: blur(50px); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes bounce-in {
          0% { opacity: 0; transform: scale(0.8); }
          50% { transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes countdown-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        
        .animate-glow-pulse {
          animation: glow-pulse 3s ease-in-out infinite;
        }
        
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }
        
        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out forwards;
        }
        
        .countdown-number {
          animation: countdown-pulse 1s ease-in-out infinite;
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
        }
        
        .glass-card:hover {
          background: rgba(255, 255, 255, 0.08);
          transform: translateY(-5px);
        }
        
        .gradient-border {
          background: linear-gradient(135deg, #b8860b, #daa520, #ffd700);
          padding: 1.5px;
          border-radius: 2rem;
        }
        
        .text-gradient {
          background: linear-gradient(135deg, #b8860b 0%, #daa520 50%, #ffd700 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        
        .iphone-frame {
          background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
          box-shadow: 0 30px 50px -30px rgba(0,0,0,0.8), 0 0 0 8px #2a2a2a, 0 0 0 12px #1a1a1a;
        }
        
        .screen-content {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        @media (max-width: 768px) {
          .iphone-frame {
            transform: scale(0.9);
          }
        }
      `}</style>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-20">
        
        {/* Logo y título */}
        <div className="text-center mb-8 sm:mb-12 animate-slide-up">
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 rounded-2xl blur-2xl animate-glow-pulse"></div>
              <div className="relative bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl p-3 sm:p-4 shadow-2xl">
                <span className="text-3xl sm:text-4xl font-bold text-white">B</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold mb-3 sm:mb-4">
            <span className="text-white">Bagui</span>
            <span className="text-gradient ml-2 sm:ml-3">App</span>
          </h1>
          
          <div className="flex justify-center gap-1 sm:gap-2 mb-3 sm:mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-amber-500 text-amber-500" />
            ))}
          </div>
          
          <p className="text-white/50 text-sm sm:text-base max-w-2xl mx-auto px-4">
            La revolución de la moda sostenible llega a tu iPhone
          </p>
        </div>

        {/* iPhone + Countdown */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 sm:gap-12 md:gap-16 mb-16 sm:mb-24">
          
          {/* iPhone Mockup REALISTA */}
          <div 
            ref={iphoneRef}
            className="relative"
            onMouseEnter={() => !isMobile && setIsHovering(true)}
            onMouseLeave={() => !isMobile && setIsHovering(false)}
            onMouseMove={handleMouseMove}
          >
            {/* Sombra exterior */}
            <div className="absolute -inset-4 sm:-inset-8 bg-gradient-to-r from-amber-500/20 to-amber-600/20 rounded-[2rem] sm:rounded-[3rem] blur-2xl animate-glow-pulse"></div>
            
            {/* iPhone Frame */}
            <div 
              className="relative iphone-frame rounded-[1.8rem] sm:rounded-[2.5rem] p-2 sm:p-3 transition-transform duration-200"
              style={{
                transform: !isMobile && isHovering ? `perspective(1200px) rotateX(${mousePosition.y * 0.3}deg) rotateY(${mousePosition.x * 0.3}deg)` : 'none',
                transition: 'transform 0.1s ease-out'
              }}
            >
              {/* Botones laterales */}
              <div className="absolute -left-0.5 sm:-left-1 top-16 sm:top-24 w-0.5 sm:w-1 h-8 sm:h-10 bg-gradient-to-r from-stone-600 to-stone-700 rounded-l-full"></div>
              <div className="absolute -left-0.5 sm:-left-1 top-28 sm:top-40 w-0.5 sm:w-1 h-8 sm:h-10 bg-gradient-to-r from-stone-600 to-stone-700 rounded-l-full"></div>
              <div className="absolute -right-0.5 sm:-right-1 top-24 sm:top-32 w-0.5 sm:w-1 h-12 sm:h-16 bg-gradient-to-l from-stone-600 to-stone-700 rounded-r-full"></div>
              
              {/* Dynamic Island */}
              <div className="absolute top-1 sm:top-2 left-1/2 transform -translate-x-1/2 z-20">
                <div className="w-[70px] sm:w-[100px] h-[22px] sm:h-[30px] bg-black rounded-full flex items-center justify-center">
                  <div className="flex gap-0.5 sm:gap-1">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-amber-400/60 rounded-full"></div>
                    <div className="w-6 h-2 sm:w-8 sm:h-2.5 bg-amber-400/40 rounded-full"></div>
                  </div>
                </div>
              </div>
              
              {/* Pantalla */}
              <div className="relative rounded-[1.2rem] sm:rounded-[1.8rem] overflow-hidden bg-black">
                {/* Imagen de fondo */}
                <div className="relative w-[240px] sm:w-[280px] md:w-[320px] h-[480px] sm:h-[540px] md:h-[580px]">
                  <img 
                    src={currentScreenData.image}
                    alt={currentScreenData.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  
                  {/* Overlay gradiente */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${currentScreenData.bg} opacity-70`}></div>
                  
                  {/* Contenido sobre la imagen */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-6">
                    {/* Status bar */}
                    <div className="flex justify-between text-white/80 text-[10px] sm:text-xs">
                      <span>9:41</span>
                      <div className="flex gap-0.5 sm:gap-1">
                        <span>📶</span>
                        <span>🔋</span>
                      </div>
                    </div>
                    
                    {/* Contenido central */}
                    <div className="text-center space-y-2 sm:space-y-3">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                        {currentScreenData.title}
                      </h3>
                      <p className="text-white/70 text-xs sm:text-sm">
                        {currentScreenData.subtitle}
                      </p>
                    </div>
                    
                    {/* Indicadores */}
                    <div className="flex justify-center gap-1.5 sm:gap-2 pb-2">
                      {screens.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentScreen(idx)}
                          className={`transition-all duration-300 rounded-full ${
                            currentScreen === idx 
                              ? 'w-4 sm:w-6 h-1 sm:h-1.5 bg-white' 
                              : 'w-1 sm:w-1.5 h-1 sm:h-1.5 bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Botón home (barra inferior) */}
              <div className="absolute bottom-1 sm:bottom-2 left-1/2 transform -translate-x-1/2 w-24 sm:w-32 h-0.5 sm:h-1 bg-white/20 rounded-full"></div>
            </div>
          </div>

          {/* Countdown y CTA */}
          <div className="text-center lg:text-left space-y-4 sm:space-y-6 md:space-y-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-amber-500/10 rounded-full px-3 sm:px-4 py-1 sm:py-1.5 border border-amber-500/20">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
                <span className="text-[10px] sm:text-xs text-amber-400 uppercase tracking-wider">
                  {!isLaunched ? 'Lanzamiento en' : '¡Ya disponible!'}
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-serif text-white">
                {!isLaunched ? 'Muy pronto' : '¡La app ya está aquí!'}
              </p>
            </div>
            
            {!isLaunched ? (
              <>
                <div className="flex gap-2 sm:gap-3 justify-center lg:justify-start">
                  {[
                    { value: days, label: 'Días' },
                    { value: hours, label: 'Horas' },
                    { value: minutes, label: 'Min' },
                    { value: seconds, label: 'Seg' }
                  ].map((item, idx) => (
                    <div key={idx} className="text-center">
                      <div className="bg-white/5 backdrop-blur-sm rounded-lg sm:rounded-xl px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-3 border border-white/10 min-w-[50px] sm:min-w-[65px]">
                        <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white font-mono">
                          {item.value.toString().padStart(2, '0')}
                        </div>
                        <div className="text-[10px] sm:text-xs text-white/40">{item.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="gradient-border inline-block">
                  <div className="bg-stone-900 rounded-xl sm:rounded-2xl px-4 sm:px-6 py-2 sm:py-3">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-white">
                      <Apple className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="text-xs sm:text-sm font-medium">Próximamente en App Store</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                <button 
                  onClick={() => window.open('https://apps.apple.com', '_blank')}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl sm:rounded-2xl px-5 sm:px-8 py-3 sm:py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center gap-2 text-white">
                    <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-base font-bold">Descargar ahora</span>
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                </button>
                <p className="text-white/30 text-xs">
                  Disponible para iOS 15.0 o superior
                </p>
              </div>
            )}
            
            {!isLaunched && (
              <p className="text-white/30 text-[10px] sm:text-xs">
                Lanzamiento: {formattedDate}
              </p>
            )}
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-12 sm:mb-20">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mb-2">
              Características <span className="text-gradient">exclusivas</span>
            </h2>
            <p className="text-white/40 text-sm sm:text-base">Todo lo que necesitas en una sola app</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {features.map((feature, idx) => (
              <div key={idx} className="glass-card rounded-xl p-4 sm:p-5 transition-all duration-300">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-amber-500/10 flex items-center justify-center mb-2 sm:mb-3">
                  <span className="text-amber-400 text-sm sm:text-base">{feature.icon}</span>
                </div>
                <h3 className="text-white font-medium text-sm sm:text-base mb-0.5 sm:mb-1">{feature.title}</h3>
                <p className="text-white/40 text-xs sm:text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Beneficios */}
        <div className="mb-12 sm:mb-20">
          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-r from-amber-500/5 to-amber-600/5 border border-amber-500/20 p-4 sm:p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-amber-500/20 rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 mb-2 sm:mb-3">
                  <Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-400" />
                  <span className="text-[10px] sm:text-xs text-amber-400">Beneficios exclusivos</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-white mb-3 sm:mb-4">Descarga la app y obtén</h3>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-amber-400 text-[10px] sm:text-xs">{benefit.icon}</span>
                      </div>
                      <div className="text-left">
                        <div className="text-white text-xs sm:text-sm">{benefit.title}</div>
                        <div className="text-white/30 text-[10px] sm:text-xs">{benefit.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="text-center flex-shrink-0">
                <div className="bg-gradient-to-br from-stone-800 to-stone-900 rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-xl">
                  <div className="text-3xl sm:text-5xl mb-1 sm:mb-2">🎁</div>
                  <div className="text-2xl sm:text-3xl font-bold text-amber-400">-20%</div>
                  <p className="text-white/50 text-[10px] sm:text-xs mt-0.5 sm:mt-1">descuento exclusivo</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/5 rounded-full px-3 sm:px-5 py-1.5 sm:py-2.5">
            <Apple className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
            <span className="text-white/60 text-[10px] sm:text-sm">
              {!isLaunched ? 'Disponible próximamente' : 'Descarga gratis desde App Store'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BaguiAppComingSoon;