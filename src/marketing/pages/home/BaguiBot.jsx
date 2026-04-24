// BaguiBotUltra.jsx (versión optimizada para móviles)
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Heart,
  Sparkles,
  HelpCircle,
  ShoppingBag,
  User,
  MapPin,
  Clock,
  Phone,
  Mail,
  ChevronRight,
  Star,
  Award,
  Shield,
  Wind,
  Feather,
  Sun,
  Moon,
  Coffee,
  Zap,
  CreditCard,
  Truck,
  RefreshCw,
  Package,
  Ruler,
  Scissors,
  Droplets,
  CheckCircle,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  Copy,
  ExternalLink,
  Mic,
  Volume2,
  Settings,
  Bot,
  Cpu,
  Globe,
  Calendar,
  Gift,
  Percent,
  Crown,
  Gem,
  Flower2,
  Waves,
  Leaf,
  Compass,
  BookOpen,
  Palette,
  Camera,
  Film,
  Music2,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  ChevronDown
} from 'lucide-react';

const BaguiBotUltra = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [currentStep, setCurrentStep] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [userName, setUserName] = useState('');
  const [userPreferences, setUserPreferences] = useState({});
  const [darkMode, setDarkMode] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [conversationContext, setConversationContext] = useState([]);
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileSuggestions, setShowMobileSuggestions] = useState(false);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const botRef = useRef(null);
  const recognitionRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Detectar móvil
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Cargar preferencias del usuario
  useEffect(() => {
    const savedName = localStorage.getItem('baguiUserName');
    const savedPreferences = localStorage.getItem('baguiUserPreferences');
    const savedTheme = localStorage.getItem('baguiDarkMode');
    
    if (savedName) setUserName(savedName);
    if (savedPreferences) setUserPreferences(JSON.parse(savedPreferences));
    if (savedTheme) setDarkMode(JSON.parse(savedTheme));
  }, []);

  // Inicializar reconocimiento de voz
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'es-ES';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsRecording(false);
        setTimeout(() => handleSendMessage(), 500);
      };

      recognitionRef.current.onerror = () => {
        setIsRecording(false);
      };
    }
  }, []);

  // Mensaje de bienvenida personalizado
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const hour = new Date().getHours();
      let greeting = '';
      
      if (hour < 12) greeting = '¡Buenos días';
      else if (hour < 18) greeting = '¡Buenas tardes';
      else greeting = '¡Buenas noches';

      setTimeout(() => {
        setMessages([
          {
            id: 1,
            type: 'bot',
            text: userName ? `${greeting} ${userName} ✨` : `${greeting}! Soy BaguIA`,
            timestamp: new Date(),
            options: !userName ? ['Soy nueva', 'Ya me conoces'] : null
          },
          {
            id: 2,
            type: 'bot',
            text: userName 
              ? 'Me alegra verte de nuevo. ¿En qué puedo ayudarte hoy?' 
              : 'Soy tu asistente virtual de Baguiwear, creada para ayudarte a descubrir el bienestar a través de la moda. ¿Cómo te llamas?',
            timestamp: new Date()
          }
        ]);
        setUnreadCount(prev => prev + 2);
      }, 300);
    }
  }, [isOpen, userName]);

  // Scroll automático
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Foco en input
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 500);
    }
  }, [isOpen, isMinimized]);

  // Actualizar contador de no leídos
  useEffect(() => {
    if (!isOpen && unreadCount > 0) {
      const timer = setTimeout(() => setUnreadCount(0), 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, unreadCount]);

  // Cerrar sugerencias móvil al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowMobileSuggestions(false);
      }
    };

    if (isMobile && showMobileSuggestions) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isMobile, showMobileSuggestions]);

  const handleSendMessage = useCallback(() => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setShowSuggestions(false);
    setShowMobileSuggestions(false);
    setIsTyping(true);
    setConversationContext(prev => [...prev, { role: 'user', content: inputValue }]);

    // Procesar respuesta con IA simulada
    setTimeout(() => {
      generateBotResponse(inputValue);
    }, 1500);
  }, [inputValue, messages]);

  const generateBotResponse = useCallback(async (userInput) => {
    const input = userInput.toLowerCase();
    let response = '';
    let suggestions = [];
    let products = [];

    // Detectar intención del usuario
    if (input.includes('hola') || input.includes('buenos') || input.includes('buenas')) {
      response = `✨ ¡Hola${userName ? ' ' + userName : ''}! Encantada de verte. ¿En qué puedo ayudarte hoy?`;
      suggestions = ['Ver colecciones', 'Información de envíos', 'Ayuda con tallas', 'Novedades'];
    }
    else if (input.includes('talla') || input.includes('tallas') || input.includes('medida') || input.includes('guía')) {
      response = `📏 **Guía de tallas Baguiwear**

Tenemos tallas de la **XS a la XXL**. Para ayudarte mejor:

✅ Mide tu contorno de pecho, cintura y cadera
✅ Comparamos con nuestra tabla
✅ Te recomendamos la talla perfecta

¿Quieres que te guíe paso a paso?`;
      suggestions = ['Empezar guía', 'Ver tabla de tallas', 'Hablar con asesora'];
    }
    else if (input.includes('envi') || input.includes('entrega') || input.includes('llega')) {
      response = `📦 **Información de envíos**

🚚 **Envío estándar:** 24-48h laborables (GRATIS +50€)
⚡ **Envío exprés:** 12-24h (4.95€)
🌍 **Internacional:** 3-7 días (desde 9.95€)

📍 Enviamos a toda España peninsular, Baleares, Canarias y Europa.

¿Necesitas calcular el coste para tu ubicación?`;
      suggestions = ['Calcular envío', 'Seguir pedido', 'Política de envíos'];
    }
    else if (input.includes('devol') || input.includes('cambio') || input.includes('return')) {
      response = `🔄 **Devoluciones y cambios fáciles**

✅ **30 días** para devoluciones gratuitas
✅ Cambios sin coste adicional
✅ Recogida en domicilio

**Proceso:**
1. Entra en "Mis pedidos"
2. Selecciona el artículo
3. Elige devolución o cambio
4. Imprime la etiqueta (te la enviamos)

¿Quieres iniciar una devolución ahora?`;
      suggestions = ['Iniciar devolución', 'Ver política', 'Hablar con asesora'];
    }
    else if (input.includes('pago') || input.includes('tarjeta') || input.includes('paypal') || input.includes('bizum')) {
      response = `💳 **Métodos de pago seguros**

✅ Tarjetas (Visa, Mastercard, Amex)
✅ PayPal
✅ Bizum
✅ Apple Pay / Google Pay
✅ Transferencia bancaria
✅ Contrareembolso (+3.95€)

Todos los pagos están **100% protegidos** con encriptación SSL.

¿Tienes alguna duda sobre algún método en particular?`;
      suggestions = ['Seguridad', 'Financiación', 'Factura'];
    }
    else if (input.includes('textil') || input.includes('tejido') || input.includes('material') || input.includes('tela')) {
      response = `🧵 **Nuestros tejidos exclusivos**

✨ **Algodón orgánico:** Suave, transpirable, ecológico
✨ **Bambú:** Antibacteriano, termorregulador
✨ **Tencel:** Seda vegetal, ultra suave
✨ **Modal:** Resistente, no destiñe
✨ **Lino:** Fresco, elegante, duradero

**Todos son:**
✅ Antialérgicos
✅ Transpirables
✅ Certificados OEKO-TEX

¿Quieres conocer más detalles sobre algún tejido?`;
      suggestions = ['Algodón orgánico', 'Bambú', 'Tencel', 'Cuidados'];
    }
    else if (input.includes('cuidado') || input.includes('lavar') || input.includes('limpiar') || input.includes('planchar')) {
      response = `🧺 **Cuidado de tus prendas**

**Instrucciones generales:**
🌡️ Lavar a máx. 30°C
🌀 Programa para delicadas
🧴 Jabón neutro
🚫 No usar lejía
☀️ Secar a la sombra
🔥 Planchar a temp. media

**Consejo premium:** Usa bolsas de lavado para prendas delicadas y verás cómo duran como nuevas.

¿Necesitas instrucciones específicas para alguna prenda?`;
      suggestions = ['Prendas blancas', 'Ropa negra', 'Tejidos delicados', 'Eliminar manchas'];
    }
    else if (input.includes('colección') || input.includes('nueva') || input.includes('temporada')) {
      response = `✨ **Nueva colección: Esencia Natural**

Descubre piezas que abrazan tu silueta:
🌸 Vestidos fluidos
🌸 Camisas oversize
🌸 Pantalones amplios
🌸 Prendas multi-uso

**Destacados:**
• Vestido Eterno (disponible en 5 colores)
• Camisa Brisa (algodón orgánico)
• Pantalón Fluir (tela con memoria)

¿Quieres ver algún look en concreto?`;
      products = [
        { name: 'Top Negro', price: '75€', image: '👗' },
        { name: 'Top Blanco', price: '75€', image: '👚' },
        { name: 'Top Azul', price: '75€', image: '👖' }
      ];
      suggestions = ['Ver colección', 'Lookbook', 'Guía de tallas'];
    }
    else if (input.includes('contacto') || input.includes('teléfono') || input.includes('email') || input.includes('whatsapp')) {
      response = `📞 **Contacta con nosotras**

📧 **Email:** contacto@baguiwear.com
📱 **WhatsApp:** +34 627 609 175
🕒 **Horario:** L-V 9:00-20:00

**Redes sociales:**
✨ Instagram: @bagui
✨ Facebook: /bagui
✨ TikTok: @bagui

Respuesta media: < 2 horas en laborables

¿Prefieres que te ayude con algo concreto?`;
      suggestions = ['WhatsApp ahora', 'Enviar email', 'Seguir en Instagram'];
    }
    else if (input.includes('gracias')) {
      response = `💛 ¡A ti${userName ? ' ' + userName : ''} por confiar en Baguiwear! Recuerda que estoy aquí 24/7 para lo que necesites. ¿Hay algo más en lo que pueda ayudarte?`;
      suggestions = ['Sí, otra cosa', 'No, gracias', 'Valorar atención'];
    }
    else if (input.includes('precio') || input.includes('coste') || input.includes('cuánto')) {
      response = `💰 **Nuestra filosofía de precios**

Creemos en la **moda consciente** con precios justos:

🌸 **Colección Esencial:** 29.95€ - 59.95€
🌸 **Colección Premium:** 69.95€ - 129.95€
🌸 **Piezas únicas:** 149.95€ - 299.95€

**Ventajas:**
✅ 10% dto. primera compra
✅ Envíos gratis desde 100€
✅ Programa VIP con descuentos exclusivos

¿Te gustaría conocer las ofertas actuales?`;
      suggestions = ['Ofertas', 'Programa VIP', 'Primera compra'];
    }
    else if (input.includes('descuento') || input.includes('oferta') || input.includes('promoción')) {
      response = `🎁 **Promociones activas**

✨ **10% DTO** en primera compra (código: BIENVENIDA)
✨ **Envío GRATIS** en pedidos +50€
✨ **2x1** en complementos seleccionados
✨ **20% DTO** en tu cumpleaños

**Ofertas flash:**
🔥 Vestidos seleccionados -30%
🔥 Conjuntos -25%

¿Quieres que te aplique algún código?`;
      suggestions = ['Aplicar código', 'Ver ofertas', 'Newsletter'];
    }
    else if (input.includes('vip') || input.includes('fidelidad') || input.includes('puntos')) {
      response = `👑 **Programa VIP Baguiwear**

**Niveles:**
🥉 **Esencial** (0-299€): 5% en puntos
🥈 **Premium** (300-999€): 8% + envíos gratis
🥇 **Elite** (1000€+): 12% + regalos exclusivos

**Beneficios:**
✅ 1€ = 1 punto
✅ 100 puntos = 5€ descuento
✅ Acceso anticipado a colecciones
✅ Eventos privados
✅ Regalo de cumpleaños

Actualmente tienes **{Math.floor(Math.random() * 1000)} puntos**.`;
      suggestions = ['Ver mis puntos', 'Canjear puntos', 'Siguiente nivel'];
    }
    else if (input.includes('talla') && input.includes('recomienda')) {
      response = `📏 **Te ayudo con tu talla**

Cuéntame tus medidas y te recomiendo:

1️⃣ **Contorno de pecho:** ___ cm
2️⃣ **Contorno de cintura:** ___ cm
3️⃣ **Contorno de cadera:** ___ cm
4️⃣ **Altura:** ___ cm

Con esos datos, nuestra IA calculará tu talla perfecta con un 95% de precisión.`;
      suggestions = ['Empezar', 'Ver tabla', 'Hablar con asesora'];
    }
    else if (input.includes('look') || input.includes('outfit') || input.includes('combinar')) {
      response = `👗 **Inspiración de looks**

**Para oficina:**
• Camisa Brisa + Pantalón Fluir
• Vestido Eterno + Chaqueta corta

**Para fin de semana:**
• Top de algodón + Jeans amplios
• Mono Fresh + Sandalias

**Para ocasiones especiales:**
• Vestido Noche + Clutch
• Conjunto de seda + Tacones

¿Qué estilo te apetece hoy?`;
      suggestions = ['Oficina', 'Casual', 'Noche', 'Ver más'];
    }
    else if (input.includes('evento') || input.includes('boda') || input.includes('fiesta')) {
      response = `🎉 **Looks para eventos especiales**

**Boda de día:**
✨ Vestido midi floral + cuñas
✨ Traje de dos piezas pastel

**Boda de noche:**
✨ Largo estampado + taconazos
✨ Conjunto de seda + clutch

**Evento de empresa:**
✨ Vestido tubo + blazer
✨ Camisa + pantalón palazzo

¿Qué tipo de evento tienes?`;
      suggestions = ['Boda día', 'Boda noche', 'Empresa', 'Ver colección'];
    }
    else {
      response = `🌱 No estoy segura de haber entendido. ¿Podrías ser más específica?

Puedo ayudarte con:
✅ Tallas y guía de medidas
✅ Envíos y devoluciones
✅ Tejidos y cuidados
✅ Colecciones y tendencias
✅ Ofertas y programa VIP

¿Sobre qué tema te gustaría hablar?`;
      suggestions = ['Tallas', 'Envíos', 'Tejidos', 'Colecciones', 'Ofertas', 'VIP'];
    }

    setSuggestedProducts(products);

    const botMessage = {
      id: messages.length + 2,
      type: 'bot',
      text: response,
      timestamp: new Date(),
      suggestions: suggestions.length > 0 ? suggestions : null,
      products: products.length > 0 ? products : null
    };

    setMessages(prev => [...prev, botMessage]);
    setConversationContext(prev => [...prev, { role: 'assistant', content: response }]);
    setIsTyping(false);
    setShowSuggestions(true);
  }, [userName, messages]);

  const handleSuggestionClick = useCallback((suggestion) => {
    setInputValue(suggestion);
    setShowMobileSuggestions(false);
    setTimeout(() => handleSendMessage(), 100);
  }, []);

  const handleProductClick = useCallback((product) => {
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      type: 'user',
      text: `Ver ${product.name}`,
      timestamp: new Date()
    }]);

    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 2,
        type: 'bot',
        text: `✨ ¡Excelente elección! El ${product.name} es una de nuestras prendas más vendidas. Te muestro los detalles:\n\n**Precio:** ${product.price}\n**Disponible en:** 5 colores\n**Tejido:** Algodón orgánico\n\n¿Quieres verlo en la web o necesitas más información?`,
        timestamp: new Date(),
        actions: [
          { label: 'Ver en web', icon: ExternalLink, url: '/producto' },
          { label: 'Disponibilidad', icon: Package },
          { label: 'Guía de tallas', icon: Ruler }
        ]
      }]);
    }, 1000);
  }, []);

  const handleVoiceRecording = useCallback(() => {
    if (recognitionRef.current) {
      if (!isRecording) {
        recognitionRef.current.start();
        setIsRecording(true);
      } else {
        recognitionRef.current.stop();
        setIsRecording(false);
      }
    }
  }, [isRecording]);

  const handleCopyMessage = useCallback((text) => {
    navigator.clipboard.writeText(text);
  }, []);

  const handleFeedback = useCallback((messageId, type) => {
    console.log(`Feedback ${type} for message ${messageId}`);
  }, []);

  const clearConversation = useCallback(() => {
    setMessages([]);
    setConversationContext([]);
    setSuggestedProducts([]);
    setShowSuggestions(true);
    
    setTimeout(() => {
      setMessages([
        {
          id: 1,
          type: 'bot',
          text: `✨ ¡Hola de nuevo${userName ? ' ' + userName : ''}! ¿En qué puedo ayudarte?`,
          timestamp: new Date()
        }
      ]);
    }, 300);
  }, [userName]);

  // Sugerencias dinámicas basadas en el contexto
  const suggestions = useMemo(() => [
    { text: '¿Qué talla soy?', icon: Ruler, category: 'tallas' },
    { text: 'Plazos de envío', icon: Truck, category: 'envios' },
    { text: 'Devoluciones gratis', icon: RefreshCw, category: 'devoluciones' },
    { text: 'Formas de pago', icon: CreditCard, category: 'pagos' },
    { text: 'Nueva colección', icon: Sparkles, category: 'colecciones' },
    { text: 'Cuidado de prendas', icon: Droplets, category: 'cuidados' },
    { text: 'Programa VIP', icon: Crown, category: 'vip' },
    { text: 'Ofertas actuales', icon: Percent, category: 'ofertas' },
    { text: 'Tejidos exclusivos', icon: Leaf, category: 'tejidos' },
    { text: 'Guía de looks', icon: Palette, category: 'looks' }
  ], []);

  // Acciones rápidas
  const quickActions = useMemo(() => [
    { label: 'Colecciones', icon: ShoppingBag, action: 'colecciones', color: '#b8860b' },
    { label: 'Mi cuenta', icon: User, action: 'cuenta', color: '#4a4a4a' },
    { label: 'Ofertas', icon: Percent, action: 'ofertas', color: '#e11d48' },
    { label: 'Ayuda', icon: HelpCircle, action: 'faq', color: '#2563eb' }
  ], []);

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    /* Botón flotante con notificación */
    .bagui-bot-button {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background: linear-gradient(135deg, #b8860b, #daa520);
      border: none;
      box-shadow: 0 10px 30px rgba(184, 134, 11, 0.3);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      z-index: 9998;
      animation: float 4s ease-in-out infinite;
    }

    .bagui-bot-button:hover {
      transform: scale(1.15) rotate(5deg);
      box-shadow: 0 20px 40px rgba(184, 134, 11, 0.5);
    }

    .bagui-bot-button::before {
      content: '';
      position: absolute;
      inset: -8px;
      border-radius: 50%;
      background: linear-gradient(135deg, #b8860b, #daa520);
      opacity: 0.3;
      animation: pulse-ring 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
    }

    .notification-badge {
      position: absolute;
      top: -5px;
      right: -5px;
      background: #ef4444;
      color: white;
      font-size: 0.75rem;
      font-weight: bold;
      min-width: 24px;
      height: 24px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 6px;
      border: 2px solid white;
      animation: pulse 1.5s ease-in-out infinite;
    }

    /* Ventana principal */
    .bagui-bot-window {
      position: fixed;
      bottom: 120px;
      right: 30px;
      width: 420px;
      height: 650px;
      background: ${darkMode ? '#1a1a1a' : '#ffffff'};
      border-radius: 30px;
      box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.4);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      z-index: 9999;
      animation: slideIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      border: 1px solid ${darkMode ? 'rgba(184,134,11,0.2)' : 'rgba(184,134,11,0.15)'};
      transition: all 0.3s ease;
    }

    .bagui-bot-window.minimized {
      height: 80px;
      bottom: 30px;
    }

    /* Header premium */
    .bot-header {
      background: linear-gradient(135deg, #b8860b, #daa520);
      padding: 16px 20px;
      color: white;
      position: relative;
      cursor: pointer;
      flex-shrink: 0;
    }

    .bot-header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .bot-avatar {
      width: 50px;
      height: 50px;
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid rgba(255, 255, 255, 0.4);
      transition: all 0.3s ease;
    }

    .bot-avatar:hover {
      transform: rotate(10deg) scale(1.1);
    }

    .bot-info {
      flex: 1;
      min-width: 0;
    }

    .bot-info h3 {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem;
      margin-bottom: 4px;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .bot-status {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.8rem;
      opacity: 0.9;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      background: #4ade80;
      border-radius: 50%;
      animation: pulse 2s infinite;
      flex-shrink: 0;
    }

    .status-dot.away {
      background: #fbbf24;
    }

    .header-actions {
      display: flex;
      gap: 8px;
      flex-shrink: 0;
    }

    .header-button {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      color: white;
    }

    .header-button:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: scale(1.1);
    }

    /* Área de mensajes */
    .messages-area {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      background: ${darkMode ? '#1a1a1a' : '#faf7f5'};
      display: flex;
      flex-direction: column;
      gap: 15px;
      scroll-behavior: smooth;
      min-height: 0; /* Importante para flexbox */
    }

    .message {
      max-width: 85%;
      animation: fadeInUp 0.4s ease;
    }

    .message.user {
      align-self: flex-end;
    }

    .message.bot {
      align-self: flex-start;
    }

    .message-content {
      padding: 14px 18px;
      border-radius: 22px;
      font-size: 0.95rem;
      line-height: 1.6;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      position: relative;
      white-space: pre-wrap;
      word-break: break-word;
    }

    .message.user .message-content {
      background: linear-gradient(135deg, #b8860b, #daa520);
      color: white;
      border-bottom-right-radius: 6px;
    }

    .message.bot .message-content {
      background: ${darkMode ? '#2a2a2a' : '#ffffff'};
      color: ${darkMode ? '#ffffff' : '#4a4a4a'};
      border-bottom-left-radius: 6px;
      border: 1px solid ${darkMode ? 'rgba(184,134,11,0.2)' : 'rgba(184,134,11,0.1)'};
    }

    .message-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 5px;
      padding: 0 5px;
    }

    .message-time {
      font-size: 0.65rem;
      color: ${darkMode ? '#666' : '#999'};
    }

    .message-actions {
      display: flex;
      gap: 6px;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .message:hover .message-actions {
      opacity: 1;
    }

    .message-action {
      background: none;
      border: none;
      padding: 4px;
      cursor: pointer;
      color: ${darkMode ? '#666' : '#999'};
      border-radius: 4px;
      transition: all 0.2s ease;
    }

    .message-action:hover {
      color: #b8860b;
      background: ${darkMode ? '#333' : '#f5f5f5'};
      transform: scale(1.1);
    }

    /* Productos sugeridos */
    .product-suggestion {
      margin-top: 12px;
      padding: 12px;
      background: ${darkMode ? '#333' : '#f8f8f8'};
      border-radius: 16px;
      border: 1px solid ${darkMode ? '#444' : 'rgba(184,134,11,0.1)'};
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 8px;
    }

    .product-card {
      background: ${darkMode ? '#444' : '#ffffff'};
      border-radius: 12px;
      padding: 8px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 1px solid transparent;
    }

    .product-card:hover {
      transform: translateY(-3px);
      border-color: #b8860b;
      box-shadow: 0 8px 15px rgba(184,134,11,0.15);
    }

    .product-emoji {
      font-size: 2rem;
      margin-bottom: 4px;
    }

    .product-name {
      font-size: 0.75rem;
      font-weight: 600;
      color: ${darkMode ? '#fff' : '#333'};
    }

    .product-price {
      font-size: 0.7rem;
      color: #b8860b;
    }

    /* Botones de acción */
    .action-buttons {
      display: flex;
      gap: 8px;
      margin-top: 12px;
      flex-wrap: wrap;
    }

    .action-button {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      background: ${darkMode ? '#333' : '#f5f5f5'};
      border: 1px solid ${darkMode ? '#444' : 'rgba(184,134,11,0.1)'};
      border-radius: 30px;
      font-size: 0.8rem;
      color: ${darkMode ? '#fff' : '#666'};
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .action-button:hover {
      background: linear-gradient(135deg, #b8860b, #daa520);
      color: white;
      border-color: transparent;
      transform: translateY(-2px);
    }

    .action-button:hover svg {
      color: white;
    }

    /* Indicador de escritura */
    .typing-indicator {
      display: flex;
      gap: 4px;
      padding: 12px 16px;
      background: ${darkMode ? '#2a2a2a' : '#ffffff'};
      border-radius: 22px;
      border-bottom-left-radius: 6px;
      border: 1px solid ${darkMode ? 'rgba(184,134,11,0.2)' : 'rgba(184,134,11,0.1)'};
      align-self: flex-start;
    }

    .typing-dot {
      width: 8px;
      height: 8px;
      background: #b8860b;
      border-radius: 50%;
      animation: typingBounce 1.4s infinite ease-in-out;
    }

    .typing-dot:nth-child(1) { animation-delay: -0.32s; }
    .typing-dot:nth-child(2) { animation-delay: -0.16s; }

    /* Botón de sugerencias móvil */
    .mobile-suggestions-toggle {
      display: none;
      position: absolute;
      bottom: 80px;
      left: 20px;
      right: 20px;
      background: linear-gradient(135deg, #b8860b, #daa520);
      color: white;
      border: none;
      border-radius: 30px;
      padding: 12px;
      font-size: 0.9rem;
      font-weight: 600;
      align-items: center;
      justify-content: center;
      gap: 8px;
      box-shadow: 0 5px 20px rgba(184, 134, 11, 0.3);
      z-index: 10000;
      cursor: pointer;
      animation: slideUp 0.3s ease;
    }

    /* Sugerencias móvil */
    .mobile-suggestions {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: ${darkMode ? '#1a1a1a' : '#ffffff'};
      border-top-left-radius: 30px;
      border-top-right-radius: 30px;
      padding: 20px;
      box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.2);
      z-index: 10001;
      max-height: 60vh;
      overflow-y: auto;
      animation: slideUp 0.3s ease;
    }

    .mobile-suggestions-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 1px solid ${darkMode ? '#333' : 'rgba(184,134,11,0.1)'};
    }

    .mobile-suggestions-header h4 {
      font-family: 'Playfair Display', serif;
      color: #b8860b;
      font-size: 1.1rem;
    }

    .close-suggestions {
      background: none;
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: ${darkMode ? '#fff' : '#666'};
    }

    .mobile-suggestions-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }

    /* Sugerencias desktop */
    .suggestions-container {
      padding: 15px;
      background: ${darkMode ? '#1a1a1a' : '#ffffff'};
      border-top: 1px solid ${darkMode ? '#333' : 'rgba(184,134,11,0.1)'};
      flex-shrink: 0;
    }

    .suggestions-title {
      font-size: 0.8rem;
      color: #b8860b;
      margin-bottom: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      font-weight: 600;
    }

    .suggestions-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
    }

    .suggestion-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      background: ${darkMode ? '#2a2a2a' : '#f5f5f5'};
      border: 1px solid ${darkMode ? '#333' : 'rgba(184,134,11,0.1)'};
      border-radius: 30px;
      font-size: 0.85rem;
      color: ${darkMode ? '#fff' : '#4a4a4a'};
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .suggestion-chip:hover {
      background: linear-gradient(135deg, #b8860b, #daa520);
      color: white;
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 8px 20px rgba(184, 134, 11, 0.25);
    }

    .suggestion-chip:hover svg {
      color: white;
    }

    /* Acciones rápidas */
    .quick-actions {
      display: flex;
      justify-content: space-around;
      padding: 12px 15px;
      background: ${darkMode ? '#1a1a1a' : '#ffffff'};
      border-top: 1px solid ${darkMode ? '#333' : 'rgba(184,134,11,0.1)'};
      flex-shrink: 0;
    }

    .quick-action {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 6px;
      transition: all 0.3s ease;
      position: relative;
    }

    .quick-action:hover {
      transform: translateY(-5px);
    }

    .quick-action::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 50%;
      transform: translateX(-50%) scaleX(0);
      width: 30px;
      height: 2px;
      background: linear-gradient(135deg, #b8860b, #daa520);
      transition: transform 0.3s ease;
    }

    .quick-action:hover::after {
      transform: translateX(-50%) scaleX(1);
    }

    .quick-action svg {
      width: 22px;
      height: 22px;
      color: ${darkMode ? '#999' : '#666'};
      transition: all 0.3s ease;
    }

    .quick-action:hover svg {
      color: #b8860b;
      transform: scale(1.1);
    }

    .quick-action span {
      font-size: 0.7rem;
      color: ${darkMode ? '#999' : '#666'};
    }

    /* Input area premium */
    .input-area {
      padding: 15px;
      background: ${darkMode ? '#1a1a1a' : '#ffffff'};
      border-top: 1px solid ${darkMode ? '#333' : 'rgba(184,134,11,0.1)'};
      display: flex;
      gap: 8px;
      align-items: center;
      flex-shrink: 0;
    }

    .input-wrapper {
      flex: 1;
      position: relative;
    }

    .input-area input {
      width: 100%;
      padding: 14px 45px 14px 18px;
      border: 1px solid ${darkMode ? '#333' : 'rgba(184,134,11,0.2)'};
      border-radius: 40px;
      font-size: 0.95rem;
      background: ${darkMode ? '#2a2a2a' : '#ffffff'};
      color: ${darkMode ? '#fff' : '#4a4a4a'};
      transition: all 0.3s ease;
    }

    .input-area input:focus {
      outline: none;
      border-color: #b8860b;
      box-shadow: 0 0 0 4px rgba(184, 134, 11, 0.1);
    }

    .input-area input::placeholder {
      color: ${darkMode ? '#666' : '#999'};
    }

    .input-actions {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      gap: 6px;
    }

    .input-action {
      background: none;
      border: none;
      padding: 6px;
      cursor: pointer;
      color: ${darkMode ? '#666' : '#999'};
      border-radius: 50%;
      transition: all 0.3s ease;
    }

    .input-action:hover {
      color: #b8860b;
      background: ${darkMode ? '#333' : '#f5f5f5'};
      transform: scale(1.1);
    }

    .input-action.recording {
      color: #ef4444;
      animation: pulse 1s infinite;
    }

    .send-button {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, #b8860b, #daa520);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      flex-shrink: 0;
    }

    .send-button:hover {
      transform: scale(1.1) rotate(10deg);
      box-shadow: 0 8px 20px rgba(184, 134, 11, 0.4);
    }

    .send-button svg {
      color: white;
      width: 22px;
      height: 22px;
    }

    .send-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
    }

    /* Animaciones */
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-15px); }
    }

    @keyframes pulse-ring {
      0% { transform: scale(1); opacity: 0.3; }
      70% { transform: scale(1.5); opacity: 0; }
      100% { transform: scale(1.8); opacity: 0; }
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.7; transform: scale(1.1); }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(30px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(15px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes typingBounce {
      0%, 80%, 100% { transform: scale(0.6); opacity: 0.5; }
      40% { transform: scale(1); opacity: 1; }
    }

    /* Scrollbar personalizada */
    .messages-area::-webkit-scrollbar {
      width: 6px;
    }

    .messages-area::-webkit-scrollbar-track {
      background: ${darkMode ? '#2a2a2a' : '#f5f5f5'};
    }

    .messages-area::-webkit-scrollbar-thumb {
      background: #b8860b;
      border-radius: 3px;
    }

    .messages-area::-webkit-scrollbar-thumb:hover {
      background: #daa520;
    }

    /* Responsive */
    @media (max-width: 640px) {
      .bagui-bot-window {
        width: calc(100% - 40px);
        height: 600px;
        bottom: 100px;
        right: 20px;
        left: 20px;
        max-height: 70vh;
      }

      .bagui-bot-button {
        width: 60px;
        height: 60px;
        bottom: 20px;
        right: 20px;
      }

      /* En móvil, ocultamos las sugerencias del área principal */
      .suggestions-container {
        display: none;
      }

      /* Mostramos el botón flotante de sugerencias */
      .mobile-suggestions-toggle {
        display: flex;
      }

      /* Ajustamos el área de mensajes para dejar espacio */
      .messages-area {
        padding-bottom: 60px;
      }

      /* Header más compacto en móvil */
      .bot-header {
        padding: 12px 16px;
      }

      .bot-avatar {
        width: 40px;
        height: 40px;
      }

      .bot-info h3 {
        font-size: 1.1rem;
      }

      .bot-status {
        font-size: 0.7rem;
      }

      .header-button {
        width: 28px;
        height: 28px;
      }

      /* Input más compacto */
      .input-area {
        padding: 10px;
      }

      .input-area input {
        padding: 12px 40px 12px 15px;
        font-size: 0.9rem;
      }

      .send-button {
        width: 45px;
        height: 45px;
      }

      .send-button svg {
        width: 20px;
        height: 20px;
      }

      /* Quick actions más compactas */
      .quick-actions {
        padding: 8px 10px;
      }

      .quick-action svg {
        width: 18px;
        height: 18px;
      }

      .quick-action span {
        font-size: 0.6rem;
      }

      /* Product grid más compacto */
      .product-grid {
        gap: 5px;
      }

      .product-card {
        padding: 5px;
      }

      .product-emoji {
        font-size: 1.5rem;
      }

      .product-name {
        font-size: 0.7rem;
      }

      .product-price {
        font-size: 0.6rem;
      }
    }
  `;

  return (
    <>
      <style>{styles}</style>

      {/* Botón flotante con notificación */}
      <button
        className="bagui-bot-button"
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) setUnreadCount(0);
        }}
        aria-label="Asistente virtual"
      >
        {isOpen ? (
          <X className="w-8 h-8 text-white" />
        ) : (
          <>
            <MessageCircle className="w-8 h-8 text-white" />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </>
        )}
      </button>

      {/* Ventana del chat */}
      {isOpen && (
        <div className={`bagui-bot-window ${isMinimized ? 'minimized' : ''}`}>
          
          {/* Header premium */}
          <div className="bot-header" onClick={() => setIsMinimized(!isMinimized)}>
            <div className="bot-header-content">
              <div className="bot-avatar">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="bot-info">
                <h3>BaguIA {userName && `- ${userName}`}</h3>
                <div className="bot-status">
                  <span className="status-dot"></span>
                  <span>Online • Tiempo real</span>
                  <Cpu className="w-3 h-3 ml-2" />
                </div>
              </div>
              <div className="header-actions">
                <button
                  className="header-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDarkMode(!darkMode);
                    localStorage.setItem('baguiDarkMode', JSON.stringify(!darkMode));
                  }}
                >
                  {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <button
                  className="header-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearConversation();
                  }}
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Mensajes */}
              <div className="messages-area">
                {messages.map((msg) => (
                  <div key={msg.id} className={`message ${msg.type}`}>
                    <div className="message-content">
                      {msg.text.split('\n').map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          {i < msg.text.split('\n').length - 1 && <br />}
                        </React.Fragment>
                      ))}
                      
                      {/* Productos sugeridos */}
                      {msg.products && (
                        <div className="product-suggestion">
                          <div className="product-grid">
                            {msg.products.map((product, idx) => (
                              <div
                                key={idx}
                                className="product-card"
                                onClick={() => handleProductClick(product)}
                              >
                                <div className="product-emoji">{product.image}</div>
                                <div className="product-name">{product.name}</div>
                                <div className="product-price">{product.price}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Botones de acción */}
                      {msg.actions && (
                        <div className="action-buttons">
                          {msg.actions.map((action, idx) => (
                            <button
                              key={idx}
                              className="action-button"
                              onClick={() => {
                                if (action.url) {
                                  window.open(action.url, '_blank');
                                } else {
                                  handleSuggestionClick(action.label);
                                }
                              }}
                            >
                              <action.icon className="w-4 h-4" />
                              <span>{action.label}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="message-footer">
                      <span className="message-time">
                        {msg.timestamp.toLocaleTimeString('es-ES', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                      <div className="message-actions">
                        <button
                          className="message-action"
                          onClick={() => handleCopyMessage(msg.text)}
                          title="Copiar"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        <button
                          className="message-action"
                          onClick={() => handleFeedback(msg.id, 'like')}
                          title="Útil"
                        >
                          <ThumbsUp className="w-3 h-3" />
                        </button>
                        <button
                          className="message-action"
                          onClick={() => handleFeedback(msg.id, 'dislike')}
                          title="No útil"
                        >
                          <ThumbsDown className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="typing-indicator">
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Sugerencias desktop */}
              {showSuggestions && messages.length > 0 && !isMobile && (
                <div className="suggestions-container">
                  <div className="suggestions-title">
                    {userName ? `✨ Sugerencias para ti, ${userName}` : '✨ Preguntas frecuentes'}
                  </div>
                  <div className="suggestions-grid">
                    {suggestions.slice(0, 4).map((sugg, index) => (
                      <button
                        key={index}
                        className="suggestion-chip"
                        onClick={() => handleSuggestionClick(sugg.text)}
                      >
                        <sugg.icon className="w-4 h-4 text-amber-600" />
                        <span>{sugg.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Botón de sugerencias móvil */}
              {isMobile && showSuggestions && messages.length > 0 && (
                <button
                  className="mobile-suggestions-toggle"
                  onClick={() => setShowMobileSuggestions(true)}
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Ver preguntas frecuentes</span>
                  <ChevronDown className="w-5 h-5" />
                </button>
              )}

              {/* Modal de sugerencias móvil */}
              {isMobile && showMobileSuggestions && (
                <div className="mobile-suggestions" ref={suggestionsRef}>
                  <div className="mobile-suggestions-header">
                    <h4>✨ Preguntas frecuentes</h4>
                    <button
                      className="close-suggestions"
                      onClick={() => setShowMobileSuggestions(false)}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="mobile-suggestions-grid">
                    {suggestions.map((sugg, index) => (
                      <button
                        key={index}
                        className="suggestion-chip"
                        onClick={() => handleSuggestionClick(sugg.text)}
                      >
                        <sugg.icon className="w-4 h-4 text-amber-600" />
                        <span>{sugg.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Acciones rápidas */}
              <div className="quick-actions">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    className="quick-action"
                    onClick={() => {
                      if (action.action === 'colecciones') {
                        window.location.href = '/colecciones';
                      } else if (action.action === 'cuenta') {
                        window.location.href = '/cuenta';
                      } else if (action.action === 'ofertas') {
                        window.location.href = '/ofertas';
                      } else if (action.action === 'faq') {
                        window.location.href = '/faq';
                      }
                    }}
                  >
                    <action.icon style={{ color: action.color }} />
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>

              {/* Input con acciones */}
              <div className="input-area">
                <div className="input-wrapper">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Escribe tu mensaje..."
                    disabled={isTyping}
                  />
                  <div className="input-actions">
                    {recognitionRef.current && (
                      <button
                        className={`input-action ${isRecording ? 'recording' : ''}`}
                        onClick={handleVoiceRecording}
                        title={isRecording ? 'Grabando...' : 'Grabar voz'}
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                    )}
                    {!isMuted && (
                      <button
                        className="input-action"
                        onClick={() => setIsMuted(true)}
                        title="Silenciar"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <button
                  className="send-button"
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                >
                  <Send />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default BaguiBotUltra;