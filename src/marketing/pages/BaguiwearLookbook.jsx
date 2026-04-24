import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Camera,
  Instagram,
  Facebook,
  Grid,
  LayoutGrid
} from 'lucide-react';

const BaguiwearLookbook = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);

  // Solo 4 imágenes desde public/imagenes/
  const lookbookData = [
    {
      id: 1,
      src: '/imagenes/conjuntoazul1.jpeg',
      title: 'Elegancia Natural',
      category: 'conjunto'
    },
    {
      id: 2,
      src: '/imagenes/conjuntoblanco2.jpeg',
      title: 'Brisa Fresca',
      category: 'conjunto'
    },
    {
      id: 3,
      src: '/imagenes/conjuntonegro3.jpeg',
      title: 'Fluidez',
      category: 'conjunto'
    },
    {
      id: 4,
      src: '/imagenes/calcetines.jpeg',
      title: 'Esencia',
      category: 'calcetines'
    }
  ];

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  const handleImageClick = (index) => {
    setCurrentIndex(index);
    setSelectedImage(lookbookData[index]);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : lookbookData.length - 1;
    setCurrentIndex(newIndex);
    setSelectedImage(lookbookData[newIndex]);
  };

  const handleNext = () => {
    const newIndex = currentIndex < lookbookData.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    setSelectedImage(lookbookData[newIndex]);
  };

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600;700&family=Montserrat:wght@200;300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .lookbook-container {
      font-family: 'Montserrat', sans-serif;
      background: linear-gradient(135deg, #ffffff 0%, #faf7f5 100%);
      min-height: 100vh;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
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

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .lookbook-grid {
      display: grid;
      gap: 1.5rem;
      animation: fadeInUp 1s ease-out;
    }

    .lookbook-grid.grid {
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    }

    .lookbook-card {
      position: relative;
      overflow: hidden;
      border-radius: 1.5rem;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      animation: scaleIn 0.6s ease-out forwards;
      opacity: 0;
      box-shadow: 0 10px 30px -15px rgba(0,0,0,0.2);
      aspect-ratio: 3 / 4;
    }

    .lookbook-card:nth-child(1) { animation-delay: 0.1s; }
    .lookbook-card:nth-child(2) { animation-delay: 0.2s; }
    .lookbook-card:nth-child(3) { animation-delay: 0.3s; }
    .lookbook-card:nth-child(4) { animation-delay: 0.4s; }

    .lookbook-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 30px 40px -20px rgba(184, 134, 11, 0.4);
    }

    .lookbook-card:hover .lookbook-image {
      transform: scale(1.05);
    }

    .lookbook-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }

    .card-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, 
        rgba(0,0,0,0.7) 0%,
        rgba(0,0,0,0.2) 50%,
        transparent 100%
      );
      opacity: 0;
      transition: opacity 0.4s ease;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 1.5rem;
    }

    .lookbook-card:hover .card-overlay {
      opacity: 1;
    }

    .lightbox {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.98);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.3s ease;
      backdrop-filter: blur(10px);
    }

    .lightbox-content {
      position: relative;
      max-width: 90vw;
      max-height: 90vh;
      animation: scaleIn 0.3s ease;
    }

    .lightbox-image {
      max-width: 100%;
      max-height: 90vh;
      object-fit: contain;
      border-radius: 1rem;
      box-shadow: 0 30px 60px -20px rgba(0,0,0,0.5);
    }

    .lightbox-title {
      position: absolute;
      bottom: 2rem;
      left: 2rem;
      right: 2rem;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 1rem;
      padding: 1rem 1.5rem;
      color: white;
    }

    .category-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(0,0,0,0.6);
      backdrop-filter: blur(5px);
      padding: 0.3rem 1rem;
      border-radius: 2rem;
      font-size: 0.7rem;
      font-weight: 500;
      color: white;
      text-transform: capitalize;
      z-index: 2;
    }

    @media (max-width: 768px) {
      .lookbook-grid.grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      }
      
      .lightbox-title {
        left: 1rem;
        right: 1rem;
        bottom: 1rem;
        padding: 0.75rem 1rem;
      }
      
      .lightbox-title h3 {
        font-size: 1rem;
      }
    }

    .scrollbar-hide::-webkit-scrollbar {
      display: none;
    }
    
    .scrollbar-hide {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `;

  if (loading) {
    return (
      <div className="lookbook-container min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-stone-400 text-sm">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lookbook-container">
      <style>{styles}</style>

      {/* Hero Section Simple */}
      <section className="relative h-[40vh] min-h-[300px] bg-gradient-to-r from-amber-800 to-stone-800 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="/imagenes/hero-lookbook.jpg"
            alt="Baguiwear Lookbook"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
          <div className="max-w-2xl">
            <div className="flex justify-center mb-4 animate-float">
              <Camera className="w-12 h-12 text-amber-400" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl mb-2">Lookbook</h1>
            <p className="text-white/70 text-sm max-w-xl mx-auto">
              Descubre nuestra esencia a través de imágenes
            </p>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <ChevronDown className="w-5 h-5 text-white animate-bounce" />
        </div>
      </section>

      {/* Grid de imágenes */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-end mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid' 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-stone-100 text-stone-500 hover:bg-amber-100'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('featured')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'featured' 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-stone-100 text-stone-500 hover:bg-amber-100'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className={`lookbook-grid ${viewMode}`}>
          {lookbookData.map((image, index) => (
            <div
              key={image.id}
              className="lookbook-card group"
              onClick={() => handleImageClick(index)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="lookbook-image"
                loading="lazy"
              />
              <div className="category-badge">
                {image.category}
              </div>
              <div className="card-overlay">
                <h3 className="text-white text-xl font-serif">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && selectedImage && (
        <div className="lightbox" onClick={() => setLightboxOpen(false)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="lightbox-image"
            />
            
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>

            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-all"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            <div className="lightbox-title">
              <h3 className="font-serif text-lg text-white">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}

      {/* Footer simple */}
      <div className="bg-white border-t border-stone-100 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-stone-400">
              © 2024 Baguiwear Lookbook
            </p>
            
            <div className="flex gap-4">
              <a href="#" className="text-stone-400 hover:text-amber-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="text-stone-400 hover:text-amber-500 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BaguiwearLookbook;