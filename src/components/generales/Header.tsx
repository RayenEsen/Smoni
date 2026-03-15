import { NavLink } from "react-router";
import Logo1 from "@assets/images/home/logo/1.png";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const navLinks = [
  { label: "Accueil", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Tarifs", to: "/tarifs" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 transition-colors duration-300">
      <div className="flex items-center justify-between px-4 py-2.5 xl:px-14">
        {/* Logo */}
        <NavLink to="/" className="shrink-0" onClick={scrollToTop}>
          <img src={Logo1} alt="SMONI Logo" className="h-9 lg:h-11 w-auto transition-transform hover:scale-105" />
        </NavLink>

        {/* Desktop Nav - Reduced gap for medium screens */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 ml-4 xl:ml-12 flex-grow justify-center xl:justify-start">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={scrollToTop}
              className={({ isActive }) =>
                `relative px-3 xl:px-4 py-2 text-[13px] xl:text-sm font-semibold rounded-lg transition-all duration-200 ${isActive
                  ? "text-primary bg-primary/5"
                  : "text-[#64748b] hover:text-primary hover:bg-primary/5"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-4 shrink-0">
          <NavLink to="/connexion" onClick={scrollToTop}>
            <Button variant="ghost" className="text-[13px] xl:text-sm font-bold text-[#64748b] hover:text-primary px-3 h-9">
              Connexion
            </Button>
          </NavLink>
          <NavLink to="/tarifs" onClick={scrollToTop}>
            <Button className="bg-[#1e1b4b] text-white hover:bg-primary/90 rounded-full px-5 xl:px-6 h-10 text-[12px] xl:text-[13px] font-black shadow-lg shadow-primary/25 transition-all w-max hover:scale-105 active:scale-95">
              Souscrire à une offre
            </Button>
          </NavLink>
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <div className="flex items-center gap-2 lg:hidden">
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 text-[#1e1b4b]">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
          </div>

          <SheetContent side="right" className="w-full sm:w-[400px] p-0 border-none bg-white">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-7">
                <NavLink to="/" className="shrink-0">
                  <img src={Logo1} alt="SMONI Logo" className="h-10 w-auto" />
                </NavLink>
              </div>
              <Separator className="opacity-50" />

              <nav className="flex flex-col gap-2 p-7 flex-grow">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <SheetClose asChild>
                      <NavLink
                        to={link.to}
                        onClick={scrollToTop}
                        className={({ isActive }) =>
                          `flex items-center px-5 py-4 text-xl font-black rounded-2xl transition-all duration-200 ${isActive
                            ? "text-primary bg-primary/5"
                            : "text-[#1e1b4b]/70 hover:text-primary hover:bg-slate-50"
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </SheetClose>
                  </motion.div>
                ))}
              </nav>

              <div className="p-7 space-y-4 border-t">
                <SheetClose asChild>
                  <NavLink to="/connexion" onClick={scrollToTop} className="block">
                    <Button variant="outline" className="w-full rounded-xl h-14 text-lg font-black">
                      Connexion
                    </Button>
                  </NavLink>
                </SheetClose>
                <SheetClose asChild>
                  <NavLink to="/tarifs" onClick={scrollToTop} className="block">
                    <Button className="w-full bg-[#1e1b4b] text-white hover:bg-primary rounded-xl h-14 text-lg font-black shadow-2xl shadow-primary/20">
                      Souscrire à une offre
                    </Button>
                  </NavLink>
                </SheetClose>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Header;
