"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Heart, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import SectionWrapper from '../ui/SectionWrapper';

const AboutCEO: React.FC = () => {
  const highlights = [
    'Mais de 10 anos de experiência clínica consolidada.',
    'Estrutura com acessibilidade física certificada.',
    'Equipe multidisciplinar em constante especialização.',
    'Atendimento humanizado focado no bem-estar integral.',
  ];

  return (
    <SectionWrapper id="sobre" bgColor="white" className="bg-mesh-green border-b border-gray-100">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column - Content (Original asymmetric text structure) */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-primary/15 text-primary-dark px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider border border-primary/20"
          >
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-ping" />
            Liderança e Dedicação
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight"
          >
            Transformando vidas através do <br />
            <span className="text-primary text-shadow-glow">cuidado e carinho</span>.
          </motion.h2>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-4 text-base md:text-lg text-secondary leading-relaxed"
          >
            <p>
              Sob a coordenação técnica do <strong className="text-gray-900 font-extrabold">Dr. Pedro Henrique Galvão</strong> (especialista em Nutrologia e Geriatria) e da <strong className="text-gray-900 font-extrabold">Dra. Amanda Galvão</strong> (especialista em Farmácia Estética e Botox), a Clínica Dr. Brasil une ciência avançada, acolhimento genuíno e odontologia de ponta em Apuiarés.
            </p>
            <p>
              Nosso compromisso é entregar tratamentos integrados de alta qualidade, garantindo que você e sua família encontrem tudo o que precisam para a saúde física, saúde bucal e autoestima em um ambiente moderno e acessível.
            </p>
          </motion.div>

          {/* Highlights Checklist */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4"
          >
            {highlights.map((item, index) => (
              <div key={index} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-accent-dark flex-shrink-0 mt-0.5" />
                <span className="text-sm font-bold text-gray-800 leading-tight">{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column - Photo (Corrected crop container & styled grid) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          {/* Decorative background glow circles */}
          <div className="absolute -top-6 -left-6 w-56 h-56 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-6 -right-6 w-56 h-56 bg-primary/10 rounded-full blur-3xl" />

          {/* Main CEO Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl border-4 border-white bg-white"
          >
            {/* Custom 3:2 landscape container matching photo shape, preventing any crop on the top of heads */}
            <div className="relative w-full aspect-[3/2] bg-gray-100">
              <Image
                src="/images/ceos.jpg"
                alt="Dr. Pedro Henrique Galvão e Dra. Amanda Galvão"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover object-top" // Forces rendering to anchor at the top of the image to keep heads in frame
                priority
              />
            </div>

            {/* Bottom credentials overlay */}
            <div className="p-5 bg-gradient-to-br from-gray-50 to-white border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-accent-dark" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-primary leading-none mb-1">Responsabilidade Técnica</h4>
                  <p className="text-sm font-black text-gray-900 leading-tight">
                    Dr. Pedro Henrique & Dra. Amanda
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Decorative details */}
          <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-4 border-l-4 border-accent rounded-bl-2xl z-20 pointer-events-none" />
          <div className="absolute -top-4 -right-4 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-2xl z-20 pointer-events-none" />
        </motion.div>

      </div>
    </SectionWrapper>
  );
};

export default AboutCEO;
