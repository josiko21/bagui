import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Share2, 
  ChevronLeft, 
  ChevronRight,
  ChevronUp,
  X,
  Check,
  Maximize2,
  Minimize2,
  Truck,
  RefreshCw,
  Shield,
  Ruler,
  Clock,
  Star,
  MessageCircle,
  CreditCard,
  Package,
  Tag,
  Info,
  Sparkles,
  Layers,
  Award,
  TrendingUp,
  AlertCircle,
  ShieldCheck,
  Gift,
  Zap,
  Menu
} from 'lucide-react';

const BaguiwearShop = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showQuickView, setShowQuickView] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState({});
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  
  const [selectedItems, setSelectedItems] = useState({});
  const [showItemSelector, setShowItemSelector] = useState(false);

  // Detectar dispositivo móvil
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Productos con información de tallas recomendadas
  const products = [
    {
      id: 1,
      name: 'Set Sky Serenity',
      brand: 'Bagui Exclusive',
      price: 75,
      originalPrice: 75,
      discount: 28,
      rating: 4.9,
      reviews: 156,
      description: 'Conjunto de dos piezas.',
      longDescription: 'Una combinación perfecta que captura la esencia de la primavera parisina. El conjunto incluye un vestido largo de seda con corte evasé y una blusa a juego con mangas abullonadas. Ambas piezas están confeccionadas en seda natural de la más alta calidad en un elegante tono azul.',
      composition: '78% Nylon, 22% Spandex',
      care: 'Lavado en seco',
      madeIn: 'España',
      items: ['Top Azul', 'Pantalón Azul'],
      individualItems: [
        { name: 'Top Azul', price: 35, originalPrice: 37, sku: 'TOP-AZ-001' },
        { name: 'Pantalón Azul', price: 45, originalPrice: 48, sku: 'PAN-AZ-001' }
      ],
      combinable: true,
      images: [
        '/imagenes/conjuntoazul.jpeg',
        '/imagenes/nueva5.jpeg',
        '/imagenes/nueva6.jpeg',
        '/imagenes/nueva7.jpeg'
      ],
      colors: [
        { name: 'Azul', code: '#1E3A8A', inStock: true }
      ],
      sizes: ['S', 'M'],
      sizeAdvice: 'XS → S | Si eres XS, la S te quedará perfecta',
      inStock: { XS: 5, S: 8, M: 12, L: 3, XL: 2 },
      category: 'Conjuntos',
      tags: ['edición limitada', 'combinable', 'exclusivo'],
      shipping: 'Envío 24h',
      available: true,
      mainColor: 'Azul',
      canSeparate: true
    },
    {
      id: 2,
      name: 'Set elegance white edición limitada',
      brand: 'Bagui Exclusive',
      price: 75,
      originalPrice: 86,
      discount: 26,
      rating: 4.8,
      reviews: 98,
      description: 'Conjunto de dos piezas',
      longDescription: 'Un conjunto audaz y sofisticado que combina una blusa de seda con estampado animal print y un pantalón palazzo de lino a juego.',
      composition: '78% Nylon, 22% Spandex',
      care: 'Lavado en seco',
      madeIn: 'España',
      items: ['Top Blanco', 'Pantalón blanco'],
      individualItems: [
        { name: 'Top Blanco', price: 45, originalPrice: 49, sku: 'TOP-BL-001' },
        { name: 'Pantalón Blanco', price: 48, originalPrice: 52, sku: 'PAN-BL-001' }
      ],
      combinable: true,
      images: [
        '/imagenes/conjuntoblanco.jpeg',
        '/imagenes/conjuntoblanco1.jpeg',
        '/imagenes/conjuntoblanco2.jpeg'
      ],
      colors: [
        { name: 'Negro', code: '#fff2f2ff', inStock: false }
      ],
      sizes: ['S', 'M', 'L'],
      sizeAdvice: 'XS → S | Si eres XS, la S te quedará perfecta',
      inStock: { S: 0, M: 0, L: 0 },
      category: 'Conjuntos',
      tags: ['tendencia', 'combinable', 'exclusivo'],
      shipping: 'Próxima colección',
      available: false,
      mainColor: 'Blanco',
      soldOut: true,
      canSeparate: true
    },
    {
      id: 3,
      name: 'Set Black Moon',
      brand: 'Bagui Exclusive',
      price: 75,
      originalPrice: 77,
      discount: 25,
      rating: 5.0,
      reviews: 67,
      description: 'Conjunto de dos piezas.',
      longDescription: 'La combinación perfecta para el invierno.',
      composition: '78% Nylon, 22% Spandex',
      care: 'Lavado en seco',
      madeIn: 'España',
      items: ['Top Negro', 'Pantalón Negro'],
      individualItems: [
        { name: 'Top Negro', price: 35, originalPrice: 38, sku: 'TOP-NG-001' },
        { name: 'Pantalón Negro', price: 45, originalPrice: 48, sku: 'PAN-NG-001' }
      ],
      combinable: true,
      images: [
        '/imagenes/conjuntonegro.jpeg',
        '/imagenes/nueva8.jpeg',
        '/imagenes/nueva9.jpeg',
        '/imagenes/conjuntonegro2.jpeg'
      ],
      colors: [
        { name: 'Negro', code: '#0f0606ff', inStock: true }
      ],
      sizes: ['S', 'M'],
      sizeAdvice: 'M ← L | Si eres L, la M se ajustará idealmente',
      inStock: { S: 2, M: 5, L: 3 },
      category: 'Conjuntos',
      tags: ['combinable', 'capsule'],
      shipping: 'Envío premium',
      available: true,
      mainColor: 'Negro',
      canSeparate: true
    },
    {
      id: 4,
      name: 'Calcetines Bagui power crew',
      brand: 'Bagui Essentials',
      price: 15,
      originalPrice: 16.99,
      discount: 38,
      rating: 4.9,
      reviews: 243,
      description: 'Pack de 1 pares de calcetines blancos. Algodón egipcio de primera calidad.',
      longDescription: 'El básico perfecto. Confeccionados en algodón egipcio de primera calidad.',
      composition: 'Sin Categorizar',
      care: 'Lavado a máquina max 30°',
      madeIn: 'España',
      items: ['1 pares calcetines blancos'],
      individualItems: [],
      combinable: false,
      images: [
        '/imagenes/calcetines.jpeg'
      ],
      colors: [
        { name: 'Blanco', code: '#FFFFFF', inStock: true }
      ],
      sizes: ['39-42', '43-46'],
      sizeAdvice: 'Talla única | Ajuste perfecto para todos',
      inStock: { '39-42': 50, '43-46': 35 },
      category: 'Accesorios',
      tags: ['esencial', 'básicos', 'premium'],
      shipping: 'Envío 24h',
      available: true,
      mainColor: 'Blanco',
      canSeparate: false
    }
  ];

  const [filteredProducts, setFilteredProducts] = useState(products);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  const toggleWishlist = (productId) => {
    setIsWishlisted(prev => ({ ...prev, [productId]: !prev[productId] }));
    showNotification(
      isWishlisted[productId] ? 'Eliminado de favoritos' : 'Añadido a favoritos',
      'success'
    );
  };

  const toggleItemSelection = (productId, itemName) => {
    setSelectedItems(prev => {
      const current = prev[productId] || { items: [], quantities: {} };
      const isSelected = current.items.includes(itemName);
      
      let newItems;
      if (isSelected) {
        newItems = current.items.filter(i => i !== itemName);
      } else {
        newItems = [...current.items, itemName];
      }
      
      return {
        ...prev,
        [productId]: {
          items: newItems,
          quantities: current.quantities
        }
      };
    });
  };

  const updateItemQuantity = (productId, itemName, delta) => {
    setSelectedItems(prev => {
      const current = prev[productId] || { items: [], quantities: {} };
      const currentQty = current.quantities[itemName] || 1;
      const newQty = Math.max(1, currentQty + delta);
      
      return {
        ...prev,
        [productId]: {
          ...current,
          quantities: {
            ...current.quantities,
            [itemName]: newQty
          }
        }
      };
    });
  };

  const calculateTotalPrice = (product) => {
    const selected = selectedItems[product.id];
    if (!selected || selected.items.length === 0) return product.price;
    
    return selected.items.reduce((total, itemName) => {
      const item = product.individualItems?.find(i => i.name === itemName);
      const qty = selected.quantities[itemName] || 1;
      return total + (item?.price || 0) * qty;
    }, 0);
  };

  const handleWhatsAppPurchase = (product) => {
    if (!product.available) {
      showNotification('Producto agotado - SOLD OUT', 'error');
      return;
    }

    const selected = selectedItems[product.id];
    const hasSelectedItems = selected && selected.items.length > 0;
    
    let message = '';
    let totalPrice = product.price;
    
    if (hasSelectedItems && product.canSeparate) {
      const itemsList = selected.items.map(itemName => {
        const item = product.individualItems.find(i => i.name === itemName);
        const qty = selected.quantities[itemName] || 1;
        totalPrice = selected.items.reduce((total, itemName) => {
          const item = product.individualItems?.find(i => i.name === itemName);
          const qty = selected.quantities[itemName] || 1;
          return total + (item?.price || 0) * qty;
        }, 0);
        
        return `  • ${itemName} x${qty} - €${((item?.price || 0) * qty).toFixed(2)}`;
      }).join('\n');
      
      message = `¡Hola! Me encantaría comprar estas piezas de Baguiwear:

*Producto base:* ${product.name}
*Piezas seleccionadas:*
${itemsList}

*Precio total:* €${totalPrice.toFixed(2)}
*Talla:* ${selectedSize || 'No especificada'}

*Detalles adicionales:*
📏 Composición: ${product.composition}
🌍 Hecho en: ${product.madeIn}
✨ Cuidados: ${product.care}
💡 Recomendación de talla: ${product.sizeAdvice || 'Consulta guía de tallas'}

¿Podrías confirmarme disponibilidad y proceder con la compra?

¡Gracias! 💫`;
    } else {
      const size = selectedSize || 'No especificada';
      const color = selectedColor || product.mainColor;
      
      message = `¡Hola! Me encantaría comprar este producto de Baguiwear:

*Producto:* ${product.name}
*Color:* ${color}
*Precio:* €${product.price.toFixed(2)}
*Categoría:* ${product.category}
*Talla:* ${size}
*Cantidad:* ${quantity}

*Detalles adicionales:*
📏 Composición: ${product.composition}
🌍 Hecho en: ${product.madeIn}
✨ Cuidados: ${product.care}
💡 Recomendación de talla: ${product.sizeAdvice || 'Consulta guía de tallas'}
${product.items ? `📦 Incluye: ${product.items.join(' + ')}` : ''}

${product.longDescription}

¿Podrías confirmarme disponibilidad y proceder con la compra?

¡Gracias! 💫`;
    }

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = '34607083882';
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    
    showNotification('Redirigiendo a WhatsApp...', 'success');
  };

  // Quick View Modal
  const QuickViewModal = ({ product, onClose }) => {
    if (!product) return null;
    
    const selected = selectedItems[product.id] || { items: [], quantities: {} };
    const totalPrice = calculateTotalPrice(product);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-xl">
        <div className="bg-white rounded-2xl sm:rounded-3xl max-w-7xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto animate-scaleIn shadow-2xl">
          <div className="flex flex-col lg:flex-row">
            {/* Imágenes - CORREGIDO con object-cover */}
            <div className="lg:w-3/5 p-4 sm:p-6 bg-gradient-to-br from-stone-50 via-white to-stone-50">
              <div className="relative group bg-stone-100 rounded-xl sm:rounded-2xl overflow-hidden min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]">
                <img 
                  src={product.images[activeImageIndex]} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-700"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x1000?text=Baguiwear';
                  }}
                />
                
                {!product.available && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-red-600 text-white text-xs sm:text-sm font-bold py-1.5 sm:py-2 px-3 sm:px-4 rounded-full shadow-xl flex items-center gap-2">
                      <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                      SOLD OUT
                    </div>
                  </div>
                )}
                
                <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 sm:p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-xl hover:bg-white transition-all duration-300 hover:scale-110"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              
              {/* Miniaturas - CORREGIDO con object-cover */}
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6 overflow-x-auto pb-2 scrollbar-hide">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-lg sm:rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      activeImageIndex === idx ? 'border-black scale-105 shadow-xl' : 'border-transparent opacity-60 hover:opacity-100 hover:border-stone-300'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`${product.name} ${idx + 1}`} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x200?text=Baguiwear';
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Detalles */}
            <div className="lg:w-2/5 p-5 sm:p-6 lg:p-8 bg-white">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-6">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-stone-300 shadow-md"
                    style={{ backgroundColor: product.colors[0].code }}
                  />
                  <span className="text-xs sm:text-sm font-medium text-stone-700">{product.mainColor}</span>
                </div>
                {product.combinable && (
                  <span className="bg-stone-900 text-white text-xs px-2 sm:px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                    <Layers className="w-3 h-3" />
                    <span className="hidden sm:inline">Combinable</span>
                  </span>
                )}
                {product.canSeparate && (
                  <span className="bg-blue-600 text-white text-xs px-2 sm:px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                    <Gift className="w-3 h-3" />
                    <span className="hidden sm:inline">Piezas separadas</span>
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-stone-900 mb-2 sm:mb-3 leading-tight">
                {product.name}
              </h2>
              
              {/* Rating */}
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="flex gap-0.5 sm:gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 sm:w-5 sm:h-5 ${i < Math.floor(product.rating) ? 'fill-black text-black' : 'text-stone-300'}`} />
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-stone-500">{product.rating} · {product.reviews} reseñas</span>
              </div>

              {/* Precio */}
              <div className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-8">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900">
                  €{totalPrice.toFixed(2)}
                </span>
                {selected.items.length === 0 && (
                  <div className="flex flex-col">
                    <span className="text-sm sm:text-lg text-stone-400 line-through">€{product.originalPrice}</span>
                    <span className="bg-black text-white text-xs px-2 py-0.5 rounded-full -mt-1">
                      Ahorras €{(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </div>
                )}
              </div>

              {/* Selector de piezas individuales */}
              {product.canSeparate && product.available && (
                <div className="mb-6 sm:mb-8 p-4 sm:p-6 bg-stone-50 rounded-xl sm:rounded-2xl border-2 border-stone-200">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <h3 className="text-base sm:text-lg font-medium text-stone-900 flex items-center gap-2">
                      <Package className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="text-sm sm:text-base">Selecciona piezas</span>
                    </h3>
                    <span className="text-xs text-stone-500">Precios individuales</span>
                  </div>
                  
                  <div className="space-y-3 sm:space-y-4">
                    {product.individualItems.map((item) => (
                      <div key={item.sku} className="flex flex-col gap-2 p-3 bg-white rounded-xl border border-stone-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <input
                              type="checkbox"
                              checked={selected.items.includes(item.name)}
                              onChange={() => toggleItemSelection(product.id, item.name)}
                              className="w-4 h-4 sm:w-5 sm:h-5 rounded border-stone-300 text-black focus:ring-black"
                            />
                            <span className="text-sm sm:text-base font-medium text-stone-800">{item.name}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-base sm:text-lg font-light text-stone-900">€{item.price}</span>
                            <span className="text-xs text-stone-400 line-through ml-1 sm:ml-2">€{item.originalPrice}</span>
                          </div>
                        </div>
                        
                        {selected.items.includes(item.name) && (
                          <div className="flex items-center justify-end gap-2 sm:gap-3 mt-2">
                            <span className="text-xs sm:text-sm text-stone-600">Cantidad:</span>
                            <button
                              onClick={() => updateItemQuantity(product.id, item.name, -1)}
                              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg border border-stone-200 hover:border-black transition-all"
                            >
                              -
                            </button>
                            <span className="w-6 sm:w-8 text-center text-sm sm:text-base">{selected.quantities[item.name] || 1}</span>
                            <button
                              onClick={() => updateItemQuantity(product.id, item.name, 1)}
                              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg border border-stone-200 hover:border-black transition-all"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {selected.items.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-stone-200">
                      <div className="flex justify-between text-sm">
                        <span className="text-stone-600">Total seleccionado:</span>
                        <span className="font-medium text-stone-900">
                          €{selected.items.reduce((total, itemName) => {
                            const item = product.individualItems.find(i => i.name === itemName);
                            const qty = selected.quantities[itemName] || 1;
                            return total + (item?.price || 0) * qty;
                          }, 0).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Color único */}
              <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-stone-50 rounded-xl border border-stone-200">
                <p className="text-xs sm:text-sm font-medium text-stone-700 mb-2">Color único:</p>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div 
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-black shadow-md"
                    style={{ backgroundColor: product.colors[0].code }}
                  />
                  <span className="text-base sm:text-lg text-stone-800">{product.mainColor}</span>
                </div>
              </div>

              {/* Items del conjunto */}
              {product.items && selected.items.length === 0 && (
                <div className="mb-4 sm:mb-8 p-4 sm:p-6 bg-stone-50 rounded-xl sm:rounded-2xl border border-stone-200">
                  <p className="text-xs sm:text-sm font-medium text-stone-700 mb-2 sm:mb-3 flex items-center gap-2">
                    <Package className="w-3 h-3 sm:w-4 sm:h-4" />
                    Este conjunto incluye:
                  </p>
                  <div className="space-y-1.5 sm:space-y-2">
                    {product.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-stone-600">
                        <Check className="w-3 h-3 sm:w-4 sm:h-4 text-black" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="text-sm sm:text-base text-stone-600 mb-4 sm:mb-8 leading-relaxed">{product.description}</p>

              {/* Recomendación de talla */}
              {product.sizeAdvice && product.available && (
                <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <Ruler className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-amber-800">Recomendación de talla</p>
                      <p className="text-xs sm:text-sm text-amber-700 mt-1">{product.sizeAdvice}</p>
                    </div>
                  </div>
                </div>
              )}

              {product.available ? (
                <>
                  {/* Selector de talla */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <span className="text-xs sm:text-sm font-medium text-stone-700">Selecciona talla</span>
                      <button 
                        onClick={() => setShowSizeGuide(true)}
                        className="text-xs text-stone-500 hover:text-black flex items-center gap-1 transition-colors group"
                      >
                        <Ruler className="w-3 h-3 group-hover:scale-110 transition-transform" />
                        Guía de tallas
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          disabled={product.inStock[size] === 0}
                          className={`min-w-[2.8rem] sm:min-w-[3.5rem] h-10 sm:h-12 px-2 sm:px-3 rounded-xl border-2 transition-all duration-300 text-sm sm:text-base ${
                            selectedSize === size
                              ? 'border-black bg-black text-white shadow-lg scale-105'
                              : product.inStock[size] > 0
                                ? 'border-stone-200 hover:border-black text-stone-700 hover:scale-105'
                                : 'border-stone-200 bg-stone-100 text-stone-400 cursor-not-allowed line-through opacity-50'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cantidad */}
                  {selected.items.length === 0 && (
                    <div className="mb-4 sm:mb-8">
                      <span className="text-xs sm:text-sm font-medium text-stone-700 mb-2 sm:mb-3 block">Cantidad</span>
                      <div className="flex items-center gap-2 sm:gap-3">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl border-2 border-stone-200 hover:border-black transition-all duration-300 text-lg font-medium hover:scale-105"
                        >
                          -
                        </button>
                        <span className="w-12 sm:w-16 text-center text-xl sm:text-2xl font-light">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl border-2 border-stone-200 hover:border-black transition-all duration-300 text-lg font-medium hover:scale-105"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Información de envío */}
                  <div className="mb-4 sm:mb-8 p-3 sm:p-4 bg-stone-50 rounded-xl flex items-center gap-2 sm:gap-3">
                    <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
                    <span className="text-xs sm:text-sm text-stone-600">{product.shipping}</span>
                  </div>

                  {/* Botones de acción */}
                  <div className="flex gap-2 sm:gap-3">
                    <button
                      onClick={() => handleWhatsAppPurchase(product)}
                      className="flex-1 bg-black text-white py-3 sm:py-5 rounded-xl hover:bg-stone-800 transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base lg:text-lg font-medium shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-100"
                    >
                      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="text-xs sm:text-sm lg:text-base">
                        {selected.items.length > 0 ? 'Comprar piezas' : 'Comprar set'}
                      </span>
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 border-2 border-stone-200 rounded-xl hover:border-black transition-all duration-300 flex items-center justify-center group hover:scale-110"
                    >
                      <Heart className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
                        isWishlisted[product.id] ? 'fill-black text-black' : 'text-stone-400 group-hover:text-white'
                      }`} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center p-4 sm:p-8 bg-red-50 rounded-xl sm:rounded-2xl border-4 border-red-300">
                  <div className="bg-red-600 text-white text-lg sm:text-2xl font-black py-2 sm:py-3 px-4 sm:px-6 rotate-[-5deg] shadow-2xl mb-4 sm:mb-6 inline-block flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 sm:w-6 sm:h-6" />
                    SOLD OUT
                  </div>
                  <p className="text-red-600 mb-4 sm:mb-8 text-sm sm:text-base">Este conjunto está completamente vendido</p>
                  <div className="space-y-2 sm:space-y-3">
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="w-full bg-white text-red-600 border-2 border-red-300 px-4 sm:px-6 py-3 sm:py-4 rounded-xl hover:bg-red-50 transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base font-medium"
                    >
                      <Heart className={`w-5 h-5 sm:w-6 sm:h-6 ${isWishlisted[product.id] ? 'fill-red-500 text-red-500' : ''}`} />
                      {isWishlisted[product.id] ? 'En lista de deseos' : 'Recordarme cuando vuelva'}
                    </button>
                    <p className="text-xs text-stone-500 mt-3 sm:mt-4">
                      Únete a la lista de espera para ser el primero en saber cuando esté disponible
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Size Guide Modal
  const SizeGuideModal = ({ onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-xl">
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl animate-scaleIn">
        <div className="flex items-center justify-between mb-4 sm:mb-8">
          <h3 className="text-xl sm:text-3xl font-serif text-stone-900">Guía de Tallas</h3>
          <button onClick={onClose} className="p-2 sm:p-3 hover:bg-stone-100 rounded-full transition-all duration-300 hover:scale-110">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-black text-white">
                <th className="p-2 sm:p-4 text-left text-xs sm:text-sm font-medium">Talla</th>
                <th className="p-2 sm:p-4 text-left text-xs sm:text-sm font-medium">Pecho (cm)</th>
                <th className="p-2 sm:p-4 text-left text-xs sm:text-sm font-medium">Cintura (cm)</th>
                <th className="p-2 sm:p-4 text-left text-xs sm:text-sm font-medium">Cadera (cm)</th>
               </tr>
            </thead>
            <tbody>
              {[
                { size: 'XS', chest: '80-84', waist: '60-64', hip: '88-92' },
                { size: 'S', chest: '84-88', waist: '64-68', hip: '92-96' },
                { size: 'M', chest: '88-92', waist: '68-72', hip: '96-100' },
                { size: 'L', chest: '92-96', waist: '72-76', hip: '100-104' },
                { size: 'XL', chest: '96-100', waist: '76-80', hip: '104-108' }
              ].map((row, idx) => (
                <tr key={row.size} className={idx < 4 ? 'border-b border-stone-200' : ''}>
                  <td className="p-2 sm:p-4 font-medium">{row.size}</td>
                  <td className="p-2 sm:p-4 text-stone-600">{row.chest}</td>
                  <td className="p-2 sm:p-4 text-stone-600">{row.waist}</td>
                  <td className="p-2 sm:p-4 text-stone-600">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 bg-stone-50 rounded-xl">
            <h4 className="font-medium text-stone-900 mb-1 sm:mb-2 flex items-center gap-2 text-xs sm:text-sm">
              <ShieldCheck className="w-3 h-3 sm:w-4 sm:h-4" />
              Cómo medir
            </h4>
            <p className="text-xs text-stone-600">Mide alrededor de la parte más completa de tu pecho, manteniendo la cinta horizontal.</p>
          </div>
          <div className="p-3 sm:p-4 bg-stone-50 rounded-xl">
            <h4 className="font-medium text-stone-900 mb-1 sm:mb-2 flex items-center gap-2 text-xs sm:text-sm">
              <Info className="w-3 h-3 sm:w-4 sm:h-4" />
              Ajuste
            </h4>
            <p className="text-xs text-stone-600">Si estás entre tallas, te recomendamos elegir la talla más grande para mayor comodidad.</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Product Card - CORREGIDO con object-cover
  const ProductCard = ({ product }) => (
    <div 
      className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-2 border border-stone-100"
      onMouseEnter={() => setHoveredProduct(product.id)}
      onMouseLeave={() => setHoveredProduct(null)}
    >
      {/* Badges */}
      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-20 flex flex-col gap-1 sm:gap-2">
        {product.discount > 0 && (
          <div className="bg-gradient-to-r from-black to-stone-800 text-white text-[10px] sm:text-xs font-medium px-1.5 sm:px-3 py-0.5 sm:py-1.5 rounded-full shadow-xl flex items-center gap-0.5 sm:gap-1">
            <Zap className="w-2 h-2 sm:w-3 sm:h-3" />
            -{product.discount}%
          </div>
        )}
        {product.combinable && (
          <div className="bg-white/90 backdrop-blur-sm text-stone-900 text-[10px] sm:text-xs font-medium px-1.5 sm:px-3 py-0.5 sm:py-1.5 rounded-full shadow-xl flex items-center gap-0.5 sm:gap-1 border border-stone-200">
            <Layers className="w-2 h-2 sm:w-3 sm:h-3" />
            <span className="hidden sm:inline">Combinable</span>
          </div>
        )}
        {product.canSeparate && (
          <div className="bg-blue-600 text-white text-[10px] sm:text-xs font-medium px-1.5 sm:px-3 py-0.5 sm:py-1.5 rounded-full shadow-xl flex items-center gap-0.5 sm:gap-1">
            <Gift className="w-2 h-2 sm:w-3 sm:h-3" />
            <span className="hidden sm:inline">Separable</span>
          </div>
        )}
      </div>

      {/* Color badge */}
      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-20 flex items-center gap-1 sm:gap-2 bg-white/90 backdrop-blur-sm px-1.5 sm:px-3 py-0.5 sm:py-1.5 rounded-full shadow-xl">
        <div 
          className="w-2.5 h-2.5 sm:w-4 sm:h-4 rounded-full border border-stone-300"
          style={{ backgroundColor: product.colors[0].code }}
        />
        <span className="text-[10px] sm:text-xs font-medium text-stone-700">{product.mainColor}</span>
      </div>

      {/* Botón wishlist */}
      <button
        onClick={() => toggleWishlist(product.id)}
        className={`absolute bottom-3 sm:bottom-4 right-3 sm:right-4 z-20 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full shadow-xl flex items-center justify-center transition-all duration-500 ${
          isWishlisted[product.id] 
            ? 'bg-black scale-110 rotate-12' 
            : 'bg-white/90 backdrop-blur-sm hover:bg-white hover:scale-110'
        }`}
      >
        <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 transition-colors ${
          isWishlisted[product.id] ? 'fill-white text-white' : 'text-stone-400'
        }`} />
      </button>

      {/* Imagen - CORREGIDO con object-cover */}
      <div 
        className={`relative h-[280px] sm:h-[350px] lg:h-[450px] overflow-hidden cursor-pointer ${
          !product.available ? 'opacity-70' : ''
        }`}
        onClick={() => {
          setSelectedProduct(product);
          setShowQuickView(true);
        }}>
        <img 
          src={product.images[0]} 
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-1000 ${
            hoveredProduct === product.id && !isMobile ? 'scale-110' : 'scale-100'
          }`}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/600x800?text=Baguiwear';
          }}
        />
        
        {/* Icono SOLD OUT */}
        {!product.available && (
          <div className="absolute top-2 sm:top-4 left-1/2 transform -translate-x-1/2 z-20">
            <div className="bg-red-600 text-white text-[10px] sm:text-xs font-bold py-0.5 sm:py-1.5 px-1.5 sm:px-3 rounded-full shadow-xl flex items-center gap-0.5 sm:gap-1">
              <AlertCircle className="w-2 h-2 sm:w-3 sm:h-3" />
              SOLD OUT
            </div>
          </div>
        )}
        
        {/* Overlay en hover */}
        {product.available && !isMobile && (
          <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-700 ${
            hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex gap-2 sm:gap-3">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProduct(product);
                  setShowQuickView(true);
                }}
                className="flex-1 bg-white text-stone-900 py-2 sm:py-4 rounded-xl font-medium text-xs sm:text-sm hover:bg-black hover:text-white transition-all duration-500 flex items-center justify-center gap-1 sm:gap-2 shadow-2xl transform hover:scale-105"
              >
                <Maximize2 className="w-3 h-3 sm:w-4 sm:h-4" />
                Ver opciones
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleWhatsAppPurchase(product);
                }}
                className="flex-1 bg-black text-white py-2 sm:py-4 rounded-xl font-medium text-xs sm:text-sm hover:bg-stone-800 transition-all duration-500 flex items-center justify-center gap-1 sm:gap-2 shadow-2xl transform hover:scale-105"
              >
                <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                Comprar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 sm:p-4 lg:p-6">
        <div className="flex items-start justify-between mb-2 sm:mb-3">
          <div className="flex-1">
            <h3 className="font-serif text-base sm:text-xl text-stone-900 mb-0.5 sm:mb-1 group-hover:text-stone-600 transition-colors line-clamp-2">
              {product.name}
            </h3>
            <p className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-wider">{product.brand}</p>
          </div>
          <div className="text-right ml-2">
            <span className="text-lg sm:text-2xl font-light text-stone-900">€{product.price}</span>
            {product.originalPrice && (
              <p className="text-[10px] sm:text-xs text-stone-400 line-through">€{product.originalPrice}</p>
            )}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 sm:gap-2 mb-2 sm:mb-4">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${i < Math.floor(product.rating) ? 'fill-black text-black' : 'text-stone-300'}`} />
            ))}
          </div>
          <span className="text-[10px] sm:text-xs text-stone-500">({product.reviews})</span>
        </div>

        {/* Items del conjunto */}
        {product.items && (
          <div className="flex flex-wrap gap-1 mb-2 sm:mb-4">
            {product.items.slice(0, 2).map((item, idx) => (
              <span key={idx} className="text-[9px] sm:text-xs bg-stone-100 text-stone-600 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                {item}
              </span>
            ))}
            {product.items.length > 2 && (
              <span className="text-[9px] sm:text-xs bg-stone-100 text-stone-600 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                +{product.items.length - 2}
              </span>
            )}
          </div>
        )}

        {/* Recomendación de talla */}
        {product.sizeAdvice && product.available && (
          <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-amber-50 rounded-lg border border-amber-200">
            <div className="flex items-center gap-2">
              <Ruler className="w-3 h-3 sm:w-4 sm:h-4 text-amber-700" />
              <p className="text-[10px] sm:text-xs text-amber-800">{product.sizeAdvice}</p>
            </div>
          </div>
        )}

        {/* Botón acción */}
        <button
          onClick={() => {
            if (product.available) {
              setSelectedProduct(product);
              setShowQuickView(true);
            } else {
              showNotification('Producto agotado - SOLD OUT', 'error');
            }
          }}
          className={`w-full py-2 sm:py-3 lg:py-4 rounded-xl transition-all duration-500 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm group relative overflow-hidden ${
            product.available 
              ? 'bg-black text-white hover:bg-stone-800 hover:shadow-xl' 
              : 'bg-red-100 text-red-600 cursor-not-allowed border-2 border-red-300 font-bold'
          }`}
        >
          <span className="relative z-10 flex items-center gap-1 sm:gap-2">
            {product.available ? (
              <>
                <ShoppingBag className="w-3 h-3 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
                {product.canSeparate ? 'Ver opciones' : 'Ver producto'}
              </>
            ) : (
              <>
                <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                SOLD OUT
              </>
            )}
          </span>
          {product.available && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          )}
        </button>

        {/* Badge de envío */}
        <div className="mt-2 sm:mt-3 flex items-center justify-center gap-0.5 sm:gap-1 text-[9px] sm:text-xs text-stone-500">
          <Truck className="w-2 h-2 sm:w-3 sm:h-3" />
          <span>{product.shipping}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-stone-50">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(100px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .hover\\:shadow-3xl:hover {
          box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 640px) {
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        }
      `}</style>

      {/* Grid de productos */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
      {showQuickView && selectedProduct && (
        <QuickViewModal 
          product={selectedProduct} 
          onClose={() => {
            setShowQuickView(false);
            setSelectedProduct(null);
            setActiveImageIndex(0);
          }} 
        />
      )}

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <SizeGuideModal onClose={() => setShowSizeGuide(false)} />
      )}

      {/* Notificación */}
      {notification.show && (
        <div className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 px-3 sm:px-6 py-2 sm:py-4 rounded-xl sm:rounded-2xl shadow-2xl animate-slideIn ${
          notification.type === 'success' ? 'bg-gradient-to-r from-black to-stone-800' : 'bg-gradient-to-r from-red-600 to-red-500'
        } text-white flex items-center gap-2 sm:gap-3`}>
          {notification.type === 'success' ? (
            <Check className="w-4 h-4 sm:w-5 sm:h-5" />
          ) : (
            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
          <p className="text-xs sm:text-sm font-medium">{notification.message}</p>
        </div>
      )}

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-50 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-black text-white rounded-full shadow-2xl hover:bg-stone-800 transition-all duration-300 hover:scale-110 flex items-center justify-center animate-fadeIn"
        >
          <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}
    </div>
  );
};

export default BaguiwearShop;