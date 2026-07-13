"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import Image from 'next/image';
import SectionWrapper from '../ui/SectionWrapper';

interface GalleryImage {
  url: string;
  title: string;
  description: string;
  category: string;
}

const Environment: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const galleryImages: GalleryImage[] = [
    {
      url: '/images/recepcao.png',
      title: 'Recepção Climatizada',
      description: 'Lobby moderno e decorado, oferecendo conforto enquanto você aguarda.',
      category: 'Recepção',
    },
    {
      url: '/images/ambiente-corredor.png',
      title: 'Corredor de Acesso',
      description: 'Estrutura acessível para salas de atendimento e consultórios.',
      category: 'Acessibilidade',
    },
    {
      url: '/images/recepcao-frontal.png',
      title: 'Balcão da Recepção',
      description: 'Atendimento presencial focado em agilidade e presteza.',
      category: 'Atendimento',
    },
    {
      url: '/images/fachada.jpg',
      title: 'Fachada Dr. Brasil',
      description: 'Localização central privilegiada em Apuiarés - CE.',
      category: 'Externo',
    },
    {
      url: '/images/recepcao-natal.png',
      title: 'Lobby Integrado',
      description: 'Espaço climatizado planejado para o acolhimento do paciente.',
      category: 'Área Comum',
    },
    {
      url: '/images/fachada-detalhe.png',
      title: 'Rampa de Entrada',
      description: 'Identificação visual marcante e acesso universal para cadeirantes.',
      category: 'Fachada',
    },
  ];

  const handleImageClick = (image: GalleryImage) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCloseLightbox();
    }
  };

  return (
    <SectionWrapper id="environment" bgColor="white" className="bg-mesh-yellow border-b border-gray-100">
      <div className="text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 bg-accent text-accent-dark font-extrabold rounded-full text-xs uppercase tracking-widest mb-4 border border-accent/30 shadow-sm"
        >
          Estrutura Física
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4"
        >
          Ambiente planejado para o seu{' '}
          <span className="text-primary text-shadow-glow">conforto</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          Explore fotos reais da nossa clínica física. Containers retrato específicos para evitar cortes e preservar o enquadramento original vertical das imagens.
        </motion.p>
      </div>

      {/* Masonry-like grid using 3:4 portrait aspect ratio to fit the vertical smartphone photos perfectly */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {galleryImages.map((image, index) => (
          <motion.div
            key={image.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 * index }}
            className="group relative overflow-hidden rounded-[2rem] shadow-md border border-gray-150 cursor-zoom-in aspect-[3/4] bg-gray-50 hover:shadow-xl transition-all duration-300"
            onClick={() => handleImageClick(image)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleImageClick(image);
              }
            }}
          >
            {/* Image container displaying portrait files in aspect-[3/4] without weird clipping */}
            <div className="relative w-full h-full overflow-hidden pointer-events-none">
              <Image
                src={image.url}
                alt={image.title}
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                draggable={false}
              />
            </div>

            {/* Asymmetric overlay on hover with yellow tint */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Hover Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-10">
              <div className="flex items-center gap-2 mb-1.5">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="text-[10px] font-extrabold text-accent uppercase tracking-widest">
                  {image.category}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-0.5">{image.title}</h3>
              <p className="text-xs text-gray-300 leading-normal">{image.description}</p>
            </div>

            {/* Visible badge and zoom indicators */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-accent/20">
              <span className="text-xs font-black text-primary">{image.category}</span>
            </div>

            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-accent/20">
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                <path d="M11 8v6M8 11h6" strokeLinecap="round" />
              </svg>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-gray-950/95 backdrop-blur-sm"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-md w-full" // Constrains width to match portrait photos in lightbox nicely
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={handleCloseLightbox}
                className="absolute -top-12 right-0 p-2 text-white hover:text-accent transition-colors duration-300 z-10"
                aria-label="Fechar"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Image Frame */}
              <div className="relative bg-white rounded-[2rem] overflow-hidden shadow-2xl">
                <div className="p-1 rounded-[2rem] bg-gradient-to-br from-primary to-accent">
                  <div className="relative w-full aspect-[3/4] bg-gray-900 rounded-[1.8rem] overflow-hidden">
                    <Image
                      src={selectedImage.url}
                      alt={selectedImage.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 450px"
                      className="object-contain"
                      draggable={false}
                    />
                  </div>
                </div>

                {/* Bottom details card */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent p-6 md:p-8 rounded-b-[2rem]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span className="text-xs font-black text-accent uppercase tracking-widest">
                      {selectedImage.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-0.5">
                    {selectedImage.title}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {selectedImage.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
};

export default Environment;
