import { motion } from 'framer-motion';
import { TrendingUp, Bitcoin, DollarSign, ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/card';

const APP_PORTAL_URL = 'https://app.gemotc.com';

const rateData = [
  {
    icon: DollarSign,
    pair: 'USDT / NGN',
    rate: '1,580.50',
    change: '+0.45%',
  },
  {
    icon: Bitcoin,
    pair: 'BTC / NGN',
    rate: '102,450,000',
    change: '+2.15%',
  },
];

export const LiveRates = () => {
  return (
    <Card className="bg-card/95 backdrop-blur-xl border-border p-5 md:p-8 glow-primary w-full rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Live Market Rates</h2>
        </div>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background border border-accent/40 text-xs font-semibold text-accent">
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-accent rounded-full"
          />
          Live Desk
        </span>
      </div>

      <div className="space-y-4">
        {rateData.map((rate, index) => (
          <motion.a
            key={rate.pair}
            href={APP_PORTAL_URL}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 + index * 0.15 }}
            className="block bg-background rounded-xl p-4 md:p-6 border border-border hover:border-primary-bright/70 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-primary/25 border border-primary-bright/30 flex items-center justify-center group-hover:bg-primary/35 transition-colors">
                  <rate.icon className="w-6 h-6 text-primary-bright" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Trading Pair
                  </p>
                  <p className="text-lg font-bold text-foreground group-hover:text-white transition-colors">
                    {rate.pair}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-accent text-xs font-semibold">
                <TrendingUp className="w-4 h-4" aria-hidden="true" />
                <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <p className="text-2xl md:text-3xl font-extrabold text-accent truncate">
                ₦{rate.rate}
              </p>
              <span className="px-2.5 py-0.5 rounded-md bg-accent/15 border border-accent/35 text-xs font-bold text-accent">
                {rate.change}
              </span>
            </div>
          </motion.a>
        ))}
      </div>

      <p className="text-xs text-muted-foreground mt-6 text-center">
        Indicative OTC desk rates • Click a pair to lock in a live quote on{' '}
        <a href={APP_PORTAL_URL} className="text-primary-bright hover:text-accent underline underline-offset-2 font-semibold">
          app.gemotc.com
        </a>
      </p>
    </Card>
  );
};
