import { motion } from "framer-motion";
import {
  Users,
  ClipboardList,
  Hospital,
  ShieldCheck,
  Syringe,
  UserPlus,
  BarChart3,
  Landmark,
  Activity,
  UserCog,
  Pill,
} from "lucide-react";
import { StatCard, ActivityItem, DashboardSection, ProgramCard } from "@/components/DashboardWidgets";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const GovDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-display font-bold text-foreground">Government Dashboard</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Centrally manage regulated healthcare programs, facilities, and workforce.
        </p>
      </motion.div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Registered Citizens" value="14,523" change="+5%" positive />
        <StatCard icon={Hospital} label="Public Facilities" value="47" change="+2" positive />
        <StatCard icon={UserCog} label="Healthcare Staff" value="1,284" change="+38" positive />
        <StatCard icon={ShieldCheck} label="Services Delivered" value="28,391" change="+15%" positive />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={ClipboardList} label="Gov Programs" value="32" change="+2" positive />
        <StatCard icon={Pill} label="Active Medications" value="156" />
        <StatCard icon={Activity} label="Cases This Month" value="3,847" change="+12%" positive />
      </div>

      {/* Programs + Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardSection
            title="Government Programs"
            action={
              <Button
                size="sm"
                className="bg-gradient-gold text-secondary-foreground hover:opacity-90 text-xs h-8"
                onClick={() => navigate("/government/programs")}
              >
                View All
              </Button>
            }
          >
            <div className="space-y-3">
              <ProgramCard name="National Immunization Campaign" status="active" beneficiaries={4521} facility="All Public Hospitals" type="Vaccination" />
              <ProgramCard name="Free Maternal Healthcare" status="active" beneficiaries={1893} facility="MCH Centers Nationwide" type="Maternal Care" />
              <ProgramCard name="Malaria Treatment Program" status="active" beneficiaries={2340} facility="Regional Hospitals" type="Treatment" />
              <ProgramCard name="Child Nutrition Initiative" status="pending" beneficiaries={780} facility="Community Health Centers" type="Nutrition" />
            </div>
          </DashboardSection>
        </div>

        <div>
          <DashboardSection title="Recent Activity">
            <div className="space-y-1">
              <ActivityItem icon={Landmark} title="Policy Update Published" description="Vaccination schedule Q2 2026" time="30m ago" />
              <ActivityItem icon={UserPlus} title="Bulk Registration" description="450 new beneficiaries added" time="1h ago" />
              <ActivityItem icon={Syringe} title="Campaign Milestone" description="10,000th vaccination recorded" time="3h ago" />
              <ActivityItem icon={Hospital} title="Hospital Onboarded" description="Digfer Hospital — Mogadishu" time="5h ago" />
              <ActivityItem icon={BarChart3} title="Monthly Report Ready" description="January 2026 analytics compiled" time="1d ago" />
            </div>
          </DashboardSection>
        </div>
      </div>
    </div>
  );
};

export default GovDashboard;
