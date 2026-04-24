// CookieBanner.jsx
import React, { useState, useEffect } from 'react';
import { X, Cookie, Shield, Info } from 'lucide-react';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true, // Siempre true, no se puede desactivar
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    // Comprobar si el usuario ya ha aceptado las cookies
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      // Mostrar el banner después de 1 segundo
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    const consent = {
      necessary: true,
      analytics: true,
      marketing: true,
      acceptedAt: new Date().toISOString()
    };
    localStorage.setItem('cookieConsent', JSON.stringify(consent));
    setIsVisible(false);
  };

  const acceptSelected = () => {
    const consent = {
      ...preferences,
      acceptedAt: new Date().toISOString()
    };
    localStorage.setItem('cookieConsent', JSON.stringify(consent));
    setIsVisible(false);
    setShowPreferences(false);
  };

  const rejectAll = () => {
    const consent = {
      necessary: true,
      analytics: false,
      marketing: false,
      acceptedAt: new Date().toISOString()
    };
    localStorage.setItem('cookieConsent', JSON.stringify(consent));
    setIsVisible(false);
    setShowPreferences(false);
  };

  const togglePreference = (key) => {
    if (key === 'necessary') return; // No se puede cambiar necessary
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (!isVisible) return null;

  const styles = `
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(100%);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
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

    .cookie-banner-overlay {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 9999;
      animation: slideUp 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .cookie-banner {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-top: 1px solid rgba(184, 134, 11, 0.2);
      box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.1);
      padding: 1.5rem;
    }

    .cookie-modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(5px);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.3s ease;
    }

    .cookie-modal {
      background: white;
      border-radius: 2rem;
      padding: 2rem;
      max-width: 500px;
      width: 90%;
      max-height: 80vh;
      overflow-y: auto;
      animation: scaleIn 0.3s ease;
      box-shadow: 0 30px 40px -20px rgba(0, 0, 0, 0.3);
    }

    .cookie-option {
      border: 1px solid rgba(184, 134, 11, 0.2);
      border-radius: 1rem;
      padding: 1rem;
      transition: all 0.3s ease;
    }

    .cookie-option:hover {
      border-color: #b8860b;
      background: rgba(184, 134, 11, 0.02);
    }

    .cookie-option.disabled {
      opacity: 0.7;
      background: rgba(0, 0, 0, 0.02);
    }

    .switch {
      position: relative;
      display: inline-block;
      width: 50px;
      height: 26px;
    }

    .switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }

    .slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #ccc;
      transition: .3s;
      border-radius: 34px;
    }

    .slider:before {
      position: absolute;
      content: "";
      height: 20px;
      width: 20px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: .3s;
      border-radius: 50%;
    }

    input:checked + .slider {
      background: linear-gradient(135deg, #b8860b, #daa520);
    }

    input:checked + .slider:before {
      transform: translateX(24px);
    }

    input:disabled + .slider {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .cookie-button {
      padding: 0.8rem 1.8rem;
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 500;
      transition: all 0.3s ease;
      cursor: pointer;
      border: none;
    }

    .cookie-button.primary {
      background: linear-gradient(135deg, #b8860b, #daa520);
      color: white;
    }

    .cookie-button.primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(184, 134, 11, 0.3);
    }

    .cookie-button.secondary {
      background: transparent;
      border: 1px solid rgba(184, 134, 11, 0.3);
      color: #4a4a4a;
    }

    .cookie-button.secondary:hover {
      border-color: #b8860b;
      background: rgba(184, 134, 11, 0.05);
    }

    .cookie-button.text {
      background: transparent;
      color: #b8860b;
      text-decoration: underline;
    }

    .cookie-button.text:hover {
      color: #daa520;
    }

    .close-button {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(0, 0, 0, 0.05);
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .close-button:hover {
      background: rgba(184, 134, 11, 0.1);
      transform: rotate(90deg);
    }

    @media (max-width: 768px) {
      .cookie-banner-content {
        flex-direction: column;
        text-align: center;
      }
      
      .cookie-banner-actions {
        flex-direction: column;
        width: 100%;
      }
      
      .cookie-button {
        width: 100%;
        text-align: center;
      }
    }
  `;

  return (
    <>
      <style>{styles}</style>

      {/* Banner principal */}
      <div className="cookie-banner-overlay">
        <div className="cookie-banner">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="cookie-banner-content flex items-center justify-between gap-6 flex-wrap md:flex-nowrap">
              
              {/* Icono y texto */}
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-shrink-0">
                  <div className="absolute inset-0 bg-amber-400 rounded-full blur-lg opacity-30 animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-amber-400 to-amber-600 p-3 rounded-full">
                    <Cookie className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="font-serif text-lg text-stone-800 mb-1">
                    🍪 Valoramos tu privacidad
                  </h3>
                  <p className="text-sm text-stone-500">
                    Utilizamos cookies propias y de terceros para mejorar tu experiencia, 
                    analizar el tráfico y personalizar el contenido. Puedes aceptar todas, 
                    rechazar o configurar tus preferencias.
                  </p>
                </div>
              </div>

              {/* Acciones */}
              <div className="cookie-banner-actions flex items-center gap-3 flex-shrink-0">
                <button
                  onClick={rejectAll}
                  className="cookie-button text"
                >
                  Solo necesarias
                </button>
                
                <button
                  onClick={() => setShowPreferences(true)}
                  className="cookie-button secondary"
                >
                  Configurar
                </button>
                
                <button
                  onClick={acceptAll}
                  className="cookie-button primary"
                >
                  Aceptar todas
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de preferencias */}
      {showPreferences && (
        <div className="cookie-modal-overlay" onClick={() => setShowPreferences(false)}>
          <div className="cookie-modal" onClick={(e) => e.stopPropagation()}>
            
            {/* Header del modal */}
            <div className="relative mb-6">
              <button
                onClick={() => setShowPreferences(false)}
                className="close-button"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4 text-stone-500" />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-xl">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h2 className="font-serif text-2xl text-stone-800">
                  Preferencias de cookies
                </h2>
              </div>
              <p className="text-sm text-stone-500 mt-2">
                Personaliza qué cookies aceptas. Las cookies necesarias son esenciales 
                para el funcionamiento de la web y no pueden desactivarse.
              </p>
            </div>

            {/* Opciones de cookies */}
            <div className="space-y-4 mb-8">
              {/* Necesarias (siempre activas) */}
              <div className="cookie-option disabled">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded-lg">
                      <Shield className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-stone-800">Cookies necesarias</h4>
                      <p className="text-xs text-stone-500">Siempre activas</p>
                    </div>
                  </div>
                  <div className="switch">
                    <input 
                      type="checkbox" 
                      checked={preferences.necessary}
                      disabled
                      onChange={() => {}}
                    />
                    <span className="slider"></span>
                  </div>
                </div>
                <p className="text-xs text-stone-400 mt-2 pl-12">
                  Permiten la navegación básica y el funcionamiento de la web.
                </p>
              </div>

              {/* Analíticas */}
              <div className="cookie-option">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-sky-100 p-2 rounded-lg">
                      <Info className="w-4 h-4 text-sky-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-stone-800">Cookies analíticas</h4>
                      <p className="text-xs text-stone-500">Mejoran nuestra web</p>
                    </div>
                  </div>
                  <div className="switch">
                    <input 
                      type="checkbox" 
                      checked={preferences.analytics}
                      onChange={() => togglePreference('analytics')}
                    />
                    <span className="slider"></span>
                  </div>
                </div>
                <p className="text-xs text-stone-400 mt-2 pl-12">
                  Nos ayudan a entender cómo interactúas con la web para mejorarla.
                </p>
              </div>

              {/* Marketing */}
              <div className="cookie-option">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-100 p-2 rounded-lg">
                      <Cookie className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-stone-800">Cookies de marketing</h4>
                      <p className="text-xs text-stone-500">Publicidad personalizada</p>
                    </div>
                  </div>
                  <div className="switch">
                    <input 
                      type="checkbox" 
                      checked={preferences.marketing}
                      onChange={() => togglePreference('marketing')}
                    />
                    <span className="slider"></span>
                  </div>
                </div>
                <p className="text-xs text-stone-400 mt-2 pl-12">
                  Permiten mostrarte contenido relevante y ofertas personalizadas.
                </p>
              </div>
            </div>

            {/* Acciones del modal */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={rejectAll}
                className="cookie-button text"
              >
                Rechazar todas
              </button>
              <button
                onClick={acceptSelected}
                className="cookie-button primary"
              >
                Guardar preferencias
              </button>
            </div>

            <p className="text-xs text-stone-400 text-center mt-4">
              Puedes cambiar tus preferencias en cualquier momento desde nuestra 
              <button className="text-amber-600 hover:text-amber-700 ml-1 underline">
                política de cookies
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieBanner;