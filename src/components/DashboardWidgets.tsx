import { ReactNode } from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
}

export const StatCard = ({ icon: Icon, label, value, change, positive }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-card border border-border rounded-xl p-5 hover:shadow-card transition-shadow"
  >
    <div className="flex items-start justify-between mb-3">
      <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      {change && (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${positive ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
          {change}
        </span>
      )}
    </div>
    <div className="text-2xl font-display font-bold text-foreground">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </motion.div>
);

interface ActivityItemProps {
  title: string;
  description: string;
  time: string;
  icon: LucideIcon;
}

export const ActivityItem = ({ title, description, time, icon: Icon }: ActivityItemProps) => (
  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0 mt-0.5">
      <Icon className="w-4 h-4 text-primary" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-sm font-medium text-foreground">{title}</div>
      <div className="text-xs text-muted-foreground">{description}</div>
    </div>
    <span className="text-xs text-muted-foreground whitespace-nowrap">{time}</span>
  </div>
);

interface DashboardSectionProps {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}

export const DashboardSection = ({ title, children, action }: DashboardSectionProps) => (
  <div className="bg-card border border-border rounded-xl overflow-hidden">
    <div className="flex items-center justify-between px-5 py-4 border-b border-border">
      <h3 className="text-sm font-display font-semibold text-foreground">{title}</h3>
      {action}
    </div>
    <div className="p-5">{children}</div>
  </div>
);

interface ProgramCardProps {
  name: string;
  status: "active" | "pending" | "completed";
  beneficiaries: number;
  facility: string;
  type: string;
}

export const ProgramCard = ({ name, status, beneficiaries, facility, type }: ProgramCardProps) => {
  const statusColors = {
    active: "bg-primary/10 text-primary",
    pending: "bg-secondary/20 text-secondary-foreground",
    completed: "bg-muted text-muted-foreground",
  };

  return (
    <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:shadow-soft transition-shadow">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-foreground">{name}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[status]}`}>
            {status}
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          {type} · {facility} · {beneficiaries} beneficiaries
        </div>
      </div>
    </div>
  );
};
