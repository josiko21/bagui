import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  RefreshCw,
  Users,
  Package,
  CreditCard,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  MapPin,
  Clock,
  Check,
  AlertCircle,
  Star,
  MessageCircle,
  Truck,
  Shield,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Calendar,
  DollarSign,
  PieChart,
  BarChart3,
  Home,
  Bell,
  UserCircle,
  Lock,
  Mail as MailIcon,
  EyeOff,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// ============================================
// COMPONENTE DE LOGIN RESPONSIVO
// ============================================
const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        onLogin(true);
      } else {
        setError('Usuario o contraseña incorrectos');
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-900 via-amber-900 to-stone-900 flex items-center justify-center p-4">
      {/* Elementos decorativos - responsive */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-amber-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-[90%] sm:max-w-md">
        {/* Logo - responsive */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl sm:rounded-2xl mb-3 sm:mb-4 shadow-xl">
            <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif text-white mb-1 sm:mb-2">Baguiwear</h1>
          <p className="text-sm sm:text-base text-amber-200/80">Panel de Administración</p>
        </div>

        {/* Tarjeta de login - responsive */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-serif text-stone-800 mb-4 sm:mb-6 text-center">
            Acceso al panel
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Campo usuario */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-stone-700 mb-1 sm:mb-2">
                Usuario
              </label>
              <div className="relative">
                <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-stone-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 text-sm sm:text-base border border-stone-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Introduce tu usuario"
                  required
                />
              </div>
            </div>

            {/* Campo contraseña */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-stone-700 mb-1 sm:mb-2">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-stone-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 sm:pl-10 pr-9 sm:pr-12 py-2 sm:py-3 text-sm sm:text-base border border-stone-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Introduce tu contraseña"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Eye className="w-4 h-4 sm:w-5 sm:h-5" />}
                </button>
              </div>
            </div>

            {/* Mensaje de error */}
            {error && (
              <div className="p-2 sm:p-3 bg-rose-50 border border-rose-200 rounded-lg sm:rounded-xl flex items-center gap-2 text-rose-600 text-xs sm:text-sm">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Botón de login */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-white py-2 sm:py-3 rounded-lg sm:rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all duration-300 font-medium text-sm sm:text-base shadow-lg shadow-amber-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Accediendo...</span>
                </div>
              ) : (
                'Iniciar sesión'
              )}
            </button>

            {/* Información de ayuda */}
            <p className="text-xs text-stone-400 text-center mt-3 sm:mt-4">
              Usuario: admin | Contraseña: admin
            </p>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-amber-200/60 text-xs sm:text-sm mt-4 sm:mt-6">
          © 2024 Baguiwear. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE PRINCIPAL DEL ADMIN RESPONSIVO
// ============================================
const AdminDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [dateRange, setDateRange] = useState('today');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  // Detectar tamaño de pantalla
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Datos de ejemplo - Pedidos
  const orders = [
    {
      id: 'ORD-001',
      date: '2024-02-20',
      customer: {
        name: 'Carmen Ruiz',
        email: 'carmen@email.com',
        phone: '+34 612 345 678',
        address: 'Calle Mayor 123, Madrid'
      },
      products: [
        { name: 'Vestido Seda Flora', quantity: 1, price: 189.99, size: 'M', color: 'Rosa' },
        { name: 'Blusa Seda Salvaje', quantity: 2, price: 129.99, size: 'S', color: 'Leopardo' }
      ],
      total: 449.97,
      status: 'paid',
      payment: 'tarjeta',
      shipping: 'envia2',
      tracking: 'ES123456789'
    },
    {
      id: 'ORD-002',
      date: '2024-02-19',
      customer: {
        name: 'Laura Méndez',
        email: 'laura@email.com',
        phone: '+34 623 456 789',
        address: 'Avda. Diagonal 456, Barcelona'
      },
      products: [
        { name: 'Pantalón Palazzo Lino', quantity: 1, price: 99.99, size: 'L', color: 'Beige' }
      ],
      total: 99.99,
      status: 'pending',
      payment: 'paypal',
      shipping: 'correos',
      tracking: null
    },
    {
      id: 'ORD-003',
      date: '2024-02-18',
      customer: {
        name: 'Patricia Sánchez',
        email: 'patricia@email.com',
        phone: '+34 634 567 890',
        address: 'Plaza del Ayuntamiento 78, Valencia'
      },
      products: [
        { name: 'Vestido Seda Flora', quantity: 1, price: 189.99, size: 'S', color: 'Verde' },
        { name: 'Pantalón Palazzo Lino', quantity: 1, price: 99.99, size: 'M', color: 'Negro' },
        { name: 'Blusa Seda Salvaje', quantity: 1, price: 129.99, size: 'M', color: 'Cebra' }
      ],
      total: 419.97,
      status: 'shipped',
      payment: 'tarjeta',
      shipping: 'envia2',
      tracking: 'ES987654321'
    },
    {
      id: 'ORD-004',
      date: '2024-02-17',
      customer: {
        name: 'Ana García',
        email: 'ana@email.com',
        phone: '+34 645 678 901',
        address: 'Calle San Francisco 234, Sevilla'
      },
      products: [
        { name: 'Blusa Seda Salvaje', quantity: 1, price: 129.99, size: 'L', color: 'Leopardo' }
      ],
      total: 129.99,
      status: 'delivered',
      payment: 'transferencia',
      shipping: 'correos',
      tracking: 'ES456789123'
    }
  ];

  // Datos de ejemplo - Devoluciones
  const returns = [
    {
      id: 'RET-001',
      orderId: 'ORD-001',
      date: '2024-02-21',
      customer: 'Carmen Ruiz',
      product: 'Blusa Seda Salvaje',
      reason: 'talla incorrecta',
      status: 'pending',
      refund: 129.99
    },
    {
      id: 'RET-002',
      orderId: 'ORD-003',
      date: '2024-02-20',
      customer: 'Patricia Sánchez',
      product: 'Pantalón Palazzo Lino',
      reason: 'color no deseado',
      status: 'approved',
      refund: 99.99
    },
    {
      id: 'RET-003',
      orderId: 'ORD-002',
      date: '2024-02-19',
      customer: 'Laura Méndez',
      product: 'Vestido Seda Flora',
      reason: 'defecto de fábrica',
      status: 'completed',
      refund: 189.99
    }
  ];

  // Datos de ejemplo - Clientes
  const customers = [
    {
      id: 'CUST-001',
      name: 'Carmen Ruiz',
      email: 'carmen@email.com',
      phone: '+34 612 345 678',
      orders: 5,
      totalSpent: 1249.95,
      lastOrder: '2024-02-20',
      status: 'active'
    },
    {
      id: 'CUST-002',
      name: 'Laura Méndez',
      email: 'laura@email.com',
      phone: '+34 623 456 789',
      orders: 3,
      totalSpent: 789.97,
      lastOrder: '2024-02-19',
      status: 'active'
    },
    {
      id: 'CUST-003',
      name: 'Patricia Sánchez',
      email: 'patricia@email.com',
      phone: '+34 634 567 890',
      orders: 7,
      totalSpent: 1879.93,
      lastOrder: '2024-02-18',
      status: 'vip'
    },
    {
      id: 'CUST-004',
      name: 'Ana García',
      email: 'ana@email.com',
      phone: '+34 645 678 901',
      orders: 2,
      totalSpent: 459.98,
      lastOrder: '2024-02-17',
      status: 'active'
    }
  ];

  // Datos de ejemplo - Estadísticas
  const stats = {
    today: {
      orders: 12,
      revenue: 2345.67,
      returns: 2,
      customers: 8
    },
    week: {
      orders: 89,
      revenue: 16789.45,
      returns: 12,
      customers: 67
    },
    month: {
      orders: 345,
      revenue: 67890.23,
      returns: 45,
      customers: 234
    }
  };

  // Filtrar pedidos según búsqueda
  const filteredOrders = orders.filter(order =>
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Obtener color según estado
  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-amber-100 text-amber-700 border-amber-200',
      paid: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      shipped: 'bg-sky-100 text-sky-700 border-sky-200',
      delivered: 'bg-stone-100 text-stone-700 border-stone-200',
      cancelled: 'bg-rose-100 text-rose-700 border-rose-200',
      approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      completed: 'bg-stone-100 text-stone-700 border-stone-200'
    };
    return colors[status] || 'bg-stone-100 text-stone-700 border-stone-200';
  };

  // Traducir estado
  const getStatusText = (status) => {
    const texts = {
      pending: 'Pendiente',
      paid: 'Pagado',
      shipped: 'Enviado',
      delivered: 'Entregado',
      cancelled: 'Cancelado',
      approved: 'Aprobado',
      completed: 'Completado'
    };
    return texts[status] || status;
  };

  // Sidebar navigation
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'orders', label: 'Pedidos', icon: ShoppingBag },
    { id: 'returns', label: 'Devoluciones', icon: RefreshCw },
    { id: 'customers', label: 'Clientes', icon: Users },
    { id: 'products', label: 'Productos', icon: Package },
    { id: 'payments', label: 'Pagos', icon: CreditCard },
    { id: 'analytics', label: 'Analíticas', icon: TrendingUp },
    { id: 'settings', label: 'Configuración', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Sidebar para móvil - overlay */}
      {mobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar - responsive */}
      <div 
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          bg-white border-r border-stone-200 
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-64' : 'w-20'}
          ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="h-16 sm:h-20 flex items-center justify-between px-3 sm:px-4 border-b border-stone-200">
          {sidebarOpen ? (
            <>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-white" />
                </div>
                <span className="font-serif text-base sm:text-lg text-stone-800">Baguiwear</span>
              </div>
              {!isMobile && (
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-1 hover:bg-stone-100 rounded-lg hidden lg:block"
                >
                  <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 rotate-90 text-stone-500" />
                </button>
              )}
            </>
          ) : (
            !isMobile && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="w-full flex justify-center p-1 hover:bg-stone-100 rounded-lg"
              >
                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 -rotate-90 text-stone-500" />
              </button>
            )
          )}
        </div>

        {/* Menú */}
        <nav className="flex-1 py-4 sm:py-6 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileSidebarOpen(false);
              }}
              className={`w-full flex items-center px-3 sm:px-4 py-2 sm:py-3 transition-colors relative ${
                activeTab === item.id
                  ? 'text-amber-600 bg-amber-50 border-r-2 border-amber-500'
                  : 'text-stone-600 hover:bg-stone-50 hover:text-amber-600'
              }`}
            >
              <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${sidebarOpen ? 'mr-2 sm:mr-3' : 'mx-auto'}`} />
              {sidebarOpen && <span className="text-xs sm:text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-stone-200 p-3 sm:p-4">
          <button
            onClick={onLogout}
            className="w-full flex items-center text-stone-600 hover:text-rose-600 transition-colors"
          >
            <LogOut className={`w-4 h-4 sm:w-5 sm:h-5 ${sidebarOpen ? 'mr-2 sm:mr-3' : 'mx-auto'}`} />
            {sidebarOpen && <span className="text-xs sm:text-sm font-medium">Cerrar sesión</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header - responsive */}
        <header className="bg-white border-b border-stone-200 h-16 sm:h-20 flex items-center justify-between px-3 sm:px-4 md:px-6 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Botón menú móvil */}
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-1.5 sm:p-2 hover:bg-stone-100 rounded-lg"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-stone-600" />
            </button>
            
            <h1 className="text-lg sm:text-xl md:text-2xl font-serif text-stone-800 truncate">
              {menuItems.find(item => item.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Buscador - responsive */}
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar..."
                className="pl-9 pr-4 py-1.5 sm:py-2 border border-stone-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 w-40 md:w-64"
              />
            </div>

            {/* Notificaciones */}
            <button className="relative p-1.5 sm:p-2 hover:bg-stone-100 rounded-lg">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600" />
              <span className="absolute top-0 right-0 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-rose-500 rounded-full"></span>
            </button>

            {/* Perfil - responsive */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white font-semibold text-sm sm:text-base">
                AD
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs sm:text-sm font-medium text-stone-800">Admin Baguiwear</p>
                <p className="text-xs text-stone-500">Administrador</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content - responsive */}
        <div className="p-3 sm:p-4 md:p-6 lg:p-8">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="space-y-4 sm:space-y-6">
              {/* Stats Cards - responsive grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-100 rounded-lg sm:rounded-xl flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
                    </div>
                    <select
                      value={dateRange}
                      onChange={(e) => setDateRange(e.target.value)}
                      className="text-[10px] sm:text-xs border border-stone-200 rounded-lg px-1 sm:px-2 py-0.5 sm:py-1"
                    >
                      <option value="today">Hoy</option>
                      <option value="week">Semana</option>
                      <option value="month">Mes</option>
                    </select>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 mb-0.5 sm:mb-1">Pedidos totales</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-serif text-stone-800">{stats[dateRange]?.orders || 0}</p>
                  <p className="text-[10px] sm:text-xs text-emerald-600 mt-1 sm:mt-2">+12% vs ayer</p>
                </div>

                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                    <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 mb-0.5 sm:mb-1">Ingresos</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-serif text-stone-800">€{stats[dateRange]?.revenue || 0}</p>
                  <p className="text-[10px] sm:text-xs text-emerald-600 mt-1 sm:mt-2">+8% vs ayer</p>
                </div>

                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-rose-100 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                    <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600" />
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 mb-0.5 sm:mb-1">Devoluciones</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-serif text-stone-800">{stats[dateRange]?.returns || 0}</p>
                  <p className="text-[10px] sm:text-xs text-amber-600 mt-1 sm:mt-2">2 pendientes</p>
                </div>

                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sky-100 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                    <Users className="w-5 h-5 sm:w-6 sm:h-6 text-sky-600" />
                  </div>
                  <p className="text-xs sm:text-sm text-stone-500 mb-0.5 sm:mb-1">Clientes nuevos</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-serif text-stone-800">{stats[dateRange]?.customers || 0}</p>
                  <p className="text-[10px] sm:text-xs text-emerald-600 mt-1 sm:mt-2">+15% vs ayer</p>
                </div>
              </div>

              {/* Gráficos y pedidos recientes - responsive */}
              <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Pedidos recientes */}
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200">
                  <h3 className="font-serif text-base sm:text-lg text-stone-800 mb-3 sm:mb-4">Pedidos recientes</h3>
                  <div className="space-y-2 sm:space-y-3">
                    {orders.slice(0, 4).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-2 sm:p-3 hover:bg-stone-50 rounded-lg sm:rounded-xl transition-colors">
                        <div className="min-w-0 flex-1 mr-2">
                          <p className="text-xs sm:text-sm font-medium text-stone-800 truncate">{order.id}</p>
                          <p className="text-[10px] sm:text-xs text-stone-500 truncate">{order.customer.name}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xs sm:text-sm font-medium text-stone-800">€{order.total}</p>
                          <span className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full ${getStatusColor(order.status)}`}>
                            {getStatusText(order.status)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="w-full mt-3 sm:mt-4 text-xs sm:text-sm text-amber-600 hover:text-amber-700 font-medium"
                  >
                    Ver todos los pedidos →
                  </button>
                </div>

                {/* Actividad reciente */}
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200">
                  <h3 className="font-serif text-base sm:text-lg text-stone-800 mb-3 sm:mb-4">Actividad reciente</h3>
                  <div className="space-y-3 sm:space-y-4">
                    {returns.slice(0, 3).map((ret) => (
                      <div key={ret.id} className="flex items-start gap-2 sm:gap-3">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-amber-600" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm text-stone-800 truncate">
                            Devolución {ret.id}
                          </p>
                          <p className="text-[10px] sm:text-xs text-stone-500 mt-0.5 truncate">
                            {ret.customer} · {ret.date}
                          </p>
                        </div>
                        <span className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full flex-shrink-0 ${getStatusColor(ret.status)}`}>
                          {getStatusText(ret.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pedidos - responsive */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-stone-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="font-serif text-lg sm:text-xl text-stone-800">Gestión de pedidos</h2>
                  <div className="flex gap-2">
                    <button className="p-1.5 sm:p-2 hover:bg-stone-100 rounded-lg">
                      <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-stone-500" />
                    </button>
                    <button className="p-1.5 sm:p-2 hover:bg-stone-100 rounded-lg">
                      <Download className="w-4 h-4 sm:w-5 sm:h-5 text-stone-500" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabla responsive con scroll horizontal */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead className="bg-stone-50">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Pedido</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Cliente</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Fecha</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Productos</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Total</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Estado</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm font-medium text-stone-800">{order.id}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <div>
                            <p className="text-xs sm:text-sm text-stone-800 truncate max-w-[120px] sm:max-w-none">{order.customer.name}</p>
                            <p className="text-[10px] sm:text-xs text-stone-500 truncate">{order.customer.email}</p>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600">{order.date}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600">{order.products.length} artículos</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm font-medium text-stone-800">€{order.total}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className={`text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                            {getStatusText(order.status)}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <div className="flex gap-1 sm:gap-2">
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-stone-500" />
                            </button>
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-stone-500" />
                            </button>
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 text-stone-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Paginación - responsive */}
              <div className="p-4 sm:p-6 border-t border-stone-200">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-stone-500">Mostrando 4 de 12 pedidos</p>
                  <div className="flex gap-1 sm:gap-2">
                    <button className="px-2 sm:px-3 py-1 border border-stone-200 rounded-lg text-xs sm:text-sm hover:bg-stone-50">Anterior</button>
                    <button className="px-2 sm:px-3 py-1 bg-amber-500 text-white rounded-lg text-xs sm:text-sm">1</button>
                    <button className="px-2 sm:px-3 py-1 border border-stone-200 rounded-lg text-xs sm:text-sm hover:bg-stone-50">2</button>
                    <button className="px-2 sm:px-3 py-1 border border-stone-200 rounded-lg text-xs sm:text-sm hover:bg-stone-50">3</button>
                    <button className="px-2 sm:px-3 py-1 border border-stone-200 rounded-lg text-xs sm:text-sm hover:bg-stone-50">Siguiente</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Devoluciones - responsive */}
          {activeTab === 'returns' && (
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-stone-200">
                <h2 className="font-serif text-lg sm:text-xl text-stone-800">Gestión de devoluciones</h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead className="bg-stone-50">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">ID</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Pedido</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Cliente</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Producto</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Motivo</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Importe</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Estado</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {returns.map((ret) => (
                      <tr key={ret.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm font-medium text-stone-800">{ret.id}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600">{ret.orderId}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-800">{ret.customer}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600">{ret.product}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600 capitalize">{ret.reason}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm font-medium text-stone-800">€{ret.refund}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className={`text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full ${getStatusColor(ret.status)}`}>
                            {getStatusText(ret.status)}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <div className="flex gap-1 sm:gap-2">
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <Check className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
                            </button>
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <X className="w-3 h-3 sm:w-4 sm:h-4 text-rose-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Clientes - responsive */}
          {activeTab === 'customers' && (
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-stone-200">
                <h2 className="font-serif text-lg sm:text-xl text-stone-800">Gestión de clientes</h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead className="bg-stone-50">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Cliente</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Contacto</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Pedidos</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Total</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Último</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Estado</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {customers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-stone-50 transition-colors">
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <p className="text-xs sm:text-sm font-medium text-stone-800">{customer.name}</p>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <p className="text-xs text-stone-600">{customer.email}</p>
                          <p className="text-[10px] text-stone-400">{customer.phone}</p>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600">{customer.orders}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm font-medium text-stone-800">€{customer.totalSpent}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600">{customer.lastOrder}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          {customer.status === 'vip' ? (
                            <span className="text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full bg-amber-100 text-amber-700 border border-amber-200 flex items-center gap-1 w-fit">
                              <Star className="w-2 h-2 sm:w-3 sm:h-3" /> VIP
                            </span>
                          ) : (
                            <span className="text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                              Activo
                            </span>
                          )}
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <div className="flex gap-1 sm:gap-2">
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-stone-500" />
                            </button>
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-stone-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Productos - responsive */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-stone-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="font-serif text-lg sm:text-xl text-stone-800">Gestión de productos</h2>
                  <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors text-xs sm:text-sm">
                    + Nuevo producto
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead className="bg-stone-50">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Producto</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Categoría</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Precio</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Stock</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Ventas</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Estado</th>
                      <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-[10px] sm:text-xs font-medium text-stone-500 uppercase tracking-wider">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {[
                      { name: 'Vestido Seda Flora', category: 'Vestidos', price: 189.99, stock: 15, sales: 45, status: 'active' },
                      { name: 'Blusa Seda Salvaje', category: 'Blusas', price: 129.99, stock: 23, sales: 38, status: 'active' },
                      { name: 'Pantalón Palazzo Lino', category: 'Pantalones', price: 99.99, stock: 8, sales: 67, status: 'active' },
                      { name: 'Abrigo Cachemir', category: 'Abrigos', price: 399.99, stock: 5, sales: 12, status: 'active' }
                    ].map((product, index) => (
                      <tr key={index} className="hover:bg-stone-50 transition-colors">
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <p className="text-xs sm:text-sm font-medium text-stone-800">{product.name}</p>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600">{product.category}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm font-medium text-stone-800">€{product.price}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className={`text-xs sm:text-sm ${product.stock < 10 ? 'text-rose-600' : 'text-stone-600'}`}>
                            {product.stock} uds
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-xs sm:text-sm text-stone-600">{product.sales}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <span className="text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                            Activo
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <div className="flex gap-1 sm:gap-2">
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-stone-500" />
                            </button>
                            <button className="p-1 hover:bg-stone-100 rounded">
                              <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-stone-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Analytics - responsive */}
          {activeTab === 'analytics' && (
            <div className="space-y-4 sm:space-y-6">
              <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200">
                  <h3 className="font-serif text-base sm:text-lg text-stone-800 mb-3 sm:mb-4">Ventas por categoría</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-1">
                        <span className="text-stone-600">Vestidos</span>
                        <span className="text-stone-800 font-medium">45%</span>
                      </div>
                      <div className="w-full bg-stone-100 rounded-full h-1.5 sm:h-2">
                        <div className="bg-amber-500 h-1.5 sm:h-2 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-1">
                        <span className="text-stone-600">Blusas</span>
                        <span className="text-stone-800 font-medium">30%</span>
                      </div>
                      <div className="w-full bg-stone-100 rounded-full h-1.5 sm:h-2">
                        <div className="bg-amber-500 h-1.5 sm:h-2 rounded-full" style={{ width: '30%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-1">
                        <span className="text-stone-600">Pantalones</span>
                        <span className="text-stone-800 font-medium">20%</span>
                      </div>
                      <div className="w-full bg-stone-100 rounded-full h-1.5 sm:h-2">
                        <div className="bg-amber-500 h-1.5 sm:h-2 rounded-full" style={{ width: '20%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-1">
                        <span className="text-stone-600">Accesorios</span>
                        <span className="text-stone-800 font-medium">5%</span>
                      </div>
                      <div className="w-full bg-stone-100 rounded-full h-1.5 sm:h-2">
                        <div className="bg-amber-500 h-1.5 sm:h-2 rounded-full" style={{ width: '5%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200">
                  <h3 className="font-serif text-base sm:text-lg text-stone-800 mb-3 sm:mb-4">Ventas últimos 7 días</h3>
                  <div className="space-y-3">
                    {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day, i) => (
                      <div key={day}>
                        <div className="flex justify-between text-xs sm:text-sm mb-1">
                          <span className="text-stone-600">{day}</span>
                          <span className="text-stone-800 font-medium">€{[567, 789, 654, 890, 1234, 987, 654][i]}</span>
                        </div>
                        <div className="w-full bg-stone-100 rounded-full h-1.5 sm:h-2">
                          <div className="bg-amber-500 h-1.5 sm:h-2 rounded-full" style={{ width: `${[45, 60, 50, 70, 100, 80, 50][i]}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================
// COMPONENTE PRINCIPAL
// ============================================
const BaguiwearAdmin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const savedAuth = localStorage.getItem('baguiwear_admin');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (success) => {
    if (success) {
      setIsAuthenticated(true);
      localStorage.setItem('baguiwear_admin', 'true');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('baguiwear_admin');
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
};

export default BaguiwearAdmin;