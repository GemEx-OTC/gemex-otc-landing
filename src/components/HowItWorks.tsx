import { motion } from 'framer-motion';
import { UserPlus, Wallet, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    number: '01',
    title: 'Create an Account',
    description:
      'Complete quick KYC verification on app.gemotc.com. Get approved in minutes and unlock institutional OTC limits.',
  },
  {
    icon: Wallet,
    number: '02',
    title: 'Transfer to Your Dedicated Wallet',
    description:
      'Send USDT, USDC, or BTC to your secure OTC settlement wallet. Incoming deposits are monitored in real time.',
  },
  {
    icon: CheckCircle,
    number: '03',
    title: 'Instant Naira Settlement',
    description:
      'Once confirmed, Naira is settled straight to your Nigerian bank account in seconds — zero hidden markups.',
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-background">
      {/* Subtle Ambient Background Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            <span className="text-foreground">How It</span>{' '}
            <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to institutional-grade crypto-to-Naira OTC settlement
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -36 : 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.15 }}
              className="relative mb-12 last:mb-0"
            >
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8 bg-card/70 border border-border rounded-3xl p-6 md:p-8`}
              >
                {/* Icon Side */}
                <motion.div whileHover={{ scale: 1.04 }} className="flex-shrink-0">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-3xl blur-xl opacity-40 pointer-events-none" />
                    <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-3xl bg-gradient-to-br from-primary to-secondary border border-primary-bright/30 flex items-center justify-center shadow-lg">
                      <step.icon className="w-14 h-14 text-primary-foreground" aria-hidden="true" />
                    </div>
                    {/* Step Number Badge (14:1 contrast dark obsidian on neon lime) */}
                    <div className="absolute -top-3 -right-3 w-11 h-11 rounded-full bg-accent flex items-center justify-center text-base font-extrabold text-accent-foreground shadow-lg border-2 border-background">
                      {step.number}
                    </div>
                  </div>
                </motion.div>

                {/* Content Side */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                  } text-center`}
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p
                    className={`text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto ${
                      index % 2 === 0 ? 'md:mx-0' : 'md:ml-auto'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="flex justify-center my-6" aria-hidden="true">
                  <div className="w-1 h-12 bg-gradient-to-b from-primary-bright via-secondary-bright to-accent rounded-full opacity-75" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
