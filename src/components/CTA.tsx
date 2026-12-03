import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

const APP_PORTAL_URL = 'https://app.gemotc.com';

export const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative max-w-5xl mx-auto text-center bg-card border border-primary-bright/35 rounded-3xl px-6 py-14 md:px-14 md:py-20 overflow-hidden shadow-2xl glow-primary"
        >
          {/* Subtle non-intrusive corner glows keeping text surface dark for >= 9:1 contrast */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-accent/40 mb-6">
              <Sparkles className="w-4 h-4 text-accent" aria-hidden="true" />
              <span className="text-sm font-semibold text-accent">
                Trusted Institutional OTC Desk
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 tracking-tight">
              Ready to Start Your Next Trade?
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience lightning-fast crypto-to-Naira OTC settlement with transparent rates,
              compliance-grade security, and deep institutional liquidity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                variant="hero"
                className="px-8 md:px-10 py-6 md:py-7 text-base md:text-lg rounded-xl group glow-accent"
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
                className="px-8 md:px-10 py-6 md:py-7 text-base md:text-lg rounded-xl"
              >
                <a href={`${APP_PORTAL_URL}/auth/login`}>Sign In to Desk</a>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-8 font-medium">
              Zero hidden fees • Rapid KYC approval • 24/7 desk support
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
