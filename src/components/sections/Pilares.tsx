"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Clock, Accessibility } from 'lucide-react';
import Card from '../ui/Card';
import SectionWrapper from '../ui/SectionWrapper';

interface PilarItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge: string;
  badgeBg: string;
  borderColor: string;
}

const Pilares: React.FC = () => {
  const items: PilarItem[] = [
    {
      icon: <Accessibility className="w-8 h-8 text-primary" />,
      title: 'Estrutura Acessível',
      description: 'Clínica física planejada segundo as normas NBR 9050. Rampas adequadas, recepção ampla e banheiros totalmente adaptados.',
      badge: 'Conforto',
      badgeBg: 'bg-primary/10 text-primary',
      borderColor: 'border-b-4 border-primary',
    },
    {
      icon: <Sparkles className="w-8 h-8 text-accent-dark" />,
      title: 'Odontologia e Medicina',
      description: 'Médicos especialistas e dentistas integrados no mesmo local. Tratamentos de saúde clínica e estética integrados.',
      badge: 'Multidisciplinar',
      badgeBg: 'bg-accent/20 text-accent-dark',
      borderColor: 'border-b-4 border-accent',
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: 'Exames desde as 7h',
      description: 'Coleta laboratorial antecipada e exames de imagem no mesmo dia. Diagnósticos rápidos sem precisar viajar.',
      badge: 'Praticidade',
      badgeBg: 'bg-primary/10 text-primary',
      borderColor: 'border-b-4 border-primary',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent-dark" />,
      title: 'Cartões & Convênios',
      description: 'Facilidade de pagamento, parcerias locais e descontos especiais para consultas e exames de rotina.',
      badge: 'Economia',
      badgeBg: 'bg-accent/20 text-accent-dark',
      borderColor: 'border-b-4 border-accent',
    },
  ];

  const containerVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: import('framer-motion').Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 100 },
    },
  };

  return (
    <SectionWrapper id="pilares" bgColor="secondary" className="bg-mesh-yellow border-y border-gray-100">
      <div className="text-center mb-12 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 bg-accent text-accent-dark font-extrabold rounded-full text-xs uppercase tracking-widest mb-4 shadow-sm"
        >
          Diferenciais Dr. Brasil
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4"
        >
          Por que somos a sua{' '}
          <span className="text-primary text-shadow-glow">melhor escolha</span> em Apuiarés?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          Conheça os pilares de atendimento que tornam a nossa clínica a mais moderna, prática e humana da região.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {items.map((item) => (
          <motion.div
            key={item.title}
            variants={itemVariants}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="h-full"
          >
            <Card
              hover={false}
              className={`h-full bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between items-start ${item.borderColor} relative group overflow-hidden`}
            >
              {/* Highlight background element on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="relative z-10 space-y-4">
                <div className="flex justify-between items-center w-full">
                  <div className="w-14 h-14 bg-gray-50 group-hover:bg-white rounded-2xl flex items-center justify-center shadow-inner group-hover:shadow-md transition-all duration-300">
                    {item.icon}
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${item.badgeBg}`}>
                    {item.badge}
                  </span>
                </div>
                
                <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-secondary text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="relative z-10 w-full pt-4 flex items-center justify-end">
                <span className="w-8 h-1.5 bg-primary/20 rounded-full group-hover:w-16 group-hover:bg-accent transition-all duration-500" />
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

export default Pilares;
