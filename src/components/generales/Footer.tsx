import Logo2 from "@assets/images/home/logo/2.png";
import LabelLogo from "@assets/logo/label.png";
import LogoCPF from "@assets/logo/Logo-CPF.png";
import LogoPermis1Euro from "@assets/logo/logo-permis-1-euro-jour-large.png";
import LogoQualiopi from "@assets/logo/LogoQualiopi-300dpi-Avec-Marianne.png";
import { motion } from "framer-motion";
import { ArrowRight, Facebook, Instagram } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const Footer = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Tarifs", path: "/tarifs" },
    { name: "Contact", path: "/contact" },
    { name: "Ressources", path: "/ressources" },
  ];

  const legalLinks = [
    { name: "Politique de confidentialité", path: "/privacypolicy" },
    { name: "Conditions Générales d'Utilisation", path: "/CGU" },
  ];

  return (
    <motion.footer
      className="bg-foreground text-white relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      {/* CTA Section */}
      <motion.div
        className="relative py-16 px-6 text-center"
        variants={itemVariants}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Devenez indépendant en obtenant votre permis
          </h2>
          <p className="text-white/60 text-base">
            Commencer dès aujourd'hui.
          </p>
          <Button
            onClick={() => handleNavigation("/inscription")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 h-12 text-base font-semibold shadow-xl shadow-primary/25 transition-all hover:shadow-2xl hover:shadow-primary/30"
          >
            Souscrire à une offre
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      <Separator className="bg-white/10" />

      {/* Main Footer Grid */}
      <div className="px-6 xl:px-14 py-12">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
          variants={containerVariants}
        >
          {/* Newsletter */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/80">
              Newsletter
            </h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Restez informé des nouveautés sur SMONI
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Adresse email"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-full focus:border-primary/50 focus:ring-primary/20 h-10"
              />
              <Button
                size="icon"
                className="rounded-full shrink-0 bg-white/10 hover:bg-white/20 h-10 w-10"
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            className="space-y-4 md:pl-8"
            variants={itemVariants}
          >
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/80">
              Liens
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <span
                    onClick={() => handleNavigation(item.path)}
                    className="text-white/50 hover:text-white text-sm transition-colors cursor-pointer inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-primary transition-all duration-200" />
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/80">
              Légal
            </h3>
            <ul className="space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.name}>
                  <span
                    onClick={() => handleNavigation(item.path)}
                    className="text-white/50 hover:text-white text-sm transition-colors cursor-pointer inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-primary transition-all duration-200" />
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Coordinates */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="font-bold text-sm uppercase tracking-wider text-white/80">
              Coordonnées
            </h3>
            <ul className="space-y-2.5">
              <li className="text-white/50 text-sm">
                 62 rue de la jarry, 94300 Vincennes
              </li>
              <li className="text-white/50 text-sm">
                 +33 749464978
              </li>
            </ul>
            <div className="flex gap-2 pt-2">
              <a
                href="https://www.facebook.com/SmoniAE"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full w-9 h-9 text-white/50 hover:text-white hover:bg-white/10"
                >
                  <Facebook className="h-4 w-4" />
                </Button>
              </a>
              <a
                href="https://www.instagram.com/smoni_ame/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full w-9 h-9 text-white/50 hover:text-white hover:bg-white/10"
                >
                  <Instagram className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <Separator className="bg-white/10" />

      {/* Certifications */}
      <motion.div
        className="px-6 xl:px-14 py-8"
        variants={itemVariants}
      >
        <div className="flex flex-wrap justify-center items-center gap-8">
          {[
            { src: LogoCPF, alt: "Logo CPF" },
            { src: LogoPermis1Euro, alt: "Logo Permis à 1€ par jour" },
            { src: LogoQualiopi, alt: "Logo Qualiopi" },
            { src: LabelLogo, alt: "Label" },
          ].map((logo, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="opacity-60 hover:opacity-100 transition-opacity"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-12 md:h-14 object-contain"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Separator className="bg-white/10" />

      {/* Copyright */}
      <motion.div
        className="px-6 xl:px-14 py-6 flex flex-col md:flex-row justify-between items-center gap-4"
        variants={itemVariants}
      >
        <Link to="/">
          <img src={Logo2} alt="SMONI Logo" className="w-20 opacity-80 hover:opacity-100 transition-opacity" />
        </Link>
        <p className="text-white/40 text-sm">
          &copy; {new Date().getFullYear()} Tout droit réservé. SMONI.
        </p>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;