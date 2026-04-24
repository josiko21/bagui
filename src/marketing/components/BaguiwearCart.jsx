import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Heart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Tag,
  Truck,
  Shield,
  RefreshCw,
  CreditCard,
  Gift,
  Sparkles,
  Check,
  X,
  MessageCircle,
  MapPin,
  Clock,
  Star,
  Award,
  Gem,
  Leaf,
  Lock
} from 'lucide-react';

const BaguiwearCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [giftWrapping, setGiftWrapping] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [savedItems, setSavedItems] = useState([]);

  // Cargar items del carrito (simulado)
  useEffect(() => {
    setTimeout(() => {
      setCartItems([
        {
          id: 1,
          name: 'Vestido Seda Flora',
          brand: 'Baguiwear Exclusive',
          price: 189.99,
          originalPrice: 279.99,
          quantity: 1,
          size: 'M',
          color: 'Rosa empolvado',
          colorCode: '#f8d7da',
          image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
          inStock: true,
          maxQuantity: 5,
          category: 'Vestidos'
        },
        {
          id: 2,
          name: 'Blusa Seda Salvaje',
          brand: 'Baguiwear Exclusive',
          price: 129.99,
          originalPrice: 189.99,
          quantity: 2,
          size: 'S',
          color: 'Leopardo',
          colorCode: '#d4a373',
          image: 'https://images.unsplash.com/photo-1551045537-6f2807c3545e?w=400',
          inStock: true,
          maxQuantity: 8,
          category: 'Blusas'
        },
        {
          id: 3,
          name: 'Pantalón Palazzo Lino',
          brand: 'Baguiwear Exclusive',
          price: 99.99,
          originalPrice: 199.99,
          quantity: 1,
          size: 'L',
          color: 'Beige',
          colorCode: '#f5e6d3',
          image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400',
          inStock: true,
          maxQuantity: 3,
          category: 'Pantalones'
        }
      ]);

      setSavedItems([
        {
          id: 4,
          name: 'Abrigo Cachemir',
          brand: 'Baguiwear Exclusive',
          price: 399.99,
          originalPrice: 549.99,
          image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400',
          size: 'M',
          color: 'Gris perla',
          inStock: true
        }
      ]);

      setIsLoading(false);
    }, 1000);
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  // Calcular subtotal
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Calcular descuentos
  const originalTotal = cartItems.reduce((sum, item) => sum + ((item.originalPrice || item.price) * item.quantity), 0);
  const totalDiscount = originalTotal - subtotal;
  
  // Calcular envío
  const shippingCost = subtotal > 150 ? 0 : 5.99;
  const giftWrappingCost = giftWrapping ? 4.99 : 0;
  
  // Aplicar código promocional
  const promoDiscount = promoApplied ? subtotal * 0.1 : 0; // 10% de descuento
  
  // Total final
  const total = subtotal + shippingCost + giftWrappingCost - promoDiscount;

  // Actualizar cantidad
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(prev =>
      prev.map(item =>
        item.id === itemId
          ? { ...item, quantity: Math.min(newQuantity, item.maxQuantity) }
          : item
      )
    );
  };

  // Eliminar item
  const removeItem = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    setShowRemoveConfirm(null);
    showNotification('Producto eliminado del carrito');
  };

  // Mover a guardados
  const moveToSaved = (item) => {
    setSavedItems(prev => [...prev, { ...item, id: item.id + 100 }]);
    removeItem(item.id);
    showNotification('Producto guardado para después');
  };

  // Mover al carrito
  const moveToCart = (item) => {
    setCartItems(prev => [...prev, { ...item, id: item.id - 100, quantity: 1 }]);
    setSavedItems(prev => prev.filter(i => i.id !== item.id));
    showNotification('Producto movido al carrito');
  };

  // Aplicar código promocional
  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'BAGUI10') {
      setPromoApplied(true);
      setPromoError(false);
      showNotification('Código aplicado: 10% de descuento');
    } else {
      setPromoError(true);
      setTimeout(() => setPromoError(false), 3000);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-stone-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
            <ShoppingBag className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-amber-600" />
          </div>
          <p className="mt-4 text-stone-600">Cargando tu carrito...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-stone-200 sticky top-0 z-30 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingBag className="w-8 h-8 text-amber-600" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center">
                {cartItems.length}
              </span>
            </div>
            <h1 className="text-2xl font-serif text-stone-800">Mi carrito</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Columna principal - Productos */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Lista de productos */}
            {cartItems.length > 0 ? (
              <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
                <div className="p-6 border-b border-stone-200">
                  <h2 className="font-serif text-lg text-stone-800">
                    Productos ({cartItems.length} {cartItems.length === 1 ? 'artículo' : 'artículos'})
                  </h2>
                </div>

                <div className="divide-y divide-stone-200">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-6 hover:bg-stone-50 transition-colors relative">
                      
                      {/* Modal de confirmación para eliminar */}
                      {showRemoveConfirm === item.id && (
                        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-10 flex items-center justify-center p-6 rounded-2xl">
                          <div className="text-center">
                            <p className="text-stone-800 mb-4">¿Eliminar este producto del carrito?</p>
                            <div className="flex gap-3 justify-center">
                              <button
                                onClick={() => removeItem(item.id)}
                                className="px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors text-sm"
                              >
                                Sí, eliminar
                              </button>
                              <button
                                onClick={() => setShowRemoveConfirm(null)}
                                className="px-4 py-2 border border-stone-200 rounded-lg hover:bg-stone-100 transition-colors text-sm"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row gap-6">
                        
                        {/* Imagen */}
                        <div className="sm:w-32 h-32 bg-stone-100 rounded-xl overflow-hidden flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Detalles */}
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div>
                              <h3 className="font-serif text-lg text-stone-800 mb-1">{item.name}</h3>
                              <p className="text-xs text-stone-500 mb-2">{item.brand}</p>
                              
                              <div className="flex flex-wrap gap-3 mb-3">
                                <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-full">
                                  Talla: {item.size}
                                </span>
                                <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-full flex items-center gap-1">
                                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.colorCode }}></span>
                                  {item.color}
                                </span>
                              </div>

                              {item.originalPrice > item.price && (
                                <p className="text-xs text-emerald-600 flex items-center gap-1">
                                  <Tag className="w-3 h-3" />
                                  Ahorras €{(item.originalPrice - item.price).toFixed(2)}
                                </p>
                              )}
                            </div>

                            <div className="text-right">
                              <p className="text-xl font-light text-stone-800">€{(item.price * item.quantity).toFixed(2)}</p>
                              {item.originalPrice > item.price && (
                                <p className="text-xs text-stone-400 line-through">€{item.originalPrice}</p>
                              )}
                            </div>
                          </div>

                          {/* Acciones */}
                          <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-stone-100">
                            
                            {/* Selector de cantidad */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-lg border border-stone-200 hover:border-amber-500 transition-colors flex items-center justify-center"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="w-3 h-3 text-stone-600" />
                              </button>
                              <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-lg border border-stone-200 hover:border-amber-500 transition-colors flex items-center justify-center"
                                disabled={item.quantity >= item.maxQuantity}
                              >
                                <Plus className="w-3 h-3 text-stone-600" />
                              </button>
                              <span className="text-xs text-stone-400 ml-2">Máx. {item.maxQuantity}</span>
                            </div>

                            {/* Botones de acción */}
                            <div className="flex gap-2">
                              <button
                                onClick={() => moveToSaved(item)}
                                className="p-2 text-stone-400 hover:text-amber-600 transition-colors"
                                title="Guardar para después"
                              >
                                <Heart className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setShowRemoveConfirm(item.id)}
                                className="p-2 text-stone-400 hover:text-rose-600 transition-colors"
                                title="Eliminar"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Acciones adicionales */}
                <div className="p-6 bg-stone-50 border-t border-stone-200">
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <button className="text-sm text-stone-600 hover:text-amber-600 transition-colors flex items-center gap-2 group">
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      Seguir comprando
                    </button>
                    <button className="text-sm text-stone-600 hover:text-amber-600 transition-colors">
                      Actualizar carrito
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-stone-200">
                <div className="inline-flex p-4 bg-stone-100 rounded-full mb-4">
                  <ShoppingBag className="w-12 h-12 text-stone-400" />
                </div>
                <h3 className="font-serif text-xl text-stone-800 mb-2">Tu carrito está vacío</h3>
                <p className="text-stone-500 mb-6">Explora nuestra colección y encuentra las prendas que harán brillar tu estilo.</p>
                <button className="px-6 py-3 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition-colors inline-flex items-center gap-2">
                  <span>Descubrir productos</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Productos guardados */}
            {savedItems.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
                <div className="p-6 border-b border-stone-200">
                  <h2 className="font-serif text-lg text-stone-800 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-amber-600" />
                    Guardados para después ({savedItems.length})
                  </h2>
                </div>

                <div className="divide-y divide-stone-200">
                  {savedItems.map((item) => (
                    <div key={item.id} className="p-4 hover:bg-stone-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-stone-800">{item.name}</h4>
                          <p className="text-xs text-stone-500 mb-1">{item.brand}</p>
                          <p className="text-xs text-stone-600">€{item.price}</p>
                        </div>
                        <button
                          onClick={() => moveToCart(item)}
                          className="px-3 py-1.5 bg-amber-500 text-white text-xs rounded-lg hover:bg-amber-600 transition-colors"
                        >
                          Mover al carrito
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Columna lateral - Resumen */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-stone-200 sticky top-28">
              
              {/* Cabecera */}
              <div className="p-6 border-b border-stone-200">
                <h2 className="font-serif text-lg text-stone-800">Resumen del pedido</h2>
              </div>

              {/* Detalles */}
              <div className="p-6 space-y-4">
                
                {/* Subtotal */}
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Subtotal</span>
                  <span className="text-stone-800 font-medium">€{subtotal.toFixed(2)}</span>
                </div>

                {/* Descuentos */}
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-600">Descuento</span>
                    <span className="text-emerald-600 font-medium">-€{totalDiscount.toFixed(2)}</span>
                  </div>
                )}

                {/* Código promocional */}
                <div className="pt-4 border-t border-stone-100">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Código promocional"
                      className={`flex-1 px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                        promoError ? 'border-rose-500' : 'border-stone-200'
                      }`}
                    />
                    <button
                      onClick={applyPromoCode}
                      disabled={promoApplied}
                      className="px-4 py-2 bg-stone-900 text-white text-sm rounded-lg hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Aplicar
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      Código aplicado: 10% de descuento
                    </p>
                  )}
                  {promoError && (
                    <p className="text-xs text-rose-600 mt-2">
                      Código inválido. Prueba con "BAGUI10"
                    </p>
                  )}
                </div>

                {/* Envío */}
                <div className="space-y-3">
                  <p className="text-sm font-medium text-stone-700">Método de envío</p>
                  
                  <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:border-amber-500 transition-colors">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value="standard"
                        checked={shippingMethod === 'standard'}
                        onChange={(e) => setShippingMethod(e.target.value)}
                        className="text-amber-500 focus:ring-amber-500"
                      />
                      <div>
                        <p className="text-sm font-medium text-stone-800">Estándar</p>
                        <p className="text-xs text-stone-500">3-5 días laborables</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">
                      {subtotal > 150 ? 'Gratis' : '€5.99'}
                    </span>
                  </label>

                  <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:border-amber-500 transition-colors">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value="express"
                        checked={shippingMethod === 'express'}
                        onChange={(e) => setShippingMethod(e.target.value)}
                        className="text-amber-500 focus:ring-amber-500"
                      />
                      <div>
                        <p className="text-sm font-medium text-stone-800">Express</p>
                        <p className="text-xs text-stone-500">24-48h laborables</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">€9.99</span>
                  </label>
                </div>

                {/* Regalo */}
                <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:border-amber-500 transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={giftWrapping}
                      onChange={(e) => setGiftWrapping(e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500"
                    />
                    <div>
                      <p className="text-sm font-medium text-stone-800">Envoltura de regalo</p>
                      <p className="text-xs text-stone-500">Papel exclusivo y lazo</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium">€4.99</span>
                </label>

                {/* Resumen final */}
                <div className="pt-4 border-t border-stone-200">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-stone-600">Subtotal</span>
                    <span className="text-sm text-stone-800">€{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-stone-600">Envío</span>
                    <span className="text-sm text-stone-800">
                      {shippingCost === 0 ? 'Gratis' : `€${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  {giftWrapping && (
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-stone-600">Envoltura</span>
                      <span className="text-sm text-stone-800">€{giftWrappingCost.toFixed(2)}</span>
                    </div>
                  )}
                  {promoDiscount > 0 && (
                    <div className="flex justify-between mb-2 text-emerald-600">
                      <span className="text-sm">Descuento</span>
                      <span className="text-sm">-€{promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-4 border-t border-stone-200">
                    <span className="text-base font-medium text-stone-800">Total</span>
                    <span className="text-2xl font-serif text-stone-800">€{total.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-stone-500 mt-2 flex items-center gap-1">
                    <Truck className="w-3 h-3" />
                    Envío gratis en pedidos +150€
                  </p>
                </div>

                {/* Botón de pago */}
                <button
                  disabled={cartItems.length === 0}
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white py-4 rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all duration-300 flex items-center justify-center gap-2 text-lg font-medium shadow-lg shadow-amber-500/25 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                >
                  <Lock className="w-5 h-5" />
                  Proceder al pago
                </button>

                {/* Métodos de pago */}
                <div className="mt-4">
                  <p className="text-xs text-stone-400 text-center mb-2">Aceptamos:</p>
                  <div className="flex justify-center gap-3">
                    <div className="w-10 h-6 bg-stone-100 rounded flex items-center justify-center text-xs text-stone-600">Visa</div>
                    <div className="w-10 h-6 bg-stone-100 rounded flex items-center justify-center text-xs text-stone-600">MC</div>
                    <div className="w-10 h-6 bg-stone-100 rounded flex items-center justify-center text-xs text-stone-600">PayPal</div>
                    <div className="w-10 h-6 bg-stone-100 rounded flex items-center justify-center text-xs text-stone-600">Bizum</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Beneficios */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4">
            <div className="inline-flex p-2 bg-amber-50 rounded-lg mb-2">
              <Truck className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-xs font-medium text-stone-800">Envío gratis</p>
            <p className="text-xs text-stone-500">en pedidos +150€</p>
          </div>
          <div className="text-center p-4">
            <div className="inline-flex p-2 bg-amber-50 rounded-lg mb-2">
              <RefreshCw className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-xs font-medium text-stone-800">Devolución gratis</p>
            <p className="text-xs text-stone-500">30 días</p>
          </div>
          <div className="text-center p-4">
            <div className="inline-flex p-2 bg-amber-50 rounded-lg mb-2">
              <Shield className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-xs font-medium text-stone-800">Compra segura</p>
            <p className="text-xs text-stone-500">100% protegido</p>
          </div>
          <div className="text-center p-4">
            <div className="inline-flex p-2 bg-amber-50 rounded-lg mb-2">
              <MessageCircle className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-xs font-medium text-stone-800">Atención 24/7</p>
            <p className="text-xs text-stone-500">WhatsApp</p>
          </div>
        </div>

        {/* Productos que podrían gustarte */}
        <div className="mt-12">
          <h2 className="font-serif text-xl text-stone-800 mb-6">También te puede interesar</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                name: 'Top Encaje Francés',
                price: 89.99,
                image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400'
              },
              {
                name: 'Falda Plisada',
                price: 149.99,
                image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400'
              },
              {
                name: 'Abrigo Cachemir',
                price: 399.99,
                image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400'
              },
              {
                name: 'Blusa Seda',
                price: 129.99,
                image: 'https://images.unsplash.com/photo-1551045537-6f2807c3545e?w=400'
              }
            ].map((product, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative h-48 md:h-64 bg-stone-100 rounded-xl overflow-hidden mb-2">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <button className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-4 h-4 text-stone-600 hover:text-rose-500" />
                  </button>
                </div>
                <h3 className="text-sm font-medium text-stone-800 group-hover:text-amber-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-stone-600">€{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Notificación flotante */}
      {notification.show && (
        <div className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl animate-slideIn ${
          notification.type === 'success' ? 'bg-gradient-to-r from-amber-500 to-amber-600' : 'bg-rose-500'
        } text-white flex items-center gap-3`}>
          <Check className="w-5 h-5" />
          <p className="text-sm font-medium">{notification.message}</p>
        </div>
      )}

      <style jsx>{`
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
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default BaguiwearCart;