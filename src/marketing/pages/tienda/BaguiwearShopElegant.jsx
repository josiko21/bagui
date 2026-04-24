import React, { useState } from 'react';
import {
  Heart,
  ShoppingBag,
  X,
  Check,
  Star,
  MessageCircle,
  Truck,
  RefreshCw,
  Shield,
  Sparkles,
  ArrowRight,
  Clock,
  Award,
  Tag,
  Gift,
  Eye,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Ruler,
  Info
} from 'lucide-react';

const BaguiwearShopElegant = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showQuickView, setShowQuickView] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState({});
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Solo 3 productos seleccionados con una oferta especial en uno
  const products = [
    {
      id: 1,
      name: 'Vestido Seda Flora',
      brand: 'Baguiwear Exclusive',
      price: 189.99,
      originalPrice: 279.99,
      discount: 32,
      rating: 4.8,
      reviews: 124,
      description: 'Vestido largo de seda natural con estampado floral exclusivo. Corte evasé y escote en V.',
      longDescription: 'Confeccionado en seda natural de la más alta calidad, este vestido captura la esencia de la primavera en cada detalle. El estampado floral ha sido diseñado exclusivamente para Baguiwear por artistas parisinos.',
      composition: '100% Seda Natural',
      care: 'Lavado en seco',
      madeIn: 'Italia',
      images: [
        'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800',
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800'
      ],
      colors: [
        { name: 'Rosa empolvado', code: '#f8d7da', inStock: true },
        { name: 'Verde menta', code: '#d1f2eb', inStock: true }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      inStock: { XS: 5, S: 8, M: 12, L: 3 },
      category: 'Vestidos',
      tags: ['edición limitada', 'seda natural'],
      isSpecial: false,
      isBestSeller: true
    },
    {
      id: 2,
      name: 'Blusa Seda Salvaje',
      brand: 'Baguiwear Exclusive',
      price: 129.99,
      originalPrice: 189.99,
      discount: 31,
      rating: 4.9,
      reviews: 89,
      description: 'Blusa de seda con estampado animal print. Diseño oversize con detalles en los puños.',
      longDescription: 'Una pieza statement que combina la suavidad de la seda con la fuerza del animal print. Perfecta para destacar en cualquier ocasión.',
      composition: '100% Seda',
      care: 'Lavado en seco',
      madeIn: 'Francia',
      images: [
        'https://images.unsplash.com/photo-1551045537-6f2807c3545e?w=800',
        'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800',
        'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800'
      ],
      colors: [
        { name: 'Leopardo', code: '#d4a373', inStock: true },
        { name: 'Cebra', code: '#e9e9e9', inStock: true }
      ],
      sizes: ['S', 'M', 'L'],
      inStock: { S: 7, M: 15, L: 4 },
      category: 'Blusas',
      tags: ['animal print', 'oversize'],
      isSpecial: false,
      isNew: true
    },
    {
      id: 3,
      name: 'Pantalón Palazzo Lino',
      brand: 'Baguiwear Exclusive',
      price: 99.99,
      originalPrice: 199.99,
      discount: 50,
      rating: 4.9,
      reviews: 156,
      description: 'Pantalón palazzo de lino 100% natural. Corte amplio y cintura alta con pliegues. OFERTA ESPECIAL - 50% de descuento por tiempo limitado.',
      longDescription: 'Elegancia y comodidad se unen en este pantalón palazzo de lino. Perfecto para días cálidos con estilo. Esta oferta especial es por tiempo limitado, ¡no te la pierdas!',
      composition: '100% Lino',
      care: 'Lavado a máquina max 30°',
      madeIn: 'Portugal',
      images: [
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800',
        'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=800'
      ],
      colors: [
        { name: 'Blanco', code: '#ffffff', inStock: true },
        { name: 'Beige', code: '#f5e6d3', inStock: true },
        { name: 'Negro', code: '#000000', inStock: true }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      inStock: { XS: 8, S: 12, M: 15, L: 9 },
      category: 'Pantalones',
      tags: ['oferta especial', '50%', 'últimas unidades'],
      isSpecial: true,
      specialOffer: '50% OFF',
      limitedTime: true,
      timeLeft: '23h 45m'
    }
  ];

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

  const handleWhatsAppPurchase = (product) => {
    const message = `¡Hola! Me encantaría comprar este producto de Baguiwear:

✨ *${product.name}*
💰 Precio: €${product.price.toFixed(2)}
${product.originalPrice ? `~~€${product.originalPrice}~~ (${product.discount}% descuento)` : ''}
📏 Talla: ${selectedSize || 'Por confirmar'}
🎨 Color: ${selectedColor || 'Por confirmar'}
🔢 Cantidad: ${quantity}

¿Podrías confirmarme disponibilidad?

¡Gracias! 💫`;

    window.open(`https://wa.me/34627609175?text=${encodeURIComponent(message)}`, '_blank');
    showNotification('Redirigiendo a WhatsApp...', 'success');
  };

  // Size Guide Modal
  const SizeGuideModal = ({ onClose }) => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 animate-scaleIn">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-serif text-stone-800">Guía de Tallas</h3>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-stone-600" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-amber-50">
                <th className="p-3 text-left text-sm font-medium text-stone-700">Talla</th>
                <th className="p-3 text-left text-sm font-medium text-stone-700">Pecho (cm)</th>
                <th className="p-3 text-left text-sm font-medium text-stone-700">Cintura (cm)</th>
                <th className="p-3 text-left text-sm font-medium text-stone-700">Cadera (cm)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-3 font-medium">XS</td>
                <td className="p-3 text-stone-600">80-84</td>
                <td className="p-3 text-stone-600">60-64</td>
                <td className="p-3 text-stone-600">88-92</td>
              </tr>
              <tr className="border-b">
                <td className="p-3 font-medium">S</td>
                <td className="p-3 text-stone-600">84-88</td>
                <td className="p-3 text-stone-600">64-68</td>
                <td className="p-3 text-stone-600">92-96</td>
              </tr>
              <tr className="border-b">
                <td className="p-3 font-medium">M</td>
                <td className="p-3 text-stone-600">88-92</td>
                <td className="p-3 text-stone-600">68-72</td>
                <td className="p-3 text-stone-600">96-100</td>
              </tr>
              <tr className="border-b">
                <td className="p-3 font-medium">L</td>
                <td className="p-3 text-stone-600">92-96</td>
                <td className="p-3 text-stone-600">72-76</td>
                <td className="p-3 text-stone-600">100-104</td>
              </tr>
              <tr className="border-b">
                <td className="p-3 font-medium">XL</td>
                <td className="p-3 text-stone-600">96-100</td>
                <td className="p-3 text-stone-600">76-80</td>
                <td className="p-3 text-stone-600">104-108</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 p-4 bg-amber-50 rounded-xl">
          <p className="text-sm text-stone-600 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <span>Las medidas son orientativas. Cada prenda puede tener un ajuste diferente. Consulta la descripción del producto para más detalles.</span>
          </p>
        </div>
      </div>
    </div>
  );

  // Quick View Modal Mejorado
  const QuickViewModal = ({ product, onClose }) => {
    const [zoomImage, setZoomImage] = useState(false);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-hidden animate-scaleIn">
          <div className="relative h-full flex flex-col lg:flex-row">
            
            {/* Galería de imágenes mejorada */}
            <div className="lg:w-3/5 bg-stone-50 relative">
              <div className="relative h-[500px] lg:h-full">
                <img 
                  src={product.images[activeImageIndex]} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay de zoom */}
                {zoomImage && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <img 
                      src={product.images[activeImageIndex]} 
                      alt={product.name}
                      className="max-w-[90%] max-h-[90%] object-contain"
                    />
                  </div>
                )}

                {/* Controles de imagen */}
                <button
                  onClick={() => setZoomImage(!zoomImage)}
                  className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-amber-50 transition-colors"
                >
                  <Maximize2 className="w-5 h-5 text-stone-600" />
                </button>

                <button
                  onClick={() => setActiveImageIndex(prev => Math.max(0, prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-amber-50 transition-colors disabled:opacity-50"
                  disabled={activeImageIndex === 0}
                >
                  <ChevronLeft className="w-5 h-5 text-stone-600" />
                </button>

                <button
                  onClick={() => setActiveImageIndex(prev => Math.min(product.images.length - 1, prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-amber-50 transition-colors disabled:opacity-50"
                  disabled={activeImageIndex === product.images.length - 1}
                >
                  <ChevronRight className="w-5 h-5 text-stone-600" />
                </button>

                {/* Badge de oferta */}
                {product.isSpecial && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-gradient-to-r from-rose-500 to-rose-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      {product.specialOffer}
                    </div>
                  </div>
                )}
              </div>

              {/* Miniaturas */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx ? 'border-amber-500 scale-110' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Detalles del producto */}
            <div className="lg:w-2/5 overflow-y-auto p-8">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 lg:top-8 lg:right-8 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-amber-50 transition-colors z-10"
              >
                <X className="w-5 h-5 text-stone-600" />
              </button>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs text-amber-600 uppercase tracking-wider">{product.brand}</span>
                  {product.isBestSeller && (
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full flex items-center gap-1">
                      <Award className="w-3 h-3" /> Best Seller
                    </span>
                  )}
                  {product.isNew && (
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Nuevo
                    </span>
                  )}
                </div>

                <h2 className="text-3xl font-serif text-stone-800 mb-3">{product.name}</h2>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-stone-300'}`} />
                    ))}
                  </div>
                  <span className="text-sm text-stone-500">({product.reviews} reseñas)</span>
                </div>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-light text-stone-800">€{product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-stone-400 line-through">€{product.originalPrice}</span>
                      <span className="bg-amber-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                        -{product.discount}%
                      </span>
                    </>
                  )}
                </div>

                <p className="text-stone-600 mb-6 leading-relaxed">{product.longDescription}</p>

                {/* Características */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="text-center p-3 bg-stone-50 rounded-xl">
                    <Ruler className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                    <p className="text-xs text-stone-600">{product.composition}</p>
                  </div>
                  <div className="text-center p-3 bg-stone-50 rounded-xl">
                    <Info className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                    <p className="text-xs text-stone-600">{product.care}</p>
                  </div>
                  <div className="text-center p-3 bg-stone-50 rounded-xl">
                    <Tag className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                    <p className="text-xs text-stone-600">{product.madeIn}</p>
                  </div>
                </div>
              </div>

              {/* Selector de talla */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-stone-700">Selecciona talla</span>
                  <button 
                    onClick={() => setShowSizeGuide(true)}
                    className="text-xs text-amber-600 hover:text-amber-700 flex items-center gap-1"
                  >
                    <Ruler className="w-3 h-3" />
                    Guía de tallas
                  </button>
                </div>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-xl border-2 transition-all ${
                        selectedSize === size
                          ? 'border-amber-500 bg-amber-50 text-amber-700'
                          : 'border-stone-200 hover:border-amber-300 text-stone-700'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector de color */}
              <div className="mb-6">
                <span className="text-sm font-medium text-stone-700 block mb-3">Color</span>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className="group relative"
                    >
                      <div 
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selectedColor === color.name
                            ? 'border-amber-500 scale-110'
                            : 'border-transparent group-hover:border-amber-300'
                        }`}
                        style={{ backgroundColor: color.code }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Cantidad */}
              <div className="mb-8">
                <span className="text-sm font-medium text-stone-700 block mb-3">Cantidad</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-xl border border-stone-200 hover:border-amber-500 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-lg font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-xl border border-stone-200 hover:border-amber-500 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleWhatsAppPurchase(product)}
                  className="flex-1 bg-gradient-to-r from-amber-600 to-amber-500 text-white py-4 rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all duration-300 flex items-center justify-center gap-2 text-lg font-medium shadow-lg shadow-amber-500/25"
                >
                  <MessageCircle className="w-5 h-5" />
                  Comprar ahora
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="w-14 h-14 border-2 border-stone-200 rounded-xl hover:border-amber-500 transition-colors flex items-center justify-center"
                >
                  <Heart className={`w-5 h-5 transition-colors ${
                    isWishlisted[product.id] ? 'fill-rose-500 text-rose-500' : 'text-stone-400'
                  }`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProductCard = ({ product }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <div 
        className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Badges */}
        <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
          {product.discount > 0 && (
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <Tag className="w-4 h-4" />
              -{product.discount}%
            </div>
          )}
          {product.isSpecial && (
            <div className="bg-gradient-to-r from-rose-500 to-rose-600 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 animate-pulse">
              <Sparkles className="w-4 h-4" />
              {product.specialOffer}
            </div>
          )}
          {product.isBestSeller && (
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <Award className="w-4 h-4" />
              Best Seller
            </div>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Heart className={`w-5 h-5 transition-colors ${
            isWishlisted[product.id] ? 'fill-rose-500 text-rose-500' : 'text-stone-400'
          }`} />
        </button>

        {/* Imagen con efecto hover y overlay mejorado */}
        <div 
          className="relative h-96 overflow-hidden cursor-pointer"
          onClick={() => {
            setSelectedProduct(product);
            setShowQuickView(true);
            setActiveImageIndex(0);
          }}
        >
          <img 
            src={isHovered ? product.images[1] || product.images[0] : product.images[0]} 
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-110"
          />
          
          {/* Overlay con gradiente y botón mejorado */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute bottom-6 left-6 right-6">
              <button className="w-full bg-white/90 backdrop-blur-sm text-stone-800 py-3 rounded-xl font-medium hover:bg-amber-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                <Eye className="w-4 h-4" />
                Vista rápida
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
              </button>
            </div>
          </div>

          {/* Indicador de imágenes múltiples */}
          {product.images.length > 1 && (
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-stone-600 flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {product.images.length} fotos
            </div>
          )}
        </div>

        {/* Información del producto mejorada */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-serif text-xl text-stone-800 mb-1 group-hover:text-amber-600 transition-colors">
                {product.name}
              </h3>
              <p className="text-xs text-stone-500 uppercase tracking-wider">{product.brand}</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-light text-stone-800">€{product.price}</span>
              {product.originalPrice && (
                <p className="text-xs text-stone-400 line-through">€{product.originalPrice}</p>
              )}
            </div>
          </div>

          {/* Rating mejorado */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-stone-300'}`} />
              ))}
            </div>
            <span className="text-xs text-stone-500">({product.reviews})</span>
            <span className="text-xs text-stone-400 ml-auto">⭐ {product.rating}</span>
          </div>

          {/* Tags mejorados */}
          <div className="flex flex-wrap gap-2 mb-4">
            {product.tags.map((tag, idx) => (
              <span key={idx} className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          {/* Selectores rápidos de talla */}
          <div className="mb-4">
            <p className="text-xs text-stone-500 mb-2">Tallas disponibles:</p>
            <div className="flex gap-1">
              {product.sizes.map((size) => (
                <span key={size} className="w-8 h-8 rounded-lg border border-stone-200 flex items-center justify-center text-xs text-stone-600">
                  {size}
                </span>
              ))}
            </div>
          </div>

          {/* Botón compra rápida mejorado */}
          <button
            onClick={() => {
              setSelectedProduct(product);
              setShowQuickView(true);
              setActiveImageIndex(0);
            }}
            className="w-full bg-stone-900 text-white py-3 rounded-xl hover:bg-amber-600 transition-all duration-300 flex items-center justify-center gap-2 text-sm group/btn"
          >
            <MessageCircle className="w-4 h-4" />
            Comprar por WhatsApp
            <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
          </button>

          {/* Oferta especial con temporizador mejorado */}
          {product.limitedTime && (
            <div className="mt-4 pt-4 border-t border-amber-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600 animate-pulse" />
                  <span className="text-xs text-stone-500">Oferta termina en:</span>
                </div>
                <span className="text-sm font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                  {product.timeLeft}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-white to-stone-50">
      {/* Header elegante sin footer */}
      <div className="relative pt-24 pb-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-amber-200/20 via-amber-100/10 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-amber-200/10 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-amber-200/10 to-transparent rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100/50 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-sm text-amber-700">Selección exclusiva</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-stone-800 mb-4">
            Piezas que <span className="text-amber-600">inspiran</span>
          </h1>
          <p className="text-lg text-stone-500 max-w-2xl mx-auto">
            Una cuidada selección de nuestras mejores prendas, diseñadas para la mujer que busca destacar con elegancia
          </p>
        </div>
      </div>

      {/* Grid de 3 productos con animación de entrada */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* Beneficios sin footer */}
      <div className="bg-white/80 backdrop-blur-sm border-t border-amber-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center group">
              <div className="inline-flex p-3 bg-amber-50 rounded-xl mb-3 group-hover:bg-amber-100 transition-colors">
                <Truck className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-sm font-medium text-stone-800">Envío gratis</p>
              <p className="text-xs text-stone-500">en pedidos +50€</p>
            </div>
            <div className="text-center group">
              <div className="inline-flex p-3 bg-amber-50 rounded-xl mb-3 group-hover:bg-amber-100 transition-colors">
                <RefreshCw className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-sm font-medium text-stone-800">Devolución gratis</p>
              <p className="text-xs text-stone-500">30 días</p>
            </div>
            <div className="text-center group">
              <div className="inline-flex p-3 bg-amber-50 rounded-xl mb-3 group-hover:bg-amber-100 transition-colors">
                <Shield className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-sm font-medium text-stone-800">Compra segura</p>
              <p className="text-xs text-stone-500">100% protegido</p>
            </div>
            <div className="text-center group">
              <div className="inline-flex p-3 bg-amber-50 rounded-xl mb-3 group-hover:bg-amber-100 transition-colors">
                <Gift className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-sm font-medium text-stone-800">Tarjeta regalo</p>
              <p className="text-xs text-stone-500">sorprende a quien quieras</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {showQuickView && selectedProduct && (
        <QuickViewModal 
          product={selectedProduct} 
          onClose={() => {
            setShowQuickView(false);
            setSelectedProduct(null);
            setSelectedSize('');
            setSelectedColor('');
            setQuantity(1);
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
        <div className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl animate-slideIn ${
          notification.type === 'success' ? 'bg-gradient-to-r from-amber-500 to-amber-600' : 'bg-rose-500'
        } text-white flex items-center gap-3`}>
          <Check className="w-5 h-5" />
          <p className="text-sm font-medium">{notification.message}</p>
        </div>
      )}

      <style jsx>{`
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
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
};

export default BaguiwearShopElegant;