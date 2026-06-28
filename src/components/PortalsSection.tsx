import { motion } from "framer-motion";
import { Building2, Landmark, Hospital, ArrowRight, Users, Stethoscope, Heart, Baby } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const portals = [
  {
    icon: Building2,
    title: "NGO Portal",
    path: "/ngo",
    description:
      "Enables NGOs to register beneficiaries, create healthcare programs, and link services to partner hospitals, MCH centers, and public facilities.",
    services: ["Vaccination Programs", "Nutrition Support", "Maternal Care", "Child Healthcare"],
    color: "primary" as const,
  },
  {
    icon: Landmark,
    title: "Government Portal",
    path: "/government",
    description:
      "Allows government institutions to centrally manage and deliver regulated healthcare programs to assigned beneficiaries.",
    services: ["Public Health Programs", "Treatment Services", "Government Hospitals", "MCH Centers"],
    color: "secondary" as const,
  },
  {
    icon: Hospital,
    title: "Facility Portal",
    path: "/facility",
    description:
      "The operational backbone integrating MCH, Hospital Management, and Pharmacy systems for seamless service delivery.",
    services: ["Hospital Management", "MCH Portal", "Pharmacy System", "USSD Integration"],
    color: "accent" as const,
  },
];

const serviceIcons = {
  "Vaccination Programs": Stethoscope,
  "Nutrition Support": Heart,
  "Maternal Care": Baby,
  "Child Healthcare": Users,
  "Public Health Programs": Landmark,
  "Treatment Services": Stethoscope,
  "Government Hospitals": Hospital,
  "MCH Centers": Baby,
  "Hospital Management": Hospital,
  "MCH Portal": Baby,
  "Pharmacy System": Heart,
  "USSD Integration": Users,
};

const PortalsSection = () => {
  return (
    <section id="portals" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-subtle" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            Integrated Portals
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Three Portals, One Mission
          </h2>
          <p className="text-muted-foreground text-lg">
            Each portal serves a unique stakeholder while working together to deliver comprehensive healthcare to every beneficiary.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {portals.map((portal, index) => (
            <motion.div
              key={portal.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative bg-card rounded-2xl border border-border p-8 hover:shadow-elevated transition-all duration-500 hover:-translate-y-1"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  portal.color === "primary"
                    ? "bg-gradient-hero"
                    : portal.color === "secondary"
                    ? "bg-gradient-gold"
                    : "bg-accent"
                }`}
              >
                <portal.icon
                  size={24}
                  className={
                    portal.color === "accent"
                      ? "text-accent-foreground"
                      : portal.color === "secondary"
                      ? "text-secondary-foreground"
                      : "text-primary-foreground"
                  }
                />
              </div>

              <h3 className="text-xl font-display font-bold text-foreground mb-3">{portal.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{portal.description}</p>

              {/* Services */}
              <div className="space-y-2 mb-6">
                {portal.services.map((service) => {
                  const Icon = serviceIcons[service as keyof typeof serviceIcons] || Users;
                  return (
                    <div
                      key={service}
                      className="flex items-center gap-3 text-sm text-foreground/80"
                    >
                      <Icon size={14} className="text-primary shrink-0" />
                      <span>{service}</span>
                    </div>
                  );
                })}
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 p-0 h-auto font-medium group/btn"
                asChild
              >
                <Link to={portal.path}>
                  Enter Portal
                  <ArrowRight size={14} className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortalsSection;
