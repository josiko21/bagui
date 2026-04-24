import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  X,
  MessageCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const BaguiwearContactoExclusivo = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: '',
    tipo: 'consulta',
    preferencia: 'email'
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % 3);
    }, 5000);
    
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.email || !formData.mensaje) {
      setFormError(true);
      setTimeout(() => setFormError(false), 3000);
      return;
    }

    if (formData.preferencia === 'email') {
      console.log('Enviando por email:', formData);
    }
    
    if (formData.preferencia === 'whatsapp') {
      const message = `Hola! Soy ${formData.nombre} (${formData.email}). 
Asunto: ${formData.asunto || 'Consulta general'}
Tipo: ${formData.tipo}
Mensaje: ${formData.mensaje}`;
      
      const phoneNumber = '34627609175';
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    }
    
    setFormSubmitted(true);
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      asunto: '',
      mensaje: '',
      tipo: 'consulta',
      preferencia: 'email'
    });
    
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600;700&family=Montserrat:wght@200;300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Montserrat', sans-serif;
      background: #ffffff;
      min-height: 100vh;
      color: #000000;
      overflow-x: hidden;
      line-height: 1.5;
    }

    /* Hero Section - Corregido */
    .hero-contacto {
      position: relative;
      width: 100%;
      height: 60vh;
      min-height: 400px;
      max-height: 700px;
      overflow: hidden;
    }

    @media (max-width: 768px) {
      .hero-contacto {
        height: 50vh;
        min-height: 350px;
      }
    }

    @media (max-width: 480px) {
      .hero-contacto {
        height: 45vh;
        min-height: 300px;
      }
    }

    .hero-slider {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    .hero-slide {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: opacity 1.5s ease;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }

    .hero-slide.active {
      opacity: 1;
    }

    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%);
    }

    .hero-content {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #ffffff;
      padding: 20px;
      z-index: 10;
    }

    .hero-content-inner {
      max-width: 800px;
      width: 100%;
    }

    .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: 3.5rem;
      margin-bottom: 1.5rem;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
      color: #ffffff;
      font-weight: 700;
      line-height: 1.2;
    }

    @media (max-width: 1024px) {
      .hero-title {
        font-size: 3rem;
      }
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
        margin-bottom: 1rem;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 2rem;
        margin-bottom: 0.75rem;
      }
    }

    .hero-subtitle {
      font-size: 1.2rem;
      max-width: 600px;
      margin: 0 auto;
      line-height: 1.6;
      color: #ffffff;
      font-weight: 400;
      text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
    }

    @media (max-width: 768px) {
      .hero-subtitle {
        font-size: 1.1rem;
        padding: 0 20px;
      }
    }

    @media (max-width: 480px) {
      .hero-subtitle {
        font-size: 1rem;
        padding: 0 15px;
      }
    }

    /* Form Section - Corregido */
    .form-section {
      padding: 60px 20px;
      background: #ffffff;
      width: 100%;
    }

    @media (max-width: 768px) {
      .form-section {
        padding: 40px 16px;
      }
    }

    @media (max-width: 480px) {
      .form-section {
        padding: 30px 12px;
      }
    }

    .form-container {
      max-width: 800px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 30px;
      padding: 40px;
      box-shadow: 0 30px 60px -30px rgba(0,0,0,0.2);
      border: 1px solid #e5e7eb;
    }

    @media (max-width: 768px) {
      .form-container {
        padding: 30px 25px;
        border-radius: 25px;
      }
    }

    @media (max-width: 480px) {
      .form-container {
        padding: 20px 16px;
        border-radius: 20px;
      }
    }

    .form-title {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      color: #000000;
      margin-bottom: 0.5rem;
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .form-title {
        font-size: 1.8rem;
      }
    }

    @media (max-width: 480px) {
      .form-title {
        font-size: 1.5rem;
      }
    }

    .form-subtitle {
      color: #4b5563;
      margin-bottom: 2rem;
      font-size: 1rem;
    }

    @media (max-width: 480px) {
      .form-subtitle {
        font-size: 0.95rem;
        margin-bottom: 1.5rem;
      }
    }

    /* Grid del formulario - Corregido */
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }

    @media (max-width: 640px) {
      .form-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }
    }

    .form-input,
    .form-select,
    .form-textarea {
      width: 100%;
      padding: 14px 18px;
      border: 2px solid #d1d5db;
      border-radius: 15px;
      transition: all 0.3s ease;
      font-family: 'Montserrat', sans-serif;
      font-size: 1rem;
      background: #ffffff;
      color: #000000;
      margin-bottom: 16px;
    }

    @media (max-width: 768px) {
      .form-input,
      .form-select,
      .form-textarea {
        padding: 12px 16px;
        font-size: 0.95rem;
      }
    }

    @media (max-width: 480px) {
      .form-input,
      .form-select,
      .form-textarea {
        padding: 10px 14px;
        font-size: 0.9rem;
        border-radius: 12px;
      }
    }

    .form-input:focus,
    .form-select:focus,
    .form-textarea:focus {
      outline: none;
      border-color: #b8860b;
      box-shadow: 0 0 0 4px rgba(184,134,11,0.1);
    }

    .form-textarea {
      min-height: 120px;
      resize: vertical;
    }

    /* Radio group - Corregido */
    .radio-group {
      display: flex;
      gap: 30px;
      margin: 20px 0;
      flex-wrap: wrap;
    }

    @media (max-width: 480px) {
      .radio-group {
        flex-direction: column;
        gap: 12px;
        margin: 16px 0;
      }
    }

    .radio-label {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #000000;
      font-size: 0.95rem;
      cursor: pointer;
    }

    .radio-label input[type="radio"] {
      width: 18px;
      height: 18px;
      cursor: pointer;
      accent-color: #b8860b;
    }

    /* Botón submit - Corregido */
    .submit-button {
      background: #b8860b;
      color: #ffffff;
      padding: 16px 28px;
      border: none;
      border-radius: 50px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 10px 0;
    }

    @media (max-width: 768px) {
      .submit-button {
        padding: 14px 24px;
        font-size: 1rem;
      }
    }

    @media (max-width: 480px) {
      .submit-button {
        padding: 12px 20px;
        font-size: 0.95rem;
      }
    }

    .submit-button:hover {
      background: #9a6f0a;
      transform: translateY(-2px);
      box-shadow: 0 20px 30px -10px rgba(184,134,11,0.4);
    }

    .submit-button:active {
      transform: translateY(0);
    }

    /* Contact Info - Corregido */
    .contact-info {
      margin-top: 30px;
      padding-top: 30px;
      border-top: 1px solid #e5e7eb;
    }

    @media (max-width: 768px) {
      .contact-info {
        margin-top: 25px;
        padding-top: 25px;
      }
    }

    @media (max-width: 480px) {
      .contact-info {
        margin-top: 20px;
        padding-top: 20px;
      }
    }

    .contact-title {
      font-weight: 600;
      color: #000000;
      margin-bottom: 16px;
      font-size: 1.1rem;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }

    @media (max-width: 640px) {
      .contact-grid {
        grid-template-columns: 1fr;
        gap: 10px;
      }
    }

    .contact-link {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      background: #f3f4f6;
      border-radius: 12px;
      transition: all 0.3s ease;
      text-decoration: none;
      color: #000000;
      font-size: 0.95rem;
    }

    @media (max-width: 480px) {
      .contact-link {
        padding: 10px 14px;
        font-size: 0.9rem;
      }
    }

    .contact-link.whatsapp {
      background: #dcfce7;
      color: #166534;
      grid-column: span 2;
    }

    @media (max-width: 640px) {
      .contact-link.whatsapp {
        grid-column: span 1;
      }
    }

    .contact-link:hover {
      background: #fef3c7;
    }

    .contact-link.whatsapp:hover {
      background: #bbf7d0;
    }

    /* Alertas - Corregido */
    .alert {
      padding: 16px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 500;
      margin-top: 16px;
    }

    @media (max-width: 480px) {
      .alert {
        padding: 12px;
        font-size: 0.9rem;
      }
    }

    .alert-success {
      background: #10b981;
      color: #ffffff;
    }

    .alert-error {
      background: #ef4444;
      color: #ffffff;
    }

    /* Icono sparkles - Corregido */
    .sparkles-icon {
      width: 60px;
      height: 60px;
      color: #fbbf24;
      margin: 0 auto 20px auto;
    }

    @media (max-width: 768px) {
      .sparkles-icon {
        width: 50px;
        height: 50px;
        margin-bottom: 15px;
      }
    }

    @media (max-width: 480px) {
      .sparkles-icon {
        width: 40px;
        height: 40px;
        margin-bottom: 10px;
      }
    }

    /* Animaciones */
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fadeIn {
      animation: fadeIn 1s ease-out;
    }

    .animate-slideIn {
      animation: slideIn 0.8s ease-out;
    }

    /* Correcciones generales */
    .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    @media (max-width: 768px) {
      .container {
        padding: 0 16px;
      }
    }

    @media (max-width: 480px) {
      .container {
        padding: 0 12px;
      }
    }

    /* Corrección para inputs en móvil */
    @media (max-width: 480px) {
      input, select, textarea {
        font-size: 16px !important; /* Previene zoom automático en iOS */
      }
    }

    /* Ajustes de espaciado */
    .mb-2 {
      margin-bottom: 8px;
    }

    .mb-4 {
      margin-bottom: 16px;
    }

    .mb-6 {
      margin-bottom: 24px;
    }
  `;

  const heroImages = [
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&auto=format&fit=crop'
  ];

  return (
    <div style={{ 
      fontFamily: "'Montserrat', sans-serif", 
      background: '#ffffff', 
      minHeight: '100vh',
      width: '100%',
      overflowX: 'hidden'
    }}>
      <style>{styles}</style>

      {/* Hero Section */}
      <section className="hero-contacto">
        <div className="hero-slider">
          {heroImages.map((img, idx) => (
            <div
              key={idx}
              className={`hero-slide ${idx === activeImage ? 'active' : ''}`}
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="hero-overlay"></div>
            </div>
          ))}
        </div>
        
        <div className="hero-content">
          <div className="hero-content-inner animate-fadeIn">
            <div className="animate-slideIn">
              <Sparkles className="sparkles-icon" />
            </div>
            <h1 className="hero-title animate-slideIn">Conecta con tu esencia</h1>
            <p className="hero-subtitle animate-slideIn">
              No somos solo una tienda, somos un espacio donde la moda y el bienestar 
              se encuentran para crear experiencias únicas
            </p>
          </div>
        </div>
      </section>

      {/* Formulario */}
      <section className="form-section">
        <div className="form-container">
          <h2 className="form-title">Envíanos un mensaje</h2>
          <p className="form-subtitle">
            Cuéntanos qué necesitas y te responderemos en menos de 24h
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Tu nombre *"
                className="form-input"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Tu email *"
                className="form-input"
              />
            </div>

            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="Tu teléfono"
              className="form-input"
            />

            <select
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              className="form-select"
            >
              <option value="consulta">Consulta general</option>
              <option value="cita">Reservar cita</option>
              <option value="evento">Evento privado</option>
              <option value="asesoria">Asesoría de estilo</option>
              <option value="colaboracion">Colaboración</option>
            </select>

            <input
              type="text"
              name="asunto"
              value={formData.asunto}
              onChange={handleChange}
              placeholder="Asunto"
              className="form-input"
            />

            <textarea
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              placeholder="Tu mensaje *"
              className="form-textarea"
              rows="5"
            />

            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="preferencia"
                  value="email"
                  checked={formData.preferencia === 'email'}
                  onChange={handleChange}
                />
                <span>Enviar por email</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="preferencia"
                  value="whatsapp"
                  checked={formData.preferencia === 'whatsapp'}
                  onChange={handleChange}
                />
                <span>Enviar por WhatsApp</span>
              </label>
            </div>

            <button type="submit" className="submit-button">
              <Send size={20} />
              {formData.preferencia === 'whatsapp' ? 'Enviar por WhatsApp' : 'Enviar por email'}
            </button>

            {formSubmitted && (
              <div className="alert alert-success">
                <Check size={20} />
                <span>¡Mensaje enviado! Te contactaremos pronto.</span>
              </div>
            )}

            {formError && (
              <div className="alert alert-error">
                <X size={20} />
                <span>Por favor, completa todos los campos obligatorios.</span>
              </div>
            )}
          </form>

          {/* Contacto directo */}
          <div className="contact-info">
            <h4 className="contact-title">Contacto directo</h4>
            <div className="contact-grid">
              <a href="tel:+34627609175" className="contact-link">
                <Phone size={20} color="#b8860b" />
                <span>+34 627 60 91 75</span>
              </a>
              <a href="mailto:contacto@baguiwear.com" className="contact-link">
                <Mail size={20} color="#b8860b" />
                <span>contacto@baguiwear.com</span>
              </a>
              <a href="https://wa.me/34627609175" className="contact-link whatsapp">
                <MessageCircle size={20} />
                <span style={{ fontWeight: '600' }}>WhatsApp 24/7</span>
                <ArrowRight size={16} style={{ marginLeft: 'auto' }} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BaguiwearContactoExclusivo;
