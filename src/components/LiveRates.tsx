import { motion } from 'framer-motion';
import { TrendingUp, Bitcoin, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/card';

const rateData = [
  {
    icon: DollarSign,
    pair: 'USDT/NGN',
    rate: '1,580.50',
    change: '+0.45%',
    isPositive: true,
  },
  {
    icon: Bitcoin,
    pair: 'BTC/NGN',
    rate: '102,450,000',
    change: '+2.15%',
    isPositive: true,
  },
];

export const LiveRates = () => {
  return (
    <Card className="bg-card/50 backdrop-blur-xl border-border/50 p-4 md:p-8 glow-primary w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-foreground">Live Market Rates</h3>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-3 h-3 bg-accent rounded-full glow-accent"
        />
      </div>

      <div className="space-y-4">
        {rateData.map((rate, index) => (
          <motion.div
            key={rate.pair}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
            className="bg-background/60 rounded-xl p-4 md:p-6 border border-border/30 hover:border-primary/50 transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <rate.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Trading Pair</p>
                  <p className="text-lg font-semibold text-foreground">{rate.pair}</p>
                </div>
              </div>
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>

            <div className="flex items-baseline justify-between">
              <motion.div
                animate={{ opacity: [1, 0.8, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex-1 min-w-0"
              >
                <p className="text-2xl md:text-3xl font-bold text-accent animate-flicker truncate">
                  ₦{rate.rate}
                </p>
              </motion.div>
              <span className={`text-sm font-semibold ${rate.isPositive ? 'text-accent' : 'text-destructive'}`}>
                {rate.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground mt-6 text-center">
        Rates update every 30 seconds • Last updated: Just now
      </p>
    </Card>
  );
};
