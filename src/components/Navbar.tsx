import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-border/50' : 'bg-transparent'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="GemEx" className="h-8 md:h-10" />
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#how-it-works" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              How It Works
            </a>
            <a href="#features" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Features
            </a>
            <a href="#liquidity" className="text-foreground/80 hover:text-primary transition-colors font-medium">
              Liquidity
            </a>
          </div>

          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 md:px-6 text-sm md:text-base"
          onClick={() => window.open('https://app.gemexotc.com', '_blank')}
          >
            Start a Trade
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};
