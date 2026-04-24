// HeroBanner.jsx
import React, { useState, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight, ShoppingBag } from 'lucide-react';

const HeroBanner = memo(() => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  // Ruta de tu imagen - ¡AJUSTA ESTA RUTA!
  const imageUrl = "/imagenes/portada.jpeg";

  useEffect(() => {
    if (imageLoaded) {
      setTimeout(() => setShowContent(true), 300);
    }
  }, [imageLoaded]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  const styles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600&display=swap');

    .hero-container {
      position: relative;
      width: 100%;
      height: 100vh;
      overflow: hidden;
      background: #000;
    }

    /* Imagen de fondo */
    .hero-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 0;
      opacity: 0;
      transition: opacity 1s ease;
      filter: brightness(0.7);
      transform: scale(1.1);
    }

    .hero-image.loaded {
      opacity: 1;
      transform: scale(1);
      transition: transform 6s ease, opacity 1s ease;
    }

    /* Overlay para legibilidad */
    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0.3) 0%,
        rgba(0, 0, 0, 0.6) 100%
      );
      z-index: 1;
    }

    /* Contenido */
    .hero-content {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      color: #ffffff;
      padding: 0 20px;
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.8s ease, transform 0.8s ease;
    }

    .hero-content.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* Marca */
    .hero-brand {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2.2rem, 8vw, 3.5rem);
      font-weight: 500;
      letter-spacing: 8px;
      text-transform: uppercase;
      margin-bottom: 1rem;
      color: #ffffff;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    }

    .hero-brand span {
      color: #ffffff;
      font-weight: 600;
      border-bottom: 2px solid rgba(255, 255, 255, 0.5);
      padding-bottom: 2px;
    }

    /* Subtítulo */
    .hero-subtitle {
      font-family: 'Montserrat', sans-serif;
      font-size: clamp(1.1rem, 4vw, 1.3rem);
      font-weight: 400;
      letter-spacing: 4px;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
      color: #ffffff;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
    }

    /* Línea decorativa */
    .hero-line {
      width: 80px;
      height: 2px;
      background: #ffffff;
      margin: 1.5rem auto;
      box-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
    }

    /* Descripción - FORZADO A BLANCO */
    .hero-description {
      max-width: 600px;
      margin: 0 auto 2.5rem;
      font-family: 'Montserrat', sans-serif;
      font-size: clamp(0.95rem, 2.5vw, 1.1rem);
      font-weight: 400;
      line-height: 1.8;
      color: #ffffff !important; /* BLANCO FORZADO */
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
    }

    /* Botones */
    .hero-buttons {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
      justify-content: center;
    }

    .hero-button {
      padding: 1rem 2.5rem;
      font-family: 'Montserrat', sans-serif;
      font-size: 0.9rem;
      font-weight: 500;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #ffffff;
      background: rgba(0, 0, 0, 0.3);
      border: 2px solid rgba(255, 255, 255, 0.5);
      border-radius: 50px;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-width: 200px;
      backdrop-filter: blur(5px);
      text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
    }

    .hero-button.primary {
      background: rgba(0, 0, 0, 0.4);
      border-color: #ffffff;
    }

    .hero-button:hover {
      border-color: #ffffff;
      transform: translateY(-2px);
      box-shadow: 0 5px 20px rgba(255, 255, 255, 0.2);
      background: rgba(0, 0, 0, 0.5);
    }

    .hero-button svg {
      color: #ffffff;
    }

    /* Scroll indicator */
    .hero-scroll {
      position: absolute;
      bottom: 40px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 3;
      color: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      opacity: 0.8;
      cursor: pointer;
      transition: opacity 0.3s ease;
      animation: bounce 2s infinite;
      text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
    }

    .hero-scroll:hover {
      opacity: 1;
    }

    .hero-scroll span {
      font-family: 'Montserrat', sans-serif;
      font-size: 0.8rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #ffffff;
    }

    @keyframes bounce {
      0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
      40% { transform: translateX(-50%) translateY(-10px); }
      60% { transform: translateX(-50%) translateY(-5px); }
    }

    /* Loading state */
    .hero-loading {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #000;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.5s ease;
    }

    .hero-loading.hidden {
      opacity: 0;
      pointer-events: none;
    }

    .hero-loader {
      width: 50px;
      height: 50px;
      border: 3px solid rgba(255, 255, 255, 0.2);
      border-top-color: #ffffff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* ===== MEDIA QUERIES PARA MÓVILES ===== */
    
    @media (max-width: 768px) {
      .hero-image {
        object-fit: cover;
        filter: brightness(0.6);
      }
      
      .hero-overlay {
        background: linear-gradient(
          to bottom,
          rgba(0, 0, 0, 0.4) 0%,
          rgba(0, 0, 0, 0.8) 100%
        );
      }
      
      .hero-brand {
        letter-spacing: 4px;
        font-size: 2rem;
        text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.8);
      }
      
      .hero-subtitle {
        letter-spacing: 2px;
        font-size: 1rem;
        text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.8);
      }
      
      /* Descripción en móvil - FORZADO A BLANCO */
      .hero-description {
        font-size: 0.9rem;
        padding: 0 15px;
        color: #ffffff !important; /* BLANCO FORZADO */
        text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.8);
      }
      
      .hero-buttons {
        gap: 1rem;
        flex-direction: column;
        width: 100%;
        max-width: 280px;
      }
      
      .hero-button {
        width: 100%;
        min-width: auto;
        padding: 0.9rem 1.5rem;
        background: rgba(0, 0, 0, 0.5);
        border-width: 1.5px;
      }
      
      .hero-line {
        width: 60px;
        height: 2px;
        margin: 1rem auto;
      }
      
      .hero-scroll {
        bottom: 20px;
      }
    }

    @media (max-width: 480px) {
      .hero-brand {
        font-size: 1.8rem;
        letter-spacing: 3px;
      }
      
      .hero-subtitle {
        font-size: 0.9rem;
        letter-spacing: 2px;
        margin-bottom: 1rem;
      }
      
      .hero-description {
        font-size: 0.85rem;
        line-height: 1.6;
        margin-bottom: 2rem;
        color: #ffffff !important; /* BLANCO FORZADO */
      }
      
      .hero-line {
        width: 50px;
        margin: 0.8rem auto;
      }
      
      .hero-button {
        padding: 0.8rem 1.2rem;
        font-size: 0.8rem;
      }
    }

    @media (max-width: 360px) {
      .hero-brand {
        font-size: 1.5rem;
        letter-spacing: 2px;
      }
      
      .hero-subtitle {
        font-size: 0.8rem;
      }
      
      .hero-description {
        font-size: 0.8rem;
        color: #ffffff !important; /* BLANCO FORZADO */
      }
    }
  `;

  return (
    <>
      <style>{styles}</style>
      
      <div className="hero-container">
        
        {/* Loading state */}
        <div className={`hero-loading ${imageLoaded ? 'hidden' : ''}`}>
          <div className="hero-loader"></div>
        </div>

        {/* Imagen de fondo */}
        <img
          src={imageUrl}
          alt="BAGUI - Moda femenina"
          className={`hero-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={handleImageLoad}
          onError={(e) => {
            console.error('Error cargando imagen:', imageUrl);
            e.target.style.display = 'none';
            setImageLoaded(true);
          }}
        />

        {/* Overlay */}
        <div className="hero-overlay"></div>

        {/* Contenido */}
        <div className={`hero-content ${showContent ? 'visible' : ''}`}>
          <h1 className="hero-brand">
            BAG<span>UI</span>
          </h1>
          
          <div className="hero-subtitle">
            Belleza en cada línea
          </div>

          <div className="hero-line"></div>

          <p className="hero-description">
            Descubre una nueva dimensión de la elegancia femenina. 
            Diseños exclusivos que realzan tu silueta con sofisticación 
            y estilo atemporal.
          </p>

          <div className="hero-buttons">
            <Link to="/tienda" className="hero-button primary">
              <ShoppingBag size={18} />
              Explorar colección
            </Link>
            <Link to="/sobrenosotros" className="hero-button">
              Conócenos
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll" onClick={scrollToContent}>
          <span>Descubrir</span>
          <ChevronDown size={20} />
        </div>
      </div>
    </>
  );
});

export default HeroBanner;