import { motion } from 'framer-motion';
import { Zap, Clock, Headphones, TrendingUp } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Deep Liquidity Pools',
    description:
      'Access institutional-grade liquidity for seamless execution of large-volume trades without price slippage.',
  },
  {
    icon: Clock,
    title: '24/7 Trading Desk',
    description:
      'Our dedicated OTC settlement engine operates round the clock, ensuring you never miss a market window.',
  },
  {
    icon: Headphones,
    title: 'White-Glove Service',
    description:
      'Dedicated OTC desk specialists provide tailored support and execution guidance for every block trade.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Fair Rates',
    description:
      'Benefit from tight institutional spreads with transparent pricing and zero hidden settlement fees.',
  },
];

export const Liquidity = () => {
  return (
    <section id="liquidity" className="py-24 relative overflow-hidden bg-background">
      {/* Subtle Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-background to-background pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            <span className="text-foreground">Unmatched</span>{' '}
            <span className="gradient-text">Liquidity &amp; Support</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience institutional-grade trading infrastructure backed by deep liquidity and dedicated desk support
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-card border border-border hover:border-primary-bright/60 rounded-3xl p-8 h-full overflow-hidden transition-all shadow-lg">
                <div className="relative z-10 flex items-start gap-5">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-primary/25 border border-primary-bright/35 flex items-center justify-center">
                      <benefit.icon className="w-8 h-8 text-primary-bright" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-2.5 group-hover:text-accent transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
