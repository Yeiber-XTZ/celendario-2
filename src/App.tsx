/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Calendar as CalendarIcon, 
  ChevronRight, 
  Filter, 
  TrendingUp, 
  CheckCircle2, 
  Share2, 
  Globe,
  Zap,
  Dumbbell,
  Bike,
  Waves,
  Trophy,
  Target
} from 'lucide-react';
import { Day, Sport, Event } from './types';

const DAYS: Day[] = [
  { name: 'LUNES', number: 12, isToday: true },
  { name: 'MARTES', number: 13 },
  { name: 'MIÉRCOLES', number: 14 },
  { name: 'JUEVES', number: 15 },
  { name: 'VIERNES', number: 16 },
  { name: 'SÁBADO', number: 17 },
  { name: 'DOMINGO', number: 18 },
];

const SPORTS: Sport[] = [
  { id: 'atletismo', name: 'ATLETISMO', icon: 'Zap' },
  { id: 'boxeo', name: 'BOXEO', icon: 'Trophy' },
  { id: 'ciclismo', name: 'CICLISMO', icon: 'Bike' },
  { id: 'natacion', name: 'NATACIÓN', icon: 'Waves' },
  { id: 'pesas', name: 'PESAS', icon: 'Dumbbell' },
];

const EVENTS: Event[] = [
  {
    id: '1',
    title: '100m Semifinales',
    sport: 'atletismo',
    day: 12,
    time: '18:30',
    location: 'Arena Central',
    isLive: true,
    image: 'https://images.unsplash.com/photo-1530549387074-d56a99e1bf81?q=80&w=800&auto=format&fit=crop',
    status: 'event'
  },
  {
    id: '2',
    title: 'Salto con Pértiga',
    sport: 'atletismo',
    day: 15,
    time: '10:00',
    location: 'Pista B',
    image: 'https://images.unsplash.com/photo-1541252260730-0412e3e2108e?q=80&w=800&auto=format&fit=crop',
    status: 'event'
  },
  {
    id: '3',
    title: 'Finales Peso Pesado',
    sport: 'boxeo',
    day: 13,
    time: '20:00',
    location: 'Ring Central',
    isUpcoming: true,
    image: 'https://images.unsplash.com/photo-1509563268479-0f004cf3f58b?q=80&w=800&auto=format&fit=crop',
    status: 'event'
  },
  {
    id: '4',
    title: 'Sparring de Gala',
    sport: 'boxeo',
    day: 17,
    time: '16:00',
    location: 'Gimnasio Elite',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=800&auto=format&fit=crop',
    status: 'event'
  }
];

