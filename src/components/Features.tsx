import { motion } from 'framer-motion';
import { Zap, Shield, Clock, DollarSign, Lock, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';

type FeatureTone = 'violet' | 'orchid' | 'lime';

const TONE_STYLES: Record<FeatureTone, { box: string; icon: string }> = {
  violet: {
    box: 'bg-primary/25 border border-primary-bright/35',
    icon: 'text-primary-bright',
  },
  orchid: {
    box: 'bg-secondary/25 border border-secondary-bright/35',
    icon: 'text-secondary-bright',
  },
  lime: {
    box: 'bg-accent/15 border border-accent/40',
    icon: 'text-accent',
  },
};

const features: Array<{
  icon: typeof Zap;
  title: string;
  description: string;
  tone: FeatureTone;
}> = [
  {
    icon: Zap,
    title: 'Instant Settlement',
    description:
      'Complete your trades in seconds with guaranteed instant bank deposits directly to your Nigerian bank account.',
    tone: 'violet',
  },
  {
    icon: Shield,
    title: 'Compliance-Grade Security',
    description:
      'Bank-level encryption and strict regulatory compliance ensure your digital assets are always protected.',
    tone: 'orchid',
  },
  {
    icon: Clock,
    title: '24/7 Trading Desk',
    description:
      'Access our OTC liquidity desk anytime. Our institutional-grade settlement infrastructure never sleeps.',
    tone: 'lime',
  },
  {
    icon: DollarSign,
    title: 'Best Rates Guaranteed',
    description:
      'Competitive pricing backed by deep liquidity pools. Lock in transparent rates for high-volume trades.',
    tone: 'violet',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description:
      'Discreet over-the-counter execution with complete confidentiality and zero public order-book slippage.',
    tone: 'orchid',
  },
  {
    icon: TrendingUp,
    title: 'High Volume Support',
    description:
      'Execute large block trades seamlessly with dedicated account support for businesses and HNW traders.',
    tone: 'lime',
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden bg-background">
      {/* Subtle Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            <span className="gradient-text">Why Choose</span>{' '}
            <span className="text-foreground">GemOTC</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Institutional-grade OTC infrastructure designed for serious traders and businesses
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const styles = TONE_STYLES[feature.tone];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <Card className="relative bg-card border-border p-8 h-full overflow-hidden group rounded-2xl hover:border-primary-bright/60 transition-all">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10">
                    <div
                      className={`w-14 h-14 rounded-2xl ${styles.box} flex items-center justify-center mb-6`}
                    >
                      <feature.icon className={`w-7 h-7 ${styles.icon}`} aria-hidden="true" />
                    </div>

                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                      {feature.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
