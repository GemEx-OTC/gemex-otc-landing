import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';

const APP_PORTAL_URL = 'https://app.gemotc.com';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-background/95 backdrop-blur-xl border-b border-border/80 shadow-lg shadow-black/30'
          : 'bg-background/70 backdrop-blur-md border-b border-transparent'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav aria-label="Primary Navigation" className="container mx-auto px-4 md:px-6 py-3.5">
        <div className="flex items-center justify-between">
          <a
            href="#"
            aria-label="GemOTC Home"
            className="flex items-center space-x-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
          >
            <img src={logo} alt="GemOTC Logo" className="h-8 md:h-10 w-auto" />
          </a>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#how-it-works"
              className="text-foreground hover:text-accent transition-colors font-medium text-sm lg:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded px-1 py-0.5"
            >
              How It Works
            </a>
            <a
              href="#features"
              className="text-foreground hover:text-accent transition-colors font-medium text-sm lg:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded px-1 py-0.5"
            >
              Features
            </a>
            <a
              href="#liquidity"
              className="text-foreground hover:text-accent transition-colors font-medium text-sm lg:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded px-1 py-0.5"
            >
              Liquidity
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="hero"
              className="px-4 md:px-6 py-2.5 text-sm md:text-base rounded-xl glow-accent"
            >
              <a href={APP_PORTAL_URL}>
                Start a Trade
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2.5 rounded-xl bg-card border border-border text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 mt-3 border-t border-border flex flex-col space-y-3">
                <a
                  href="#how-it-works"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-foreground hover:bg-muted hover:text-accent font-medium transition-colors"
                >
                  How It Works
                </a>
                <a
                  href="#features"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-foreground hover:bg-muted hover:text-accent font-medium transition-colors"
                >
                  Features
                </a>
                <a
                  href="#liquidity"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-foreground hover:bg-muted hover:text-accent font-medium transition-colors"
                >
                  Liquidity
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};
