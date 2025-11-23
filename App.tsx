import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Check, 
  Menu, 
  X, 
  ChevronRight, 
  Lock,
  Scissors,
  User,
  Instagram,
  Mail,
  Globe,
  Briefcase,
  ChevronDown,
  Camera,
  ArrowRight,
  Star,
  Minus
} from 'lucide-react';
import { ChatBot } from './components/ChatBot';

const THEME = {
  colors: {
    black: '#000000',
    darkGray: '#0D0D0D',
    gold: '#D4AF37',
    white: '#FFFFFF',
    textGray: '#9CA3AF',
  }
};

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
}

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
            setIsVisible(true);
        }
      });
    });
    if (domRef.current) observer.observe(domRef.current);
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/10 group">
      <button 
        className="w-full py-6 flex justify-between items-center text-left hover:text-[#D4AF37] transition-colors"
        onClick={onClick}
      >
        <span className="text-base md:text-xl font-serif pr-4 group-hover:pl-2 transition-all duration-300">{question}</span>
        <ChevronDown 
          className={`transition-transform duration-300 min-w-[20px] ${isOpen ? 'rotate-180 text-[#D4AF37]' : 'text-gray-500'}`} 
        />
      </button>
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-48 opacity-100 mb-6' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-gray-400 font-light leading-relaxed pr-8 pl-2 border-l border-[#D4AF37]/30 text-sm md:text-base">
          {answer}
        </p>
      </div>
    </div>
  );
};

