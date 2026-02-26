
import React, { useState, useRef } from 'react';
import { motion, useScroll, useSpring, Variants, AnimatePresence, LayoutGroup } from 'framer-motion';

import { Wheat, Box, Pill, FlaskConical, Construction, Shirt } from 'lucide-react';

// --- Constants ---
const COLORS = {
  bgPrimary: '#FAFAFA',
  bgAlternate: '#F1F1F1',
  textPrimary: '#111111',
  textSecondary: '#5F5F5F',
  accent: '#74B72E', // Brand Green
  footerBlock: '#0B3332', // Deep teal/green from reference
  border: '#E0E0E0',
};
// --- Centralized Data Store ---
const SITE_DATA = {
  established: "2013",
  gstin: "23ACTPC9821A1ZV",
  mission: "To deliver reliable, high-quality plastic packaging solutions through operational excellence, advanced manufacturing, and customer-focused service—creating long-term value for our clients, partners, and stakeholders.",
  vision: "To be a trusted and forward-looking packaging company, recognized for quality, innovation, and integrity, while continuously evolving to meet the changing needs of industries we serve.",
  industries: [
    { area: "Food & Agro", items: "Grains, Rice, Flour, Seeds, Animal Feed" },
    { area: "FMCG & Consumer", items: "Household Goods, Retail & E-commerce" },
    { area: "Pharma & Health", items: "Pharmaceuticals & Healthcare" },
    { area: "Chemicals & Agri", items: "Chemicals, Fertilizers, Resins" },
    { area: "Construction", items: "Cement & Building Materials" },
    { area: "Industrial", items: "Textiles, Apparel & Bulk Packaging" }
  ],
  // Add/Update this inside SITE_DATA
  industryFocus: [
    { title: "Food & Agro", items: "Grains, Rice, Flour, Seeds, Animal Feed", icon: Wheat },
    { title: "FMCG & Consumer", items: "Personal Care, Retail, E-commerce", icon: Box },
    { title: "Pharmaceuticals", items: "Healthcare & Sterile Packaging", icon: Pill },
    { title: "Chemicals", items: "Fertilizers, Resins, Bulk Industrial", icon: FlaskConical },
    { title: "Construction", items: "Cement, Sand, Aggregates, Building Materials", icon: Construction },
    { title: "Textiles", items: "Apparel, Yarn & Fabric Bulk Packaging", icon: Shirt }
  ],
  footerLinks: {
    products: ["PP Woven Bags", "BOPP Bags", "LDPE Rolls & Pouches", "Multi-layer Films", "Stretch Films"],
    support: ["Help Center", "FAQ", "Contact"],
    legal: ["Privacy Policy", "Terms of Service", `GSTIN: 23ACTPC9821A1ZV`]
  }
};

// --- Types ---
interface ProductData {
  id: string;
  title: string;
  type: string;
  desc: string;
  specs: string[];
  usage: string[];
}

// --- Animation Configs ---
const getMotionConfig = () => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return {
    isMobile,
    distance: isMobile ? 8 : 20,
    duration: isMobile ? 0.35 : 0.5,
    stagger: isMobile ? 0.08 : 0.12,
  };
};

// --- Shared Components ---

const MaskedButtonText: React.FC<{ text: string }> = ({ text }) => {
  const textVariants = {
    initial: { y: 0 },
    hover: { y: '-100%' },
  };

  return (
    <div className="relative overflow-hidden h-[1.2em] flex flex-col pointer-events-none">
      <motion.span
        variants={textVariants}
        transition={{ duration: 0.45, ease: [0.6, 0.01, -0.05, 0.9] }}
        className="block whitespace-nowrap"
      >
        {text}
      </motion.span>
      <motion.span
        variants={textVariants}
        transition={{ duration: 0.45, ease: [0.6, 0.01, -0.05, 0.9] }}
        className="absolute top-full left-0 block whitespace-nowrap"
      >
        {text}
      </motion.span>
    </div>
  );
};

const Marquee: React.FC = () => {
  const accreditations = [
    "ISO 9001:2015 CERTIFIED",
    "HACCP COMPLIANT MANUFACTURING",
    "100% RECYCLABLE PP MATERIAL",
    "EXPORT GRADE TENSILE STRENGTH",
    "BPA FREE PRODUCTION LINE",
    "UV STABILIZED POLYMER TECH",
    "SGS TESTED & VERIFIED",
  ];

  return (
    <div className="py-8 border-y border-neutral-200 bg-white overflow-hidden flex select-none">
      <motion.div 
        className="flex whitespace-nowrap gap-20 items-center"
        animate={{ x: [0, -1200] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        {[...accreditations, ...accreditations].map((text, i) => (
          <div key={i} className="flex items-center gap-6">
             <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.accent }} />
             <span className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-300">
              {text}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const ImagePlaceholder: React.FC<{ label?: string; isHovered?: boolean }> = ({ label = "Product", isHovered = false }) => (
  <div className="w-full h-full bg-[#F5F5F5] flex items-center justify-center relative overflow-hidden">
    <motion.div 
      animate={{ 
        scale: isHovered ? 1.05 : 1,
        rotate: isHovered ? 0 : 2
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      className="w-32 h-32 md:w-44 md:h-44 border-2 border-dashed border-neutral-200 flex items-center justify-center bg-white shadow-inner rounded-3xl"
    >
      <div className="text-center px-4">
        <span className="text-[9px] uppercase font-black tracking-widest text-neutral-300 leading-tight">
          {label}<br/>ASSET
        </span>
      </div>
    </motion.div>
    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
  </div>
);

const ProductCard: React.FC<{ product: ProductData }> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const cfg = getMotionConfig();

  return (
    <>
      <motion.div
        layoutId={`card-container-${product.id}`}
        onHoverStart={() => !cfg.isMobile && setIsHovered(true)}
        onHoverEnd={() => !cfg.isMobile && setIsHovered(false)}
        whileHover="hover"
        className="relative shrink-0 w-[300px] md:w-[380px] h-[480px] md:h-[550px] border border-[#E0E0E0] rounded-[40px] overflow-hidden bg-white cursor-pointer group"
        onClick={() => setIsExpanded(true)}
      >
        <motion.div 
          className="absolute bottom-0 left-0 right-0 z-0"
          initial={{ height: '35%', backgroundColor: COLORS.footerBlock }}
          animate={{ height: isHovered ? '100%' : '35%' }}
          transition={{ type: 'spring', stiffness: 100, damping: 20, mass: 0.5 }}
        />

        <div className="absolute inset-0 z-10 flex flex-col">
          <div className="h-[65%] p-5">
            <div className="w-full h-full rounded-[30px] overflow-hidden shadow-sm">
               <ImagePlaceholder label={product.title} isHovered={isHovered} />
            </div>
          </div>

          <div className="h-[35%] px-8 py-8 flex flex-col justify-between">
            <div>
              <motion.h4 
                className="text-xl md:text-2xl font-black uppercase tracking-tighter text-white leading-none mb-2"
                initial={false}
              >
                {product.title}
              </motion.h4>
              <motion.p 
                className="text-[9px] font-black uppercase tracking-[0.3em] text-white/70"
                initial={false}
              >
                {product.type}
              </motion.p>
            </div>

            <div className="space-y-4">
              <div className="w-full border-t border-dashed border-white/20" />
              <motion.div 
                whileTap={{ scale: 0.97 }}
                className="w-full bg-white py-4 rounded-full flex items-center justify-center shadow-lg shadow-black/5"
              >
                <div className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: COLORS.accent }}>
                  <MaskedButtonText text="SPECIFICATIONS" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsExpanded(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            />
            
            <motion.div 
              layoutId={`card-container-${product.id}`}
              className="relative w-full max-w-5xl bg-white rounded-[60px] overflow-hidden flex flex-col md:flex-row shadow-2xl"
              style={{ maxHeight: '92vh' }}
            >
              <div className="w-full md:w-5/12 bg-neutral-100 p-8 md:p-12">
                 <div className="w-full h-full min-h-[300px] rounded-[40px] overflow-hidden">
                   <ImagePlaceholder label={product.title} />
                 </div>
              </div>

              <div className="w-full md:w-7/12 p-10 md:p-16 overflow-y-auto custom-scrollbar">
                <button 
                  onClick={() => setIsExpanded(false)}
                  className="absolute top-10 right-10 w-12 h-12 rounded-full border border-neutral-100 flex items-center justify-center hover:bg-black hover:text-white transition-all text-lg"
                >
                  ✕
                </button>
                
                <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 leading-none">
                  {product.title}
                </h2>
                <div className="inline-block px-4 py-1.5 rounded-full mb-10" style={{ backgroundColor: `${COLORS.accent}15` }}>
                  <span className="text-[9px] font-black uppercase tracking-[0.3em]" style={{ color: COLORS.accent }}>
                    {product.type}
                  </span>
                </div>
                
                <div className="space-y-12">
                  <section>
                    <h5 className="text-[9px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-4">Industrial Context</h5>
                    <p className="text-lg text-neutral-600 leading-relaxed font-medium">
                      {product.desc}
                    </p>
                  </section>

                  <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <h5 className="text-[9px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-5">Tech Specs</h5>
                      <ul className="space-y-3">
                        {product.specs.map((s, i) => (
                          <li key={i} className="flex items-start gap-4 text-[11px] font-bold uppercase tracking-wider text-neutral-800">
                            <div className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{ backgroundColor: COLORS.accent }} />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-[9px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-5">Applications</h5>
                      <div className="flex flex-wrap gap-2">
                        {product.usage.map((u, i) => (
                          <span key={i} className="px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-full text-[9px] font-black uppercase tracking-widest text-neutral-500">
                            {u}
                          </span>
                        ))}
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center max-w-[1200px] left-1/2 -translate-x-1/2 pointer-events-none">
      <div className="text-lg font-bold tracking-tight pointer-events-auto select-none" style={{ color: COLORS.textPrimary }}>
        PACKWIN
      </div>
      <div className="hidden md:flex gap-10 text-[10px] font-bold uppercase tracking-widest pointer-events-auto" style={{ color: COLORS.textSecondary }}>
        <a href="#about" className="hover:text-black transition-colors">About</a>
        <a href="#technical" className="hover:text-black transition-colors">Utility</a>
        <a href="#products" className="hover:text-black transition-colors">Products</a>
        <a href="#faq" className="hover:text-black transition-colors">FAQ</a>
        <a href="#contact" className="hover:text-black transition-colors">Contact</a>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  const cfg = getMotionConfig();
  const container: Variants = {
    visible: { transition: { staggerChildren: cfg.stagger, delayChildren: 0.2 } }
  };
  const item: Variants = {
    hidden: { opacity: 0, y: cfg.distance },
    visible: { opacity: 1, y: 0, transition: { duration: cfg.duration, ease: "easeOut" as const } }
  };

  return (
    <section className="min-h-screen lg:h-screen w-full flex flex-col justify-center px-6 paper-texture relative overflow-hidden py-24 lg:py-0">
      <div className="max-w-[1200px] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial="hidden" animate="visible" variants={container}>
            <motion.h1 
              variants={item}
              className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-8 uppercase tracking-tighter"
              style={{ color: COLORS.textPrimary }}
            >
              PRECISION <br/><span style={{ color: COLORS.accent }}>PACKAGING.</span>
            </motion.h1>
            <motion.p 
              variants={item}
              className="text-base md:text-xl max-w-xl mb-10 leading-relaxed font-medium"
              style={{ color: COLORS.textSecondary }}
            >
              Manufacturing high-tensile polymer solutions for global industrial scale. Dependable, sustainable, and built for durability.
            </motion.p>
            <motion.div variants={item} className="flex flex-col md:flex-row gap-4 mb-14">
              <motion.a 
                href="#products"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.4em] flex items-center justify-center transition-all text-white rounded-full shadow-lg shadow-green-500/20"
                style={{ backgroundColor: COLORS.accent }}
              >
                <MaskedButtonText text="PRODUCT RANGE" />
              </motion.a>
              <motion.a 
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.4em] flex items-center justify-center border-2 transition-all border-neutral-200 text-[#111111] rounded-full hover:bg-black hover:text-white hover:border-black"
              >
                <MaskedButtonText text="GET A QUOTE" />
              </motion.a>
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-3 gap-8 pt-8 border-t border-neutral-100">
               <div>
                 <div className="text-3xl font-black tracking-tighter" style={{ color: COLORS.accent }}>10M+</div>
                 <div className="text-[8px] font-black uppercase tracking-widest text-neutral-400">Bags Per Annum</div>
               </div>
               <div>
                 <div className="text-3xl font-black tracking-tighter" style={{ color: COLORS.accent }}>25+</div>
                 <div className="text-[8px] font-black uppercase tracking-widest text-neutral-400">Global Markets</div>
               </div>
               <div>
                 <div className="text-3xl font-black tracking-tighter" style={{ color: COLORS.accent }}>99.8%</div>
                 <div className="text-[8px] font-black uppercase tracking-widest text-neutral-400">Quality Standard</div>
               </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="h-[550px] max-h-[65vh] rounded-[60px] overflow-hidden shadow-2xl bg-neutral-100 border-8 border-white">
               <img 
                 src="https://images.unsplash.com/photo-1565891741441-64926e441838?auto=format&fit=crop&q=80&w=1200" 
                 alt="PP Woven Manufacturing" 
                 className="w-full h-full object-cover grayscale-[0.1]"
               />
               <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute top-1/2 -right-10 w-[50vw] h-[50vw] bg-neutral-100 rounded-full -z-0 opacity-40 blur-3xl pointer-events-none" />
    </section>
  );
};

const About: React.FC = () => {
  const cfg = getMotionConfig();

  return (
    <section id="about" className="py-20 md:py-40 px-6 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Header with established date */}
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-[10px] font-black uppercase tracking-[0.6em]" style={{ color: COLORS.accent }}>
            ABOUT PACKWIN
          </h2>
          <div className="h-[1px] w-12 bg-neutral-200" />
          <span className="text-[10px] font-black text-neutral-400 tracking-widest uppercase">ESTD. {SITE_DATA.established}</span>
        </div>

        {/* Main Title - Full Width */}
        <div className="mb-16">
          <h3 className="text-4xl md:text-7xl font-black leading-[0.9] uppercase tracking-tighter" style={{ color: COLORS.textPrimary }}>
            LEADING THE <span style={{ color: COLORS.accent }}>FUTURE</span> OF <br/> PACKAGING.
          </h3>
        </div>

        {/* The Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Mission Block */}
          <div className="bg-neutral-50 p-10 rounded-[40px] border border-neutral-100 flex flex-col justify-between">
            <h4 className="text-[9px] font-black uppercase tracking-[0.5em] text-neutral-400 mb-6">OUR MISSION</h4>
            <p className="text-base md:text-lg text-neutral-600 font-bold leading-relaxed border-l-2 pl-6" style={{ borderColor: COLORS.accent }}>
              {SITE_DATA.mission}
            </p>
          </div>

          {/* Vision Block */}
          <div className="bg-neutral-50 p-10 rounded-[40px] border border-neutral-100 flex flex-col justify-between">
            <h4 className="text-[9px] font-black uppercase tracking-[0.5em] text-neutral-400 mb-6">OUR VISION</h4>
            <p className="text-base md:text-lg text-neutral-600 font-bold leading-relaxed border-l-2 pl-6" style={{ borderColor: COLORS.accent }}>
              {SITE_DATA.vision}
            </p>
          </div>

          {/* Operational Excellence - Full Width (Span 2) */}
          <div className="md:col-span-2 bg-neutral-900 p-10 md:p-14 rounded-[40px] text-white flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h5 className="text-[11px] font-black uppercase tracking-[0.4em] mb-4" style={{ color: COLORS.accent }}>Operational Excellence</h5>
              <p className="text-white/70 text-sm md:text-base font-medium leading-relaxed">
                Since {SITE_DATA.established}, we have specialized in manufacturing high-tensile polymer solutions that meet the changing needs of global trade through rigorous quality control and advanced extrusion technology.
              </p>
            </div>
            
            {/* Stats inside the Excellence Block */}
            <div className="flex gap-4 w-full md:w-auto">
              <div className="flex-1 md:w-40 p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                 <div className="text-3xl font-black tracking-tighter" style={{ color: COLORS.accent }}>13+</div>
                 <div className="text-[8px] font-black uppercase text-white/40">Years Exp.</div>
              </div>
              <div className="flex-1 md:w-40 p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                 <div className="text-3xl font-black tracking-tighter" style={{ color: COLORS.accent }}>99%</div>
                 <div className="text-[8px] font-black uppercase text-white/40">Reliability</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const TechnicalSection: React.FC = () => {
  const usage = [
    { area: "Agricultural Bulk", items: "Grains, Seeds, Feed" },
    { area: "Building Materials", items: "Cement, Sand, Aggregates" },
    { area: "Heavy Chemicals", items: "Fertilizers, Resins" },
    { area: "FMCG Wholesale", items: "Sugar, Flour, Premium Rice" }
  ];

  return (
    <section id="technical" className="py-20 md:py-40 px-6 bg-neutral-50 border-y border-neutral-200">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-20">
          <h2 className="text-[10px] font-black uppercase tracking-[0.6em] mb-8 text-center" style={{ color: COLORS.accent }}>UTILITY INDEX</h2>
          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-center mb-6">WHY POLYPROPYLENE?</h3>
          <p className="text-base text-neutral-500 font-medium text-center max-w-2xl mx-auto leading-relaxed">
            Superior tensile strength and moisture resistance ensure zero-failure handling in the most demanding global logistics routes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h4 className="text-lg font-black uppercase tracking-tight">Technical Verticals</h4>
            <div className="grid grid-cols-1 gap-4">
              {usage.map((u, i) => (
                <div key={i} className="bg-white p-6 rounded-[24px] border border-neutral-200 flex justify-between items-center group hover:border-[#74B72E] transition-colors">
                  <div>
                    <span className="text-[8px] font-black uppercase tracking-[0.4em] text-neutral-300 mb-1 block">{u.area}</span>
                    <span className="text-base font-bold">{u.items}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center group-hover:bg-[#74B72E] group-hover:text-white transition-colors">→</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#111111] rounded-[48px] p-10 text-white flex flex-col justify-center border-t-8" style={{ borderColor: COLORS.accent }}>
             <div className="space-y-10">
               <div>
                 <h5 className="text-[9px] font-black uppercase tracking-[0.5em] text-white/40 mb-3">LOAD RATINGS</h5>
                 <p className="text-xl font-bold leading-tight">Specifically woven to withstand drops from 4M+ with 50KG dynamic loads.</p>
               </div>
               <div>
                 <h5 className="text-[9px] font-black uppercase tracking-[0.5em] text-white/40 mb-3">SUNLIGHT EXPOSURE</h5>
                 <p className="text-xl font-bold leading-tight">Advanced UV stabilization for 1200+ hours of outdoor storage resilience.</p>
               </div>
               <div className="pt-8 border-t border-white/10">
                 <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">STANDARDS: ASTM D-3786 / ISO 13934 CERTIFIED</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const IndustriesSection: React.FC = () => {
  return (
    <section id="industries" className="py-24 md:py-40 px-6 bg-white">
      <div className="max-w-[1200px] mx-auto">
        {/* Header Section */}
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-xl">
            <h2 className="text-[10px] font-black uppercase tracking-[0.6em] mb-8" style={{ color: COLORS.accent }}>
              MARKET REACH
            </h2>
            <h3 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
              DIVERSE <br/> <span style={{ color: COLORS.accent }}>SOLUTIONS.</span>
            </h3>
          </div>
          <p className="max-w-xs text-neutral-500 font-medium text-sm leading-relaxed pb-2">
            Providing specialized packaging architectures for high-growth sectors across the global supply chain since {SITE_DATA.established}.
          </p>
        </div>

        {/* Industry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_DATA.industryFocus.map((ind, i) => {
            const IconComponent = ind.icon;
            return (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[40px] border border-neutral-100 bg-neutral-50 hover:bg-white hover:shadow-2xl hover:shadow-green-900/5 transition-all duration-500 group"
              >
                {/* Icon Container - Green by default */}
                <div 
                  className="mb-8 p-4 w-16 h-16 rounded-2xl border flex items-center justify-center transition-all duration-500 bg-white shadow-sm group-hover:shadow-md"
                  style={{ borderColor: `${COLORS.accent}30` }}
                >
                  <IconComponent 
                    size={32} 
                    strokeWidth={1.5} 
                    style={{ color: COLORS.accent }}
                    className="transition-transform duration-500 group-hover:scale-110" 
                  />
                </div>
                
                <h4 className="text-xl font-black uppercase tracking-tight mb-4" style={{ color: COLORS.textPrimary }}>
                  {ind.title}
                </h4>
                
                {/* Accent Line - Green by default */}
                <div 
                  className="h-[2px] w-12 mb-6 group-hover:w-full transition-all duration-700 origin-left" 
                  style={{ backgroundColor: COLORS.accent }}
                />
                
                <p className="text-sm text-neutral-500 font-medium leading-relaxed">
                  {ind.items}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Bar with Green Accents */}
        <div className="mt-20 p-8 border-y border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400">Compliance & Trust</span>
          <div className="flex items-center gap-4 px-6 py-2 rounded-full bg-neutral-50 border border-neutral-100">
            <span className="text-[11px] font-black uppercase tracking-widest text-neutral-800">
              GSTIN: <span style={{ color: COLORS.accent }}>{SITE_DATA.gstin}</span>
            </span>
            <div className="w-2.5 h-2.5 rounded-full animate-pulse shadow-[0_0_10px_rgba(116,183,46,0.5)]" style={{ backgroundColor: COLORS.accent }} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 text-right">Verified Manufacturer</span>
        </div>
      </div>
    </section>
  );
};

const FAQ: React.FC = () => {
  const [active, setActive] = useState<number | null>(0);
  const items = [
    { q: "What is your Minimum Order Quantity (MOQ)?", a: "Standard plain bags start at 5,000 units. Customized or printed bags require 10,000 units minimum depending on the specification and design complexity." },
    { q: "Do you offer international shipping?", a: "Yes, we handle CIF/FOB exports to over 30 countries globally, providing all necessary documentation for seamless custom clearance." },
    { q: "Are the materials 100% recyclable?", a: "Every bag we manufacture uses virgin PP which is fully recyclable. We are committed to minimizing the environmental impact of industrial packaging." },
    { q: "What is the standard lead time?", a: "Inventory-based orders ship within 3-5 days. Custom production cycles typically range from 14 to 21 business days after sample approval." },
    { q: "Can you provide custom dimensions?", a: "Absolutely. We extrude circular fabric from 30cm up to 120cm widths with custom lengths to match your precise volume requirements." },
    { q: "What printing options are available?", a: "We offer high-definition flexographic printing up to 6 colors and premium BOPP photo-quality lamination for maximum brand impact." },
  ];

  return (
    <section id="faq" className="py-20 md:py-40 px-6 bg-white border-b border-neutral-100">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-[10px] font-black uppercase tracking-[0.6em] mb-8 text-center" style={{ color: COLORS.accent }}>FAQ</h2>
        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-center mb-16">COMMON QUERIES.</h3>
        
        <div className="space-y-4">
          {items.map((item, i) => (
            <div key={i} className={`border rounded-[24px] overflow-hidden transition-all duration-300 ${active === i ? 'border-[#74B72E]' : 'border-neutral-100'}`}>
              <button 
                onClick={() => setActive(active === i ? null : i)}
                className={`w-full flex justify-between items-center text-left py-6 px-8 transition-colors ${active === i ? 'bg-green-50/50' : 'bg-neutral-50 hover:bg-neutral-100'}`}
              >
                <span className={`text-sm font-black uppercase tracking-tight ${active === i ? 'text-[#74B72E]' : 'text-neutral-800'}`}>{item.q}</span>
                <span className={`text-xl font-light ${active === i ? 'text-[#74B72E]' : 'text-neutral-400'}`}>{active === i ? "−" : "+"}</span>
              </button>
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-white"
                  >
                    <div className="p-8 text-neutral-500 font-medium leading-relaxed text-sm">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const products: ProductData[] = [
    { id: "pp-woven", title: "PP Woven Bags", type: "Standard Bulk", desc: "Our core circular woven bags for industrial logistics.", specs: ["60-120 GSM", "Plain/Striped", "Anti-Skid"], usage: ["Grains", "Sugar", "Chemicals"] },
    { id: "pp-handle", title: "PP Handle Bags", type: "Retail Carriers", desc: "Reinforced handle bags for retail and manual handling.", specs: ["D-Cut/Loop", "Gusseted", "Printed"], usage: ["Seeds", "Animal Feed", "Retail"] },
    { id: "pp-flexo", title: "Flexo Printing PP", type: "Branded Cargo", desc: "High-definition 6-color flexographic printing.", specs: ["Sharp Detail", "UV Inks", "Dual Side"], usage: ["Exporters", "Food Brands", "Marketing"] },
    { id: "bopp-bags", title: "BOPP Bags", type: "Photo-Quality", desc: "Laminated bags with rotogravure photo printing.", specs: ["Gloss/Matte", "Puncture Proof", "Premium"], usage: ["Premium Rice", "Pet Food", "Retail"] },
    { id: "ldpe-mat", title: "LDPE Bags", type: "Flexible Guard", desc: "Standard and custom LDPE liners and material.", specs: ["Micron Graded", "Clear/Opaque", "Tear Resistant"], usage: ["Lining", "Protection", "Small Parts"] },
    { id: "shrink-wrap", title: "Shrink Wrap", type: "Bundle Shield", desc: "Industrial grade heat-shrinkable wrapping film.", specs: ["High Clarity", "Uniform Shrink", "Various Gauges"], usage: ["Palletizing", "Bundling", "Shipping"] },
    { id: "dustbin-bags", title: "Dustbin Bags", type: "Disposal Tech", desc: "Heavy-duty garbage and waste management liners.", specs: ["Leak Proof", "Star Sealed", "Tie-Strings"], usage: ["Healthcare", "Industrial", "Municipal"] },
    { id: "laminates", title: "General Laminates", type: "Barrier Film", desc: "Multi-layer laminate materials for flexible packaging.", specs: ["Oxygen Barrier", "High Seal Strength", "Roll Form"], usage: ["Snacks", "Vacuum Pack", "Industrial"] },
    { id: "ldpe-laminate", title: "LDPE Laminate", type: "Soft Barrier", desc: "Specific LDPE-based laminated solutions.", specs: ["Soft Touch", "High Impact", "Co-Extruded"], usage: ["Chemicals", "Agri-Inputs", "Liners"] },
  ];

  return (
    <section id="products" className="py-20 md:py-40 px-6 overflow-hidden" style={{ backgroundColor: COLORS.bgAlternate }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-black uppercase tracking-[0.6em] mb-8" style={{ color: COLORS.accent }}>PRODUCT SPECTRUM</h2>
            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">THE CATALOGUE</h3>
            <p className="text-base text-neutral-500 font-medium">Precision-tested industrial solutions for every tier of the supply chain.</p>
          </div>
          <div className="hidden md:flex gap-4">
             <button 
                onClick={() => scrollContainerRef.current?.scrollBy({ left: -400, behavior: 'smooth' })}
                className="w-14 h-14 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-black hover:text-white transition-all"
             >←</button>
             <button 
                onClick={() => scrollContainerRef.current?.scrollBy({ left: 400, behavior: 'smooth' })}
                className="w-14 h-14 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-black hover:text-white transition-all"
             >→</button>
          </div>
        </div>

        <LayoutGroup>
          <div 
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar custom-scrollbar-horizontal"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {products.map((p) => (
              <div key={p.id} className="snap-start">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
};

const FooterReplication: React.FC = () => {
  return (
    <footer id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-[1100px] mx-auto">
        {/* Contact Block */}
        <div 
          className="rounded-[40px] px-10 md:px-20 py-16 md:py-24 flex flex-col md:flex-row items-start justify-between text-white mb-24 relative overflow-hidden"
          style={{ backgroundColor: COLORS.footerBlock }}
        >
          <div className="max-w-md mb-12 md:mb-0">
            <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-tight mb-6">
              Contact<br/>Information.
            </h3>
            <p className="text-white/50 text-sm font-medium leading-relaxed">
              Reach out to our experts for technical consultations and supply chain solutions tailored to your scale.
            </p>
          </div>
          <div className="w-full md:w-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 text-white">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-3 text-white/40">Communications</p>
              <div className="text-lg font-bold">sales@packwin.com</div>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-3 text-white/40">Location</p>
              <div className="text-sm font-medium leading-relaxed text-white/80">Indore, Madhya Pradesh, India</div>
            </div>
          </div>
        </div>

        {/* Bottom Nav */}
        <div className="flex flex-col md:flex-row justify-between gap-16">
          <div className="max-w-xs">
             <div className="text-xl font-black tracking-tighter uppercase mb-6 flex items-center gap-2">
               <div className="w-6 h-6 rounded-md bg-[#74B72E] shrink-0" />
               PACKWIN
             </div>
             <p className="text-neutral-400 text-sm leading-relaxed font-medium">
               Reliable packaging solutions since {SITE_DATA.established}. Delivering operational excellence for global partners.
             </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
            <div className="flex flex-col gap-6">
              <h5 className="text-[11px] font-black uppercase tracking-widest text-neutral-800">Range</h5>
              <div className="flex flex-col gap-4 text-sm font-medium text-neutral-400">
                {SITE_DATA.footerLinks.products.map(item => (
                  <a key={item} href="#products" className="hover:text-[#74B72E] transition-colors">{item}</a>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <h5 className="text-[11px] font-black uppercase tracking-widest text-neutral-800">Company</h5>
              <div className="flex flex-col gap-4 text-sm font-medium text-neutral-400">
                {SITE_DATA.footerLinks.support.map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#74B72E] transition-colors">{item}</a>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <h5 className="text-[11px] font-black uppercase tracking-widest text-neutral-800">Identification</h5>
              <div className="flex flex-col gap-4 text-sm font-medium text-neutral-400">
                {SITE_DATA.footerLinks.legal.map(item => (
                  <span key={item} className="cursor-default">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative text-left selection:bg-green-500 selection:text-white antialiased overflow-x-hidden">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 z-[100] origin-left"
        style={{ scaleX, backgroundColor: COLORS.accent }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <Marquee />
        <About />
        <TechnicalSection /><IndustriesSection />
        <ProductSection />
        <FAQ />
      </main>
      
      <FooterReplication />

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar-horizontal::-webkit-scrollbar {
          height: 4px;
        }
        .custom-scrollbar-horizontal::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar-horizontal::-webkit-scrollbar-thumb {
          background: #74B72E;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
