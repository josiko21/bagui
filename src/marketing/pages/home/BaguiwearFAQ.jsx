import React, { useState, useEffect, useRef } from 'react';
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Heart,
  Sparkles,
  Package,
  CreditCard,
  Truck,
  RefreshCw,
  Shield,
  Ruler,
  Tag,
  Gift,
  MessageCircle,
  Mail,
  Phone,
  Clock,
  Star,
  Award,
  Gem,
  Leaf,
  Feather,
  Wind,
  Droplets,
  Check,
  X,
  ArrowRight,
  ShoppingBag,
  User,
  Lock,
  AlertCircle,
  Globe,
  Menu
} from 'lucide-react';

const BaguiwearFAQ = () => {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);
  const [helpfulFeedback, setHelpfulFeedback] = useState({});
  const [isVisible, setIsVisible] = useState({});
  const [expandedCategories, setExpandedCategories] = useState({});
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  const sectionRefs = useRef([]);

  // Detectar dispositivo móvil
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Detectar visibilidad para animaciones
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

  // Categorías de preguntas
  const categories = [
    { id: 'todos', name: 'Todas', icon: HelpCircle, color: 'bg-stone-500' },
    { id: 'pedidos', name: 'Pedidos', icon: ShoppingBag, color: 'bg-amber-500' },
    { id: 'envios', name: 'Envíos', icon: Truck, color: 'bg-emerald-500' },
    { id: 'devoluciones', name: 'Devoluciones', icon: RefreshCw, color: 'bg-sky-500' },
    { id: 'pagos', name: 'Pagos', icon: CreditCard, color: 'bg-purple-500' },
    { id: 'productos', name: 'Productos', icon: Tag, color: 'bg-rose-500' },
    { id: 'tallas', name: 'Tallas', icon: Ruler, color: 'bg-indigo-500' },
    { id: 'cuenta', name: 'Mi cuenta', icon: User, color: 'bg-teal-500' }
  ];

  // Preguntas frecuentes por categoría
  const faqs = [
    // Pedidos
    {
      id: 1,
      categoria: 'pedidos',
      pregunta: '¿Cómo puedo realizar un pedido?',
      respuesta: 'Realizar un pedido en Baguiwear es muy sencillo:\n\n1. Navega por nuestras categorías y selecciona los productos que te gusten.\n2. Elige tu talla y color favorito.\n3. Añade los productos al carrito.\n4. Revisa tu pedido y procede al pago.\n5. Completa tus datos de envío y selecciona el método de pago.\n6. ¡Listo! Recibirás un email de confirmación con los detalles.',
      icon: ShoppingBag,
      keywords: ['comprar', 'pedido', 'proceso', 'cómo comprar'],
      video: false
    },
    {
      id: 2,
      categoria: 'pedidos',
      pregunta: '¿Puedo modificar o cancelar mi pedido?',
      respuesta: 'Puedes modificar o cancelar tu pedido siempre que no haya sido procesado para envío. Si necesitas hacer algún cambio, contáctanos inmediatamente a través de:\n\n• Email: pedidos@baguiwear.com\n• WhatsApp: +34 627 60 91 75\n• Teléfono: +34 627 60 91 75\n\nUna vez que el pedido ha sido enviado, no es posible modificarlo, pero podrás gestionar una devolución una vez lo recibas.',
      icon: Package,
      keywords: ['modificar', 'cancelar', 'cambiar pedido'],
      video: false
    },
    {
      id: 3,
      categoria: 'pedidos',
      pregunta: '¿Recibiré confirmación de mi pedido?',
      respuesta: 'Sí, inmediatamente después de realizar tu pedido recibirás un email de confirmación con todos los detalles: productos seleccionados, importe total, dirección de envío y número de pedido. Si no lo recibes en unos minutos, revisa tu carpeta de spam o contáctanos para verificarlo.',
      icon: Mail,
      keywords: ['confirmación', 'email', 'correo'],
      video: false
    },
    {
      id: 4,
      categoria: 'pedidos',
      pregunta: '¿Puedo hacer un pedido por teléfono?',
      respuesta: '¡Por supuesto! Si prefieres recibir asesoramiento personalizado, puedes llamarnos al +34 627 60 91 75 en horario de atención al cliente (Lunes a Viernes de 9:00 a 18:00). Nuestro equipo te ayudará con la selección de tallas, colores y resolverá todas tus dudas antes de realizar el pedido.',
      icon: Phone,
      keywords: ['teléfono', 'llamar', 'pedido telefónico'],
      video: false
    },

    // Envíos
    {
      id: 5,
      categoria: 'envios',
      pregunta: '¿Cuánto tarda en llegar mi pedido?',
      respuesta: 'Los plazos de envío varían según la ubicación:\n\n• España peninsular: 24-48h laborables\n• Baleares: 2-3 días laborables\n• Canarias: 3-5 días laborables\n• Europa: 5-7 días laborables\n• Internacional: 7-10 días laborables\n\nTodos los pedidos se procesan en un máximo de 24h desde la confirmación del pago.',
      icon: Truck,
      keywords: ['tiempo', 'entrega', 'plazo', 'tardar'],
      video: false
    },
    {
      id: 6,
      categoria: 'envios',
      pregunta: '¿Cuál es el coste de envío?',
      respuesta: 'El coste de envío depende del destino y el importe del pedido:\n\n• Península: 4,95€ (GRATIS para pedidos +100€)\n• Baleares: 5,95€ (GRATIS para pedidos +100€)\n• Canarias: 8,95€ (GRATIS para pedidos +100€)\n• Europa: 12,95€ (GRATIS para pedidos +100€)\n\nTodos los envíos incluyen seguro y número de seguimiento.',
      icon: Tag,
      keywords: ['coste', 'precio envío', 'gastos envío'],
      video: false
    },
    {
      id: 7,
      categoria: 'envios',
      pregunta: '¿Puedo hacer seguimiento de mi pedido?',
      respuesta: 'Sí, una vez que tu pedido sea enviado, recibirás un email con el número de seguimiento y un enlace para que puedas ver el estado de tu entrega en tiempo real. También puedes hacer seguimiento desde tu cuenta en nuestra web, en la sección "Mis pedidos".',
      icon: Package,
      keywords: ['seguimiento', 'tracking', 'localizar'],
      video: false
    },
    {
      id: 8,
      categoria: 'envios',
      pregunta: '¿Hacen envíos internacionales?',
      respuesta: 'Sí, realizamos envíos a todo el mundo. Los plazos y costes varían según el destino. Puedes calcular el coste exacto durante el proceso de compra introduciendo tu dirección. Todos los envíos internacionales incluyen seguro y número de seguimiento.',
      icon: Globe,
      keywords: ['internacional', 'extranjero', 'otros países'],
      video: false
    },

    // Devoluciones
    {
      id: 9,
      categoria: 'devoluciones',
      pregunta: '¿Cuál es la política de devoluciones?',
      respuesta: 'Tienes 30 días naturales desde la recepción de tu pedido para realizar una devolución. Los productos deben estar en perfecto estado, sin usar y con todas las etiquetas originales. Para iniciar una devolución, accede a tu cuenta o contacta con nuestro servicio de atención al cliente.',
      icon: RefreshCw,
      keywords: ['devolución', 'cambios', 'política'],
      video: false
    },
    {
      id: 10,
      categoria: 'devoluciones',
      pregunta: '¿Cómo realizo una devolución?',
      respuesta: 'El proceso es muy sencillo:\n\n1. Accede a tu cuenta en nuestra web.\n2. Ve a "Mis pedidos" y selecciona el pedido.\n3. Haz clic en "Solicitar devolución".\n4. Indica los productos que deseas devolver y el motivo.\n5. Recibirás una etiqueta de devolución por email.\n6. Empaqueta los productos y pega la etiqueta.\n7. Entrégalo en la oficina de Correos más cercana.\n\nTambién puedes contactarnos directamente y te ayudaremos.',
      icon: Package,
      keywords: ['cómo devolver', 'proceso devolución'],
      video: true,
      videoUrl: 'https://player.vimeo.com/external/370468553.sd.mp4'
    },
    {
      id: 11,
      categoria: 'devoluciones',
      pregunta: '¿Cuánto tarda el reembolso?',
      respuesta: 'Una vez que recibimos y verificamos los productos devueltos (generalmente 2-3 días después de su llegada), procesamos el reembolso. El dinero aparecerá en tu cuenta en un plazo de 5-10 días hábiles, dependiendo de tu banco o método de pago.',
      icon: Clock,
      keywords: ['reembolso', 'dinero', 'devolver dinero'],
      video: false
    },
    {
      id: 12,
      categoria: 'devoluciones',
      pregunta: '¿Las devoluciones tienen coste?',
      respuesta: 'Las devoluciones son GRATUITAS para todos nuestros clientes. Nosotros nos hacemos cargo de los gastos de envío de la devolución. Si necesitas cambiar una prenda por otra talla o color, también puedes hacerlo sin coste adicional.',
      icon: Gift,
      keywords: ['coste devolución', 'gratis', 'gastos'],
      video: false
    },

    // Pagos
    {
      id: 13,
      categoria: 'pagos',
      pregunta: '¿Qué métodos de pago aceptan?',
      respuesta: 'Aceptamos múltiples métodos de pago para tu comodidad:\n\n• Tarjetas de crédito/débito (Visa, Mastercard, American Express)\n• PayPal\n• Transferencia bancaria\n• Bizum\n• Pago a plazos con Klarna (3 meses sin intereses)\n• Apple Pay\n• Google Pay\n\nTodos los pagos son 100% seguros y encriptados.',
      icon: CreditCard,
      keywords: ['métodos pago', 'formas pago', 'pagar'],
      video: false
    },
    {
      id: 14,
      categoria: 'pagos',
      pregunta: '¿Es seguro pagar en la web?',
      respuesta: 'Absolutamente. Utilizamos la última tecnología en encriptación SSL (Secure Socket Layer) para garantizar que todos tus datos personales y de pago viajan de forma segura. Además, no almacenamos información de tarjetas de crédito en nuestros servidores. Trabajamos con las pasarelas de pago más seguras del mercado.',
      icon: Lock,
      keywords: ['seguridad', 'seguro', 'confianza'],
      video: false
    },
    {
      id: 15,
      categoria: 'pagos',
      pregunta: '¿Puedo pagar a plazos?',
      respuesta: 'Sí, ofrecemos la opción de pago a plazos a través de Klarna. Puedes fraccionar tu compra en 3 pagos mensuales sin intereses. Esta opción está disponible para compras superiores a 50€ y se muestra durante el proceso de pago. Sin comisiones, sin intereses, sin sorpresas.',
      icon: CreditCard,
      keywords: ['plazos', 'financiación', 'aplazar pago'],
      video: false
    },
    {
      id: 16,
      categoria: 'pagos',
      pregunta: '¿Aceptan tarjetas regalo?',
      respuesta: '¡Sí! Puedes comprar tarjetas regalo de Baguiwear en nuestra tienda online. Están disponibles en importes de 25€, 50€, 100€ y 200€. Las tarjetas regalo se envían por email y no tienen fecha de caducidad. Son el regalo perfecto para las amantes de la moda.',
      icon: Gift,
      keywords: ['tarjeta regalo', 'gift card', 'vale'],
      video: false
    },

    // Productos
    {
      id: 17,
      categoria: 'productos',
      pregunta: '¿De qué materiales están hechas las prendas?',
      respuesta: 'Utilizamos materiales de la más alta calidad, cuidadosamente seleccionados:\n\n• Nylon 78%\n• Spandex 22%\n• Lino de fibra larga\n• Todos nuestros textiles son antialérgicos y respetuosos con la piel.',
      icon: Leaf,
      keywords: ['materiales', 'tejidos', 'composición'],
      video: false
    },
    {
      id: 18,
      categoria: 'productos',
      pregunta: '¿Cómo cuido mis prendas Baguiwear?',
      respuesta: 'Para mantener tus prendas como el primer día, sigue estas recomendaciones:\n\n• Lava las prendas del revés\n• Usa agua fría (máx. 30°C)\n• No uses lejía\n• Secado a la sombra\n• Plancha a temperatura media\n• Para prendas de seda, recomendamos lavado en seco\n• Guarda las prendas dobladas, no colgadas (especialmente las de punto)\n\nSiempre revisa la etiqueta de cada prenda para instrucciones específicas.',
      icon: Heart,
      keywords: ['cuidados', 'lavar', 'mantenimiento'],
      video: true,
      videoUrl: 'https://player.vimeo.com/external/370468553.sd.mp4'
    },
    {
      id: 19,
      categoria: 'productos',
      pregunta: '¿Son productos sostenibles?',
      respuesta: 'La sostenibilidad es uno de nuestros pilares fundamentales. Trabajamos constantemente para reducir nuestro impacto:\n\n• Usamos materiales orgánicos y reciclados\n• Nuestros proveedores tienen certificaciones de comercio justo\n• El embalaje es 100% reciclable y libre de plásticos\n• Compensamos nuestra huella de carbono\n• Apostamos por la producción local y de proximidad\n\nCada compra en Baguiwear es un paso hacia un futuro más sostenible.',
      icon: Leaf,
      keywords: ['sostenible', 'ecológico', 'medio ambiente'],
      video: false
    },
    {
      id: 20,
      categoria: 'productos',
      pregunta: '¿Tienen garantía los productos?',
      respuesta: 'Sí, todos nuestros productos tienen una garantía de 2 años por defectos de fabricación. Si encuentras alguna incidencia, contáctanos dentro de los primeros 6 meses y gestionaremos el cambio o reparación sin coste. Pasado ese plazo, evaluaremos cada caso de forma individual.',
      icon: Shield,
      keywords: ['garantía', 'defectos', 'problemas calidad'],
      video: false
    },

    // Tallas
    {
      id: 21,
      categoria: 'tallas',
      pregunta: '¿Cómo elijo mi talla?',
      respuesta: 'Para elegir tu talla correctamente, te recomendamos:\n\n1. Revisa nuestra guía de tallas detallada en cada producto\n2. Toma tus medidas con una cinta métrica (pecho, cintura, cadera)\n3. Compara con la tabla de medidas de la prenda\n4. Si estás entre dos tallas, elige la más grande para mayor comodidad\n5. Lee las reseñas de otras clientas con medidas similares\n\nSi tienes dudas, nuestro equipo de asesoría de tallas está disponible por WhatsApp.',
      icon: Ruler,
      keywords: ['talla', 'medidas', 'cómo elegir talla'],
      video: true,
      videoUrl: 'https://player.vimeo.com/external/370468553.sd.mp4'
    },
    {
      id: 22,
      categoria: 'tallas',
      pregunta: '¿Las tallas son reales?',
      respuesta: 'Trabajamos con tallas reales europeas. Nuestras prendas están patronadas siguiendo estándares europeos y testadas con modelos de diferentes complexiones. En la descripción de cada producto encontrarás información específica sobre el ajuste (ajustado, holgado, talle alto, etc.) para que no tengas dudas.',
      icon: Star,
      keywords: ['tallas reales', 'ajuste', 'talla europea'],
      video: false
    },
    {
      id: 23,
      categoria: 'tallas',
      pregunta: '¿Qué hago si no me queda bien la talla?',
      respuesta: 'No te preocupes, si la talla no te queda como esperabas, puedes cambiarla sin coste. Tienes 30 días para solicitar un cambio de talla. El proceso es muy sencillo:\n\n1. Solicita el cambio desde tu cuenta\n2. Recibirás una etiqueta de devolución\n3. Envía la prenda (gratuito)\n4. En cuanto recibamos la devolución, te enviaremos la nueva talla\n\nTambién puedes optar por la devolución y reembolso si lo prefieres.',
      icon: RefreshCw,
      keywords: ['cambio talla', 'no queda bien', 'error talla'],
      video: false
    },
    {
      id: 24,
      categoria: 'tallas',
      pregunta: '¿Ofrecen asesoramiento de tallas personalizado?',
      respuesta: '¡Por supuesto! Nuestro equipo de asesoras de imagen está especializado en ayudarte a encontrar tu talla perfecta. Puedes contactarnos por:\n\n• WhatsApp: +34 627 60 91 75 (respuesta inmediata)\n• Email: tallas@baguiwear.com\n• Videollamada: concertando cita previa\n\nEnviándonos tus medidas y las prendas que te interesan, te recomendaremos la talla ideal para ti.',
      icon: MessageCircle,
      keywords: ['asesoramiento', 'ayuda talla', 'personalizado'],
      video: false
    },

    // Mi cuenta
    {
      id: 25,
      categoria: 'cuenta',
      pregunta: '¿Cómo creo una cuenta?',
      respuesta: 'Crear una cuenta en Baguiwear es muy fácil y rápido:\n\n1. Haz clic en "Mi cuenta" en la parte superior\n2. Selecciona "Crear cuenta"\n3. Introduce tu email y una contraseña\n4. Completa tus datos personales\n5. ¡Listo! Ya puedes disfrutar de todas las ventajas\n\nTambién puedes crear tu cuenta automáticamente al realizar tu primer pedido.',
      icon: User,
      keywords: ['crear cuenta', 'registro', 'registrarse'],
      video: false
    },
    {
      id: 26,
      categoria: 'cuenta',
      pregunta: 'He olvidado mi contraseña, ¿qué hago?',
      respuesta: 'No te preocupes, recuperarla es muy sencillo:\n\n1. Ve a "Mi cuenta"\n2. Haz clic en "¿Olvidaste tu contraseña?"\n3. Introduce tu email\n4. Recibirás un enlace para crear una nueva contraseña\n5. Sigue las instrucciones del email\n\nSi no recibes el email en unos minutos, revisa tu carpeta de spam o contáctanos.',
      icon: Lock,
      keywords: ['olvidé contraseña', 'recuperar', 'resetear'],
      video: false
    },
    {
      id: 27,
      categoria: 'cuenta',
      pregunta: '¿Qué ventajas tiene crear una cuenta?',
      respuesta: 'Tener una cuenta en Baguiwear te da acceso a múltiples ventajas:\n\n• Historial de pedidos y seguimiento\n• Guardar tus direcciones favoritas\n• Lista de deseos para no perder tus prendas favoritas\n• Acceso a ofertas exclusivas para miembros\n• 5% de descuento en tu primera compra\n• Notificaciones de nuevos productos en tus tallas favoritas\n• Devoluciones más rápidas\n• Acumulación de puntos BaguiRewards',
      icon: Award,
      keywords: ['ventajas', 'beneficios', 'premium'],
      video: false
    },
    {
      id: 28,
      categoria: 'cuenta',
      pregunta: '¿Puedo darme de baja de la newsletter?',
      respuesta: 'Sí, en cualquier momento puedes cancelar tu suscripción a nuestra newsletter:\n\n1. Al final de cualquier email nuestro encontrarás un enlace "Darse de baja"\n2. Haz clic y confirma tu decisión\n3. También puedes hacerlo desde tu cuenta en "Preferencias de comunicación"\n\nLamentamos verte ir, pero respetamos tu decisión. Siempre serás bienvenida cuando quieras volver.',
      icon: Mail,
      keywords: ['baja newsletter', 'cancelar suscripción', 'spam'],
      video: false
    }
  ];

  // Filtrar preguntas según categoría y búsqueda
  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'todos' || faq.categoria === activeCategory;
    const matchesSearch = searchQuery === '' || 
      faq.pregunta.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.respuesta.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.keywords.some(k => k.includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Agrupar por categoría para vista expandida
  const groupedFaqs = filteredFaqs.reduce((acc, faq) => {
    if (!acc[faq.categoria]) {
      acc[faq.categoria] = [];
    }
    acc[faq.categoria].push(faq);
    return acc;
  }, {});

  const toggleFaq = (id) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const toggleCategory = (categoria) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoria]: !prev[categoria]
    }));
  };

  const markHelpful = (id, helpful) => {
    setHelpfulFeedback(prev => ({
      ...prev,
      [id]: helpful
    }));
    
    console.log(`FAQ ${id} marcada como ${helpful ? 'útil' : 'no útil'}`);
  };

  const getCategoryIcon = (categoria) => {
    const cat = categories.find(c => c.id === categoria);
    return cat?.icon || HelpCircle;
  };

  const getCategoryColor = (categoria) => {
    const cat = categories.find(c => c.id === categoria);
    return cat?.color || 'bg-stone-500';
  };

  const getCategoryName = (categoria) => {
    const cat = categories.find(c => c.id === categoria);
    return cat?.name || categoria;
  };

  // Función para cerrar menú móvil al seleccionar categoría
  const handleCategorySelect = (categoryId) => {
    setActiveCategory(categoryId);
    setIsMobileMenuOpen(false);
    if (isMobile) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-stone-50">
      {/* Hero Section - Responsive */}
      <section className="relative bg-gradient-to-r from-amber-600 to-amber-500 pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-bounce mb-4 sm:mb-6">
            <HelpCircle className="w-12 h-12 sm:w-16 sm:h-16 text-white/80 mx-auto" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-3 sm:mb-4">
            ¿En qué podemos ayudarte?
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto px-4">
            Encuentra respuestas a las preguntas más frecuentes sobre tus compras, envíos, devoluciones y más
          </p>

          {/* Buscador - Responsive */}
          <div className="max-w-xl sm:max-w-2xl mx-auto mt-6 sm:mt-8 md:mt-10 px-4">
            <div className="relative">
              <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Busca por palabra clave (ej: devolución, talla, pago...)"
                className="w-full pl-9 sm:pl-11 pr-4 py-3 sm:py-4 text-sm sm:text-base rounded-full shadow-lg border-0 focus:ring-2 focus:ring-amber-300 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categorías - Responsive con menú móvil */}
      <section className="sticky top-0 z-20 bg-white/95 backdrop-blur-lg border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          {/* Versión móvil: menú desplegable */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-amber-50 rounded-xl border border-amber-200"
            >
              <div className="flex items-center gap-2">
                {React.createElement(categories.find(c => c.id === activeCategory)?.icon || HelpCircle, {
                  className: `w-4 h-4 ${activeCategory !== 'todos' ? 'text-amber-600' : 'text-stone-600'}`
                })}
                <span className="text-sm font-medium text-stone-700">
                  {categories.find(c => c.id === activeCategory)?.name || 'Todas'}
                </span>
              </div>
              {isMobileMenuOpen ? (
                <ChevronUp className="w-4 h-4 text-stone-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-stone-500" />
              )}
            </button>
            
            {isMobileMenuOpen && (
              <div className="absolute top-full left-0 right-0 bg-white border-b border-stone-200 shadow-xl rounded-b-2xl z-30 max-h-80 overflow-y-auto">
                <div className="p-3 grid grid-cols-2 gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategorySelect(cat.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                        activeCategory === cat.id
                          ? 'bg-amber-500 text-white'
                          : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      <cat.icon className={`w-4 h-4 ${activeCategory === cat.id ? 'text-white' : ''}`} />
                      <span className="text-sm">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Versión desktop: pills horizontales */}
          <div className="hidden md:block overflow-x-auto scrollbar-hide">
            <div className="flex gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  <cat.icon className="w-4 h-4" />
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Resultados de búsqueda */}
          {searchQuery && (
            <div className="mt-3 text-center text-xs sm:text-sm text-stone-500">
              {filteredFaqs.length} resultado{filteredFaqs.length !== 1 ? 's' : ''} para "{searchQuery}"
            </div>
          )}
        </div>
      </section>

      {/* Preguntas Frecuentes - Grid Responsive */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFaqs.length > 0 ? (
            // Vista por categorías o todos
            activeCategory === 'todos' ? (
              // Agrupado por categorías
              Object.entries(groupedFaqs).map(([categoria, preguntas], sectionIndex) => (
                <div
                  key={categoria}
                  className="mb-6 sm:mb-8"
                  ref={el => sectionRefs.current[sectionIndex] = el}
                  style={{
                    animation: isVisible[sectionIndex] ? 'fadeInUp 0.6s ease forwards' : 'none',
                    opacity: 0,
                    animationFillMode: 'forwards'
                  }}
                >
                  <div
                    className="flex items-center justify-between py-3 sm:py-4 cursor-pointer border-b-2 border-amber-200 mb-3 sm:mb-4"
                    onClick={() => toggleCategory(categoria)}
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      {React.createElement(getCategoryIcon(categoria), {
                        className: `w-5 h-5 sm:w-6 sm:h-6 ${getCategoryColor(categoria).replace('bg-', 'text-')}`
                      })}
                      <h2 className="font-serif text-xl sm:text-2xl text-stone-800">
                        {getCategoryName(categoria)}
                      </h2>
                      <span className="bg-amber-100 text-amber-700 text-xs sm:text-sm px-2 py-0.5 rounded-full">
                        {preguntas.length}
                      </span>
                    </div>
                    {expandedCategories[categoria] !== false ? (
                      <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                    )}
                  </div>

                  {expandedCategories[categoria] !== false && (
                    <div className="space-y-3 sm:space-y-4">
                      {preguntas.map((faq, index) => (
                        <div
                          key={faq.id}
                          className="bg-white rounded-xl sm:rounded-2xl border border-stone-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-amber-200"
                          style={{
                            animation: `fadeInUp 0.5s ease forwards`,
                            animationDelay: `${index * 0.05}s`,
                            opacity: 0,
                            animationFillMode: 'forwards'
                          }}
                        >
                          <div
                            className="flex items-center justify-between p-3 sm:p-4 md:p-5 cursor-pointer"
                            onClick={() => toggleFaq(faq.id)}
                          >
                            <div className="flex items-center gap-2 sm:gap-3 flex-1">
                              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${getCategoryColor(faq.categoria)} flex items-center justify-center flex-shrink-0`}>
                                <faq.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                              </div>
                              <span className="text-sm sm:text-base font-medium text-stone-800 flex-1 pr-2">
                                {faq.pregunta}
                              </span>
                            </div>
                            {activeFaq === faq.id ? (
                              <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0" />
                            )}
                          </div>

                          {activeFaq === faq.id && (
                            <div className="px-3 sm:px-4 md:px-5 pb-4 sm:pb-5">
                              <div className="text-stone-600 text-sm sm:text-base leading-relaxed whitespace-pre-line border-t border-stone-100 pt-3 sm:pt-4">
                                {faq.respuesta}
                              </div>

                              {faq.video && (
                                <div className="mt-4 rounded-lg overflow-hidden bg-black aspect-video">
                                  <video
                                    src={faq.videoUrl}
                                    controls
                                    className="w-full h-full"
                                  />
                                </div>
                              )}

                              {/* Feedback de utilidad */}
                              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4 pt-3 border-t border-stone-100">
                                <span className="text-xs sm:text-sm text-stone-500">¿Te ha sido útil?</span>
                                <button
                                  onClick={() => markHelpful(faq.id, true)}
                                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs sm:text-sm transition-all ${
                                    helpfulFeedback[faq.id] === true
                                      ? 'bg-emerald-500 text-white'
                                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                                  }`}
                                >
                                  <Check className="w-3 h-3" />
                                  Sí
                                </button>
                                <button
                                  onClick={() => markHelpful(faq.id, false)}
                                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs sm:text-sm transition-all ${
                                    helpfulFeedback[faq.id] === false
                                      ? 'bg-red-500 text-white'
                                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                                  }`}
                                >
                                  <X className="w-3 h-3" />
                                  No
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              // Vista de una categoría específica
              <div className="space-y-3 sm:space-y-4">
                {filteredFaqs.map((faq, index) => (
                  <div
                    key={faq.id}
                    className="bg-white rounded-xl sm:rounded-2xl border border-stone-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-amber-200"
                    ref={el => sectionRefs.current[index] = el}
                    style={{
                      animation: isVisible[index] ? 'fadeInUp 0.6s ease forwards' : 'none',
                      animationDelay: `${index * 0.05}s`,
                      opacity: 0,
                      animationFillMode: 'forwards'
                    }}
                  >
                    <div
                      className="flex items-center justify-between p-3 sm:p-4 md:p-5 cursor-pointer"
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <div className="flex items-center gap-2 sm:gap-3 flex-1">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full ${getCategoryColor(faq.categoria)} flex items-center justify-center flex-shrink-0`}>
                          <faq.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                        <span className="text-sm sm:text-base font-medium text-stone-800 flex-1 pr-2">
                          {faq.pregunta}
                        </span>
                      </div>
                      {activeFaq === faq.id ? (
                        <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0" />
                      )}
                    </div>

                    {activeFaq === faq.id && (
                      <div className="px-3 sm:px-4 md:px-5 pb-4 sm:pb-5">
                        <div className="text-stone-600 text-sm sm:text-base leading-relaxed whitespace-pre-line border-t border-stone-100 pt-3 sm:pt-4">
                          {faq.respuesta}
                        </div>

                        {faq.video && (
                          <div className="mt-4 rounded-lg overflow-hidden bg-black aspect-video">
                            <video
                              src={faq.videoUrl}
                              controls
                              className="w-full h-full"
                            />
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4 pt-3 border-t border-stone-100">
                          <span className="text-xs sm:text-sm text-stone-500">¿Te ha sido útil?</span>
                          <button
                            onClick={() => markHelpful(faq.id, true)}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs sm:text-sm transition-all ${
                              helpfulFeedback[faq.id] === true
                                ? 'bg-emerald-500 text-white'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                          >
                            <Check className="w-3 h-3" />
                            Sí
                          </button>
                          <button
                            onClick={() => markHelpful(faq.id, false)}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs sm:text-sm transition-all ${
                              helpfulFeedback[faq.id] === false
                                ? 'bg-red-500 text-white'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                          >
                            <X className="w-3 h-3" />
                            No
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )
          ) : (
            // No hay resultados
            <div className="text-center py-12 sm:py-16 bg-white rounded-2xl shadow-sm">
              <AlertCircle className="w-12 h-12 sm:w-16 sm:h-16 text-stone-300 mx-auto mb-4" />
              <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-2">No encontramos resultados</h3>
              <p className="text-stone-500 text-sm sm:text-base mb-6 px-4">
                No hay preguntas que coincidan con tu búsqueda. Prueba con otras palabras o contacta con nosotros.
              </p>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-full hover:shadow-lg transition-all text-sm sm:text-base"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                Contactar con soporte
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Estadísticas de ayuda - Grid Responsive */}
      <section className="py-8 sm:py-12 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="text-center p-3 sm:p-4">
              <div className="font-serif text-2xl sm:text-3xl text-amber-600 font-semibold">24/7</div>
              <p className="text-xs sm:text-sm text-stone-600">Atención online</p>
            </div>
            <div className="text-center p-3 sm:p-4">
              <div className="font-serif text-2xl sm:text-3xl text-amber-600 font-semibold">&lt; 2h</div>
              <p className="text-xs sm:text-sm text-stone-600">Respuesta email</p>
            </div>
            <div className="text-center p-3 sm:p-4">
              <div className="font-serif text-2xl sm:text-3xl text-amber-600 font-semibold">98%</div>
              <p className="text-xs sm:text-sm text-stone-600">Satisfacción</p>
            </div>
            <div className="text-center p-3 sm:p-4">
              <div className="font-serif text-2xl sm:text-3xl text-amber-600 font-semibold">+5K</div>
              <p className="text-xs sm:text-sm text-stone-600">Consultas resueltas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto directo - Grid Responsive */}
      <section id="contacto" className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-serif text-2xl sm:text-3xl text-stone-800 mb-2 sm:mb-3">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-stone-500 text-sm sm:text-base">
              Nuestro equipo está aquí para ayudarte personalmente
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 text-center border border-stone-200 transition-all duration-300 hover:shadow-xl hover:border-amber-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-serif mb-1 sm:mb-2">WhatsApp</h3>
              <p className="text-stone-600 text-xs sm:text-sm mb-3 sm:mb-4">
                Respuesta inmediata en horario de atención
              </p>
              <a
                href="https://wa.me/34607083882"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 transition-colors text-sm sm:text-base"
              >
                <span>Escríbenos</span>
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
            </div>

            <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 text-center border border-stone-200 transition-all duration-300 hover:shadow-xl hover:border-amber-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-serif mb-1 sm:mb-2">Email</h3>
              <p className="text-stone-600 text-xs sm:text-sm mb-3 sm:mb-4">
                Te respondemos en menos de 2 horas
              </p>
              <a
                href="mailto:hola@baguiwear.com"
                className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 transition-colors text-sm sm:text-base"
              >
                <span>contacto@baguiwear.com</span>
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
            </div>

            <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 text-center border border-stone-200 transition-all duration-300 hover:shadow-xl hover:border-amber-200 sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-serif mb-1 sm:mb-2">Teléfono</h3>
              <p className="text-stone-600 text-xs sm:text-sm mb-3 sm:mb-4">
                L-V 9:00 a 18:00
              </p>
              <a
                href="tel:+34627609175"
                className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 transition-colors text-sm sm:text-base"
              >
                <span>+34 607 083 882 </span>
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Estilos CSS para animaciones */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 640px) {
          .animate-bounce {
            animation: bounce 1.5s ease-in-out infinite;
          }
        }
      `}</style>
    </div>
  );
};

export default BaguiwearFAQ;