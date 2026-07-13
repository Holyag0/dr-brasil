"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation,
} from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';

interface ScheduleRow {
  day: string;
  clinic: string;
  lab: string;
}

const Location: React.FC = () => {
  const schedule: ScheduleRow[] = [
    { day: 'Segunda-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
    { day: 'Terça-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
    { day: 'Quarta-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
    { day: 'Quinta-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
    { day: 'Sexta-feira', clinic: '07:00 - 17:00', lab: '07:00 - 10:00' },
    { day: 'Sábado', clinic: '07:00 - 12:00', lab: '07:00 - 10:00' },
  ];

  const contactInfo = {
    address: 'Rua Gomes da Silva, nº 47 - Centro',
    city: 'Apuiarés - CE',
    cep: 'CEP: 62630-000',
    phone: '(85) 99139-0194',
    whatsapp: '85991390194',
    email: 'contato@clinicadrbrasil.com.br',
  };

  const openGoogleMaps = () => {
    const address = encodeURIComponent(`${contactInfo.address}, ${contactInfo.city}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  const callPhone = () => {
    window.open(`tel:${contactInfo.phone.replace(/\D/g, '')}`, '_self');
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent('Olá! Gostaria de agendar uma consulta na clínica Dr. Brasil.');
    window.open(`https://wa.me/55${contactInfo.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <SectionWrapper id="location" bgColor="white">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12 md:mb-16">
        {/* WhatsApp Callout Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-br w-full max-w-2xl from-[#25D366]/10 to-[#25D366]/5 rounded-2xl p-6 md:p-8 text-center mb-12 border border-[#25D366]/20"
        >
          <div className="w-16 h-16 bg-[#25D366] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#25D366]/25">
            <svg className="w-8 h-8 text-white animate-bounce" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </div>
          <h4 className="text-xl font-bold text-gray-900 mb-2">
            Agende sua consulta pelo WhatsApp
          </h4>
          <p className="text-secondary mb-6 text-sm md:text-base leading-relaxed">
            Fale diretamente com nossa equipe de recepção em Apuiarés. Agendamentos rápidos de consultas e exames laboratoriais e odontológicos.
          </p>
          <button
            onClick={openWhatsApp}
            className="w-full sm:w-auto px-10 py-4 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#20bd5a] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 mx-auto"
          >
            Falar com a Recepção
          </button>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4 border border-primary/10"
        >
          Localização e Contato
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4"
        >
          Venha nos fazer uma{' '}
          <span className="text-primary">visita</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          Excelente localização no centro de Apuiarés - CE, com recepção climatizada e acessibilidade completa.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        {/* Left Column - Map and Details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col space-y-6"
        >
          {/* Google Maps Iframe */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-150 group h-[350px]">
            <iframe
              src="https://maps.google.com/maps?q=Dr.%20Brasil%20Apuiares&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa Dr. Brasil"
              className="w-full h-full"
            />
            <button
              onClick={openGoogleMaps}
              className="absolute bottom-4 right-4 bg-primary text-white px-5 py-3 rounded-xl font-bold shadow-lg hover:bg-primary-dark transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
            >
              <Navigation className="w-4 h-4" />
              Abrir Mapa no Celular
            </button>
          </div>

          {/* Contact Details Cards */}
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 space-y-6 flex-grow border border-primary/10">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 mb-0.5">Endereço</h4>
                <p className="text-secondary leading-[1.3] text-sm md:text-base">
                  {contactInfo.address}, {contactInfo.city}
                </p>
                <p className="text-secondary text-xs mt-0.5 font-semibold">{contactInfo.cep}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 mb-0.5">Telefone / WhatsApp</h4>
                <button
                  onClick={callPhone}
                  className="text-secondary hover:text-primary transition-colors font-semibold text-sm md:text-base text-left"
                >
                  {contactInfo.phone}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div className="min-w-0">
                <h4 className="font-extrabold text-gray-900 mb-0.5">E-mail de Contato</h4>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-secondary hover:text-primary transition-colors text-sm md:text-base break-all"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Schedule & Accessibility */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col space-y-6"
        >
          {/* Schedule Table Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-150 flex flex-col justify-between">
            <div>
              <div className="bg-gradient-to-r from-primary to-primary-dark p-6 text-white">
                <h3 className="text-xl md:text-2xl font-bold flex items-center gap-3">
                  <Clock className="w-6 h-6 text-accent" />
                  Horários da Clínica
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-4 text-left text-xs md:text-sm font-bold text-gray-900">Dia da Semana</th>
                      <th className="px-6 py-4 text-left text-xs md:text-sm font-bold text-gray-900">Atendimento</th>
                      <th className="px-6 py-4 text-left text-xs md:text-sm font-bold text-gray-900">Coleta Exames</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    {schedule.map((row, index) => (
                      <tr
                        key={row.day}
                        className="hover:bg-primary/5 transition-colors duration-200"
                      >
                        <td className="px-6 py-3.5 text-xs md:text-sm font-bold text-gray-900">{row.day}</td>
                        <td className="px-6 py-3.5 text-xs md:text-sm text-secondary">{row.clinic}</td>
                        <td className="px-6 py-3.5 text-xs md:text-sm text-secondary">{row.lab}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-200 text-center">
              <p className="text-xs md:text-sm text-secondary">
                <span className="font-bold text-primary">Domingos e Feriados:</span> Sob regime de escala ou fechado.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Location;
