import { motion } from "framer-motion";
import { UserPlus, ClipboardList, Phone, Hospital, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Register Beneficiaries",
    description: "NGOs and government agencies register vulnerable individuals and families into the Baano system.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "Create Programs",
    description: "Healthcare programs are created and linked to partner hospitals, MCH centers, and public facilities.",
  },
  {
    icon: Phone,
    step: "03",
    title: "USSD Access",
    description: "Beneficiaries dial *700# to view available programs, select services, and submit requests instantly.",
  },
  {
    icon: Hospital,
    step: "04",
    title: "Facility Receives",
    description: "Requests are automatically stored in the hospital system. Staff view and prepare for the beneficiary.",
  },
  {
    icon: CheckCircle2,
    step: "05",
    title: "Service Delivered",
    description: "Beneficiaries receive treatment, vaccinations, nutrition support, or maternal care at their facility.",
  },
];

const EcosystemFlow = () => {
  return (
    <section id="ecosystem" className="py-24 bg-foreground relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-secondary/10 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground/80 text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
            From Registration to Care
          </h2>
          <p className="text-primary-foreground/60 text-lg">
            The Baano ecosystem simplifies healthcare delivery through a seamless five-step flow, powered by USSD technology.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center relative"
              >
                {/* Icon circle */}
                <div className="relative inline-flex mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                    <step.icon size={24} className="text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-gold flex items-center justify-center text-xs font-bold text-secondary-foreground">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-base font-display font-semibold text-primary-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-primary-foreground/50 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcosystemFlow;
