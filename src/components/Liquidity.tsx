import { motion } from 'framer-motion';
import { Zap, Clock, Headphones, TrendingUp } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Deep Liquidity Pools',
    description: 'Access institutional-grade liquidity for seamless execution of large-volume trades without slippage.',
  },
  {
    icon: Clock,
    title: '24/7 Trading Desk',
    description: 'Our dedicated trading desk operates round the clock, ensuring you never miss a trading opportunity.',
  },
  {
    icon: Headphones,
    title: 'White-Glove Service',
    description: 'Personal account managers provide tailored support and guidance for every transaction.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Rates',
    description: 'Benefit from the best market rates with transparent pricing and zero hidden fees.',
  },
];

export const Liquidity = () => {
  return (
    <section id="liquidity" className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-foreground">Unmatched</span> <span className="gradient-text">Liquidity & Support</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience institutional-grade trading infrastructure backed by deep liquidity and dedicated support
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-2xl p-6 hover:border-primary/50 transition-all group hover:glow-primary"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <benefit.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
