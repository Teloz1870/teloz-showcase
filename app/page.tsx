import LiquidCanvas from "./LiquidCanvas";
import { AnimatedHero } from "./components/AnimatedHero";
import { BentoGrid } from "./components/BentoGrid";
import { TiltCard } from "./components/TiltCard";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden selection:bg-teloz-gold/30">
      <LiquidCanvas />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference">
        <div className="font-cinzel text-2xl font-bold tracking-widest text-white">TELOZ</div>
        <a href="#contact" className="text-sm font-bold tracking-widest uppercase border border-white/20 px-6 py-2 rounded-full hover:bg-white hover:text-black transition-colors backdrop-blur-sm">
          Contact
        </a>
      </nav>

      {/* Hero Section */}
      <AnimatedHero />

      {/* Intro Text */}
      <section className="py-32 px-6 lg:px-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center z-10 relative">
        <div className="space-y-6">
          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl italic text-teloz-muted leading-tight border-l-2 border-teloz-gold/30 pl-8">
            "Το τέλος" δεν είναι απλά ένα τέλος – είναι ο σκοπός, το αποτέλεσμα, η απόλυτη ολοκλήρωση.
          </h2>
          <p className="text-white/60 text-lg leading-relaxed pl-8">
            Προερχόμενο από την αρχαία ελληνική φιλοσοφία, το "Τέλος" αντιπροσωπεύει την πλήρη ανάπτυξη των δυνατοτήτων ενός πράγματος. 
          </p>
        </div>
        
        <div className="space-y-6">
          <h2 className="font-cinzel text-5xl sm:text-6xl md:text-7xl font-bold text-white drop-shadow-lg">
            TELOZ
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            At Teloz, we transform the ancient concept of perfection into modern digital excellence. 
            Our AI solutions are designed to be the 'Teloz' of your technical challenges – the ultimate destination for efficiency and innovation. 
          </p>
        </div>
      </section>

      {/* Features: Bento Grid */}
      <div className="relative z-10 bg-black/40 backdrop-blur-xl border-t border-white/5 pt-10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <BentoGrid />

        {/* Features: The 3 Pillars */}
        <section className="py-32 px-6 max-w-7xl mx-auto border-t border-white/5">
          <div className="mb-20 text-center">
            <h2 className="font-playfair italic text-5xl text-white">The Three Pillars</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            <TiltCard className="p-[1px] rounded-2xl bg-gradient-to-b from-white/20 to-white/5">
              <div className="space-y-6 p-8 rounded-2xl bg-teloz-surface/90 backdrop-blur-xl h-full flex flex-col justify-center text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-teloz-gold/10 flex items-center justify-center text-teloz-gold">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                </div>
                <div>
                  <h3 className="font-cinzel text-xl tracking-widest font-bold mb-3 text-white">STRATEGY</h3>
                  <p className="text-teloz-muted">The strategic intent behind every action.</p>
                </div>
              </div>
            </TiltCard>

            <TiltCard className="p-[1px] rounded-2xl bg-gradient-to-b from-white/20 to-white/5">
              <div className="space-y-6 p-8 rounded-2xl bg-teloz-surface/90 backdrop-blur-xl h-full flex flex-col justify-center text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-teloz-gold/10 flex items-center justify-center text-teloz-gold">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.6 1.5-1.5 0-.4-.1-.8-.4-1.1-.3-.3-.4-.8-.4-1.2 0-.8.6-1.5 1.4-1.5H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.7-10-8.7Z"/></svg>
                </div>
                <div>
                  <h3 className="font-cinzel text-xl tracking-widest font-bold mb-3 text-white">DESIGN</h3>
                  <p className="text-teloz-muted">Form matches function. Beauty is purpose.</p>
                </div>
              </div>
            </TiltCard>

            <TiltCard className="p-[1px] rounded-2xl bg-gradient-to-b from-white/20 to-white/5">
              <div className="space-y-6 p-8 rounded-2xl bg-teloz-surface/90 backdrop-blur-xl h-full flex flex-col justify-center text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-teloz-gold/10 flex items-center justify-center text-teloz-gold">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
                </div>
                <div>
                  <h3 className="font-cinzel text-xl tracking-widest font-bold mb-3 text-white">CODE</h3>
                  <p className="text-teloz-muted">Robust structures for lasting impact.</p>
                </div>
              </div>
            </TiltCard>

          </div>
        </section>

        {/* Lead Gen CTA */}
        <footer id="contact" className="py-32 px-6 text-center space-y-12 bg-black/80 border-t border-white/5 relative overflow-hidden">
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="font-cinzel text-4xl md:text-5xl font-bold text-white">Reach the Goal.</h2>
            <p className="text-teloz-muted text-lg">
              Ready to transform your business with cutting edge AI solutions and robust architectures built on Cartwright?
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
              <button className="bg-white text-black px-8 py-4 font-bold tracking-wider uppercase text-sm hover:bg-teloz-gold transition-colors rounded-full">
                Initiate Contact
              </button>
              <button className="bg-transparent border border-white/20 text-white px-8 py-4 font-bold tracking-wider uppercase text-sm hover:bg-white/10 transition-colors rounded-full">
                Consult AI Assistant
              </button>
            </div>
          </div>

          <div className="pt-24 text-white/30 text-xs">
            © {new Date().getFullYear()} Teloz ApS. All rights reserved.<br/>
            Architected on the Cartwright Engine.
          </div>
        </footer>
      </div>
    </main>
  );
}
