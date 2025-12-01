import { motion } from 'framer-motion';
import { Shield, Lock, FileCheck, Eye } from 'lucide-react';
import { Card } from '@/components/ui/card';

const securityFeatures = [
  {
    icon: Shield,
    title: 'Bank-Level Encryption',
    description: 'AES-256 encryption protects all transactions and sensitive data.',
  },
  {
    icon: Lock,
    title: 'Cold Storage',
    description: '95% of assets secured in multi-signature cold wallets.',
  },
  {
    icon: FileCheck,
    title: 'Regulatory Compliance',
    description: 'Fully licensed and compliant with Nigerian financial regulations.',
  },
  {
    icon: Eye,
    title: 'Real-Time Monitoring',
    description: '24/7 security monitoring and anomaly detection systems.',
  },
];

export const Security = () => {
  return (
    <section id="security" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Security</span> <span className="text-foreground">First.</span>
              <br />
              <span className="text-foreground">Always.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Your assets deserve institutional-grade protection. We employ the same security 
              standards trusted by global financial institutions.
            </p>
            <div className="space-y-4">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-1">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Security Badge */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-xl border-border/50 p-12 text-center glow-primary">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary"
              >
                <Shield className="w-24 h-24 text-primary-foreground" />
              </motion.div>
              <h3 className="text-3xl font-bold text-foreground mb-4">100% Secure</h3>
              <p className="text-xl text-muted-foreground mb-6">
                Zero security breaches since inception
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-background/50 rounded-xl p-4">
                  <p className="text-3xl font-bold text-accent">256-bit</p>
                  <p className="text-sm text-muted-foreground">Encryption</p>
                </div>
                <div className="bg-background/50 rounded-xl p-4">
                  <p className="text-3xl font-bold text-accent">24/7</p>
                  <p className="text-sm text-muted-foreground">Monitoring</p>
                </div>
                <div className="bg-background/50 rounded-xl p-4">
                  <p className="text-3xl font-bold text-accent">100%</p>
                  <p className="text-sm text-muted-foreground">Compliant</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
