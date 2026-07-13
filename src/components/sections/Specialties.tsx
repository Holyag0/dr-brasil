"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Stethoscope,
  Baby,
  User,
  ChevronRight,
  ChevronDown,
  Apple,
  Smile,
  Dumbbell,
  Sparkles,
  Brain,
  Activity,
  Scan,
  Briefcase,
  Car,
  MessageSquare,
} from 'lucide-react';
import Card from '../ui/Card';
import SectionWrapper from '../ui/SectionWrapper';

interface Specialty {
  icon: React.ReactNode;
  name: string;
  description: string;
  color: string;
  highlight?: boolean;
}

const Specialties: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size for responsive behavior
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const specialties: Specialty[] = [
    {
      icon: <Smile className="w-8 h-8" />,
      name: 'Odontologia Integral',
      description: 'Clínica geral, restaurações estéticas, próteses, clareamento dental a laser e prevenção de cáries.',
      color: 'bg-accent/20 text-accent-dark border-accent/40',
      highlight: true, // Visually highlighted card for dental identity
    },
    {
      icon: <Heart className="w-8 h-8" />,
      name: 'Cardiologia',
      description: 'Eletrocardiograma, avaliação pré-operatória e acompanhamento da saúde do sistema cardiovascular.',
      color: 'bg-red-50 text-red-600 border-red-100',
    },
    {
      icon: <User className="w-8 h-8" />,
      name: 'Clínico Geral',
      description: 'Atendimento preventivo primário para toda a família e encaminhamentos especializados.',
      color: 'bg-teal-50 text-teal-600 border-teal-100',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      name: 'Dermatologia',
      description: 'Tratamento de acne, manchas, doenças dermatológicas em pele, cabelos e unhas.',
      color: 'bg-pink-50 text-pink-600 border-pink-100',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      name: 'Estética & Botox',
      description: 'Harmonização, toxina botulínica e procedimentos corporais com foco em naturalidade.',
      color: 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100',
    },
    {
      icon: <Dumbbell className="w-8 h-8" />,
      name: 'Fisioterapia',
      description: 'Reabilitação motora e respiratória, tratamentos ortopédicos e alívio de dores crônicas.',
      color: 'bg-orange-50 text-orange-650 border-orange-100',
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      name: 'Fonoaudiologia',
      description: 'Terapia da fala, linguagem, motricidade orofacial e processamento auditivo central.',
      color: 'bg-violet-50 text-violet-600 border-violet-100',
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      name: 'Ginecologia',
      description: 'Saúde integral da mulher, exames preventivos periódicos e acompanhamento ginecológico.',
      color: 'bg-rose-50 text-rose-600 border-rose-100',
    },
    {
      icon: <Baby className="w-8 h-8" />,
      name: 'Geriatria',
      description: 'Abordagem médica voltada para o envelhecimento ativo com alta qualidade de vida.',
      color: 'bg-amber-50 text-amber-700 border-amber-100',
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      name: 'Medicina do Trabalho',
      description: 'Emissão de atestados ASO, exames admissionais, periódicos e demissionais para empresas.',
      color: 'bg-slate-50 text-slate-650 border-slate-100',
    },
    {
      icon: <Car className="w-8 h-8" />,
      name: 'Medicina do Tráfego',
      description: 'Exames médicos oficiais de aptidão física e mental para renovação ou emissão de CNH.',
      color: 'bg-lime-50 text-lime-700 border-lime-100',
    },
    {
      icon: <Brain className="w-8 h-8" />,
      name: 'Neurologia',
      description: 'Diagnósticos e tratamento de cefaleias, tremores, epilepsia e distúrbios neurológicos.',
      color: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      icon: <Apple className="w-8 h-8" />,
      name: 'Nutrição Clínica',
      description: 'Planos alimentares personalizados para emagrecimento, reeducação e doenças crônicas.',
      color: 'bg-green-50 text-green-650 border-green-100',
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      name: 'Nutrologia',
      description: 'Tratamentos de emagrecimento metabólico, ganho de massa magra e longevidade saudável.',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      icon: <Brain className="w-8 h-8" />,
      name: 'Psicologia',
      description: 'Consultas psicológicas individuais em ambiente acolhedor e com total sigilo profissional.',
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    },
    {
      icon: <Activity className="w-8 h-8" />,
      name: 'Psiquiatria',
      description: 'Acompanhamento médico especializado em ansiedade, depressão e transtornos de humor.',
      color: 'bg-purple-50 text-purple-600 border-purple-100',
    },
    {
      icon: <Scan className="w-8 h-8" />,
      name: 'Ultrassonografia',
      description: 'Exames de ultrassom geral, obstétrico e com doppler colorido por imagem digital.',
      color: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    },
  ];

  const itemsToShow = isMobile ? 4 : 8;
  const hasMore = specialties.length > itemsToShow;

  const containerVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const scrollToLocation = () => {
    const element = document.getElementById('location');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <SectionWrapper id="specialties" bgColor="light" className="bg-mesh-green border-b border-gray-100">
      <div className="text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 bg-primary/10 text-primary font-extrabold rounded-full text-xs uppercase tracking-widest mb-4 border border-primary/25"
        >
          Nossas Especialidades
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4"
        >
          Cuidado completo em{' '}
          <span className="text-primary text-shadow-glow">medicina</span> e{' '}
          <span className="text-accent-dark text-shadow-yellow">odontologia</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          Selecione a especialidade desejada e agende uma consulta. Toda a assistência médica e odontológica integrada em Apuiarés.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {specialties.map((specialty, index) => {
          const isVisible = showAll || index < itemsToShow;
          if (!isVisible) return null;

          return (
            <motion.div
              key={specialty.name}
              variants={itemVariants}
              className="h-full"
            >
              {/* Asymmetric curved card corners for original aesthetic */}
              <Card
                hover={false}
                onClick={scrollToLocation}
                className={`h-full group cursor-pointer border flex flex-col justify-between p-6 transition-all duration-500 
                  ${specialty.highlight 
                    ? 'bg-gradient-to-br from-white to-accent/15 border-accent-light shadow-md hover:shadow-2xl rounded-[2rem] rounded-tr-[6px] hover:rounded-tr-[2rem] hover:rounded-bl-[6px]' 
                    : 'bg-white border-gray-150 shadow-sm hover:shadow-xl rounded-[2rem] rounded-tr-[6px] hover:rounded-tr-[2rem] hover:rounded-bl-[6px]'
                  }`}
              >
                <div className="flex flex-col">
                  {/* Icon badge */}
                  <div className={`w-14 h-14 ${specialty.color} rounded-2xl flex items-center justify-center mb-5 group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 border`}>
                    {specialty.icon}
                  </div>
                  
                  <h3 className={`text-xl font-extrabold mb-2 group-hover:text-primary transition-colors duration-300 ${specialty.highlight ? 'text-accent-dark' : 'text-gray-900'}`}>
                    {specialty.name}
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-4">
                    {specialty.description}
                  </p>
                </div>
                
                {/* Micro animation call to action link */}
                <div className="flex items-center text-primary font-bold text-sm mt-2">
                  <span className="relative group-hover:text-accent-dark transition-colors duration-300">
                    Agendar Horário
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-dark transition-all duration-300 group-hover:w-full" />
                  </span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Show More/Less Button */}
      {hasMore && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-800 border border-gray-200 font-bold rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            {showAll ? 'Mostrar Menos' : 'Ver Todas Especialidades'}
            <motion.div
              animate={{ rotate: showAll ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center"
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </button>
        </motion.div>
      )}
    </SectionWrapper>
  );
};

export default Specialties;
