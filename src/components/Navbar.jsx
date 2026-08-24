import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Resultados', href: '#resultados' },
    { name: 'Como Funciona', href: '#como-funciona' },
    { name: 'Dúvidas', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-darker/90 backdrop-blur-md border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-display font-bold text-3xl tracking-tighter text-white">
            MA<span className="text-primary group-hover:text-glow transition-all">VI</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-primary font-medium text-sm tracking-wide transition-colors uppercase"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden lg:flex">
          <a
            href="https://wa.me/5585921660448?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20informações."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-sm font-semibold transition-all box-glow hover:box-glow-hover uppercase text-sm tracking-wider"
          >
            <WhatsAppIcon className="w-5 h-5 fill-current" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden absolute top-full left-0 right-0 bg-darker/95 backdrop-blur-xl border-b border-white/5 py-6 px-4 flex flex-col gap-6 shadow-2xl"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-200 hover:text-primary font-medium text-lg uppercase tracking-wide border-b border-white/5 pb-4"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/5585921660448?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20informações."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-sm font-bold uppercase tracking-wider box-glow"
          >
            <WhatsAppIcon className="w-5 h-5 fill-current" />
            <span>Chamar no WhatsApp</span>
          </a>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
