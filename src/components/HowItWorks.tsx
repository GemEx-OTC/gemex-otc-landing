import { motion } from 'framer-motion';
import { UserPlus, MessageSquare, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    number: '01',
    title: 'Create An Account',
    description: 'Quick KYC verification. Get approved in minutes and access institutional trading.',
  },
  {
    icon: MessageSquare,
    number: '02',
    title: 'Transfer to Your System Wallet Address',
    description: 'Send your crypto to our secure wallet address. We monitor incoming transactions in real-time.',
  },
  {
    icon: CheckCircle,
    number: '03',
    title: 'Instant Settlement',
    description: 'Once confirmed, your Naira hits your bank account immediately. No delays, no hassle.',
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[100px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"
        animate={{
          x: [0, -30, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-foreground">How It</span> <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to institutional-grade crypto trading
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="relative mb-12 last:mb-0"
            >
              <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}>
                {/* Icon Side */}
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className="flex-shrink-0"
                >
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-3xl blur-xl opacity-50"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.7, 0.5],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                    <div className="relative w-32 h-32 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <step.icon className="w-16 h-16 text-primary-foreground" />
                    </div>
                    {/* Step Number Badge */}
                    <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-accent flex items-center justify-center text-xl font-bold text-accent-foreground shadow-lg">
                      {step.number}
                    </div>
                  </div>
                </motion.div>

                {/* Content Side */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} text-center`}>
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.2 }}
                    className="text-3xl md:text-4xl font-bold text-foreground mb-4"
                  >
                    {step.title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    className={`text-lg text-muted-foreground leading-relaxed max-w-md mx-auto ${index % 2 === 0 ? 'md:mx-0' : 'md:ml-auto'}`}
                  >
                    {step.description}
                  </motion.p>
                </div>
              </div>

              {/* Connecting Arrow */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.4 }}
                  className="flex justify-center my-8"
                >
                  <div className="w-1 h-16 bg-gradient-to-b from-primary via-secondary to-accent rounded-full" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