export default function App() {
  const [activeSport, setActiveSport] = useState('atletismo');

  return (
    <div className="min-h-screen flex flex-col">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/50 shadow-sm">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
          <div className="text-2xl font-black italic text-primary uppercase tracking-widest font-headline">
            Arena Velocity
          </div>
          <div className="hidden md:flex gap-8 items-center">
            {['Inicio', 'Calendario', 'Resultados', 'Atletas'].map((item) => (
              <a
                key={item}
                href="#"
                className={`font-headline uppercase text-sm tracking-widest transition-colors duration-300 ${
                  item === 'Calendario' 
                    ? 'text-primary font-bold border-b-2 border-secondary-container' 
                    : 'text-slate-500 font-medium hover:text-secondary-container'
                }`}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-primary hover:bg-slate-100 rounded-full transition-colors">
              <Bell size={20} />
            </button>
            <button className="p-2 text-primary hover:bg-slate-100 rounded-full transition-colors">
              <CalendarIcon size={20} />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary-container">
              <img 
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16 flex-grow">
        {/* Hero Header Section */}
        <section className="relative w-full px-6 py-20 overflow-hidden">
          <div className="absolute inset-0 kinetic-gradient skew-y-[-2deg] origin-top-left -translate-y-12"></div>
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 scanline-overlay"></div>
          <div className="relative max-w-screen-2xl mx-auto z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block px-4 py-1 bg-secondary-container text-on-secondary-container font-headline font-bold italic text-sm skew-x-negative mb-4">
                  TEMPORADA 2024
                </span>
                <h1 className="text-6xl md:text-8xl font-headline font-black italic text-white uppercase tracking-tighter leading-none mb-2">
                  CALENDARIO DE <br /> COMPETENCIA
                </h1>
              </motion.div>
              <motion.div 
                className="flex flex-col items-end text-white/60 font-headline italic"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-4xl font-black text-secondary-container">LIVE</span>
                <span className="text-sm uppercase tracking-widest">Actualizado en tiempo real</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="max-w-screen-2xl mx-auto px-6 -mt-10 relative z-20">
          <div className="bg-white shadow-2xl p-4 flex flex-col md:flex-row items-center gap-6 overflow-x-auto">
            <div className="flex items-center gap-2 pr-6 border-r border-outline-variant/30">
              <Filter className="text-primary" size={20} />
              <span className="font-headline font-bold italic text-primary uppercase text-sm whitespace-nowrap">FILTRAR POR DEPORTE</span>
            </div>
            <div className="flex gap-4 items-center">
              {SPORTS.map((sport) => (
                <button
                  key={sport.id}
                  onClick={() => setActiveSport(sport.id)}
                  className={`flex items-center gap-2 px-6 py-3 skew-x-negative transition-all group ${
                    activeSport === sport.id 
                      ? 'bg-primary text-white' 
                      : 'bg-surface-container-low text-primary hover:bg-secondary-container/20'
                  }`}
                >
                  <div className="skew-x-positive flex items-center gap-2">
                    {sport.id === 'atletismo' && <Zap size={16} />}
                    {sport.id === 'boxeo' && <Trophy size={16} />}
                    {sport.id === 'ciclismo' && <Bike size={16} />}
                    {sport.id === 'natacion' && <Waves size={16} />}
                    {sport.id === 'pesas' && <Dumbbell size={16} />}
                    <span className="font-headline font-bold italic text-xs tracking-widest uppercase">{sport.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Matrix */}
        <section className="max-w-screen-2xl mx-auto px-6 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-4">
            {/* Header Row: Days (Mobile hidden, desktop grid) */}
            <div className="hidden md:flex col-span-1 bg-surface-container-high items-center justify-center p-4">
              <span className="font-headline font-black italic text-primary uppercase text-lg">DEPORTE</span>
            </div>
            {DAYS.map((day) => (
              <div 
                key={day.number} 
                className={`hidden md:block col-span-1 bg-surface-container-low p-4 text-center ${day.isToday ? 'border-b-4 border-secondary-container' : ''}`}
              >
                <p className="font-label text-[10px] text-slate-500 uppercase font-bold">{day.name}</p>
                <p className="font-headline text-2xl font-black italic text-primary">{day.number}</p>
              </div>
            ))}

            {/* Sport Rows */}
            {SPORTS.map((sport) => (
              <div key={sport.id} className="contents">
                {/* Sport Label */}
                <div className="col-span-1 bg-primary text-white p-6 flex flex-col justify-center items-center md:items-start gap-2">
                  {sport.id === 'atletismo' && <Zap size={32} />}
                  {sport.id === 'boxeo' && <Trophy size={32} />}
                  {sport.id === 'ciclismo' && <Bike size={32} />}
                  {sport.id === 'natacion' && <Waves size={32} />}
                  {sport.id === 'pesas' && <Dumbbell size={32} />}
                  <span className="font-headline font-bold italic uppercase leading-tight text-center md:text-left">{sport.name}</span>
                </div>

                {/* Day Cells */}
                {DAYS.map((day) => {
                  const event = EVENTS.find(e => e.sport === sport.id && e.day === day.number);
                  
                  if (event) {
                    return (
                      <div key={`${sport.id}-${day.number}`} className="col-span-1 md:col-span-2 relative group overflow-hidden cursor-pointer h-64">
                        <img 
                          src={event.image} 
                          alt={event.title} 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
                        
                        {event.isLive && (
                          <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 px-3 py-1 animate-pulse">
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                            <span className="text-[10px] font-headline font-black italic text-white uppercase tracking-widest">EN VIVO</span>
                          </div>
                        )}
                        
                        {event.isUpcoming && (
                          <div className="absolute top-4 right-4 bg-secondary-container/90 px-3 py-1 skew-x-negative">
                            <span className="text-[10px] font-headline font-black italic text-on-secondary-container uppercase skew-x-positive block">PRÓXIMAMENTE</span>
                          </div>
                        )}

                        <div className="absolute bottom-4 left-4 right-4">
                          <p className="font-headline font-black italic text-white text-xl leading-none uppercase mb-1">{event.title}</p>
                          <p className="font-label text-[10px] text-secondary-container uppercase tracking-widest font-bold">{event.location} • {event.time}</p>
                        </div>

                        {/* Hover Reveal */}
                        <div className="absolute inset-0 bg-primary/95 flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <p className="font-headline font-black italic text-white text-2xl uppercase mb-4">MÁXIMA VELOCIDAD</p>
                            <button className="px-6 py-2 bg-secondary-container text-on-secondary-container font-headline font-bold italic skew-x-negative uppercase text-sm">
                              <span className="skew-x-positive inline-block">Ver Más</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // Empty or Special states
                  const isClosed = (sport.id === 'atletismo' && day.number > 15) || (sport.id === 'boxeo' && day.number === 15);
                  
                  return (
                    <div 
                      key={`${sport.id}-${day.number}`} 
                      className={`col-span-1 bg-white border-2 border-dashed border-outline-variant/20 flex flex-col items-center justify-center p-4 text-center ${isClosed ? 'bg-surface-container-low' : ''}`}
                    >
                      {isClosed ? (
                        <>
                          <CalendarIcon className="text-outline-variant mb-2" size={24} />
                          <span className="text-outline-variant font-headline font-bold italic text-[10px] uppercase">ENTRENAMIENTO CERRADO</span>
                        </>
                      ) : (
                        <span className="text-outline-variant font-headline font-bold italic text-[10px] uppercase">SIN EVENTOS</span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Events Section */}
        <section className="max-w-screen-2xl mx-auto px-6 mt-20 mb-20">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-4xl font-headline font-black italic text-primary uppercase">PRÓXIMOS EVENTOS</h2>
            <div className="h-[2px] flex-grow bg-outline-variant/30"></div>
            <TrendingUp className="text-secondary" />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Bento Card 1: Featured Event */}
            <motion.div 
              className="lg:col-span-2 bg-white p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden group border border-slate-100 shadow-sm"
              whileHover={{ y: -5 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/10 -translate-y-16 translate-x-16 rounded-full blur-3xl"></div>
              <div className="relative z-10 w-full md:w-1/2">
                <span className="text-secondary font-headline font-bold italic text-sm uppercase tracking-widest mb-2 block">EVENTO DESTACADO</span>
                <h3 className="text-4xl font-headline font-black italic text-primary uppercase leading-none mb-4">GRAN PREMIO VELOCIDAD</h3>
                <p className="font-body text-slate-600 mb-6">La competencia más esperada del año reúne a los 20 mejores velocistas del continente en un circuito urbano rediseñado.</p>
                
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="bg-surface-container-high px-4 py-2 flex flex-col">
                    <span className="font-label text-[10px] uppercase font-bold text-slate-500">FECHA</span>
                    <span className="font-headline font-bold italic text-primary">24 OCT</span>
                  </div>
                  <div className="bg-surface-container-high px-4 py-2 flex flex-col">
                    <span className="font-label text-[10px] uppercase font-bold text-slate-500">UBICACIÓN</span>
                    <span className="font-headline font-bold italic text-primary">ARENA METRO</span>
                  </div>
                </div>
                
                <button className="px-8 py-4 bg-primary text-white font-headline font-black italic skew-x-negative hover:bg-primary-container transition-all group/btn">
                  <span className="skew-x-positive flex items-center gap-2 uppercase">
                    VER DETALLES <ChevronRight className="group-hover/btn:translate-x-2 transition-transform" size={18} />
                  </span>
                </button>
              </div>
              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden relative skew-x-negative group-hover:skew-x-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800&auto=format&fit=crop" 
                  alt="Grand Prix" 
                  className="absolute inset-0 w-full h-full object-cover skew-x-positive group-hover:skew-x-0 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* Bento Card 2: Elite Pass */}
            <motion.div 
              className="bg-primary text-white p-8 flex flex-col justify-between relative overflow-hidden group"
              whileHover={{ y: -5 }}
            >
              <div className="absolute -bottom-10 -right-10 opacity-10">
                <Trophy size={150} />
              </div>
              <div>
                <h3 className="text-3xl font-headline font-black italic uppercase leading-none mb-4">ELITE PASS</h3>
                <p className="font-body text-white/70 text-sm mb-6">Acceso ilimitado a todas las zonas VIP y entrenamientos exclusivos durante toda la temporada.</p>
                
                <ul className="space-y-4 mb-8">
                  {[
                    'Zonas VIP Arena',
                    'Q&A con Atletas',
                    'Merchandising Limitado'
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <CheckCircle2 className="text-secondary-container" size={18} />
                      <span className="font-label text-xs font-bold uppercase tracking-widest">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className="w-full py-4 bg-secondary-container text-on-secondary-container font-headline font-black italic skew-x-negative uppercase hover:bg-white transition-all">
                <span className="skew-x-positive block">Adquirir Ahora</span>
              </button>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-primary text-white">
        <div className="flex flex-col md:flex-row justify-between items-center px-10 py-12 w-full max-w-screen-2xl mx-auto">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <div className="text-lg font-black italic text-secondary-container font-headline uppercase tracking-widest mb-2">
              Arena Velocity
            </div>
            <p className="font-body text-sm uppercase tracking-widest text-slate-300">
              © 2024 Arena Velocity. Kinetic Excellence.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 font-body text-sm uppercase tracking-widest">
            {['Privacy Policy', 'Terms of Service', 'Partner Program', 'Elite Access'].map((link) => (
              <a key={link} href="#" className="text-slate-300 hover:text-white transition-all">
                {link}
              </a>
            ))}
          </div>
          
          <div className="mt-8 md:mt-0 flex gap-6">
            <button className="hover:text-secondary-container transition-all">
              <Share2 size={20} />
            </button>
            <button className="hover:text-secondary-container transition-all">
              <Globe size={20} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
