import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Star, 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight, 
  Camera, 
  MapPin, 
  Clock, 
  CheckCircle2,
  Filter
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Types ---
interface Artist {
  id: number;
  name: string;
  specialty: string;
  image: string;
  portfolio: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Data ---
const ARTISTS: Artist[] = [
  {
    id: 1,
    name: "Elena Vance",
    specialty: "Fine Line & Micro-Realism",
    image: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=800",
    portfolio: [
      "https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 2,
    name: "Marcus Thorne",
    specialty: "Traditional & Neo-Traditional",
    image: "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&q=80&w=800",
    portfolio: [
      "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 3,
    name: "Sora Kim",
    specialty: "Blackwork & Geometric",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    portfolio: [
      "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1512413316925-fd4b93f31521?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&q=80&w=400"
    ]
  }
];

const FAQS: FAQItem[] = [
  {
    question: "How do I prepare for my tattoo appointment?",
    answer: "Make sure to get a good night's sleep, eat a full meal beforehand, and stay hydrated. Avoid alcohol for 24 hours prior. Wear comfortable clothing that allows easy access to the area being tattooed."
  },
  {
    question: "What is your shop minimum?",
    answer: "Our shop minimum is $150. This covers the cost of single-use sterile equipment and the artist's setup time."
  },
  {
    question: "Do you take walk-ins?",
    answer: "While we primarily work by appointment, we occasionally have walk-in availability. Check our Instagram stories for daily updates or call the shop directly."
  },
  {
    question: "How long does the healing process take?",
    answer: "The initial healing phase takes about 2-3 weeks. However, it can take up to 2-3 months for the skin to fully regenerate. We provide detailed aftercare instructions after every session."
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "glass-nav py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-xl tracking-tighter">IG</span>
          </div>
          <span className="font-serif text-xl font-bold tracking-tight hidden sm:block">Ink & Glass</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Artists', 'Portfolio', 'Process', 'FAQ'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          <button className="px-5 py-2 bg-white text-black rounded-full text-sm font-semibold hover:bg-zinc-200 transition-colors">
            Book Now
          </button>
        </div>

        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass-nav p-6 flex flex-col gap-4 md:hidden"
          >
            {['Artists', 'Portfolio', 'Process', 'FAQ'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-lg font-medium text-zinc-400"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full py-4 bg-white text-black rounded-xl font-bold">
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FAQAccordion = ({ item }: { item: FAQItem }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button 
        className="w-full py-6 flex items-center justify-between text-left group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium group-hover:text-zinc-400 transition-colors">{item.question}</span>
        <ChevronDown className={cn("w-5 h-5 transition-transform duration-300", isOpen && "rotate-180")} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-zinc-400 leading-relaxed">
          {item.answer}
        </p>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80&w=2000" 
            alt="Tattoo Artist at Work"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-zinc-950" />
        </div>

        <div className="relative z-10 max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-bold tracking-widest uppercase">5.0 Google Rating</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter mb-6 leading-[0.9]">
              Art That <br /> <span className="italic text-zinc-400">Lives With You.</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Premium fine-line, micro-realism, and custom blackwork in a sterile, high-end studio environment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform">
                Book Your Session
              </button>
              <button className="w-full sm:w-auto px-8 py-4 glass-card font-bold text-lg hover:bg-white/10 transition-colors">
                View Portfolio
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Social Proof / Niche Section */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                The New Standard in <br /> Modern Tattooing.
              </h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                We specialize in high-detail, fully healed artwork that stands the test of time. Our studio combines the precision of a medical clinic with the soul of an art gallery.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />, label: "Sterile Environment" },
                  { icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />, label: "Custom Design" },
                  { icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />, label: "Vegan Inks" },
                  { icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />, label: "Expert Aftercare" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&q=80&w=400" alt="Tattoo 1" className="rounded-2xl w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&q=80&w=400" alt="Tattoo 2" className="rounded-2xl w-full aspect-square object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-4 pt-8">
                <img src="https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&q=80&w=400" alt="Tattoo 3" className="rounded-2xl w-full aspect-square object-cover" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&q=80&w=400" alt="Tattoo 4" className="rounded-2xl w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artist Portfolios */}
      <section id="artists" className="py-24 px-6 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Meet the Artists</h2>
              <p className="text-zinc-400 max-w-md">A collective of world-class artists, each specializing in their own unique craft.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Fine Line', 'Traditional', 'Blackwork'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-medium transition-all",
                    activeFilter === filter 
                      ? "bg-white text-black" 
                      : "bg-white/5 text-zinc-400 hover:bg-white/10"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ARTISTS.filter(artist => 
              activeFilter === 'All' || artist.specialty.includes(activeFilter)
            ).map((artist) => (
              <motion.div 
                key={artist.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card overflow-hidden group"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img 
                    src={artist.image} 
                    alt={artist.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <button className="w-full py-3 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2">
                      View Full Portfolio <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-1">{artist.name}</h3>
                  <p className="text-zinc-400 text-sm">{artist.specialty}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Badge Section */}
      <section className="py-24 px-6 bg-zinc-950 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex flex-col items-center glass-card p-12 relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
              Verified Reviews
            </div>
            <div className="flex gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-8 h-8 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-tighter">"The cleanest lines I've ever seen."</h2>
            <p className="text-zinc-400 text-lg mb-8">— James R., Google Local Guide</p>
            <div className="flex items-center gap-4 text-sm font-bold text-zinc-500 uppercase tracking-widest">
              <span>Over 500+ Five Star Reviews</span>
              <div className="w-1 h-1 bg-zinc-700 rounded-full" />
              <span>Google Verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Common Questions</h2>
            <p className="text-zinc-400">Everything you need to know before stepping into the studio.</p>
          </div>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <FAQAccordion key={i} item={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-white/5 pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-sm tracking-tighter">IG</span>
                </div>
                <span className="font-serif text-lg font-bold tracking-tight">Ink & Glass</span>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed mb-8">
                A premium tattoo collective dedicated to the art of fine-line and custom blackwork.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 glass-card hover:bg-white/10 transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-2 glass-card hover:bg-white/10 transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="p-2 glass-card hover:bg-white/10 transition-colors"><Twitter className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-zinc-500">Studio</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Artists</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Aftercare</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Gift Cards</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-zinc-500">Contact</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li className="flex items-start gap-3 text-zinc-400">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>123 Design District,<br />San Francisco, CA 94103</span>
                </li>
                <li className="flex items-center gap-3 text-zinc-400">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Tue - Sat: 11am - 7pm</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-zinc-500">Newsletter</h4>
              <p className="text-zinc-500 text-sm mb-4">Get notified about guest artists and last-minute openings.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-white/20"
                />
                <button className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm">Join</button>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6 text-xs font-medium text-zinc-600">
            <p>© 2024 Ink & Glass Tattoo Studio. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
