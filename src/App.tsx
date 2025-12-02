import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Check, 
  ArrowRight, 
  PhoneCall, 
  Bot, 
  MessageSquareText, 
  Zap, 
  ShieldAlert, 
  CalendarDays, 
  Smartphone, 
  ChevronDown, 
  ChevronUp,
  Sparkles
} from 'lucide-react';

// --- ANIMATIONS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

// --- COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Fonctionnement', href: '#how-it-works' },
    { name: 'Fonctionnalités', href: '#features' },
    { name: 'Tarifs', href: '#pricing' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            K
          </div>
          <span className="text-xl font-bold text-white tracking-tighter">KALL IA</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center bg-white/5 rounded-full px-1 py-1 border border-white/5 backdrop-blur-sm">
          {links.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="px-5 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#pricing" className="relative group px-6 py-2.5 bg-white text-black text-sm font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]">
            <span className="relative z-10">Commencer</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "100vh", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden fixed inset-0 top-20 bg-black z-40 p-6 border-t border-white/10"
          >
            <div className="flex flex-col gap-6">
              {links.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-2xl font-bold text-slate-300">
                  {link.name}
                </a>
              ))}
              <a href="#pricing" onClick={() => setIsOpen(false)} className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl text-center text-lg mt-4">
                Voir les tarifs
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden min-h-[90vh] flex flex-col justify-center">
      
      {/* TECH GRID BACKGROUND - Visual Indicator of Change */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-8 mx-auto hover:bg-emerald-500/20 transition-colors cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            KALL IA V2.0 : MAINTENANT DISPONIBLE
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
            Ne ratez plus jamais <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-200 via-blue-400 to-blue-800">
              un client.
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            L'IA qui <span className="text-white font-medium">décroche, qualifie et prend vos rendez-vous</span>. 
            Une voix indiscernable de l'humain, active jour et nuit pour les artisans et PME.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#pricing"
              className="relative w-full sm:w-auto px-8 py-4 bg-white text-black rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform overflow-hidden group"
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/50 to-transparent z-10 w-full" />
              <span className="relative z-20 flex items-center gap-2">Essayer maintenant <ArrowRight className="w-5 h-5" /></span>
            </a>
            <button className="w-full sm:w-auto px-8 py-4 border border-white/10 bg-white/5 backdrop-blur-md text-white rounded-full font-medium hover:bg-white/10 transition-colors">
              Écouter une démo
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Steps = () => {
  const steps = [
    { icon: PhoneCall, title: "1. Le client appelle", desc: "Votre ligne sonne. KALL décroche automatiquement après 2 sonneries si vous êtes occupé." },
    { icon: Bot, title: "2. L'IA négocie", desc: "Elle comprend la demande, qualifie l'urgence et propose un créneau dans votre agenda." },
    { icon: MessageSquareText, title: "3. Vous recevez tout", desc: "Réception instantanée du résumé de l'appel et de la fiche client par SMS/Email." },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-black border-y border-white/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Installation en 2 minutes</h2>
          <p className="text-slate-400">Aucune compétence technique requise. Activez le transfert, c'est tout.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent border-t border-dashed border-white/10" />

          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-3xl bg-zinc-900 border border-white/10 group-hover:border-blue-500/50 flex items-center justify-center text-blue-500 mb-8 shadow-xl shadow-black/50 transition-colors duration-500">
                <step.icon className="w-10 h-10 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-[280px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { title: "Réponse <1s", desc: "Plus rapide qu'un humain. KALL décroche instantanément, 24/7.", icon: Zap, color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20" },
    { title: "Détection Urgences", desc: "L'IA identifie les mots-clés critiques (fuite, panne) et vous alerte.", icon: ShieldAlert, color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
    { title: "Agenda Connecté", desc: "L'IA voit vos dispos Google/Outlook et pose les RDV seule.", icon: CalendarDays, color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
    { title: "Synthèse SMS", desc: "Recevez une transcription écrite précise après chaque appel.", icon: Smartphone, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" }
  ];

  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-all backdrop-blur-sm flex flex-col h-full hover:-translate-y-1 duration-300`}
          >
            <div className={`w-12 h-12 rounded-xl ${f.bg} ${f.border} border flex items-center justify-center ${f.color} mb-6`}>
              <f.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">{f.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Tarification Simple</h2>
          
          {/* Pricing Toggle Switch */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-slate-500'}`}>Mensuel</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-16 h-8 rounded-full bg-white/10 border border-white/10 p-1 transition-colors hover:bg-white/20"
            >
              <div className={`w-6 h-6 rounded-full bg-blue-500 shadow-lg transform transition-transform duration-300 ${isAnnual ? 'translate-x-8' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-white' : 'text-slate-500'}`}>
              Annuel <span className="text-green-400 text-xs font-bold ml-1">-20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* START PLAN */}
          <div className="p-8 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-sm flex flex-col">
            <h3 className="text-lg font-medium text-slate-300 mb-2">START</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-white">{isAnnual ? '37€' : '47€'}</span>
              <span className="text-slate-500">/mois</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {["50 appels / mois", "Répondeur IA Standard", "Synthèse Email", "Numéro de renvoi"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-400">
                  <Check className="w-4 h-4 text-slate-600" /> {item}
                </li>
              ))}
            </ul>
            <a href="https://buy.stripe.com/fZu7sL81i2tefcL0arbfO00" className="block w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-center border border-white/5 transition-colors">
              Choisir Start
            </a>
          </div>

          {/* PRO PLAN (HIGHLIGHTED) */}
          <div className="relative p-10 rounded-[2rem] bg-zinc-900 border border-blue-500/50 shadow-2xl shadow-blue-900/20 flex flex-col z-10 md:-mt-8 md:-mb-8">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-400 to-purple-500" />
            <div className="absolute top-4 right-4 text-blue-400 animate-pulse">
                <Sparkles className="w-5 h-5" />
            </div>
            
            <h3 className="text-lg font-bold text-blue-400 mb-2">PRO</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-5xl font-bold text-white">{isAnnual ? '77€' : '97€'}</span>
              <span className="text-slate-500">/mois</span>
            </div>
            <p className="text-xs text-green-400 font-bold mb-6 uppercase tracking-wide">
              {isAnnual ? 'Vous économisez 240€ / an' : 'Offre la plus populaire'}
            </p>

            <ul className="space-y-4 mb-8 flex-1">
              {["Appels Illimités", "Détection Urgences", "Voix Premium Humaine", "Synthèse SMS instantanée", "Filtrage Anti-Spam", "Support Prioritaire"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-200 font-medium">
                  <Check className="w-4 h-4 text-blue-500" /> {item}
                </li>
              ))}
            </ul>
            <a href="https://buy.stripe.com/7sY14nchy6Ju7Kj1evbfO01" className="block w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-center shadow-lg shadow-blue-500/30 transition-all">
              Choisir PRO
            </a>
          </div>

          {/* ELITE PLAN */}
          <div className="p-8 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-sm flex flex-col opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <h3 className="text-lg font-medium text-slate-300 mb-2">ELITE</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-white">{isAnnual ? '157€' : '197€'}</span>
              <span className="text-slate-500">/mois</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {["Tout du plan PRO", "Prise de RDV Agenda", "Synchro Google/Outlook", "Ligne dédiée", "Onboarding dédié"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-500">
                  <Check className="w-4 h-4 text-slate-700" /> {item}
                </li>
              ))}
            </ul>
            <button disabled className="block w-full py-4 rounded-xl bg-white/5 text-slate-500 font-bold text-center border border-white/5 cursor-not-allowed">
              Bientôt disponible
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const items = [
    { q: "Est-ce que je garde mon numéro de téléphone ?", a: "Oui, absolument. KALL fonctionne par transfert d'appel. Vous gardez votre numéro actuel et activez le transfert quand vous le souhaitez (occupé, absent, ou tout le temps)." },
    { q: "Y a-t-il un engagement de durée ?", a: "Non. Nos offres sont sans engagement. Vous pouvez arrêter votre abonnement à tout moment depuis votre espace client en un seul clic." },
    { q: "Comment se passe l'installation ?", a: "C'est immédiat. Après votre paiement, vous recevez un numéro de transfert dédié. Il vous suffit de taper un code court sur votre clavier (ex: *21*...) pour activer le service." },
  ];

  return (
    <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">Questions Fréquentes</h2>
      <div className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden transition-colors hover:bg-white/10">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-6 text-left"
            >
              <span className="font-medium text-slate-200 text-lg">{item.q}</span>
              {openIndex === i ? <ChevronUp className="text-blue-500" /> : <ChevronDown className="text-slate-500" />}
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-slate-400 text-base leading-relaxed border-t border-white/5 mt-2">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/10 bg-black text-center relative overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-900/10 blur-[100px] pointer-events-none" />
    <div className="relative z-10">
      <div className="flex items-center justify-center gap-2 mb-6">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-black font-bold text-lg">K</div>
        <span className="font-bold text-white text-xl">KALL IA</span>
      </div>
      <div className="flex justify-center gap-8 mb-8 text-sm text-slate-400">
        <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
        <a href="#" className="hover:text-white transition-colors">CGV</a>
        <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
        <a href="mailto:contact@kall.ia" className="hover:text-white transition-colors">Support</a>
      </div>
      <p className="text-xs text-slate-600">© 2025 KALL IA SAS. Fait avec ❤️ à Paris.</p>
    </div>
  </footer>
);

// --- MAIN APP ---

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Steps />
        <Features />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;