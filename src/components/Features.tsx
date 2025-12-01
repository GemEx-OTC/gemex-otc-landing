import { motion } from 'framer-motion';
import { Zap, Shield, Clock, DollarSign, Lock, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';

const features = [
  {
    icon: Zap,
    title: 'Instant Settlement',
    description: 'Complete your trades in seconds with guaranteed instant bank deposits to your Nigerian account.',
    color: 'primary',
  },
  {
    icon: Shield,
    title: 'Compliance-Grade Security',
    description: 'Bank-level encryption and regulatory compliance ensure your assets are always protected.',
    color: 'secondary',
  },
  {
    icon: Clock,
    title: '24/7 Trading Desk',
    description: 'Access our OTC desk anytime. Our institutional-grade infrastructure never sleeps.',
    color: 'accent',
  },
  {
    icon: DollarSign,
    title: 'Best Rates Guaranteed',
    description: 'Competitive pricing with deep liquidity pools. Lock in the best rates for high-volume trades.',
    color: 'primary',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Discreet OTC trading with complete confidentiality. Your trades, your privacy.',
    color: 'secondary',
  },
  {
    icon: TrendingUp,
    title: 'High Volume Support',
    description: 'Execute large trades without slippage. Dedicated support for institutional clients.',
    color: 'accent',
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Why Choose</span> <span className="text-foreground">GemEx OTC</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Institutional-grade infrastructure designed for serious traders
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ y: -8 }}
            >
              <Card className="relative bg-card/50 backdrop-blur-xl border-border/50 p-8 h-full overflow-hidden group">
                {/* Animated gradient background on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={false}
                />
                
                {/* Animated corner accent */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full"
                  initial={{ scale: 0, rotate: 0 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                />

                <div className="relative z-10">
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-${feature.color}/20 flex items-center justify-center mb-6`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className={`w-8 h-8 text-${feature.color}`} />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Hover border effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-lg transition-all duration-300" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
