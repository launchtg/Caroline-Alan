import { motion } from "motion/react";
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Youtube, 
  ArrowRight, 
  Play, 
  BookOpen, 
  Mic2, 
  Users, 
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { DenseLeavesBackground, SkeletonLeavesBackground, MoleculesBackground, MineralDustBackground } from "./components/Backgrounds";

const COLORS = {
  emerald: "#1A4A3A",
  sapphire: "#1C3558",
  teal: "#1E5F6E",
  gold: "#C4A55A",
  ivory: "#F7F4EE",
  ink: "#38150C"
};

const SectionDivider = ({ type = 1, position = 'top', className = '' }: { type?: 1 | 2 | 3 | 4, position?: 'top' | 'bottom', className?: string }) => {
  const paths = {
    1: "M0,40 C300,120 600,-40 1440,80 L1440,0 L0,0 Z",
    2: "M0,80 C400,-20 800,140 1440,40 L1440,0 L0,0 Z",
    3: "M0,20 C500,100 900,-60 1440,100 L1440,0 L0,0 Z",
    4: "M0,100 C600,-80 1000,120 1440,20 L1440,0 L0,0 Z"
  };
  
  return (
    <div className={`absolute left-0 w-full overflow-hidden leading-none z-10 ${position === 'top' ? 'top-0' : 'bottom-0 rotate-180'}`}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[80px]">
        <path d={paths[type]} className={`fill-current ${className}`}></path>
      </svg>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-gold-antique/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-ivory-warm/80 backdrop-blur-md border-b border-gold-antique/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-serif text-2xl tracking-widest uppercase text-emerald-deep">
              Caroline <span className="text-gold-antique italic">Alan</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-sans text-xs uppercase tracking-[0.2em] font-medium">
            <a href="#about" className="hover:text-gold-antique transition-colors">About</a>
            <a href="#book" className="hover:text-gold-antique transition-colors">Book</a>
            <a href="#minerals" className="hover:text-gold-antique transition-colors">Minerals</a>
            <a href="#speaker" className="hover:text-gold-antique transition-colors">Speaker</a>
            <a href="#press" className="hover:text-gold-antique transition-colors">Press</a>
            <a href="#contact" className="px-5 py-2 border border-emerald-deep/20 rounded-full hover:bg-emerald-deep hover:text-white transition-all">Contact</a>
          </div>

          <button className="md:hidden relative z-[60]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed inset-0 bg-ivory-warm z-50 flex flex-col items-center justify-center gap-8 font-serif text-3xl text-emerald-deep"
          >
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#book" onClick={() => setIsMenuOpen(false)}>Book</a>
            <a href="#minerals" onClick={() => setIsMenuOpen(false)}>Minerals</a>
            <a href="#speaker" onClick={() => setIsMenuOpen(false)}>Speaker</a>
            <a href="#press" onClick={() => setIsMenuOpen(false)}>Press</a>
            <a href="#contact" className="text-gold-antique" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
        <MineralDustBackground />
        
        <div className="w-full max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10"
          >
            <h2 className="text-gold-antique font-sans text-sm uppercase tracking-[0.3em] mb-6">Mineral Health Authority</h2>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8 text-emerald-deep">
              The Body is an <br />
              <span className="italic">Ecosystem</span>
            </h1>
            <p className="text-xl font-sans font-light text-ink/80 mb-6 max-w-lg leading-relaxed">
              Balancing your cellular ecosystem and restoring your natural vitality. <strong className="font-medium text-emerald-deep">Reclaim your energy. Reclaim your life.</strong>
            </p>
            <p className="text-xl font-serif italic text-ink/70 mb-10 max-w-lg leading-relaxed border-l-2 border-gold-antique pl-4">
              "The best energy on Earth is from the Earth—it’s minerals. They are the currency of life."
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="bg-emerald-deep text-white px-10 py-4 rounded-full font-sans text-sm uppercase tracking-widest hover:bg-sapphire transition-all flex items-center gap-3 group">
                Get The Book <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-gold-antique text-gold-antique px-10 py-4 rounded-full font-sans text-sm uppercase tracking-widest hover:bg-gold-antique hover:text-white transition-all">
                The Mineral Reset
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden gold-outline aspect-[4/5]">
              <img 
                src="https://global-control.s3.wasabisys.com/5c4cd2a2_7789_49b2_ae34_64e8119ba5d8" 
                alt="Caroline Alan" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative curves */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold-antique/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-emerald-deep/5 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </header>

      {/* Philosophy Section */}
      <section className="bg-emerald-deep text-ivory-warm py-32 relative overflow-hidden">
        <SectionDivider type={1} position="top" className="text-ivory-warm" />
        <DenseLeavesBackground />
        <div className="absolute inset-0 opacity-10 z-0">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0, 50 0, 100 100" fill="none" stroke="white" strokeWidth="0.1" />
            <path d="M0 80 C 30 20, 60 20, 100 80" fill="none" stroke="white" strokeWidth="0.1" />
          </svg>
        </div>
        <SectionDivider type={2} position="bottom" className="text-ivory-warm" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-serif mb-12 leading-tight">
              “We are trying to build vitality on <span className="italic text-gold-antique">empty soil</span>. And then blaming ourselves when it collapses.”
            </h2>
            <p className="text-xl md:text-2xl font-serif italic leading-relaxed opacity-90 mb-12">
              The body cannot create something from nothing. Minerals are the currency of life. Without currency, the system shuts down.
            </p>
            <div className="h-px w-24 bg-gold-antique mx-auto mb-12" />
            <p className="font-serif italic text-2xl text-gold-antique">— Caroline Alan</p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-gold-antique font-sans text-sm uppercase tracking-[0.3em] mb-6">The Body is an Ecosystem Powered by Minerals</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-emerald-deep">When Your Body Stops Responding</h3>
          </div>
          <div className="prose prose-lg prose-emerald mx-auto font-sans font-light text-ink/80 leading-relaxed space-y-6 text-center md:text-left">
            <p>
              Let me tell you a true story… It’s about a woman who spent years in the corporate world, software development, business consulting, the whole deal. She was successful. Driven. The kind of person who gets things done. But something was wrong…
            </p>
            <p>
              She was exhausted. Not the kind of tiredness that a good night’s sleep fixes. The kind that seeps into your bones and makes you wonder if you’ll ever feel like yourself again. Brain fog. Gut inflammation. Recurring sinus infections. Adrenal fatigue. Low thyroid function. Doctor after doctor. Test after test. And every time, the same frustrating answer: “Your labs look normal.”
            </p>
            <p className="font-serif text-2xl text-emerald-deep italic text-center py-4">
              That woman was me.
            </p>
            <p>
              A friend introduced me to plant-based fulvic and humic minerals. I gave them a fair try… And my life changed. Not overnight. But cell by cell, system by system, my body started remembering how to function.
            </p>
            <p>
              The gut inflammation? Gone. And the brain fog? Cleared. What about my chronic fatigue? Remarkably, it was replaced with energy I hadn’t felt in years!
            </p>
            <p className="font-serif text-2xl text-emerald-deep italic text-center py-4">
              That’s the moment I became obsessed.
            </p>
            <p>
              I needed to understand why this worked when nothing else had. So, I went deep into microbiology, molecular biology, cellular biology, agricultural soil science, the study of plant decomposition, and even glyphosate toxicity. What I discovered changed everything I thought I knew about health.
            </p>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-32 bg-ivory-warm relative overflow-hidden">
        <SkeletonLeavesBackground opacity="opacity-10" />
        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 overflow-hidden pointer-events-none z-0 opacity-[0.03]">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap font-serif text-[20vw] text-emerald-deep"
          >
            <span className="px-12">ECOSYSTEM</span>
            <span className="px-12 text-outline">VITALITY</span>
            <span className="px-12">REPLENISH</span>
            <span className="px-12">ECOSYSTEM</span>
            <span className="px-12 text-outline">VITALITY</span>
            <span className="px-12">REPLENISH</span>
          </motion.div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-gold-antique font-sans text-sm uppercase tracking-[0.3em] mb-6">The Core Idea</h2>
            <h3 className="text-5xl font-serif text-emerald-deep">The Body is an Ecosystem</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Foundational Support",
                desc: "Minerals are the spark plugs of life, essential for every biological process in the human body.",
                icon: <Users size={32} />
              },
              {
                title: "Cellular Communication",
                desc: "They act as the electrical system, ensuring messages are sent and received across your entire ecosystem.",
                icon: <Mic2 size={32} />
              },
              {
                title: "Root-Cause Vitality",
                desc: "By replenishing what's missing at the source, we restore the body's natural ability to thrive.",
                icon: <Play size={32} />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-10 bg-white rounded-[40px] border border-gold-antique/10 hover:shadow-2xl transition-all group"
              >
                <div className="mb-8 w-16 h-16 bg-ivory-warm text-gold-antique rounded-2xl flex items-center justify-center group-hover:bg-gold-antique group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-serif text-emerald-deep mb-4">{item.title}</h4>
                <p className="text-ink/70 font-sans font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="pt-48 pb-32 bg-white relative">
        <SectionDivider type={3} position="top" className="text-ivory-warm" />
        <motion.div 
          animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="watermark bottom-10 right-10 text-[15vw] rotate-12 text-outline text-gold-antique opacity-[0.04]"
        >
          MINERALS
        </motion.div>
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="rounded-[60px] overflow-hidden gold-outline aspect-square">
              <img 
                src="https://global-control.s3.wasabisys.com/5c4cd2a2_7789_49b2_ae34_64e8119ba5d8" 
                alt="Caroline Alan Portrait" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-gold-antique text-white p-8 rounded-3xl shadow-2xl">
              <p className="font-serif text-3xl italic">"The Mineral Geek"</p>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-gold-antique font-sans text-sm uppercase tracking-[0.3em] mb-6">The Authority</h2>
            <h3 className="text-5xl font-serif text-emerald-deep mb-8">Meet Caroline Alan</h3>
            <div className="space-y-6 text-lg leading-relaxed text-ink/80 font-sans font-light">
              <p>
                Mineral Health Authority, Educator, and Co-Founder of BEAM Minerals, Caroline has a gift for making complex science simple and practical.
              </p>
              <p>
                She is the author of <span className="italic font-serif">The Mineral Reset: An Essential Guide to Replenishing Your Body and Restoring Your Health</span>, forthcoming from Hay House in spring 2026, and is a sought-after speaker at podcasts, health summits, and wellness programs worldwide.
              </p>
            </div>
            <button className="mt-10 group flex items-center gap-4 text-emerald-deep font-sans font-bold uppercase tracking-widest text-sm">
              Learn More <div className="w-12 h-px bg-emerald-deep group-hover:w-16 transition-all" />
            </button>
          </div>
        </div>
      </section>

      {/* Podcast Section */}
      <section className="py-32 bg-sapphire text-white relative overflow-hidden">
        <SectionDivider type={4} position="top" className="text-white" />
        <SectionDivider type={1} position="bottom" className="text-white" />
        
        <div className="max-w-7xl mx-auto px-6 pt-16 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-gold-antique font-sans text-sm uppercase tracking-[0.3em] mb-6">Thought Leadership</h2>
              <h3 className="text-5xl font-serif">Top Podcast Episodes</h3>
            </div>
            <button className="text-sm uppercase tracking-widest border-b border-gold-antique pb-2 hover:text-gold-antique transition-colors">
              View All Appearances
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              "photo-1590602847861-f357a9332bbc", 
              "photo-1545205597-3d9d02c29597", 
              "photo-1598550880863-4e8aa3d0edb4", 
              "photo-1605266122150-25eb6669573a", 
              "photo-1551818255-e6e10975bc17", 
              "photo-1518531933037-91b2f5f229cc"
            ].map((id, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="aspect-square bg-white/5 rounded-2xl overflow-hidden border border-white/10 group cursor-pointer"
              >
                <div className="w-full h-full relative">
                  <img 
                    src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`} 
                    alt={`Podcast ${i + 1}`} 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-gold-antique rounded-full flex items-center justify-center">
                      <Play fill="white" size={20} className="ml-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mineral Reset Section */}
      <section id="minerals" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="bg-emerald-deep rounded-[60px] p-12 md:p-24 text-white relative overflow-hidden gold-outline">
            <MoleculesBackground />

            <div className="max-w-2xl relative z-10">
              <h2 className="text-gold-antique font-sans text-sm uppercase tracking-[0.3em] mb-6">Free Resource</h2>
              <h3 className="text-5xl font-serif mb-8 leading-tight">The Mineral Reset: <br /><span className="italic">A 7-Day Protocol</span></h3>
              <p className="text-xl opacity-80 mb-10 font-sans font-light leading-relaxed">
                Stop guessing. Start replenishing. Download my foundational guide to restoring your body's mineral ecosystem in just one week.
              </p>
              <form className="flex flex-col md:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="flex-1 bg-white/10 border border-white/20 rounded-full px-8 py-4 focus:outline-none focus:border-gold-antique transition-all"
                />
                <button className="bg-gold-antique text-white px-10 py-4 rounded-full font-sans text-sm uppercase tracking-widest hover:bg-white hover:text-emerald-deep transition-all">
                  Get Access
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Speaking Section */}
      <section id="speaker" className="py-32 bg-ivory-warm relative">
        <SectionDivider type={2} position="top" className="text-white" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="rounded-[40px] overflow-hidden gold-outline aspect-video">
                <img 
                  src="https://global-control.s3.wasabisys.com/5c4cd2a2_7789_49b2_ae34_64e8119ba5d8" 
                  alt="Caroline Speaking" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold-antique rounded-full flex items-center justify-center text-white rotate-12 shadow-xl">
                <span className="font-serif text-lg text-center leading-tight">Book <br /> Caroline</span>
              </div>
            </div>

            <div>
              <h2 className="text-gold-antique font-sans text-sm uppercase tracking-[0.3em] mb-6">Keynote Speaker</h2>
              <h3 className="text-5xl font-serif text-emerald-deep mb-8">Inspiring Global Audiences</h3>
              <p className="text-lg leading-relaxed text-ink/80 mb-8 font-sans font-light">
                From biohacking conferences to wellness retreats, Caroline brings a unique blend of scientific rigor and heart-centered storytelling to the stage.
              </p>
              <div className="space-y-4 mb-10">
                {["The Body as an Ecosystem", "Mineral Health for Longevity", "The Science of Fulvic & Humic"].map((topic, i) => (
                  <div key={i} className="flex items-center gap-4 text-emerald-deep">
                    <div className="w-2 h-2 bg-gold-antique rounded-full" />
                    <span className="font-serif text-xl italic">{topic}</span>
                  </div>
                ))}
              </div>
              <button className="border-2 border-emerald-deep text-emerald-deep px-10 py-4 rounded-full font-sans text-sm uppercase tracking-widest hover:bg-emerald-deep hover:text-white transition-all">
                Download Speaker Kit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Book Section */}
      <section id="book" className="py-32 bg-ivory-warm relative overflow-hidden">
        <SkeletonLeavesBackground opacity="opacity-5" />
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <h2 className="text-gold-antique font-sans text-sm uppercase tracking-[0.3em] mb-6">New Release</h2>
            <h3 className="text-5xl font-serif text-emerald-deep mb-8 leading-tight">
              Order Your Copy of <br />
              <span className="italic">The Mineral Reset</span>
            </h3>
            <p className="text-lg leading-relaxed text-ink/80 mb-10 font-sans font-light">
              I wrote The Mineral Reset to bring solid information and context for fulvic and humic minerals so people would recognize that these incredible, natural substances aren’t some new-age supplement fad. They’re ancient complexes that have supported life on earth for millennia, and there is science that can now explain why they work. If you learned this simple information, it could change your life — in the most profound way!
            </p>
            <div className="flex items-center gap-8">
              <button className="bg-gold-antique text-white px-10 py-4 rounded-full font-sans text-sm uppercase tracking-widest hover:bg-emerald-deep transition-all">
                Get The Book
              </button>
              <div className="flex items-center gap-3 text-emerald-deep font-serif italic text-xl">
                <BookOpen size={24} />
                <span>Hay House, 2026</span>
              </div>
            </div>
          </div>
          
          <div className="relative max-w-[280px] mx-auto">
            <motion.div 
              initial={{ rotate: 5 }}
              whileHover={{ rotate: 0 }}
              className="relative group cursor-pointer"
            >
              <div className="relative z-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] rounded-lg overflow-hidden">
                <img 
                  src="https://global-control.s3.wasabisys.com/1ab1efea_baee_4c64_a56e_33723bb39bf5" 
                  alt="The Mineral Reset Book" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 border-2 border-gold-antique/40 rounded-lg -z-10 translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-deep text-ivory-warm pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <span className="font-serif text-4xl tracking-widest uppercase mb-8 block">
                Caroline <span className="text-gold-antique italic">Alan</span>
              </span>
              <p className="text-lg opacity-60 max-w-md font-sans font-light leading-relaxed">
                Helping people understand that the body's energy begins with the Earth's minerals. 
                Bridging science and accessibility for a healthier ecosystem.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-xl mb-6 text-gold-antique">Explore</h4>
              <ul className="space-y-4 font-sans text-sm uppercase tracking-widest opacity-70">
                <li><a href="#" className="hover:text-gold-antique transition-colors">About</a></li>
                <li><a href="#" className="hover:text-gold-antique transition-colors">The Book</a></li>
                <li><a href="#" className="hover:text-gold-antique transition-colors">Minerals</a></li>
                <li><a href="#" className="hover:text-gold-antique transition-colors">Speaking</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-6 text-gold-antique">Connect</h4>
              <div className="flex gap-4 mb-8">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-antique hover:border-gold-antique transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-antique hover:border-gold-antique transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-antique hover:border-gold-antique transition-all">
                  <Linkedin size={18} />
                </a>
              </div>
              <p className="text-sm opacity-60">heather@launchtg.com</p>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col items-center gap-6 text-xs uppercase tracking-[0.2em] opacity-50 text-center">
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-2">
              <a href="#" className="hover:text-gold-antique transition-colors">Home</a> <span className="opacity-50">•</span>
              <a href="#about" className="hover:text-gold-antique transition-colors">About</a> <span className="opacity-50">•</span>
              <a href="#book" className="hover:text-gold-antique transition-colors">Book</a> <span className="opacity-50">•</span>
              <a href="#minerals" className="hover:text-gold-antique transition-colors">Minerals</a> <span className="opacity-50">•</span>
              <a href="#speaker" className="hover:text-gold-antique transition-colors">Speaker</a> <span className="opacity-50">•</span>
              <a href="#press" className="hover:text-gold-antique transition-colors">Press</a> <span className="opacity-50">•</span>
              <a href="#contact" className="hover:text-gold-antique transition-colors">Contact</a>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-4">
              <a href="#" className="hover:text-gold-antique transition-colors">Privacy</a> <span className="opacity-50">•</span>
              <a href="#" className="hover:text-gold-antique transition-colors">Disclaimer</a> <span className="opacity-50">•</span>
              <a href="#" className="hover:text-gold-antique transition-colors">Terms of Use</a>
            </div>
            <p>© 2026 Caroline Alan. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
