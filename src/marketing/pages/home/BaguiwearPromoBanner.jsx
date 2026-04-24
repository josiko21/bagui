// BaguiwearPromoBanner.jsx - Versión mejorada
import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Gift, 
  Truck, 
  Percent, 
  Heart, 
  Star,
  X,
  ChevronRight,
  ChevronLeft,
  Clock,
  Award
} from 'lucide-react';

const BaguiwearPromoBanner = ({ currentPage, setCurrentPage }) => {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const messages = [
    {
      icon: Sparkles,
      text: 'Nueva colección Otoño',
      highlight: '20% de descuento',
      subtext: 'Por tiempo limitado',
      link: '/nueva-coleccion',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200'
    },
    {
      icon: Truck,
      text: 'Envío gratuito',
      highlight: 'en pedidos +50€',
      subtext: 'Peninsula y Baleares',
      link: '/envios',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      icon: Gift,
      text: 'Primera compra',
      highlight: '10% de descuento',
      subtext: 'Regístrate ahora',
      link: '/registro',
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200'
    }
  ];

  // Detectar scroll para ocultar/mostrar banner
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isPaused && isVisible) {
      const interval = setInterval(() => {
        setCurrentMessage((prev) => (prev + 1) % messages.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused, isVisible, messages.length]);

  if (!isVisible) return null;

  const message = messages[currentMessage];
  const MessageIcon = message.icon;

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setCurrentPage(link);
  };

  return (
    <div 
      className={`${message.bgColor} border-b ${message.borderColor} w-full fixed top-0 left-0 right-0 z-[60] transition-transform duration-300 ${
        isScrolled ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 md:h-14">
          
          {/* Lado izquierdo */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <Clock className="w-4 h-4" />
              <span>Ofertas limitadas</span>
            </div>
            <div className="w-px h-4 bg-stone-200"></div>
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>4.9/5</span>
            </div>
          </div>

          {/* Centro - Mensaje */}
          <div className="flex-1 flex justify-center">
            <div 
              className="flex items-center gap-2"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <button
                onClick={() => setCurrentMessage((prev) => (prev - 1 + messages.length) % messages.length)}
                className="md:hidden w-6 h-6 rounded-full flex items-center justify-center hover:bg-stone-200/50"
              >
                <ChevronLeft className="w-4 h-4 text-stone-600" />
              </button>

              <a 
                href={message.link}
                onClick={(e) => handleLinkClick(e, message.link)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <MessageIcon className={`w-4 h-4 ${message.color}`} />
                <span className="text-sm text-stone-700">
                  {message.text}
                </span>
                <span className={`text-sm font-medium ${message.color}`}>
                  {message.highlight}
                </span>
              </a>

              <button
                onClick={() => setCurrentMessage((prev) => (prev + 1) % messages.length)}
                className="md:hidden w-6 h-6 rounded-full flex items-center justify-center hover:bg-stone-200/50"
              >
                <ChevronRight className="w-4 h-4 text-stone-600" />
              </button>
            </div>
          </div>

          {/* Lado derecho */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1">
              {messages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentMessage(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === currentMessage 
                      ? 'w-6 bg-amber-500' 
                      : 'w-1.5 bg-stone-300 hover:bg-stone-400'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 rounded-full hover:bg-stone-200/50 transition-colors"
            >
              <X className="w-4 h-4 text-stone-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BaguiwearPromoBanner;