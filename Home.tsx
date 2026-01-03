
import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ShieldCheck, Zap, Factory, 
  MapPin, Star, Package, Settings, Users, 
  ChevronDown, CheckCircle, Smartphone, MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGES = {
  FARM_INTERIOR: "https://cdn.bigdutchman.com/fileadmin/content/egg-poultry/press/news/photos/2022/04_20_DGS-CombiTunnel-Ventilation/Stallklima-poultry-climate-Broilerfarm-Belgien-Big-Dutchman_72.jpg",
  PAN_FEEDER: "https://5.imimg.com/data5/SELLER/Default/2022/9/EO/IQ/NH/24672706/automatic-poultry-pan-feeding-system.jpeg",
  NIPPLE_DRINKER: "https://rukminim2.flixcart.com/image/480/480/k5zn9u80/bird-feeder/j/6/y/pmp-fk-360ws-10-pickmepets-original-imafzk4fzwhvcb9j.jpeg?q=90",
  CONTROL_PANEL: "https://dhumal.com/template/front/img/products/control-panel%20(1).webp",
  EXHAUST_FAN: "https://lanfest.in/cdn/shop/products/Lanfest-SMC-FRP-Industrial-Exhaust-Fan_1024x1024.jpg?v=1766488771",
  COOLING_PAD: "https://www.sonikaengineers.com/assets/images/pro_15.png",
  SILO_LINE: "https://supremeequipments.com/wp-content/uploads/2021/12/feed-distribution.png"
};

