import React, { useState } from 'react';
import {
  Shield,
  Truck,
  CreditCard,
  MessageCircle,
  CheckCircle,
  Package,
  Globe,
  PenTool,
  Ruler,
  Heart,
  Star,
  ChevronRight,
  Sparkles,
  Award,
  Gem,
  Leaf,
  Phone,
  Mail,
  MapPin,
  Clock,
  RefreshCw,
  X,
  ArrowRight,
  Zap,
  Wind,
  Droplets,
  Thermometer,
  Scissors,
  Layers
} from 'lucide-react';

const BaguiExperience = () => {
  const [activeSection, setActiveSection] = useState('materiales');
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@200;300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background: #ffffff;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .bagui-experience-full {
      min-height: 100vh;
      width: 100%;
      background: linear-gradient(135deg, #ffffff 0%, #fcfaf8 100%);
      font-family: 'Inter', sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }

    .bagui-container {
      max-width: 1400px;
      width: 100%;
      margin: 0 auto;
    }

    /* Header Styles */
    .bagui-header {
      text-align: center;
      margin-bottom: 4rem;
      position: relative;
    }

    .bagui-header::after {
      content: '';
      position: absolute;
      bottom: -1.5rem;
      left: 50%;
      transform: translateX(-50%);
      width: 60px;
      height: 1px;
      background: linear-gradient(90deg, transparent, #b8860b, transparent);
    }

    .bagui-brand {
      font-family: 'Cormorant Garamond', serif;
      font-size: 4rem;
      font-weight: 300;
      color: #1a1a1a;
      letter-spacing: -0.02em;
      margin-bottom: 0.75rem;
      line-height: 1;
    }

    .bagui-brand span {
      color: #b8860b;
      font-weight: 500;
      font-size: 4.5rem;
      margin: 0 0.5rem;
    }

    .bagui-slogan {
      font-size: 0.8rem;
      font-weight: 300;
      color: #999;
      letter-spacing: 0.4em;
      text-transform: uppercase;
      margin-top: 0.5rem;
      opacity: 0.8;
    }

    /* Navigation */
    .section-nav {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-bottom: 4rem;
      flex-wrap: wrap;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(10px);
      padding: 0.5rem;
      border-radius: 60px;
      border: 1px solid rgba(184, 134, 11, 0.1);
      max-width: fit-content;
      margin-left: auto;
      margin-right: auto;
      box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.05);
    }

    .nav-item {
      padding: 0.8rem 2rem;
      font-size: 0.85rem;
      font-weight: 400;
      color: #666;
      background: transparent;
      border: none;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      border-radius: 40px;
      font-family: 'Inter', sans-serif;
      font-weight: 400;
    }

    .nav-item:hover {
      color: #b8860b;
      background: rgba(184, 134, 11, 0.05);
    }

    .nav-item.active {
      color: #b8860b;
      background: rgba(184, 134, 11, 0.1);
      font-weight: 500;
    }

    /* Main Grid */
    .main-grid {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      gap: 2rem;
      margin-bottom: 3rem;
    }

    @media (max-width: 968px) {
      .main-grid {
        grid-template-columns: 1fr;
      }
    }

    /* Info Panel */
    .info-panel {
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(184, 134, 11, 0.1);
      border-radius: 32px;
      padding: 2.5rem;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.05);
    }

    .info-panel:hover {
      border-color: rgba(184, 134, 11, 0.3);
      box-shadow: 0 30px 50px -20px rgba(184, 134, 11, 0.15);
    }

    .panel-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 2.2rem;
      font-weight: 300;
      margin-bottom: 1.5rem;
      color: #1a1a1a;
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .panel-title svg {
      color: #b8860b;
      stroke-width: 1.5;
      width: 32px;
      height: 32px;
    }

    .panel-description {
      color: #4a4a4a;
      font-size: 1rem;
      line-height: 1.7;
      margin-bottom: 2rem;
      font-weight: 300;
      font-family: 'Inter', sans-serif;
    }

    /* Material Tags */
    .material-cloud {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 2rem;
    }

    .material-tag {
      padding: 0.6rem 1.2rem;
      background: linear-gradient(135deg, #faf7f5, #f5f0eb);
      border: 1px solid #e8ddd2;
      border-radius: 40px;
      font-size: 0.85rem;
      color: #4a4a4a;
      transition: all 0.3s ease;
      cursor: default;
      font-family: 'Inter', sans-serif;
      font-weight: 400;
    }

    .material-tag:hover {
      border-color: #b8860b;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(184, 134, 11, 0.1);
    }

    /* Composition Card */
    .composition-card {
      background: linear-gradient(135deg, #ffffff, #faf7f5);
      border-radius: 24px;
      padding: 2rem;
      margin-top: 2rem;
      border: 1px solid rgba(184, 134, 11, 0.1);
    }

    .composition-card h4 {
      font-size: 1.2rem;
      font-weight: 400;
      margin-bottom: 1.5rem;
      color: #1a1a1a;
      font-family: 'Cormorant Garamond', serif;
    }

    .composition-bar {
      display: flex;
      height: 8px;
      border-radius: 4px;
      overflow: hidden;
      margin: 1.5rem 0;
    }

    .nylon-bar {
      flex: 78;
      background: linear-gradient(90deg, #b8860b, #daa520);
    }

    .spandex-bar {
      flex: 22;
      background: linear-gradient(90deg, #e8ddd2, #d4c5b5);
    }

    .composition-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.9rem;
      color: #4a4a4a;
      font-family: 'Inter', sans-serif;
    }

    .composition-labels strong {
      font-weight: 600;
      color: #1a1a1a;
    }

    /* Size Grid */
    .size-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin: 2rem 0;
    }

    .size-card {
      background: linear-gradient(135deg, #ffffff, #faf7f5);
      border: 1px solid #e8ddd2;
      border-radius: 20px;
      padding: 1.5rem;
      text-align: center;
      transition: all 0.3s ease;
    }

    .size-card:hover {
      border-color: #b8860b;
      transform: translateY(-4px);
    }

    .size-relation {
      font-size: 2rem;
      color: #b8860b;
      font-family: 'Cormorant Garamond', serif;
      margin-bottom: 0.75rem;
      font-weight: 500;
    }

    .size-description {
      font-size: 0.85rem;
      color: #4a4a4a;
      line-height: 1.5;
      font-family: 'Inter', sans-serif;
    }

    /* Shipping List */
    .shipping-list {
      margin: 1.5rem 0;
    }

    .shipping-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.25rem 0;
      border-bottom: 1px solid rgba(184, 134, 11, 0.1);
    }

    .shipping-item:last-child {
      border-bottom: none;
    }

    .zone-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .zone-name {
      font-weight: 500;
      color: #1a1a1a;
      font-size: 0.95rem;
    }

    .zone-badge {
      padding: 0.3rem 0.8rem;
      background: #f0f0f0;
      border-radius: 20px;
      font-size: 0.7rem;
      color: #4a4a4a;
      font-weight: 400;
    }

    .price-info {
      text-align: right;
    }

    .price {
      font-size: 1.1rem;
      font-weight: 500;
      color: #1a1a1a;
    }

    .free-badge {
      display: inline-block;
      margin-left: 0.5rem;
      padding: 0.2rem 0.6rem;
      background: rgba(184, 134, 11, 0.1);
      color: #b8860b;
      border-radius: 20px;
      font-size: 0.7rem;
      font-weight: 500;
    }

    /* Visual Panel */
    .visual-panel {
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(184, 134, 11, 0.1);
      border-radius: 32px;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    /* Community Card */
    .community-card {
      background: linear-gradient(135deg, rgba(184, 134, 11, 0.05), rgba(218, 165, 32, 0.05));
      border: 1px solid rgba(184, 134, 11, 0.2);
      border-radius: 24px;
      padding: 2rem;
      text-align: center;
    }

    .heart-icon {
      width: 48px;
      height: 48px;
      margin: 0 auto 1rem;
      color: #b8860b;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    .community-card h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.6rem;
      font-weight: 300;
      margin-bottom: 0.75rem;
      color: #1a1a1a;
    }

    .community-card p {
      color: #4a4a4a;
      font-size: 0.9rem;
      margin-bottom: 1.5rem;
      line-height: 1.6;
    }

    /* Visual Element */
    .visual-element {
      background: linear-gradient(135deg, #ffffff, #faf7f5);
      border: 1px solid rgba(184, 134, 11, 0.1);
      border-radius: 24px;
      padding: 2rem;
      text-align: center;
    }

    /* Composition Visual */
    .composition-visual {
      position: relative;
      width: 160px;
      height: 160px;
      margin: 0 auto 2rem;
    }

    .circle-chart {
      transform: rotate(-90deg);
      width: 100%;
      height: 100%;
    }

    .circle-bg {
      stroke: #e8ddd2;
      stroke-width: 8;
      fill: none;
    }

    .circle-progress {
      stroke: #b8860b;
      stroke-width: 8;
      fill: none;
      stroke-linecap: round;
      animation: progress 1.5s ease-out forwards;
    }

    @keyframes progress {
      from { stroke-dasharray: 0 100; }
      to { stroke-dasharray: 78 100; }
    }

    .percentage-label {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 2rem;
      font-family: 'Cormorant Garamond', serif;
      color: #b8860b;
      font-weight: 500;
    }

    .visual-element p {
      color: #4a4a4a;
      font-size: 0.95rem;
      font-family: 'Inter', sans-serif;
    }

    /* Feature Grid */
    .feature-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin-top: 0.5rem;
    }

    .feature-box {
      background: white;
      border: 1px solid #f0f0f0;
      border-radius: 20px;
      padding: 1.25rem;
      text-align: center;
      transition: all 0.3s ease;
    }

    .feature-box:hover {
      border-color: #b8860b;
      transform: translateY(-2px);
    }

    .feature-icon {
      color: #b8860b;
      margin-bottom: 0.5rem;
    }

    .feature-label {
      font-size: 0.7rem;
      color: #4a4a4a;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 400;
    }

    /* WhatsApp Button */
    .whatsapp-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      width: 100%;
      padding: 1.2rem;
      background: linear-gradient(135deg, #25D366, #128C7E);
      color: white;
      border: none;
      border-radius: 40px;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      margin-top: 1rem;
      font-family: 'Inter', sans-serif;
    }

    .whatsapp-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px -5px rgba(37, 211, 102, 0.3);
    }

    /* Badge */
    .badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background: rgba(184, 134, 11, 0.1);
      color: #b8860b;
      border-radius: 40px;
      font-size: 0.7rem;
      font-weight: 500;
      font-family: 'Inter', sans-serif;
    }

    /* Step Indicator */
    .step-indicator {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .step-number {
      width: 32px;
      height: 32px;
      background: #b8860b;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.9rem;
      font-weight: 500;
      flex-shrink: 0;
    }

    .step-text {
      color: #4a4a4a;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    /* Quote Box */
    .quote-box {
      background: #faf7f5;
      border-radius: 20px;
      padding: 1.5rem;
      margin-top: 1.5rem;
    }

    .quote-box p {
      font-size: 0.95rem;
      color: #4a4a4a;
      font-style: italic;
      line-height: 1.7;
    }

    /* Modal */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      padding: 2.5rem;
      border-radius: 32px;
      max-width: 450px;
      width: 90%;
      position: relative;
      animation: modalSlide 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    @keyframes modalSlide {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .modal-close {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      background: none;
      border: none;
      cursor: pointer;
      color: #999;
      transition: color 0.2s ease;
    }

    .modal-close:hover {
      color: #333;
    }

    .modal-content h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.8rem;
      font-weight: 300;
      text-align: center;
      margin-bottom: 1rem;
      color: #1a1a1a;
    }

    .modal-content p {
      color: #4a4a4a;
      text-align: center;
      margin-bottom: 2rem;
      font-size: 0.95rem;
      line-height: 1.6;
    }

    /* Footer */
    .footer-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 3rem;
      padding: 1.5rem 0;
      border-top: 1px solid rgba(184, 134, 11, 0.1);
      font-size: 0.8rem;
      color: #666;
      font-family: 'Inter', sans-serif;
    }

    .cities {
      display: flex;
      gap: 1.5rem;
      align-items: center;
    }

    .dot {
      width: 3px;
      height: 3px;
      background: #ccc;
      border-radius: 50%;
    }

    .contact-icons {
      display: flex;
      gap: 1.5rem;
    }

    .contact-icons svg {
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .contact-icons svg:hover {
      color: #b8860b;
    }
  `;

  return (
    <>
      <style>{styles}</style>
      
      <div className="bagui-experience-full">
        <div className="bagui-container">
          
          {/* Header */}
          <div className="bagui-header">
            <div className="bagui-brand">
              bagui <span>·</span>
            </div>
            <div className="bagui-slogan">
              belleza en cada línea
            </div>
          </div>

          {/* Navigation */}
          <div className="section-nav">
            {['materiales', 'tallas', 'envios', 'pago'].map((section) => (
              <button
                key={section}
                className={`nav-item ${activeSection === section ? 'active' : ''}`}
                onClick={() => setActiveSection(section)}
              >
                {section === 'materiales' && 'Materiales'}
                {section === 'tallas' && 'Tallas'}
                {section === 'envios' && 'Envíos'}
                {section === 'pago' && 'Pago'}
              </button>
            ))}
          </div>

          {/* Main Grid */}
          <div className="main-grid">
            
            {/* Info Panel */}
            <div className="info-panel">
              {/* Materiales */}
              {activeSection === 'materiales' && (
                <>
                  <div className="panel-title">
                    <PenTool /> Materiales Premium
                  </div>
                  <p className="panel-description">
                    Seleccionamos los mejores materiales del mercado para garantizar durabilidad, confort y estilo. Cada fibra está cuidadosamente elegida para ofrecerte la mejor experiencia.
                  </p>
                  
                  <div className="material-cloud">
                    <span className="material-tag">INVISTA CORDURA® Nylon 6,6</span>
                    <span className="material-tag">LYCRA spandex® by Invista</span>
                  </div>

                  <div className="composition-card">
                    <h4>Composición exclusiva</h4>
                    <div className="composition-bar">
                      <div className="nylon-bar"></div>
                      <div className="spandex-bar"></div>
                    </div>
                    <div className="composition-labels">
                      <span><strong>78%</strong> Nylon</span>
                      <span><strong>22%</strong> Spandex</span>
                    </div>
                    <p style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: '#666', fontStyle: 'italic' }}>
                      La composición más eficaz del mercado
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                    <span className="badge">Alta tenacidad</span>
                    <span className="badge">Resistencia superior</span>
                    <span className="badge">Elasticidad perfecta</span>
                  </div>
                </>
              )}

              {/* Tallas */}
              {activeSection === 'tallas' && (
                <>
                  <div className="panel-title">
                    <Ruler /> Tallas Inteligentes
                  </div>
                  <p className="panel-description">
                    Un sistema innovador que simplifica tu elección. Nuestras costuras inteligentes y materiales premium permiten un rango de ajuste único.
                  </p>

                  <div className="size-grid">
                    <div className="size-card">
                      <div className="size-relation">XS → S</div>
                      <div className="size-description">Si eres XS, la S te quedará perfecta</div>
                    </div>
                    <div className="size-card">
                      <div className="size-relation">M ← L</div>
                      <div className="size-description">Si eres L, la M se ajustará idealmente</div>
                    </div>
                  </div>

                  <div className="quote-box">
                    <p>
                      "Diseñado para minimizar devoluciones y maximizar tu comodidad. Cada detalle está pensado para que disfrutes tus prendas sin preocupaciones."
                    </p>
                  </div>
                </>
              )}

              {/* Envíos */}
              {activeSection === 'envios' && (
                <>
                  <div className="panel-title">
                    <Truck /> Envíos
                  </div>
                  
                  <div className="shipping-list">
                    {[
                      { zone: 'Península', time: '24-48h', price: '4,95€', free: '+100€' },
                      { zone: 'Baleares', time: '48-72h', price: '5,95€', free: '+100€' },
                      { zone: 'Canarias', time: '3-5 días', price: '8,95€', free: '+100€' },
                      { zone: 'Europa', time: '3-7 días', price: '12,95€', free: '+150€' }
                    ].map((item, i) => (
                      <div key={i} className="shipping-item">
                        <div className="zone-info">
                          <span className="zone-name">{item.zone}</span>
                          <span className="zone-badge">{item.time}</span>
                        </div>
                        <div className="price-info">
                          <span className="price">{item.price}</span>
                          <span className="free-badge">GRATIS {item.free}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Pago */}
              {activeSection === 'pago' && (
                <>
                  <div className="panel-title">
                    <CreditCard /> Pago Personal
                  </div>
                  <p className="panel-description">
                    Un proceso de compra cercano y seguro, donde recibirás atención personalizada de principio a fin.
                  </p>

                  <div style={{ marginTop: '2rem' }}>
                    {[
                      'Selecciona tu prenda, color y talla',
                      'Agrega tus datos de envío',
                      'Te redirigimos a WhatsApp Business',
                      'Una persona real te guiará en el proceso'
                    ].map((step, i) => (
                      <div key={i} className="step-indicator">
                        <div className="step-number">{i + 1}</div>
                        <span className="step-text">{step}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Visual Panel */}
            <div className="visual-panel">
              
              {/* Comunidad */}
              <div className="community-card">
                <Heart className="heart-icon" />
                <h3>Más que una marca</h3>
                <p>Una comunidad donde cada chica tiene voz y voto</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                  <span className="badge">+10.000 clientas</span>
                  <span className="badge">⭐ 4.9/5</span>
                </div>
              </div>

              {/* Visual Element */}
              <div className="visual-element">
                {activeSection === 'materiales' && (
                  <>
                    <div className="composition-visual">
                      <svg className="circle-chart" viewBox="0 0 36 36">
                        <circle className="circle-bg" cx="18" cy="18" r="16" />
                        <circle 
                          className="circle-progress" 
                          cx="18" 
                          cy="18" 
                          r="16" 
                          strokeDasharray="78 100"
                        />
                      </svg>
                      <div className="percentage-label">78%</div>
                    </div>
                    <p>Nylon de alta tenacidad</p>
                  </>
                )}

                {activeSection === 'tallas' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1.5rem' }}>
                      <div>
                        <div style={{ fontSize: '2.5rem', color: '#b8860b', fontFamily: 'Cormorant Garamond' }}>XS</div>
                        <div style={{ fontSize: '0.8rem', color: '#999' }}>→ S</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '2.5rem', color: '#b8860b', fontFamily: 'Cormorant Garamond' }}>M</div>
                        <div style={{ fontSize: '0.8rem', color: '#999' }}>← L</div>
                      </div>
                    </div>
                    <p>Costuras inteligentes · Ajuste perfecto</p>
                  </>
                )}

                {activeSection === 'envios' && (
                  <>
                    <Package size={48} style={{ color: '#b8860b', marginBottom: '1rem' }} />
                    <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#1a1a1a' }}>Envío rápido</p>
                    <p style={{ color: '#666' }}>24-48h en península</p>
                  </>
                )}

                {activeSection === 'pago' && (
                  <>
                    <MessageCircle size={48} style={{ color: '#25D366', marginBottom: '1rem' }} />
                    <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#1a1a1a' }}>Compra directa</p>
                    <p style={{ color: '#666', marginBottom: '1rem' }}>Por WhatsApp Business</p>
                    <button 
                      className="whatsapp-button"
                      onClick={() => setShowWhatsAppModal(true)}
                    >
                      <MessageCircle size={20} />
                      Iniciar compra
                    </button>
                  </>
                )}
              </div>

              {/* Features */}
              <div className="feature-grid">
                <div className="feature-box">
                  <Shield size={20} className="feature-icon" />
                  <div className="feature-label">Pago seguro</div>
                </div>
                <div className="feature-box">
                  <Truck size={20} className="feature-icon" />
                  <div className="feature-label">Envío gratis</div>
                </div>
                <div className="feature-box">
                  <RefreshCw size={20} className="feature-icon" />
                  <div className="feature-label">30 días</div>
                </div>
                <div className="feature-box">
                  <MessageCircle size={20} className="feature-icon" />
                  <div className="feature-label">Atención real</div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="footer-bar">
            <div className="cities">
              <span>Madrid</span>
              <span className="dot"></span>
              <span>Barcelona</span>
              <span className="dot"></span>
              <span>París</span>
            </div>
            <div className="contact-icons">
              <Mail size={16} />
              <Phone size={16} />
              <MapPin size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showWhatsAppModal && (
        <div className="modal-overlay" onClick={() => setShowWhatsAppModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowWhatsAppModal(false)}>
              <X size={20} />
            </button>
            <MessageCircle size={48} style={{ color: '#25D366', margin: '0 auto 1.5rem', display: 'block' }} />
            <h3>Compra personalizada</h3>
            <p>
              Serás redirigido a nuestro WhatsApp Business donde una persona real te atenderá personalmente.
            </p>
            <a 
              href="https://wa.me/607083882?text=Hola%20Bagui,%20me%20interesa%20comprar" 
              className="whatsapp-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} />
              Continuar a WhatsApp
            </a>
            <p style={{ fontSize: '0.7rem', color: '#ccc', textAlign: 'center', marginTop: '1rem' }}>
              Te guiaremos con el pago y envío
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default BaguiExperience;