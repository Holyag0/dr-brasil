"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Stethoscope, Heart, Users, Star } from 'lucide-react';
import Image from 'next/image';
import Button from '../ui/Button';
import CanvasAnimation from '../ui/CanvasAnimation';

const Hero: React.FC = () => {
  const whatsappNumber = '5585991390194';

  const openWhatsApp = () => {
    const message = encodeURIComponent('Olá! Gostaria de agendar uma consulta na clínica Dr. Brasil.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  const scrollToSpecialties = () => {
    const element = document.getElementById('specialties');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  const features = [
    {
      icon: <Stethoscope className="w-6 h-6 text-primary" />,
      title: 'Médico & Odonto',
      description: 'Estrutura completa e integrada',
    },
    {
      icon: <Heart className="w-6 h-6 text-accent-dark" />,
      title: 'Contato Humano',
      description: 'Atendimento próximo de verdade',
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: 'Equipe de Ponta',
      description: 'Médicos e dentistas qualificados',
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-mesh-light pt-20 overflow-hidden"
    >
      {/* Background Elaborate Canvas Animation */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <CanvasAnimation />
      </div>

      {/* Decorative colored lights */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8 lg:col-span-7"
          >
            {/* Badge featuring the brand's yellow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-accent/20 text-gray-900 px-4.5 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-accent/40 shadow-sm"
            >
              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-ping" />
              Clínica Médica e Odontológica
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-none tracking-tight"
            >
              Sua saúde e seu <br />
              <span className="text-primary text-shadow-glow">sorriso</span> em <br />
              <span className="text-accent-dark text-shadow-yellow underline decoration-primary decoration-4 underline-offset-8">primeiro lugar</span>.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl text-secondary max-w-xl leading-relaxed"
            >
              Cuidado humanizado, equipe multidisciplinar e estrutura moderna no centro de Apuiarés - CE.
            </motion.p>

            {/* CTA Buttons with Yellow and Green styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button onClick={openWhatsApp} variant="primary" className="gap-2 bg-accent hover:bg-accent-dark text-gray-900 font-extrabold border-2 border-accent-dark shadow-md hover:shadow-lg" size="lg">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Agendar Consulta pelo WhatsApp
              </Button>
              
              <Button
                onClick={scrollToSpecialties}
                variant="outline"
                size="lg"
                className="gap-2 border-primary text-primary hover:bg-primary hover:text-white"
              >
                Nossos Serviços
                <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>

            {/* Features Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-200"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-md border border-gray-100">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-sm mb-0.5">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-secondary leading-tight">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Storefront Portrait Image (Uncropped Layout) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative flex items-center justify-center mt-8 lg:mt-0"
          >
            <div className="relative w-full max-w-[340px]">
              
              {/* Floating cards for premium aesthetic */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -left-10 top-20 bg-white/95 backdrop-blur-sm p-4.5 rounded-2xl shadow-xl z-20 border border-accent/30"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Star className="w-5 h-5 text-accent-dark fill-current" />
                  </div>
                  <div>
                    <p className="text-[9px] font-extrabold text-secondary-light uppercase tracking-widest leading-none mb-0.5">Avaliação</p>
                    <p className="text-base font-black text-gray-900 leading-tight">Excelente</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
                className="absolute -right-8 bottom-16 bg-white/95 backdrop-blur-sm p-4.5 rounded-2xl shadow-xl z-20 border border-primary/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-primary fill-current" />
                  </div>
                  <div>
                    <p className="text-[9px] font-extrabold text-secondary-light uppercase tracking-widest leading-none mb-0.5">Atendimento</p>
                    <p className="text-base font-black text-gray-900 leading-tight">Humanizado</p>
                  </div>
                </div>
              </motion.div>

              {/* Main image container - styled to preserve the portrait orientation of the real facade photo */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl border-4 border-accent bg-gray-50 flex items-center justify-center"
              >
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src="/images/fachada.jpg"
                    alt="Fachada Clínica Dr. Brasil em Apuiarés"
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    className="object-cover"
                    priority
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
