import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/mhealthlogo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground border-t border-border/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Baano Healthcare Technology" className="h-9 w-auto brightness-0 invert" />
            </div>
            <p className="text-sm text-primary-foreground/50 leading-relaxed mb-6">
              A comprehensive healthcare ecosystem delivering vital services to those who need them most.
            </p>
            <div className="flex flex-col gap-3">
              <a href="#" className="flex items-center gap-2 text-sm text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors">
                <Phone size={14} />
                <span>+252 XXX XXXX</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors">
                <Mail size={14} />
                <span>info@baano.health</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors">
                <MapPin size={14} />
                <span>Mogadishu, Somalia</span>
              </a>
            </div>
          </div>

          {/* Portals */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-4">Portals</h4>
            <ul className="space-y-3">
              {["NGO Portal", "Government Portal", "Facility Portal", "MCH Portal", "Pharmacy Portal"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {["Vaccinations", "Treatment", "Nutrition Support", "Maternal Care", "Child Healthcare"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {["Documentation", "USSD Guide", "Partner Hospitals", "Support", "Contact Us"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/40">
            © 2026 Baano Health Care System. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-sm text-primary-foreground/40 hover:text-primary-foreground/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
