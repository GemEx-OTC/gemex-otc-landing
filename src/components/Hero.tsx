import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { LiveRates } from './LiveRates';

const APP_PORTAL_URL = 'https://app.gemotc.com';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-background">
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-background pointer-events-none" />

      {/* Animated Glow Effect */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[130px] pointer-events-none"
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-2xl mx-auto lg:mx-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="inline-flex items-center space-x-2.5 bg-card border border-primary-bright/35 rounded-full px-4 py-2 mb-6 shadow-sm"
            >
              <TrendingUp className="w-4 h-4 text-accent" aria-hidden="true" />
              <span className="text-sm font-semibold text-foreground">
                Institutional-Grade OTC Desk
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight mb-6">
              <span className="gradient-text">Sell Crypto.</span>
              <br />
              <span className="text-foreground">Get Naira.</span>
              <br />
              <span className="text-accent">Instantly.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Trade large amounts of crypto with confidence. Get transparent institutional rates,
              instant Nigerian bank transfers, and dedicated desk support every step of the way.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <Button
                asChild
                size="lg"
                variant="hero"
                className="px-7 md:px-9 py-6 text-base md:text-lg rounded-xl group w-full sm:w-auto glow-accent"
              >
                <a href={APP_PORTAL_URL}>
                  Start a Trade
                  <ArrowRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="px-7 md:px-9 py-6 text-base md:text-lg rounded-xl w-full sm:w-auto"
              >
                <a href="#live-rates">View Live Rates</a>
              </Button>
            </div>
          </motion.div>

          {/* Right Column - Live Rates */}
          <motion.div
            id="live-rates"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full max-w-2xl mx-auto lg:mx-0 scroll-mt-28"
          >
            <LiveRates />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
