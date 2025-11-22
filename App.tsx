import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Users, 
  Briefcase, 
  Target, 
  ShieldCheck, 
  Award,
  ChevronDown,
  Star,
  Quote,
  Globe
} from 'lucide-react';
import { DiagnosticModal } from './components/DiagnosticModal';
import { Segment } from './types';

// --- BRAND LOGO COMPONENT (Hexágono + Espiral según Manual) ---
const Logo = ({ className = "h-10 w-10" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Hexágono (Estructura/Talento) */}
    <path 
      d="M50 5 L93.3 30 V80 L50 105 L6.7 80 V30 Z" 
      stroke="currentColor" 
      strokeWidth="3" 
      className="text-brand-gold opacity-80"
    />
    {/* Espiral (Consciencia/Transformación) */}
    <path 
      d="M50 95 C30 95 15 80 15 55 C15 35 30 25 50 25 C70 25 75 45 65 55 C55 65 45 60 45 50 C45 45 50 40 50 40" 
      stroke="currentColor" 
      strokeWidth="4" 
      strokeLinecap="round"
      className="text-current" 
    />
  </svg>
);

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState<Segment | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans text-brand-gray bg-brand-white selection:bg-brand-purple selection:text-white">
      {/* Sticky Header */}
      <header className={`fixed top-0 w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-brand-white/95 backdrop-blur-md shadow-md py-3 text-brand-purple' : 'bg-transparent py-6 text-white'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => scrollToSection('hero')}>
            <Logo className={`h-10 w-10 transition-colors ${isScrolled ? 'text-brand-purple' : 'text-brand-gold'}`} />
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-serif font-bold tracking-wide leading-none">
                Talento y Consciencia
              </h1>
              <span className={`text-[10px] uppercase tracking-[0.2em] font-sans mt-1 ${isScrolled ? 'text-brand-gray' : 'text-brand-white/80'}`}>
                Negocio con Alma
              </span>
            </div>
          </div>
          
          <nav className={`hidden md:flex gap-8 text-sm font-medium ${isScrolled ? 'text-brand-gray' : 'text-brand-white/90'}`}>
            <button onClick={() => scrollToSection('about-concept')} className="hover:text-brand-gold transition-colors uppercase tracking-widest text-xs">Qué Es</button>
            <button onClick={() => scrollToSection('segments')} className="hover:text-brand-gold transition-colors uppercase tracking-widest text-xs">Caminos</button>
            <button onClick={() => scrollToSection('methodology')} className="hover:text-brand-gold transition-colors uppercase tracking-widest text-xs">Método</button>
            <button onClick={() => scrollToSection('founder')} className="hover:text-brand-gold transition-colors uppercase tracking-widest text-xs">Fundador</button>
          </nav>
          
          <button 
            onClick={() => scrollToSection('contact')}
            className={`px-6 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all border ${isScrolled ? 'border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-white' : 'border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-purple'}`}
          >
            Empezar
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center pt-20 px-6 bg-brand-purple overflow-hidden text-white">
        {/* Background abstract */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] border border-brand-gold rounded-full blur-[1px] opacity-20 animate-[spin_60s_linear_infinite]"></div>
        </div>

        <div className="relative z-10 max-w-5xl text-center">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-8">
            ¿Y si tu mayor activo no fuera tu talento...<br/>
            <span className="italic text-brand-gold">sino tu nivel de consciencia?</span>
          </h2>
          
          <p className="text-lg md:text-xl text-brand-white/90 mb-8 max-w-3xl mx-auto leading-relaxed font-light">
            Bienvenido a Talento y Consciencia, un movimiento que integra <strong className="text-white font-medium">identidad, talento, propósito y acción</strong> para transformar tu forma de vivir, trabajar y liderar.
          </p>
          
          <p className="text-xl text-brand-gold font-serif italic mb-12">
            Aquí no buscamos mejorar. Aquí buscamos alinear.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
            <button 
              onClick={() => { setActiveSegment(Segment.PEOPLE); scrollToSection('segments'); }}
              className="shimmer group relative px-8 py-5 bg-transparent border border-brand-white/30 hover:border-brand-gold transition-all w-full md:w-64 text-left overflow-hidden hover:bg-brand-white/5"
            >
              <span className="block text-xs font-bold text-brand-gold uppercase mb-1 tracking-widest">Camino 1</span>
              <span className="block text-2xl font-serif text-white group-hover:translate-x-1 transition-transform">Personas <span className="text-brand-gold">→</span></span>
            </button>

            <button 
              onClick={() => { setActiveSegment(Segment.COMPANIES); scrollToSection('segments'); }}
              className="shimmer group relative px-8 py-5 bg-brand-gold text-brand-purple shadow-lg hover:shadow-brand-gold/50 transition-all w-full md:w-64 text-left overflow-hidden"
            >
              <span className="block text-xs font-bold text-brand-purple/70 uppercase mb-1 tracking-widest">Camino 2</span>
              <span className="block text-2xl font-serif text-brand-purple font-bold group-hover:translate-x-1 transition-transform">Empresas →</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 animate-bounce text-brand-gold cursor-pointer opacity-70 hover:opacity-100" onClick={() => scrollToSection('about-concept')}>
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Definition Section (Qué es) */}
      <section id="about-concept" className="py-24 px-6 bg-brand-white text-center">
        <div className="container mx-auto max-w-3xl">
          <div className="inline-block p-3 mb-6 border-b-2 border-brand-gold">
            <Logo className="h-12 w-12 text-brand-purple mx-auto" />
          </div>
          <h3 className="text-sm font-bold text-brand-purple uppercase tracking-[0.3em] mb-6">Qué es Talento y Consciencia</h3>
          <div className="text-2xl md:text-3xl font-serif text-brand-gray leading-relaxed space-y-2 mb-10">
            <p className="opacity-40">No es coaching.</p>
            <p className="opacity-40">No es autoayuda.</p>
            <p className="opacity-40">No es consultoría.</p>
            <p className="text-brand-purple font-bold pt-4">
              Es una metodología y un movimiento que transforma tu vida profesional desde tu esencia.
            </p>
          </div>
          <p className="text-lg font-light text-gray-600 mb-8">
            Una disciplina nueva: <strong className="text-brand-gray">Consciencia Aplicada al Talento y al Liderazgo.</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-xs font-bold text-brand-gray/60 uppercase tracking-wider">
            <span>• Psicología profunda</span>
            <span>• Propósito profesional</span>
            <span>• Estrategia en acción</span>
            <span>• Abundancia</span>
          </div>
        </div>
      </section>

      {/* Segmentation Section */}
      <section id="segments" className="py-32 px-6 bg-white relative">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            
            {/* People Column */}
            <div className={`transition-all duration-700 ${activeSegment === Segment.COMPANIES ? 'opacity-40 blur-sm grayscale' : 'opacity-100'}`}>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-brand-purple text-brand-gold p-3 rounded-full"><Users size={24}/></div>
                <h3 className="text-2xl font-serif text-brand-purple font-bold uppercase tracking-wide">Camino para Personas</h3>
              </div>
              <h4 className="text-3xl font-serif text-brand-gray mb-4">Vuelve a ti. Encuentra tu verdad.</h4>
              <p className="text-lg text-gray-500 italic mb-8 border-l-4 border-brand-gold pl-4">
                "Aquí no te ayudamos a ser más. Te ayudamos a volver a ser tú."
              </p>
              
              <div className="bg-brand-white p-8 mb-8 rounded-sm">
                <p className="font-bold text-brand-purple text-sm uppercase tracking-widest mb-4">Este camino es para ti si:</p>
                <ul className="space-y-3 text-brand-gray/80 font-light">
                  {['Estás en transición profesional o existencial.', 'Sientes que tu éxito ya no te llena.', 'Tu vida o tu trabajo ya no encajan.', 'Buscas claridad profunda sobre quién eres.', 'Quieres dejar de traicionarte por miedo.'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-brand-gold mt-1">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8 space-y-4">
                <div className="flex gap-4 items-start">
                   <Target className="text-brand-purple shrink-0 mt-1" size={20} />
                   <div>
                     <strong className="block text-brand-purple font-serif text-lg">Diagnóstico Evolutivo (Test + GPT)</strong>
                     <span className="text-sm text-gray-500">Descubre en qué fase estás y qué necesitas ahora.</span>
                   </div>
                </div>
                <div className="flex gap-4 items-start">
                   <Star className="text-brand-purple shrink-0 mt-1" size={20} />
                   <div>
                     <strong className="block text-brand-purple font-serif text-lg">Claridad Profesional</strong>
                     <span className="text-sm text-gray-500">Reconecta con tu identidad, tu talento real y tu dirección vital.</span>
                   </div>
                </div>
                 <div className="flex gap-4 items-start">
                   <Award className="text-brand-purple shrink-0 mt-1" size={20} />
                   <div>
                     <strong className="block text-brand-purple font-serif text-lg">Mentoría Propósito & Talento</strong>
                     <span className="text-sm text-gray-500">Proceso profundo para limpiar creencias y decidir.</span>
                   </div>
                </div>
              </div>

              <button 
                onClick={() => setIsDiagnosticOpen(true)}
                className="w-full py-4 border border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-white transition-all font-bold tracking-widest uppercase text-xs"
              >
                Descubre tu nivel y empieza tu camino
              </button>
            </div>

            {/* Companies Column */}
            <div className={`transition-all duration-700 ${activeSegment === Segment.PEOPLE ? 'opacity-40 blur-sm grayscale' : 'opacity-100'}`}>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-brand-gold text-brand-purple p-3 rounded-full"><Briefcase size={24}/></div>
                <h3 className="text-2xl font-serif text-brand-purple font-bold uppercase tracking-wide">Camino para Empresas</h3>
              </div>
              <h4 className="text-3xl font-serif text-brand-gray mb-4">Liderazgo con alma.</h4>
              <p className="text-lg text-gray-500 italic mb-8 border-l-4 border-brand-purple pl-4">
                "La empresa solo puede llegar tan lejos como la consciencia de sus líderes."
              </p>

              <div className="bg-brand-white p-8 mb-8 rounded-sm">
                <p className="font-bold text-brand-purple text-sm uppercase tracking-widest mb-4">¿Qué transformamos?</p>
                <ul className="space-y-3 text-brand-gray/80 font-light">
                  {['Liderazgo alineado y con propósito.', 'Equipos conectados y comprometidos.', 'Culturas sin miedo, centradas en la verdad.', 'Talento vivo, no quemado.', 'Productividad consciente y sostenible.'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-brand-purple mt-1">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8 space-y-4">
                <div className="flex gap-4 items-start">
                   <ShieldCheck className="text-brand-gold shrink-0 mt-1" size={20} />
                   <div>
                     <strong className="block text-brand-purple font-serif text-lg">Liderazgo Consciente (CEOs y directivos)</strong>
                     <span className="text-sm text-gray-500">Transformación humana y estratégica.</span>
                   </div>
                </div>
                <div className="flex gap-4 items-start">
                   <Globe className="text-brand-gold shrink-0 mt-1" size={20} />
                   <div>
                     <strong className="block text-brand-purple font-serif text-lg">Empresa Consciente (B2B)</strong>
                     <span className="text-sm text-gray-500">Diagnóstico + intervención + cultura evolucionada.</span>
                   </div>
                </div>
              </div>

              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full py-4 bg-brand-purple text-white border border-brand-purple hover:bg-brand-purple/90 transition-all font-bold tracking-widest uppercase text-xs"
              >
                Agenda una sesión estratégica
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="py-32 bg-brand-purple text-white overflow-hidden relative">
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="text-center mb-20">
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Nuestro Método</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">La Espiral de Evolución Profesional</h2>
            <p className="text-brand-white/80 text-xl max-w-2xl mx-auto font-light">
              Es transformación real, profunda y aplicable. Un camino en 5 niveles:
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-brand-gold/30 transform md:-translate-x-1/2"></div>

            {[
              { title: "Despertar", desc: "Ver dónde te desconectaste y qué ya no encaja." },
              { title: "Limpieza", desc: "Soltar identidades, creencias, máscaras y condicionamientos." },
              { title: "Claridad", desc: "Reconectar con tu esencia, tu talento real y tu propósito." },
              { title: "Creación", desc: "Construir una vida, carrera o negocio alineado." },
              { title: "Expansión", desc: "Escalar tu impacto sin perder tu alma." }
            ].map((step, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:w-1/2 p-6"></div>
                <div className="absolute left-4 md:left-1/2 w-10 h-10 bg-brand-purple border-2 border-brand-gold rounded-full z-10 transform -translate-x-1/2 flex items-center justify-center">
                  <span className="text-brand-gold font-bold text-sm">{index + 1}</span>
                </div>
                <div className="md:w-1/2 p-6 pl-20 md:pl-12 md:pr-12 md:text-center lg:text-left">
                  <div className={index % 2 !== 0 ? 'md:text-right' : 'md:text-left'}>
                    <h3 className="text-2xl font-serif text-brand-gold mb-2">{step.title}</h3>
                    <p className="text-brand-white/80">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiation */}
      <section id="differentiation" className="py-24 px-6 bg-brand-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-brand-purple/60 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Por qué somos diferentes</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-purple mb-6">El mundo profesional está saturado de ego</h2>
            <p className="text-brand-gray">Productividad sin sentido, fórmulas vacías y consultoría sin alma.</p>
          </div>

          <div className="bg-white shadow-xl border border-brand-purple/5">
            <div className="grid grid-cols-2 bg-brand-purple/5 border-b border-brand-purple/10">
              <div className="p-6 text-center font-bold text-gray-400 uppercase tracking-widest text-xs">Ellos</div>
              <div className="p-6 text-center font-bold text-brand-purple uppercase tracking-widest text-xs">Nosotros</div>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                { them: "Motivación", us: "Consciencia" },
                { them: "Estrategia fría", us: "Estrategia con alma" },
                { them: "Coaching genérico", us: "Cirugía profesional del alma" },
                { them: "Productividad vacía", us: "Productividad consciente" },
                { them: "Éxito desde el ego", us: "Resultados desde el ser" },
                { them: "Escasez", us: "Abundancia y colaboración" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-2">
                  <div className="p-6 text-center text-gray-500 font-light text-sm">{row.them}</div>
                  <div className="p-6 text-center font-medium text-brand-purple bg-brand-purple/5 text-sm border-l border-brand-purple/10">
                    {row.us}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-10 text-center bg-brand-purple text-white">
              <p className="font-serif text-xl italic text-brand-gold">"Talento y Consciencia no te llena de información. Te vacía de lo que te desconecta."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="founder" className="py-24 px-6 bg-white">
        <div className="container mx-auto max-w-5xl flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-5/12">
                <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden shadow-lg">
                   {/* Placeholder for Pablo Image */}
                   <div className="w-full h-full bg-brand-gray/10 flex items-center justify-center text-brand-gray/30">
                      <Users size={64} />
                   </div>
                   <div className="absolute bottom-0 left-0 w-full bg-white p-6 border-t-4 border-brand-gold">
                      <p className="font-serif font-bold text-brand-purple text-lg">Pablo Fernández</p>
                      <p className="text-xs text-gray-500 mt-1">Guía evolutivo · Mentor de propósito</p>
                   </div>
                </div>
            </div>
            <div className="md:w-7/12">
                <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-2 block">Sobre el Fundador</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-purple mb-8">Visión y Experiencia</h2>
                <p className="text-brand-gray text-lg leading-relaxed mb-6 font-light">
                   Después de más de 20 años en el mundo empresarial, entendí algo crucial:
                </p>
                <blockquote className="text-xl font-serif text-brand-purple border-l-4 border-brand-gold pl-6 py-2 mb-8 italic">
                  "El mayor punto de apalancamiento de una persona o una empresa no es su talento… es su nivel de consciencia."
                </blockquote>
                <p className="text-brand-gray text-lg leading-relaxed mb-8 font-light">
                   Mi visión es crear una nueva generación de líderes, negocios y culturas que escalen sin perder el alma. Acompaño a personas y empresas a reconectar con su esencia, activar su talento y liderar desde la verdad.
                </p>
                <button className="text-brand-purple border-b border-brand-purple pb-1 font-bold text-sm hover:text-brand-gold hover:border-brand-gold transition-colors uppercase tracking-widest">
                  Conoce mi historia
                </button>
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-brand-white">
        <div className="container mx-auto max-w-4xl text-center">
           <h2 className="text-3xl font-serif text-brand-purple mb-12">Testimonios</h2>
           <div className="grid md:grid-cols-3 gap-8">
             {[
               { quote: "Pasé de liderar en automático a liderar desde mi centro.", author: "CEO sector tecnológico" },
               { quote: "No es coaching. Es cirugía del alma profesional.", author: "Emprendedora, salud" },
               { quote: "Rediseñé mi rumbo profesional desde mi verdad.", author: "Profesional en reinvención" }
             ].map((t, i) => (
               <div key={i} className="bg-white p-8 shadow-sm border-t-4 border-brand-gold">
                 <Quote size={24} className="text-brand-purple/20 mb-4 mx-auto"/>
                 <p className="text-brand-gray mb-6 italic">"{t.quote}"</p>
                 <p className="text-xs font-bold text-brand-purple uppercase tracking-widest">— {t.author}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Movement Section */}
      <section className="py-20 px-6 bg-brand-purple text-white text-center">
        <div className="container mx-auto max-w-3xl">
           <Logo className="h-16 w-16 text-brand-gold mx-auto mb-8" />
           <h2 className="text-3xl font-serif mb-6">Nuestro Movimiento</h2>
           <p className="text-xl font-light mb-8">
             Talento y Consciencia no es una marca. Es una forma nueva de operar en el mundo.
           </p>
           <div className="grid md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto mb-10 text-brand-white/80 text-sm">
             <div className="flex items-center gap-2"><span className="text-brand-gold">•</span> Una comunidad global de líderes conscientes</div>
             <div className="flex items-center gap-2"><span className="text-brand-gold">•</span> Una plataforma educativa transformadora</div>
             <div className="flex items-center gap-2"><span className="text-brand-gold">•</span> Un modelo de empresa consciente</div>
             <div className="flex items-center gap-2"><span className="text-brand-gold">•</span> Experiencias y retiros</div>
           </div>
           <p className="font-serif text-2xl text-brand-gold italic">"No venimos a competir. Venimos a elevar."</p>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-32 px-6 bg-brand-white text-brand-gray relative overflow-hidden border-t border-gray-200">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-brand-purple">¿Estás listo para dejar de traicionarte profesionalmente?</h2>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center mt-12">
                <button 
                    onClick={() => setIsDiagnosticOpen(true)}
                    className="flex flex-col items-center justify-center bg-brand-purple text-white px-10 py-6 rounded-sm hover:bg-brand-purple/90 transition-all shadow-xl"
                >
                    <span className="text-xs font-bold tracking-widest uppercase text-brand-gold mb-1">Personas</span>
                    <span className="text-lg font-serif">Haz tu diagnóstico</span>
                </button>
                <button 
                    className="flex flex-col items-center justify-center bg-white border border-brand-purple text-brand-purple px-10 py-6 rounded-sm hover:bg-gray-50 transition-all shadow-md"
                >
                     <span className="text-xs font-bold tracking-widest uppercase text-brand-purple/70 mb-1">Empresas</span>
                     <span className="text-lg font-serif">Agenda tu sesión estratégica</span>
                </button>
            </div>
        </div>
      </section>

      <footer className="bg-[#2a1a4a] py-12 px-6 text-brand-white/40 text-xs border-t border-white/5">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3 opacity-70">
              <Logo className="w-6 h-6" />
              <span className="font-serif text-brand-gold">Talento y Consciencia</span>
            </div>
            <div>© 2026. Todos los derechos reservados.</div>
        </div>
      </footer>

      <DiagnosticModal isOpen={isDiagnosticOpen} onClose={() => setIsDiagnosticOpen(false)} />
    </div>
  );
};

export default App;