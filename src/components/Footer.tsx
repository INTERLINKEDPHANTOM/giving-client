import { Link } from "react-router-dom";
import { Instagram, Twitter, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="inline-block mb-4">
            <span className="text-base font-bold tracking-tight text-foreground">
              Kro<span className="text-primary">Travel</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            Realistic, budget-aware travel itineraries — written like a local friend planned your trip.
          </p>
          <div className="flex gap-2">
            {[Instagram, Twitter, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors">
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Plan */}
        <div>
          <h4 className="text-xs font-semibold text-foreground mb-4 tracking-wide uppercase">Plan</h4>
          <div className="space-y-2.5 text-sm text-muted-foreground">
            <Link to="/plan" className="block hover:text-foreground transition-colors">Plan a Trip</Link>
            <Link to="/destinations" className="block hover:text-foreground transition-colors">Destinations</Link>
            <Link to="/plans" className="block hover:text-foreground transition-colors">Pricing</Link>
            <Link to="/offers" className="block hover:text-foreground transition-colors">Offers</Link>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-xs font-semibold text-foreground mb-4 tracking-wide uppercase">Company</h4>
          <div className="space-y-2.5 text-sm text-muted-foreground">
            <Link to="/about" className="block hover:text-foreground transition-colors">About</Link>
            <Link to="/founder" className="block hover:text-foreground transition-colors">Founder</Link>
            <Link to="/contact" className="block hover:text-foreground transition-colors">Contact</Link>
            <Link to="/auth" className="block hover:text-foreground transition-colors">Sign In</Link>
          </div>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-xs font-semibold text-foreground mb-4 tracking-wide uppercase">Legal</h4>
          <div className="space-y-2.5 text-sm text-muted-foreground">
            <Link to="/legal" className="block hover:text-foreground transition-colors">Terms of Service</Link>
            <Link to="/legal" className="block hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/legal" className="block hover:text-foreground transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-border text-xs text-muted-foreground">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© 2026 KroTravel. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link to="/legal" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link to="/legal" className="hover:text-foreground transition-colors">Terms</Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">Support</Link>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-border flex justify-center">
          <a
            href="https://mellowcodestudios.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 font-bold hover:text-foreground underline underline-offset-2 decoration-border hover:decoration-foreground/40 transition-all duration-150"
          >
            Design &amp; Dev · MellowCode Studios
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