export default function WorldCupGroomingSuite() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState('idle');

  // Intro Loader Effect
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    const scrollHandler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', scrollHandler);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', scrollHandler);
    };
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 2000);
  };

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black z-50 flex items-center justify-center flex-col">
        <div className="animate-pulse mb-4">
           <Scissors color={THEME.colors.gold} size={48} strokeWidth={1} />
        </div>
        <h1 className="text-white text-2xl font-serif tracking-widest uppercase fade-in">
          World Cup Grooming Suite
        </h1>
        <div className="w-24 h-[1px] bg-white/20 mt-4 overflow-hidden relative">
          <div className="absolute inset-0 bg-[#D4AF37] animate-progress" />
        </div>
        <style>{`
          @keyframes progress {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .animate-progress { animation: progress 1.5s infinite linear; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#D4AF37] selection:text-black overflow-x-hidden pb-20 md:pb-0 relative">
       {/* Film Grain Overlay */}
       <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[60] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* Styles & Fonts Injection */}
      <style>{`
        .gold-glow { box-shadow: 0 0 30px rgba(212, 175, 55, 0.15); }
        .text-gold { color: #D4AF37; }
        .bg-gold { background-color: #D4AF37; }
        .border-gold { border-color: #D4AF37; }
        
        .input-field {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          transition: all 0.3s ease;
        }
        .input-field:focus {
          border-color: #D4AF37;
          background: rgba(255,255,255,0.05);
          outline: none;
        }
        
        /* Hide Scrollbar for horizontal scrolling zones */
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        /* Marquee Animation */
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-500 border-b border-white/5 ${scrolled ? 'bg-black/90 backdrop-blur-lg py-3 md:py-4 shadow-2xl' : 'bg-transparent py-4 md:py-6'}`}>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 z-50">
            <Scissors size={20} className="text-[#D4AF37] md:w-6 md:h-6" />
            <span className="font-serif font-bold tracking-wider text-xs md:text-base">WCGS 2026</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-light tracking-wide text-gray-300">
            <a href="#essence" className="hover:text-[#D4AF37] transition-colors">Essence</a>
            <a href="#services" className="hover:text-[#D4AF37] transition-colors">Services</a>
            <a href="#locations" className="hover:text-[#D4AF37] transition-colors">Locations</a>
            <a href="#protocol" className="hover:text-[#D4AF37] transition-colors">Protocol</a>
            <a 
              href="#apply" 
              className="px-6 py-2 border border-white/20 rounded hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all uppercase text-xs tracking-widest bg-white/5 hover:bg-white/10"
            >
              Request Access
            </a>
          </div>

          <button 
            className="md:hidden z-50 text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-black z-40 flex flex-col justify-center items-center gap-8 transition-transform duration-500 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <a href="#essence" onClick={() => setMenuOpen(false)} className="text-3xl font-serif hover:text-[#D4AF37]">Essence</a>
            <a href="#services" onClick={() => setMenuOpen(false)} className="text-3xl font-serif hover:text-[#D4AF37]">Services</a>
            <a href="#locations" onClick={() => setMenuOpen(false)} className="text-3xl font-serif hover:text-[#D4AF37]">Locations</a>
            <a href="#protocol" onClick={() => setMenuOpen(false)} className="text-3xl font-serif hover:text-[#D4AF37]">Protocol</a>
            <a href="#apply" onClick={() => setMenuOpen(false)} className="text-[#D4AF37] text-xl border-b border-[#D4AF37] pb-1 mt-4">Request Access</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[100svh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503951914875-befbb7135952?q=80&w=2670&auto=format&fit=crop" 
            alt="Luxury Grooming" 
            className="w-full h-full object-cover opacity-40 grayscale object-center transform scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center justify-center h-full pt-16 md:pt-0">
          <FadeIn>
            <div className="inline-flex items-center gap-2 border border-white/10 bg-white/5 backdrop-blur-md px-3 py-1.5 md:px-4 rounded-full mb-6 md:mb-8 hover:border-[#D4AF37]/50 transition-colors cursor-default">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              <span className="text-[9px] md:text-xs uppercase tracking-widest text-gray-300">FIFA World Cup 2026™ Exclusive</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={200}>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-bold leading-[1.1] md:leading-[0.9] tracking-tight mb-6 md:mb-8 font-serif break-words max-w-[90vw]">
              Uncompromising <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-600 italic">Precision.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={400}>
            <p className="text-sm sm:text-base md:text-xl text-gray-300 font-light max-w-lg md:max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed px-2 md:px-4">
              The only security-cleared grooming concierge for national teams. Privacy and precision delivered directly to your suite.
            </p>
          </FadeIn>

          <FadeIn delay={600}>
            <div className="flex flex-col w-full sm:w-auto md:flex-row gap-4 justify-center items-center">
              <a href="#apply" className="bg-[#D4AF37] text-black w-full sm:w-auto px-8 md:px-10 py-4 rounded-sm font-bold text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors duration-300 text-center shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                Secure Allocation
              </a>
              <a href="#essence" className="group w-full sm:w-auto flex items-center justify-center gap-2 text-white/70 hover:text-white px-8 py-4 transition-colors text-xs uppercase tracking-[0.2em]">
                Discover The Suite <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform"/>
              </a>
            </div>
          </FadeIn>
        </div>
      </header>

      {/* Infinite Marquee - Trust Ticker */}
      <div className="border-y border-white/10 bg-[#050505] py-4 md:py-6 overflow-hidden relative">
        <div className="max-w-[1200px] mx-auto px-6 mb-2 md:mb-0">
             <p className="text-center md:text-left text-[10px] md:text-xs text-gray-600 uppercase tracking-[0.4em] mb-4">Trusted By Athletes From</p>
        </div>
        
        {/* Mobile Marquee */}
        <div className="flex whitespace-nowrap overflow-hidden md:justify-center">
            <div className="flex animate-marquee md:animate-none items-center gap-12 md:gap-20 md:w-full md:justify-center opacity-40 grayscale">
               {/* Duplicated for smooth loop on mobile */}
               {["PREMIER LEAGUE", "LA LIGA", "BUNDESLIGA", "SERIE A", "LIGUE 1", "PREMIER LEAGUE", "LA LIGA", "BUNDESLIGA", "SERIE A", "LIGUE 1"].map((league, i) => (
                   <span key={i} className="font-serif text-base md:text-xl tracking-wider shrink-0">{league}</span>
               ))}
            </div>
        </div>
      </div>

      {/* The Essence (Brand Summary) */}
      <section id="essence" className="py-20 md:py-32 bg-black relative">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <FadeIn>
                <div className="relative group">
                    <div className="absolute inset-0 bg-[#D4AF37]/10 transform translate-x-4 translate-y-4 rounded-sm transition-transform group-hover:translate-x-2 group-hover:translate-y-2 duration-500 hidden md:block"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop" 
                        className="rounded-sm opacity-90 relative z-10 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl w-full aspect-[4/5] object-cover" 
                        alt="Barber detail"
                    />
                    <div className="absolute -bottom-6 -left-2 md:-left-6 bg-[#111] p-4 md:p-6 border border-white/10 z-20 shadow-xl max-w-[160px] md:max-w-[200px]">
                        <p className="font-serif text-2xl md:text-3xl text-[#D4AF37] mb-1">100%</p>
                        <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-gray-400">Discretion Guaranteed</p>
                    </div>
                </div>
            </FadeIn>
            
            <FadeIn delay={200}>
                <div className="mt-8 md:mt-0">
                    <h2 className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] mb-4">The Philosophy</h2>
                    <h3 className="text-3xl md:text-5xl font-serif font-medium mb-6 md:mb-8 leading-tight">
                        Look sharp for media.<br/>
                        Focus on the match.
                    </h3>
                    <p className="text-gray-400 text-sm md:text-lg leading-relaxed mb-6 font-light">
                        We deliver world-class grooming that keeps athletes ready for matchday and personal appearances—without disrupting their schedule or privacy.
                    </p>
                    
                    <ul className="space-y-4 md:space-y-6 mt-8 md:mt-10 border-t border-white/10 pt-8">
                        {[
                            { title: 'Precision', desc: 'Japanese steel. Masters-level barbers only.' },
                            { title: 'Privacy', desc: 'No photos, no posts, full discretion.' },
                            { title: 'Logistics', desc: 'We integrate with team security protocols.' }
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-4 group cursor-default">
                                <div className="bg-white/5 p-3 rounded-full group-hover:bg-[#D4AF37]/20 transition-colors">
                                    <Check size={14} className="text-[#D4AF37]" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-white text-base md:text-lg group-hover:text-[#D4AF37] transition-colors">{item.title}</h4>
                                    <p className="text-xs md:text-sm text-gray-500 font-light">{item.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </FadeIn>
        </div>
      </section>

      {/* HORIZONTAL SCROLL GALLERY (Mobile Optimized) */}
      <section className="py-20 md:py-24 bg-[#050505] overflow-hidden">
        <div className="max-w-[1200px] mx-auto">
           <div className="px-6 mb-8 md:mb-12 flex flex-col md:flex-row justify-between md:items-end">
                <FadeIn>
                    <h2 className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] mb-2">Visual Evidence</h2>
                    <h3 className="text-3xl md:text-4xl font-serif">The Standard</h3>
                </FadeIn>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 mt-4 md:mt-0">
                    <Camera size={14} />
                    <span>Swipe to explore</span>
                    <ArrowRight size={14} className="md:hidden animate-bounce-x" />
                </div>
           </div>
           
           {/* Desktop: Grid / Mobile: Carousel */}
           <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 pb-8 md:grid md:grid-cols-4 md:gap-4 md:h-[600px] md:pb-0 hide-scrollbar">
              
              {/* Card 1 */}
              <div className="min-w-[85vw] md:min-w-0 md:col-span-2 md:row-span-2 relative group overflow-hidden snap-center rounded-sm">
                  <img src="https://images.unsplash.com/photo-1599351431202-6e0c06e73997?q=80&w=2000&auto=format&fit=crop" className="w-full h-[400px] md:h-full object-cover opacity-60 grayscale group-hover:scale-105 transition-transform duration-700" alt="Shave" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent md:hidden" />
                  <div className="absolute bottom-6 left-6">
                      <h4 className="font-serif text-2xl text-white mb-1 md:hidden">The Shave</h4>
                      <span className="bg-black/80 px-3 py-1 text-[10px] uppercase tracking-widest text-white border border-white/10">Hot Towel Service</span>
                  </div>
              </div>

              {/* Card 2 */}
              <div className="min-w-[40vw] md:min-w-0 md:col-span-1 md:row-span-1 relative group overflow-hidden snap-center rounded-sm">
                  <img src="https://images.unsplash.com/photo-1622287162716-f311baa3a29b?q=80&w=2000&auto=format&fit=crop" className="w-full h-[400px] md:h-full object-cover opacity-60 grayscale group-hover:scale-105 transition-transform duration-700" alt="Tools" />
              </div>

              {/* Card 3 */}
              <div className="min-w-[85vw] md:min-w-0 md:col-span-1 md:row-span-2 relative group overflow-hidden snap-center rounded-sm">
                   <img src="https://images.unsplash.com/photo-1512690459411-b9245aed8ad5?q=80&w=2000&auto=format&fit=crop" className="w-full h-[400px] md:h-full object-cover opacity-60 grayscale group-hover:scale-105 transition-transform duration-700" alt="Profile" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent md:hidden" />
                   <div className="absolute bottom-6 left-6">
                      <h4 className="font-serif text-2xl text-white mb-1 md:hidden">Match Ready</h4>
                      <span className="bg-black/80 px-3 py-1 text-[10px] uppercase tracking-widest text-white border border-white/10">Matchday Fade</span>
                  </div>
              </div>

              {/* Card 4 - Metric */}
              <div className="min-w-[50vw] md:min-w-0 md:col-span-1 md:row-span-1 relative group overflow-hidden bg-[#111] flex items-center justify-center border border-white/5 snap-center rounded-sm">
                  <div className="text-center p-6 w-full">
                      <h4 className="font-serif text-4xl mb-2 text-[#D4AF37]">45m</h4>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">Avg Session Time</p>
                  </div>
              </div>
           </div>
        </div>
      </section>

      {/* Services Grid (Brutalist Layout - Horizontal Scroll on Mobile) */}
      <section id="services" className="py-20 md:py-24 bg-black border-y border-white/5">
        <div className="max-w-[1200px] mx-auto md:px-6">
            <div className="mb-10 md:mb-16 px-6 md:px-0 md:flex justify-between items-end">
                <FadeIn>
                    <h2 className="text-4xl md:text-5xl font-serif">The Collection</h2>
                </FadeIn>
                <FadeIn delay={100}>
                    <p className="text-gray-400 mt-4 md:mt-0 max-w-sm font-light border-l border-[#D4AF37] pl-4 text-sm md:text-base">
                        Curated services designed for the demands of the modern footballer.
                    </p>
                </FadeIn>
            </div>

            {/* Mobile: Horizontal Snap Scroll, Desktop: Grid */}
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 pb-8 md:grid md:grid-cols-3 md:gap-8 md:px-0 hide-scrollbar">
                {[
                    {
                        icon: <Scissors size={32} />,
                        title: "The Matchday Cut",
                        desc: "Precision fading and scissor work tailored to HD broadcast standards. Sharp, enduring, and styled for 90+ minutes of intensity.",
                        price: "Starting at $250"
                    },
                    {
                        icon: <User size={32} />,
                        title: "The Signature Shave",
                        desc: "Hot towel therapy followed by a single-blade razor shave. Designed to relax the nervous system before high-pressure fixtures.",
                        price: "Starting at $150"
                    },
                    {
                        icon: <Star size={32} />,
                        title: "Full Squad Concierge",
                        desc: "Dedicated barber assigned to a full team or federation for the duration of the tournament. 24/7 on-call availability.",
                        price: "Retainer Only"
                    }
                ].map((service, index) => (
                    <div key={index} className="min-w-[85vw] md:min-w-0 snap-center">
                        <FadeIn delay={index * 200}>
                            <div className="group relative bg-[#0A0A0A] p-8 md:p-10 border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-500 md:hover:-translate-y-2 h-full flex flex-col justify-between active:scale-[0.98] transition-transform rounded-sm">
                                <div>
                                    <div className="text-[#D4AF37] mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-2xl font-serif mb-4 group-hover:text-white transition-colors">{service.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-8 font-light">{service.desc}</p>
                                </div>
                                <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-4">
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] opacity-80">
                                        {service.price}
                                    </div>
                                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] group-hover:text-black transition-all">
                                        <ChevronRight size={14} />
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* NEW SECTION: The Arsenal (Bento Grid) */}
      <section className="py-20 md:py-24 bg-[#080808]">
        <div className="max-w-[1200px] mx-auto px-6">
            <div className="mb-10 md:mb-12">
                <FadeIn>
                    <h2 className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] mb-2">The Arsenal</h2>
                    <h3 className="text-3xl md:text-4xl font-serif mb-4">Tools of the Trade</h3>
                    <p className="text-gray-400 font-light max-w-md text-sm md:text-base">
                        We don't just cut hair; we engineer aesthetics.
                    </p>
                </FadeIn>
            </div>

            {/* Bento Grid Layout - Optimized for Mobile (2 columns instead of vertical stack) */}
            <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-2 gap-3 md:gap-4 h-[400px] md:h-[500px]">
                {/* Large Item */}
                <div className="col-span-2 md:col-span-2 md:row-span-2 relative bg-[#111] rounded-sm overflow-hidden group border border-white/5">
                    <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" className="opacity-40 grayscale w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Tools" />
                    <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full bg-gradient-to-t from-black to-transparent">
                        <Briefcase className="text-[#D4AF37] mb-3" size={24} />
                        <h4 className="font-serif text-xl md:text-2xl text-white mb-2">Mizutani Precision</h4>
                        <p className="text-gray-400 text-xs md:text-sm font-light hidden md:block">Handcrafted Japanese steel for microscopic precision.</p>
                    </div>
                </div>

                {/* Small Item 1 */}
                <div className="col-span-1 bg-[#111] p-4 md:p-6 rounded-sm border border-white/5 flex flex-col justify-center hover:border-[#D4AF37]/30 transition-colors">
                    <Shield className="text-[#D4AF37] mb-3 opacity-80" size={20} />
                    <h4 className="font-serif text-sm md:text-lg text-white mb-1">Medical Grade</h4>
                    <p className="text-[10px] md:text-xs text-gray-500 leading-relaxed hidden md:block">Hospital-standard sterilization protocols for every client.</p>
                </div>

                {/* Small Item 2 */}
                <div className="col-span-1 bg-[#111] p-4 md:p-6 rounded-sm border border-white/5 flex flex-col justify-center hover:border-[#D4AF37]/30 transition-colors">
                    <Star className="text-[#D4AF37] mb-3 opacity-80" size={20} />
                    <h4 className="font-serif text-sm md:text-lg text-white mb-1">Premium Product</h4>
                    <p className="text-[10px] md:text-xs text-gray-500 leading-relaxed hidden md:block">Exclusively using Tom Ford and Aesop grooming products.</p>
                </div>
            </div>
        </div>
      </section>

      {/* HORIZONTAL SCROLL: Host Cities Map */}
      <section id="locations" className="py-20 md:py-24 bg-black relative overflow-hidden">
         <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-10 md:mb-12">
                <FadeIn>
                    <Globe className="mx-auto text-[#D4AF37] mb-4 md:mb-6" size={32} strokeWidth={1} />
                    <h2 className="text-3xl md:text-5xl font-serif mb-4 md:mb-6">The 2026 Circuit</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto font-light text-sm md:text-base">
                        Our mobile units are strategically positioned across all major host cities in the USA, Canada, and Mexico.
                    </p>
                </FadeIn>
            </div>

            <FadeIn delay={200}>
                {/* Horizontal Scroll on Mobile, Grid on Desktop */}
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 md:grid md:grid-cols-4 md:pb-0 hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
                    {[
                        { region: "USA East", cities: ["New York/NJ", "Miami", "Boston", "Philadelphia"] },
                        { region: "USA West", cities: ["Los Angeles", "San Francisco", "Seattle", "Houston"] },
                        { region: "Canada", cities: ["Toronto", "Vancouver"] },
                        { region: "Mexico", cities: ["Mexico City", "Monterrey", "Guadalajara"] },
                    ].map((hub, i) => (
                        <div key={i} className="min-w-[75vw] md:min-w-0 snap-center bg-[#0D0D0D] p-6 md:p-8 border-t-2 border-white/10 hover:border-[#D4AF37] transition-colors group rounded-sm">
                            <h4 className="text-[#D4AF37] font-serif text-xl md:text-2xl mb-4 md:mb-6 group-hover:text-white transition-colors">{hub.region}</h4>
                            <ul className="space-y-2 md:space-y-3">
                                {hub.cities.map((city, j) => (
                                    <li key={j} className="text-sm text-gray-500 flex items-center gap-3">
                                        <div className="w-1 h-1 bg-[#D4AF37] rounded-full"></div> {city}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </FadeIn>
         </div>
      </section>

      {/* NEW SECTION: The Protocol (FAQ) */}
      <section id="protocol" className="py-20 md:py-24 bg-[#050505] border-t border-white/5">
        <div className="max-w-[800px] mx-auto px-6">
            <div className="text-center mb-12 md:mb-16">
                <h2 className="text-3xl md:text-4xl font-serif mb-4">The Protocol</h2>
                <p className="text-gray-500 text-xs md:text-sm uppercase tracking-widest">Security and logistical frameworks.</p>
            </div>
            
            <div className="space-y-2">
                {[
                    { q: "How do you handle team hotel security?", a: "We coordinate directly with the Team Liaison Officer (TLO) and Hotel Security Director 48 hours prior to arrival to ensure clearance badges are issued." },
                    { q: "Is there a Non-Disclosure Agreement?", a: "Yes. Every barber signs a strict NDA covering player conversations, injury status, and location data. Breach of contract results in immediate termination and legal action." },
                    { q: "Can you service the whole team in one day?", a: "Yes. For full squads, we deploy a team of 3 Master Barbers to complete 25+ services within a 5-hour window to minimize schedule disruption." },
                    { q: "Do you bring your own equipment?", a: "We bring a fully self-contained mobile setup, including lighting, sanitization stations, and chairs if hotel seating is inadequate." },
                    { q: "What currencies do you accept?", a: "We operate on a pre-paid retainer basis for federations. Individual bookings can be settled via secure digital invoice (USD/EUR/GBP)." }
                ].map((item, index) => (
                    <AccordionItem 
                        key={index}
                        question={item.q}
                        answer={item.a}
                        isOpen={activeAccordion === index}
                        onClick={() => toggleAccordion(index)}
                    />
                ))}
            </div>
        </div>
      </section>

      {/* Security & Reliability */}
      <section className="py-20 md:py-32 bg-black relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#111] to-transparent pointer-events-none" />
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-10 md:gap-16">
            <FadeIn>
                <div className="border-l-2 border-[#D4AF37] pl-6 md:pl-8 py-4">
                    <h2 className="text-3xl md:text-4xl font-serif mb-4 md:mb-6">Security Clearance <br/> & Privacy</h2>
                    <p className="text-gray-400 text-base md:text-lg font-light leading-relaxed">
                        We understand the protocols surrounding national teams. Our staff undergoes rigorous background checks and signs strict NDAs.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-6 md:gap-8 mt-8 md:mt-12">
                    <div>
                        <Shield className="text-[#D4AF37] mb-4" size={28} strokeWidth={1}/>
                        <h4 className="font-bold mb-2 text-sm md:text-base">NDA Protected</h4>
                        <p className="text-xs md:text-sm text-gray-500">Legal confidentiality binding for all staff.</p>
                    </div>
                    <div>
                        <Lock className="text-[#D4AF37] mb-4" size={28} strokeWidth={1}/>
                        <h4 className="font-bold mb-2 text-sm md:text-base">No Phones Policy</h4>
                        <p className="text-xs md:text-sm text-gray-500">Barbers surrender devices before entering player zones.</p>
                    </div>
                </div>
            </FadeIn>
            <FadeIn delay={200}>
                <div className="bg-[#0A0A0A] p-6 md:p-12 rounded-sm border border-white/5 relative shadow-2xl mt-8 md:mt-0">
                    <div className="absolute top-0 right-0 p-8 opacity-20">
                        <Star size={64} className="text-[#D4AF37]" fill="#D4AF37"/>
                    </div>
                    <div className="flex items-center gap-4 mb-6 md:mb-8">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-800 flex items-center justify-center font-serif text-[#D4AF37] text-lg md:text-xl border border-white/10">
                            "
                        </div>
                        <div>
                            <p className="text-white font-medium text-sm md:text-base">Player Liaison Officer</p>
                            <p className="text-[9px] md:text-[10px] text-gray-500 uppercase tracking-wider">Top 5 European Federation</p>
                        </div>
                    </div>
                    <p className="text-lg md:text-xl text-gray-300 font-serif italic leading-loose">
                        "The level of professionalism was unmatched. They came to the hotel, set up a sterile environment, cut 12 players in 4 hours, and left without a single photo being leaked. Perfect execution."
                    </p>
                </div>
            </FadeIn>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-20 md:py-32 bg-[#050505] border-t border-white/10 mb-10 md:mb-0">
        <div className="max-w-[800px] mx-auto px-6">
            <div className="text-center mb-10 md:mb-16">
                <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.2em] mb-4 block">Application Only</span>
                <h2 className="text-3xl md:text-5xl font-serif mb-4 md:mb-6">Secure Your Tournament Slot</h2>
                <p className="text-gray-400 font-light max-w-lg mx-auto text-sm md:text-base">
                    Availability is strictly limited for the 2026 World Cup window. Priority is given to full team retainers.
                </p>
            </div>

            <div className="bg-[#0D0D0D] p-6 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden rounded-sm">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
                
                {formStatus === 'success' ? (
                    <div className="text-center py-16">
                        <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Check className="text-[#D4AF37]" size={32} />
                        </div>
                        <h3 className="text-2xl font-serif text-white mb-2">Request Received</h3>
                        <p className="text-gray-400">Our concierge will contact you via WhatsApp securely within 2 hours.</p>
                        <button onClick={() => setFormStatus('idle')} className="mt-8 text-xs uppercase tracking-widest border-b border-gray-700 pb-1 text-gray-500 hover:text-white hover:border-white transition-all">
                            New Request
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleBookingSubmit} className="space-y-4 md:space-y-6">
                        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Full Name</label>
                                <input type="text" required className="w-full p-3 md:p-4 input-field rounded-sm text-sm" placeholder="e.g. Kylian..." />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Role</label>
                                <div className="relative">
                                    <select className="w-full p-3 md:p-4 input-field rounded-sm appearance-none cursor-pointer text-sm bg-transparent">
                                        <option className="bg-black">Player</option>
                                        <option className="bg-black">Agent / Representative</option>
                                        <option className="bg-black">Team Staff</option>
                                        <option className="bg-black">Federation Official</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-4 text-gray-500 pointer-events-none" size={16} />
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Team / Federation</label>
                                <input type="text" required className="w-full p-3 md:p-4 input-field rounded-sm text-sm" placeholder="e.g. France National Team" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-500">Secure Contact (WhatsApp)</label>
                                <input type="tel" required className="w-full p-3 md:p-4 input-field rounded-sm text-sm" placeholder="+1 ..." />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-gray-500">Requirements / Location</label>
                            <textarea rows={3} className="w-full p-3 md:p-4 input-field rounded-sm text-sm" placeholder="Please specify hotel area or stadium requirements..."></textarea>
                        </div>

                        <button 
                            type="submit" 
                            disabled={formStatus === 'submitting'}
                            className="w-full bg-white text-black font-bold uppercase tracking-[0.2em] py-4 md:py-5 hover:bg-[#D4AF37] transition-colors duration-300 mt-4 disabled:opacity-50 disabled:cursor-not-allowed text-xs"
                        >
                            {formStatus === 'submitting' ? 'Processing...' : 'Submit Request'}
                        </button>
                        
                        <div className="flex items-center justify-center gap-2 mt-6">
                           <Lock size={10} className="text-gray-600" />
                           <p className="text-center text-[10px] text-gray-600 uppercase tracking-wider">
                               Encrypted Submission
                           </p>
                        </div>
                    </form>
                )}
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 pt-16 pb-32 md:pb-10">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-4 gap-10 md:gap-12 mb-16 md:mb-20">
            <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                    <Scissors size={24} className="text-[#D4AF37]" />
                    <span className="font-serif font-bold tracking-wider text-xl">WCGS 2026</span>
                </div>
                <p className="text-gray-500 max-w-sm font-light leading-relaxed text-sm">
                    The premier grooming concierge for the 2026 FIFA World Cup. Serving USA, Canada, and Mexico host cities.
                </p>
            </div>
            
            <div>
                <h4 className="text-white font-serif mb-6">Concierge</h4>
                <ul className="space-y-4 text-sm text-gray-500">
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">Apply for Access</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">Services Menu</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">Host Cities Coverage</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">Protocol</li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-serif mb-6">Legal</h4>
                <ul className="space-y-4 text-sm text-gray-500">
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">Privacy Policy</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">Terms of Service</li>
                    <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">NDA Protocol</li>
                </ul>
            </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-xs text-gray-600">© 2025 World Cup Grooming Suite. All rights reserved.</p>
            <div className="flex gap-6 justify-center">
                <Instagram size={18} className="text-gray-600 hover:text-white cursor-pointer transition-colors" />
                <Mail size={18} className="text-gray-600 hover:text-white cursor-pointer transition-colors" />
            </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA - Glassmorphism */}
      <div className="fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-xl border-t border-white/10 p-4 md:hidden z-40 pb-8">
          <div className="flex gap-3">
              <a href="#apply" className="flex-1 bg-[#D4AF37] text-black text-center py-3.5 font-bold uppercase tracking-widest text-xs rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                  Request Access
              </a>
              <a href="#services" className="px-4 py-3 border border-white/20 rounded-sm flex items-center justify-center">
                  <Menu size={18} className="text-white" />
              </a>
          </div>
      </div>
      
      <ChatBot />
    </div>
  );
}