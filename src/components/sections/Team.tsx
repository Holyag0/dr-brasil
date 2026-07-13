"use client";

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';
import Image from 'next/image';
import SectionWrapper from '../ui/SectionWrapper';

interface Specialist {
  name: string;
  specialty: string;
  crm: string;
  photo: string;
  bio: string;
}

const Team: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [currentX, setCurrentX] = useState(0);
  const x = useMotionValue(0);

  const specialists: Specialist[] = [
    {
      name: 'Dra. Amanda Galvão',
      specialty: 'Farmácia Estética',
      crm: 'CRF/CE 8134',
      photo: '/images/team/amanda-galvao.png',
      bio: 'Especialista em procedimentos estéticos avançados, focada em saúde estética e bem-estar.',
    },
    {
      name: 'Dra. Amanda Sales',
      specialty: 'Nutrição',
      crm: 'CRN/CE 118782',
      photo: '/images/team/amanda-sales.png',
      bio: 'Focada em reeducação alimentar e nutrição clínica, promovendo saúde e qualidade de vida.',
    },
    {
      name: 'Dr. Artur Gadelha',
      specialty: 'Clínica Médica',
      crm: 'CRM/CE 23594',
      photo: '/images/team/artur-gadelha.png',
      bio: 'Atendimento médico integral e preventivo, para diagnóstico e acompanhamento geral da saúde.',
    },
    {
      name: 'Dr. Brendow Mártin',
      specialty: 'Neurologia',
      crm: 'CRM/CE 22318 - RQE 18935',
      photo: '/images/team/brendow-martin.png',
      bio: 'Atendimento neurológico integral e preventivo, para acompanhamento da saúde do sistema nervoso.',
    },
    {
      name: 'Dr. Davi Candeira',
      specialty: 'Dermatologia',
      crm: 'CRM/CE 23691',
      photo: '/images/team/photo-mock.jpg',
      bio: 'Especialista no diagnóstico e tratamento de doenças da pele, cabelos e unhas.',
    },
    {
      name: 'Dr. Eduardo Soares',
      specialty: 'Ultrassonografia',
      crm: 'CRM/CE 12578',
      photo: '/images/team/eduardo-soares.png',
      bio: 'Especialista em diagnóstico por imagem, realizando exames de ultrassonografia com precisão.',
    },
    {
      name: 'Dr. Flávio Studart',
      specialty: 'Cardiologia',
      crm: 'CRM/CE 11583',
      photo: '/images/team/flavio-studart.png',
      bio: 'Especialista em saúde do coração, com foco na prevenção, diagnóstico e tratamentos cardiovasculares.',
    },
    {
      name: 'Dr. Gilmar Rodrigues',
      specialty: 'Psiquiatria',
      crm: 'CRM/CE 27182',
      photo: '/images/team/photo-mock.jpg',
      bio: 'Médico dedicado ao diagnóstico e tratamento de transtornos mentais, buscando o equilíbrio e bem-estar.',
    },
    {
      name: 'Dra. Jamille Morais',
      specialty: 'Nutrição Infantil',
      crm: 'CRN/CE 116593',
      photo: '/images/team/photo-mock.jpg',
      bio: 'Nutricionista especializada no cuidado alimentar de crianças, introdução alimentar e hábitos saudáveis.',
    },
    {
      name: 'Dra. Layla Menezes',
      specialty: 'Psicologia',
      crm: 'CRP/CE 1118405',
      photo: '/images/team/layla-menezes.png',
      bio: 'Cuidado da saúde mental e emocional através de psicoterapia personalizada, autoconhecimento e equilíbrio.',
    },
    {
      name: 'Dra. Letícia Facundo',
      specialty: 'Clínica Médica',
      crm: '',
      photo: '/images/team/photo-mock.jpg',
      bio: 'Atendimento médico integral e preventivo, para diagnóstico e acompanhamento geral da saúde.',
    },
    {
      name: 'Dra. Marília Dantas',
      specialty: 'Psicologia do Trânsito',
      crm: 'CRP/CE 1105603',
      photo: '/images/team/marilia-dantas.png',
      bio: 'Psicóloga perita especializada em avaliações psicológicas e análise do comportamento no trânsito.',
    },
    {
      name: 'Dra. Monique Chaves',
      specialty: 'Clínica Médica',
      crm: 'CRM/CE 30209',
      photo: '/images/team/monique-chaves.png',
      bio: 'Atendimento médico integral e preventivo, para diagnóstico e acompanhamento geral da saúde.',
    },
    {
      name: 'Dra. Olívia Magalhães',
      specialty: 'Medicina do Trabalho | Tráfego',
      crm: 'CRM/CE 18114',
      photo: '/images/team/olivia-magalhaes.png',
      bio: 'Atuação multidisciplinar em saúde ocupacional, medicina do tráfego e cuidados à saúde da mulher.',
    },
    {
      name: 'Dr. Pedro Henrique Galvão',
      specialty: 'Nutrologia | Geriatria',
      crm: 'CRM/CE 14871',
      photo: '/images/team/pedro-henrique-galvao.png',
      bio: 'Focado em tratamentos relacionados à nutrição e no cuidado especializado para a saúde do idoso.',
    },
    {
      name: 'Dra. Renata Braga',
      specialty: 'Psicologia',
      crm: 'CRP/CE 1115683',
      photo: '/images/team/renata-braga.png',
      bio: 'Apoio psicológico e psicoterapia para tratamentos emocionais, visando a saúde mental e qualidade de vida.',
    },
    {
      name: 'Dra. Romênia Oliveira',
      specialty: 'Fonoaudiologia',
      crm: 'CRFA 8-10.978-3',
      photo: '/images/team/romenia-oliveira.png',
      bio: 'Especialista em comunicação, fala, audição e aprimoramento das funções orofaciais.',
    },
    {
      name: 'Dra. Sherliane Furtado',
      specialty: 'Fisioterapia',
      crm: 'CREFITO 405612-F',
      photo: '/images/team/sherliane-furtado.png',
      bio: 'Especialista em reabilitação física e tratamento de dores, focada na recuperação funcional e mobilidade.',
    }
  ];

  // Duplicate array for infinite scroll effect
  const duplicatedSpecialists = [...specialists, ...specialists];
  const cardWidth = 288 + 24; // card width + gap
  const totalWidth = cardWidth * specialists.length;

  // Auto-scroll animation using framer-motion's useAnimationFrame
  useAnimationFrame((time, delta) => {
    if (!isPaused && !isDragging) {
      const speed = totalWidth / 35000; // Time in ms for a full cycle (35 seconds)
      setCurrentX((prevX) => {
        const newX = prevX - (delta * speed);
        // Wrap around for infinite scroll
        if (newX <= -totalWidth) {
          return newX + totalWidth;
        }
        return newX;
      });
    }
  });

  // Update motion value when currentX changes
  useEffect(() => {
    x.set(currentX);
  }, [currentX, x]);

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleDrag = useCallback((_: any, info: any) => {
    x.set(currentX + info.offset.x);
  }, [currentX, x]);

  const handleDragEnd = useCallback((_: any, info: any) => {
    setIsDragging(false);
    const dragDistance = info.offset.x;
    const newX = currentX + dragDistance;

    // Normalize to keep within bounds
    let normalizedX = newX;
    if (normalizedX < -totalWidth) {
      normalizedX += totalWidth;
    } else if (normalizedX > 0) {
      normalizedX -= totalWidth;
    }

    setCurrentX(normalizedX);
  }, [currentX, totalWidth]);

  const handleMouseEnter = useCallback(() => {
    if (!isDragging) {
      setIsPaused(true);
    }
  }, [isDragging]);

  const handleMouseLeave = useCallback(() => {
    if (!isDragging) {
      setIsPaused(false);
    }
  }, [isDragging]);

  return (
    <SectionWrapper id="team" bgColor="light" className="overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4 border border-primary/10"
        >
          Nossa Equipe
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4"
        >
          Especialistas qualificados ao seu{' '}
          <span className="text-primary">lado</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          Conheça nossa equipe de médicos e profissionais dedicados a oferecer cuidados humanizados e integrados.
        </motion.p>
      </div>

      {/* Specialists Section - Infinite Auto-Scroll Carousel */}
      <div className="mb-8">
        {/* Carousel Container */}
        <div
          ref={containerRef}
          className="relative overflow-hidden -mx-[calc(50vw-50%)] md:-mx-[calc(50vw-50%-8px)]"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          {/* Scrollable Container with Infinite Animation */}
          <motion.div
            ref={carouselRef}
            className="flex gap-6 pb-6 pt-2 px-4 sm:px-6 lg:px-8"
            style={{
              x,
              width: 'max-content',
              cursor: 'inherit',
            }}
            drag="x"
            dragConstraints={{
              left: currentX - totalWidth / 3,
              right: currentX + totalWidth / 3
            }}
            dragElastic={0.1}
            dragMomentum={false}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
          >
            {duplicatedSpecialists.map((specialist, index) => (
              <div
                key={`${specialist.name}-${index}`}
                className="flex-shrink-0 w-72 select-none"
                style={{ cursor: 'inherit' }}
              >
                <div className="h-full text-center group bg-white rounded-2xl shadow-md border border-gray-150 p-6 transition-shadow duration-300 hover:shadow-xl flex flex-col items-center" style={{ cursor: 'inherit' }}>
                  <div className="relative mb-4 w-28 h-28 flex-shrink-0" style={{ cursor: 'inherit' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full transform group-hover:scale-105 transition-transform duration-300 pointer-events-none" />
                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg pointer-events-none">
                      <Image
                        src={specialist.photo}
                        alt={specialist.name}
                        fill
                        className="object-cover pointer-events-none"
                        draggable={false}
                      />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-0.5 group-hover:text-primary transition-colors duration-300 pointer-events-none">
                    {specialist.name}
                  </h4>
                  <p className="text-primary font-bold text-sm mb-1 pointer-events-none">
                    {specialist.specialty}
                  </p>
                  <p className="text-[10px] text-secondary-light font-bold mb-3 pointer-events-none">{specialist.crm}</p>
                  <p className="text-sm text-secondary leading-relaxed line-clamp-3 pointer-events-none">
                    {specialist.bio}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Team;
