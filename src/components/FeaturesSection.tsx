import { motion } from "framer-motion";
import {
  Shield,
  Smartphone,
  BarChart3,
  Network,
  Pill,
  HeartPulse,
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "USSD Integration",
    description:
      "No internet required. Beneficiaries access services through simple USSD codes on any mobile phone.",
  },
  {
    icon: Network,
    title: "Unified Ecosystem",
    description:
      "NGOs, government, and facilities work in a single platform with real-time data sharing.",
  },
  {
    icon: HeartPulse,
    title: "Maternal & Child Health",
    description:
      "Dedicated MCH portal tracking pregnancy care, child vaccinations, and nutrition programs.",
  },
  {
    icon: Pill,
    title: "Pharmacy Integration",
    description:
      "Seamless medication dispensing linked to approved services and treatment plans.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Tracking",
    description:
      "Monitor service delivery, track beneficiary requests, and generate comprehensive reports.",
  },
  {
    icon: Shield,
    title: "Secure & Compliant",
    description:
      "Health data protection with role-based access control and encrypted beneficiary records.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            Platform Features
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Built for Impact
          </h2>
          <p className="text-muted-foreground text-lg">
            Every feature in Baano is designed to remove barriers between healthcare providers and the communities they serve.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-all duration-300 hover:border-primary/20"
            >
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <feature.icon size={22} className="text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
