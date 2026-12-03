import { motion } from 'framer-motion';
import { Shield, Lock, FileCheck, Eye } from 'lucide-react';
import { Card } from '@/components/ui/card';

const securityFeatures = [
  {
    icon: Shield,
    title: 'Bank-Level Encryption',
    description: 'AES-256 encryption protects all transactions and sensitive account data.',
  },
  {
    icon: Lock,
    title: 'Multi-Sig Cold Storage',
    description: '95% of digital assets are secured in institutional multi-signature custody.',
  },
  {
    icon: FileCheck,
    title: 'Regulatory Compliance',
    description: 'Full KYC/AML screening aligned with Nigerian financial compliance standards.',
  },
  {
    icon: Eye,
    title: 'Real-Time Monitoring',
    description: '24/7 automated transaction monitoring and risk detection controls.',
  },
];

export const Security = () => {
  return (
    <section id="security" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="gradient-text">Security</span>{' '}
              <span className="text-foreground">First.</span>
              <br />
              <span className="text-foreground">Always.</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Your assets deserve institutional-grade protection. We employ the same security
              controls trusted by leading financial institutions.
            </p>
            <div className="space-y-4">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/25 border border-primary-bright/35 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary-bright" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-card border-border p-10 md:p-12 text-center glow-primary rounded-3xl">
              <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-secondary border border-primary-bright/35 flex items-center justify-center glow-primary">
                <Shield className="w-20 h-20 text-primary-foreground" aria-hidden="true" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-3">100% Secure</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Compliance-grade custody &amp; automated Naira settlement
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-background border border-border rounded-xl p-4">
                  <p className="text-2xl md:text-3xl font-extrabold text-accent">256-bit</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Encryption</p>
                </div>
                <div className="bg-background border border-border rounded-xl p-4">
                  <p className="text-2xl md:text-3xl font-extrabold text-accent">24/7</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Monitoring</p>
                </div>
                <div className="bg-background border border-border rounded-xl p-4">
                  <p className="text-2xl md:text-3xl font-extrabold text-accent">100%</p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">Compliant</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