const Home: React.FC = () => {
  const [activeAccordion, setActiveAccordion] = React.useState<number | null>(0);

  const accordionData = [
    { title: "Pan-India Service Hubs", content: "Dedicated support centers in Indore and Madhubani for immediate assistance and component availability." },
    { title: "Corrosion Proof Engineering", content: "All structural components are hot-dip galvanized with 275 GSM coating, ensuring decades of rust-free life in high-ammonia farm environments." },
    { title: "Smart EC Automation", content: "Our panels use high-sensitivity temperature and humidity sensors to control your farm's climate without manual intervention." },
    { title: "Ready Inventory", content: "Massive stock of pans, nipples, motors, and fans maintained at all times for 24-hour dispatch to your site." }
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero Slider (Animated Text Overlay) */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.FARM_INTERIOR} 
            className="w-full h-full object-cover filter brightness-[0.4]" 
            alt="Poultry Farm Interior" 
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl md:text-8xl font-black uppercase leading-tight mb-6 tracking-tighter">
              Advanced Poultry <br />
              <span className="text-[#D32F2F]">Automation</span>
            </h1>
            <p className="text-xl md:text-3xl font-light mb-10 max-w-2xl text-gray-200">
              Leading industrial manufacturers of high-yield farming equipment across MP & Bihar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="bg-[#D32F2F] text-white px-10 py-5 rounded-md font-bold text-lg hover:bg-black transition-all text-center">
                Explore Range
              </Link>
              <Link to="/contact" className="bg-white text-black px-10 py-5 rounded-md font-bold text-lg hover:bg-gray-200 transition-all text-center">
                Get A Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Floating Support Highlight (Distinct Structural Section) */}
      <SectionWrapper className="py-10 bg-gray-50 border-b border-gray-100">
         <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-8 rounded-3xl shadow-xl">
            <div className="flex items-center gap-6">
               <div className="bg-[#25D366] p-4 rounded-full text-white animate-bounce-slow"><MessageSquare size={32} /></div>
               <div>
                  <h4 className="font-black text-xl text-[#212121] uppercase tracking-tighter">24/7 Digital Support</h4>
                  <p className="text-gray-500 text-sm">Instant quotes and technical advice on WhatsApp.</p>
               </div>
            </div>
            <a href="https://wa.me/917549503084" target="_blank" rel="noopener" className="bg-[#212121] text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-[#D32F2F] transition-colors">Connect Support</a>
         </div>
      </SectionWrapper>

      {/* 3. Introduction: Welcome to Puja Agro */}
      <SectionWrapper className="bg-white">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-[#D32F2F] font-bold uppercase tracking-[0.3em] mb-4">Welcome to Puja Agro</h2>
          <h3 className="text-4xl md:text-6xl font-black text-[#212121] mb-8 tracking-tighter">Engineering Superior Poultry Houses</h3>
          <p className="text-gray-600 text-2xl leading-relaxed font-light">
            Since 2022, Puja Agro has set the standard for durable, efficient, and technologically advanced poultry farming equipment. From our base in Indore to our expansion in Bihar, we provide end-to-end automation.
          </p>
        </div>
      </SectionWrapper>

      {/* 4. Key Features Bar (4 Icons) */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: <ShieldCheck size={40} className="text-[#D32F2F]" />, label: "Premium Quality", sub: "Virgin PP Plastic" },
            { icon: <Settings size={40} className="text-[#D32F2F]" />, label: "Fast Service", sub: "24/7 Support Network" },
            { icon: <Smartphone size={40} className="text-[#D32F2F]" />, label: "Smart Tech", sub: "IoT Integrated Controls" },
            { icon: <Star size={40} className="text-[#D32F2F]" />, label: "Proven Trust", sub: "1500+ Happy Farmers" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-2">
              <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100 mb-2">{item.icon}</div>
              <span className="font-bold text-lg text-[#212121]">{item.label}</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">{item.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Product Spotlight (Feeder) */}
      <SectionWrapper>
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[#D32F2F] font-bold text-sm tracking-widest uppercase mb-4 block">Precision Feeding</span>
            <h3 className="text-5xl font-black mb-8 tracking-tighter uppercase leading-tight">Automatic <br /> Pan Feeder</h3>
            <p className="text-gray-600 text-xl mb-10 leading-relaxed font-light">
              Our 14-spoke 'Easy-In' pan design prevents day-old chicks from entering the pan, keeping feed clean and reducing wastage by up to 30%.
            </p>
            <Link to="/products" className="inline-flex items-center text-[#D32F2F] font-black hover:gap-6 transition-all tracking-widest text-sm uppercase">
              TECHNICAL SPECIFICATIONS <ArrowRight className="ml-2" />
            </Link>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-[#D32F2F]/5 rounded-3xl group-hover:bg-[#D32F2F]/10 transition-colors"></div>
            <img 
              src={IMAGES.PAN_FEEDER} 
              className="relative z-10 rounded-2xl shadow-2xl w-full h-[500px] object-cover border-8 border-white" 
              alt="Automatic Pan Feeding" 
            />
          </div>
        </div>
      </SectionWrapper>

      {/* 6. Product Spotlight (Watering) */}
      <SectionWrapper className="bg-gray-50 rounded-[4rem]">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative group">
            <div className="absolute -inset-4 bg-white rounded-3xl group-hover:shadow-2xl transition-shadow"></div>
            <img 
              src={IMAGES.NIPPLE_DRINKER} 
              className="relative z-10 rounded-2xl shadow-2xl w-full h-[500px] object-cover border-8 border-white" 
              alt="360 Nipple Drinker" 
            />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-[#D32F2F] font-bold text-sm tracking-widest uppercase mb-4 block">Hygienic Hydration</span>
            <h3 className="text-5xl font-black mb-8 tracking-tighter uppercase leading-tight">360° Nipple <br /> Systems</h3>
            <p className="text-gray-600 text-xl mb-10 leading-relaxed font-light">
              Keep your litter 100% dry and prevent diseases with our high-sensitivity 360-degree trigger nipples built with SS-304 stainless steel.
            </p>
            <Link to="/products" className="inline-flex items-center text-[#D32F2F] font-black hover:gap-6 transition-all tracking-widest text-sm uppercase">
              EXPLORE WATERING SOLUTIONS <ArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* 7. Automation Section: EC Control Panel */}
      <SectionWrapper className="bg-[#212121] text-white overflow-hidden rounded-t-[5rem] mt-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <Zap className="text-[#D32F2F] h-16 w-16 mb-8" />
            <h3 className="text-6xl font-black mb-10 uppercase tracking-tighter">Intelligent <br /> Control Hubs</h3>
            <p className="text-gray-400 text-xl mb-12 leading-relaxed font-light">
              Managing climate shouldn't be manual. Our EC Control Panels monitor internal sensors to automatically switch fans and pads on and off.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-[#D32F2F] transition-colors">
                <Smartphone className="text-[#D32F2F] mb-4" size={32} />
                <h5 className="font-black text-xl mb-2 uppercase tracking-tighter">App Link</h5>
                <p className="text-sm text-gray-500">Monitor shed temp from your phone.</p>
              </div>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-[#D32F2F] transition-colors">
                <CheckCircle className="text-[#D32F2F] mb-4" size={32} />
                <h5 className="font-black text-xl mb-2 uppercase tracking-tighter">Reliable</h5>
                <p className="text-sm text-gray-500">Dual stage power backup integrated.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src={IMAGES.CONTROL_PANEL} 
              className="rounded-[3rem] shadow-[0_0_80px_rgba(211,47,47,0.3)] transform hover:scale-105 transition-transform duration-700 w-full" 
              alt="EC Control Panel" 
            />
          </div>
        </div>
      </SectionWrapper>

      {/* 8. Climate Control Grid (Fan & Pad) */}
      <SectionWrapper className="bg-white">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-black uppercase tracking-tighter">Ventilation Engineering</h2>
          <p className="text-gray-500 mt-2 text-xl font-light">Maintaining the perfect environment in peak summers.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-gray-50 rounded-[3rem] p-12 border border-gray-100 flex flex-col items-center hover:shadow-2xl transition-shadow group">
            <img src={IMAGES.EXHAUST_FAN} className="h-80 object-contain mb-10 group-hover:rotate-6 transition-transform duration-700" alt="Exhaust Fan" />
            <h4 className="text-3xl font-black mb-4 uppercase tracking-tighter">SMC-FRP Fans</h4>
            <p className="text-center text-gray-600 leading-relaxed font-light">Rust-proof Fiber-Reinforced Plastic bodies for heavy-duty air exchange.</p>
          </div>
          <div className="bg-gray-50 rounded-[3rem] p-12 border border-gray-100 flex flex-col items-center hover:shadow-2xl transition-shadow group">
            <img src={IMAGES.COOLING_PAD} className="h-80 object-contain mb-10 group-hover:scale-105 transition-transform duration-700" alt="Cooling Pad" />
            <h4 className="text-3xl font-black mb-4 uppercase tracking-tighter">Evaporative Pads</h4>
            <p className="text-center text-gray-600 leading-relaxed font-light">High-density honeycomb pads with Swedish quality anti-fungal paper.</p>
          </div>
        </div>
      </SectionWrapper>

      {/* 9. Why Choose Us (Accordion Section) */}
      <SectionWrapper className="bg-gray-50">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-6xl font-black mb-10 leading-tight text-[#212121] tracking-tighter uppercase">Why Trust <br /> <span className="text-[#D32F2F]">Puja Agro?</span></h2>
            <div className="space-y-4">
              {accordionData.map((item, idx) => (
                <div key={idx} className="bg-white rounded-[2rem] border border-gray-200 overflow-hidden shadow-sm">
                  <button 
                    onClick={() => setActiveAccordion(activeAccordion === idx ? null : idx)}
                    className="w-full px-10 py-8 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-black text-xl uppercase tracking-tighter">{item.title}</span>
                    <ChevronDown size={28} className={`transition-transform duration-500 text-[#D32F2F] ${activeAccordion === idx ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeAccordion === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-10 pb-8 text-gray-600 text-lg leading-relaxed border-t border-gray-100 pt-6 font-light"
                      >
                        {item.content}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src={IMAGES.SILO_LINE} className="rounded-[4rem] shadow-2xl border-[12px] border-white" alt="Silo Line" />
          </div>
        </div>
      </SectionWrapper>

      {/* 10. Stats Counter (Animated Numbers) */}
      <SectionWrapper className="bg-[#D32F2F] text-white">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {[
            { v: "1500+", l: "Projects Done" },
            { v: "1200+", l: "Active Clients" },
            { v: "25+", l: "Indore Made" },
            { v: "24h", l: "Service Cycle" }
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-7xl font-black mb-2 tracking-tighter leading-none">{stat.v}</div>
              <div className="uppercase tracking-[0.3em] text-xs font-black opacity-70 mt-4">{stat.l}</div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* 11. Our Process (Timeline) */}
      <SectionWrapper>
        <div className="text-center mb-24">
          <h2 className="text-5xl font-black uppercase tracking-tighter">Your Automation Journey</h2>
          <p className="text-gray-500 mt-2 text-xl font-light">From initial survey to profitable bird arrival.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-10">
          {[
            { s: "01", t: "Survey", d: "Site wind direction and land level analysis." },
            { s: "02", t: "CAD Design", d: "Shed orientiation and layout blueprints." },
            { s: "03", t: "Precision Fit", d: "Turnkey equipment installation by Indore squad." },
            { s: "04", t: "Support", d: "Post-install training and remote monitoring." }
          ].map((item, i) => (
            <div key={i} className="group p-12 bg-white rounded-[3rem] border border-gray-100 shadow-2xl hover:-translate-y-6 transition-all duration-500 relative">
              <span className="text-[120px] font-black text-gray-50 absolute -top-16 left-6 group-hover:text-[#D32F2F]/10 transition-colors pointer-events-none">{item.s}</span>
              <h4 className="text-3xl font-black mt-8 mb-6 relative z-10 text-[#212121] uppercase tracking-tighter leading-none">{item.t}</h4>
              <p className="text-gray-500 text-lg leading-relaxed relative z-10 font-light">{item.d}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* 12. Gallery Preview (4 Column Grid) */}
      <SectionWrapper className="bg-gray-50 rounded-[4rem]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">Industrial <br />Showcase</h2>
            <p className="text-gray-500 text-xl font-light mt-4">Actual site photos from MP and Bihar.</p>
          </div>
          <Link to="/gallery" className="bg-[#D32F2F] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all flex items-center gap-4">
            OPEN FULL GALLERY <ArrowRight size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="overflow-hidden rounded-[2.5rem] aspect-square shadow-2xl relative group">
              <img src={`https://picsum.photos/seed/homegal${i+40}/800/800`} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-1000" alt="Project" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8">
                 <span className="text-white font-black text-center uppercase tracking-tighter border-2 border-white p-4 block w-full">Indore Project Site</span>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* 13. Testimonials ( Farmer Reviews ) */}
      <SectionWrapper>
        <div className="bg-[#212121] text-white p-12 md:p-32 rounded-[5rem] text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D32F2F]/5 blur-[120px] rounded-full"></div>
          <Star size={80} className="text-[#D32F2F] mx-auto mb-12 fill-[#D32F2F] animate-pulse" />
          <h2 className="text-4xl md:text-6xl font-black mb-16 leading-[1.1] max-w-6xl mx-auto tracking-tighter italic">"Puja Agro tech is the reason my farm survived the Bihar humidity. The nipple system is a game changer."</h2>
          <div className="flex flex-col items-center gap-6">
            <div className="w-32 h-32 bg-gray-700 rounded-full border-8 border-white/5 overflow-hidden shadow-2xl">
               <img src="https://i.pravatar.cc/200?u=verma" alt="Farmer" />
            </div>
            <div className="text-center">
              <span className="font-black text-3xl block text-white tracking-tighter uppercase">Shri Anand Verma</span>
              <span className="text-[#D32F2F] font-black text-sm tracking-[0.3em] uppercase mt-2 block">Poultry Hero, Bihar</span>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* 14. CTA Banner */}
      <SectionWrapper>
        <div className="bg-[#D32F2F] text-white rounded-[4rem] p-16 md:p-24 text-center md:flex justify-between items-center text-left shadow-[0_40px_80px_-15px_rgba(211,47,47,0.5)]">
          <div className="max-w-2xl">
            <h2 className="text-6xl font-black mb-6 tracking-tighter uppercase leading-none">Download <br />2024 Catalog</h2>
            <p className="text-2xl opacity-80 font-light leading-relaxed">Request high-resolution brochures and ROI spreadsheets for all automated systems.</p>
          </div>
          <div className="mt-16 md:mt-0 flex flex-col sm:flex-row gap-6">
            <button className="bg-white text-[#D32F2F] px-16 py-7 rounded-[2rem] font-black text-2xl hover:bg-black hover:text-white transition-all shadow-2xl">BROCHURE PDF</button>
            <Link to="/contact" className="bg-black text-white px-16 py-7 rounded-[2rem] font-black text-2xl hover:bg-white hover:text-[#D32F2F] transition-all shadow-2xl">GET QUOTATION</Link>
          </div>
        </div>
      </SectionWrapper>

      {/* 15. Footer */}
      <Footer />
    </div>
  );
};

export default Home;
