import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const locations = [
  {
    city: "Paris Centre",
    address: "12 Avenue de l'Opéra, 75001 Paris",
    phone: "01 42 61 50 50",
    hours: "Lun - Sam: 9h - 20h",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.5216342171177!2d2.3323053156633634!3d48.86737217928816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e3b0a7d9b9b%3A0x5e0b0e0b0e0b0e0b!2s12%20Av.%20de%20l'Op%C3%A9ra%2C%2075001%20Paris!5e0!3m2!1sen!2sfr!4v1625000000000!5m2!1sen!2sfr"
  },
  {
    city: "Lyon Part-Dieu",
    address: "45 Boulevard Marius Vivier Merle, 69003 Lyon",
    phone: "04 78 60 20 20",
    hours: "Lun - Sam: 8h30 - 19h30",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2783.50426210065!2d4.858340115560136!3d45.76014217910547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4ea6c0a0a0a0a%3A0x0a0a0a0a0a0a0a0a!2s45%20Bd%20Marius%20Vivier%20Merle%2C%2069003%20Lyon!5e0!3m2!1sen!2sfr!4v1625000000001!5m2!1sen!2sfr"
  },
  {
    city: "Marseille Vieux-Port",
    address: "10 Quai de la Fraternité, 13001 Marseille",
    phone: "04 91 13 48 48",
    hours: "Lun - Sam: 9h - 19h",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2903.74313210065!2d5.372340115560136!3d43.29514217910547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c9c0c0c0c0c0c0%3A0x0c0c0c0c0c0c0c0c!2s10%20Quai%20de%20la%20Fraternit%C3%A9%2C%2013001%20Marseille!5e0!3m2!1sen!2sfr!4v1625000000002!5m2!1sen!2sfr"
  }
];

const HomeLocationSection = () => {
  const [activeLocation, setActiveLocation] = useState(locations[0]);

  return (
    <section className="py-24 md:py-32 bg-[#f8fafc] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1e1b4b 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="container mx-auto px-6 md:px-10 xl:px-32 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Left Side: Content & List */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-5/12 space-y-8"
          >
            <div className="space-y-4">
              <Badge className="bg-primary text-white font-bold px-4 py-1.5 rounded-lg uppercase tracking-widest text-[10px]">
                Prendre Rendez-vous
              </Badge>
              <h2 className="text-[36px] md:text-[48px] font-black text-[#1e1b4b] leading-tight">
                Nos agences <span className="text-primary italic">près de vous</span>.
              </h2>
              <p className="text-[#64748b] text-lg font-medium leading-relaxed">
                Cliquez sur une agence pour la localiser sur la carte et obtenir les informations de contact.
              </p>
            </div>
            
            <div className="space-y-4">
              {locations.map((loc, idx) => (
                <motion.div
                  key={idx}
                  onClick={() => setActiveLocation(loc)}
                  className={`p-5 rounded-[20px] transition-all cursor-pointer border ${
                    activeLocation.city === loc.city 
                    ? "bg-white border-primary shadow-xl shadow-primary/5" 
                    : "bg-white/50 border-slate-100 hover:border-primary/30"
                  }`}
                >
                  <div className="flex gap-4 items-center">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      activeLocation.city === loc.city ? "bg-primary text-white" : "bg-slate-100 text-[#1e1b4b]"
                    }`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-[#1e1b4b]">{loc.city}</h3>
                      <p className="text-xs text-[#64748b] font-medium">{loc.address}</p>
                    </div>
                  </div>
                  {activeLocation.city === loc.city && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center"
                    >
                      <div>
                        <p className="text-sm font-bold text-primary">{loc.phone}</p>
                        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{loc.hours}</p>
                      </div>
                      <Button size="sm" className="bg-[#1e1b4b] rounded-lg text-[11px] h-8">
                        Contacter
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            <Button variant="outline" className="w-full border-primary/20 text-primary hover:bg-primary/5 rounded-xl h-12 font-bold group">
              Toutes nos agences en France
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          {/* Right Side: Real Google Maps */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-7/12 h-[500px] lg:h-[650px] sticky top-32"
          >
            <div className="w-full h-full rounded-[32px] overflow-hidden border-8 border-white shadow-2xl relative">
              <iframe
                src={activeLocation.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[0.2] contrast-[1.1]"
              />
              
              {/* Overlay Label */}
              <div className="absolute top-6 left-6 bg-[#1e1b4b] text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/60 leading-none mb-1">Agence sélectionnée</p>
                  <p className="text-sm font-black leading-none">{activeLocation.city}</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HomeLocationSection;
