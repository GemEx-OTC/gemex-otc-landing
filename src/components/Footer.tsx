import { Twitter, Linkedin, Mail } from 'lucide-react';
import logo from '@/assets/logo.png';

const APP_PORTAL_URL = 'https://app.gemotc.com';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-14">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <img src={logo} alt="GemOTC Logo" className="h-10 w-auto mb-4" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Institutional-grade OTC trading desk for seamless crypto-to-Naira settlements.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wider">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={APP_PORTAL_URL} className="text-muted-foreground hover:text-accent transition-colors">
                  Start a Trade
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-muted-foreground hover:text-accent transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#features" className="text-muted-foreground hover:text-accent transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#liquidity" className="text-muted-foreground hover:text-accent transition-colors">
                  Liquidity
                </a>
              </li>
            </ul>
          </div>

          {/* Account & Legal */}
          <div>
            <h3 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wider">
              OTC Portal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`${APP_PORTAL_URL}/auth/signup`} className="text-muted-foreground hover:text-accent transition-colors">
                  Create Account
                </a>
              </li>
              <li>
                <a href={`${APP_PORTAL_URL}/auth/login`} className="text-muted-foreground hover:text-accent transition-colors">
                  Client Sign In
                </a>
              </li>
              <li>
                <a href="https://gemrails.com/privacy" className="text-muted-foreground hover:text-accent transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="https://gemrails.com/terms" className="text-muted-foreground hover:text-accent transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="mailto:support@gemotc.com" className="text-muted-foreground hover:text-accent transition-colors">
                  support@gemotc.com
                </a>
              </li>
              <li>
                <a href="https://gemrails.com/contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Desk Support
                </a>
              </li>
              <li>
                <a href="https://gemrails.com/anti-money" className="text-muted-foreground hover:text-accent transition-colors">
                  AML &amp; Compliance
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} GemOTC Desk. All rights reserved.
          </p>
          <div className="flex items-center space-x-3">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GemOTC on X (Twitter)"
              className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-primary-bright hover:text-accent hover:border-accent/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Twitter className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GemOTC on LinkedIn"
              className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-primary-bright hover:text-accent hover:border-accent/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="mailto:support@gemotc.com"
              aria-label="Email GemOTC Support"
              className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-primary-bright hover:text-accent hover:border-accent/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
